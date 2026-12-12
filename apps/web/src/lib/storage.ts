/**
 * The only module that touches browser storage. Everything lives in one IndexedDB
 * database on this device. Nothing is ever sent anywhere.
 */
import { type KdfParams, type Sealed, deriveKey, newKdfParams, open, seal } from './crypto.ts';
import { type AppData, SCHEMA_VERSION, emptyData } from './model.ts';

const DB_NAME = 'arthashala';
const STORE = 'kv';
const AAD = 'arthashala-state-v1';

export interface Meta {
  schemaVersion: number;
  lock: { kdf: KdfParams; check: Sealed } | null;
  createdAt: string;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Could not open local storage'));
    req.onblocked = () => reject(new Error('Local storage is blocked by another open tab'));
  });
}

let dbPromise: Promise<IDBDatabase> | null = null;
const db = (): Promise<IDBDatabase> => (dbPromise ??= openDb());

async function get<T>(key: string): Promise<T | undefined> {
  const d = await db();
  return new Promise((resolve, reject) => {
    const req = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error ?? new Error('Read failed'));
  });
}

async function putMany(entries: [string, unknown][]): Promise<void> {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction(STORE, 'readwrite');
    const os = tx.objectStore(STORE);
    for (const [k, v] of entries) os.put(v, k);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Write failed'));
    tx.onabort = () => reject(tx.error ?? new Error('Write aborted'));
  });
}

export async function loadMeta(): Promise<Meta> {
  const m = await get<Meta>('meta');
  if (m) return m;
  const fresh: Meta = { schemaVersion: SCHEMA_VERSION, lock: null, createdAt: new Date().toISOString() };
  await putMany([['meta', fresh]]);
  return fresh;
}

/** Bring older saved data up to the current schema. Unknown fields are kept. */
export function migrate(raw: unknown): AppData {
  const base = emptyData();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<AppData>;
  const version = typeof r.schemaVersion === 'number' ? r.schemaVersion : 0;
  if (version > SCHEMA_VERSION) throw new Error('This data was saved by a newer version of Arthashala. Update the app to open it.');
  return {
    ...base,
    ...r,
    schemaVersion: SCHEMA_VERSION,
    settings: { ...base.settings, ...(r.settings ?? {}) },
    progress: { ...base.progress, ...(r.progress ?? {}) },
    report: { ...base.report, ...(r.report ?? {}) },
    profiles: r.profiles ?? [],
    overrides: r.overrides ?? [],
    customPacks: r.customPacks ?? [],
    scenarios: r.scenarios ?? [],
    bankTemplates: r.bankTemplates ?? [],
  };
}

export async function unlockKey(meta: Meta, passphrase: string, onProgress?: (p: number) => void): Promise<CryptoKey> {
  if (!meta.lock) throw new Error('App lock is off');
  const key = await deriveKey(passphrase, meta.lock.kdf, onProgress);
  await open(key, meta.lock.check, AAD); // throws on a wrong passphrase
  return key;
}

export async function loadState(meta: Meta, key: CryptoKey | null): Promise<AppData> {
  const raw = await get<unknown>('state');
  if (raw === undefined) return emptyData();
  if (meta.lock) {
    if (!key) throw new Error('Locked');
    return migrate(JSON.parse(await open(key, raw as Sealed, AAD)));
  }
  return migrate(raw);
}

export async function saveState(data: AppData, meta: Meta, key: CryptoKey | null): Promise<void> {
  if (meta.lock) {
    if (!key) throw new Error('Locked');
    await putMany([['state', await seal(key, JSON.stringify(data), AAD)]]);
  } else {
    await putMany([['state', data]]);
  }
}

/** Turn on the app lock, or change the passphrase. Re-encrypts everything in one transaction. */
export async function setLock(data: AppData, passphrase: string, onProgress?: (p: number) => void): Promise<{ meta: Meta; key: CryptoKey }> {
  const prev = await loadMeta();
  const kdf = newKdfParams();
  const key = await deriveKey(passphrase, kdf, onProgress);
  const meta: Meta = { ...prev, lock: { kdf, check: await seal(key, 'ok', AAD) } };
  await putMany([
    ['state', await seal(key, JSON.stringify(data), AAD)],
    ['meta', meta],
  ]);
  return { meta, key };
}

export async function removeLock(data: AppData): Promise<Meta> {
  const prev = await loadMeta();
  const meta: Meta = { ...prev, lock: null };
  await putMany([
    ['state', data],
    ['meta', meta],
  ]);
  return meta;
}

/** Delete the whole database. There is no undo. */
export async function deleteEverything(): Promise<void> {
  if (dbPromise) (await dbPromise).close();
  dbPromise = null;
  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase(DB_NAME);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error('Delete failed'));
    req.onblocked = () => resolve();
  });
  if ('caches' in globalThis) for (const k of await caches.keys()) await caches.delete(k);
}

export async function requestPersistence(): Promise<'granted' | 'denied' | 'unsupported'> {
  if (!navigator.storage?.persist) return 'unsupported';
  if (await navigator.storage.persisted()) return 'granted';
  return (await navigator.storage.persist()) ? 'granted' : 'denied';
}

export async function storageEstimate(): Promise<{ usage: number; quota: number } | null> {
  if (!navigator.storage?.estimate) return null;
  const e = await navigator.storage.estimate();
  return { usage: e.usage ?? 0, quota: e.quota ?? 0 };
}

/** Safari may clear site data after seven days without a visit unless the app is installed. */
export function isSafariBrowserTab(): boolean {
  const ua = navigator.userAgent;
  const safari = /Safari\//.test(ua) && !/Chrome|Chromium|Edg|CriOS|FxiOS|Android/.test(ua);
  const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
  return safari && !standalone;
}
