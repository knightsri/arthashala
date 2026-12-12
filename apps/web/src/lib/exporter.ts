import { type KdfParams, KDF, deriveKey, newKdfParams, open, randomBytes, seal, toB64 } from './crypto.ts';
import type { AppData } from './model.ts';
import { migrate } from './storage.ts';

export const EXPORT_FORMAT = 'arthashala-export';
export const EXPORT_SCHEMA = 1;
const AAD = 'arthashala-export-v1';

export type ExportScope = 'everything' | 'profiles' | 'progress';

export interface ExportEnvelope {
  format: typeof EXPORT_FORMAT;
  schema: number;
  app_version: string;
  created: string;
  scope: ExportScope;
  encryption: ({ alg: 'AES-256-GCM'; kdf: 'scrypt'; iv: string } & KdfParams) | null;
  payload: string | AppData;
}

function pick(data: AppData, scope: ExportScope): AppData {
  if (scope === 'everything') return data;
  const empty = migrate({});
  if (scope === 'profiles') return { ...empty, profiles: data.profiles, activeProfileId: data.activeProfileId, scenarios: data.scenarios };
  return { ...empty, progress: data.progress };
}

export async function buildExport(data: AppData, opts: { scope: ExportScope; passphrase: string | null; version: string; onProgress?: (p: number) => void }): Promise<string> {
  const body = pick(data, opts.scope);
  const base = { format: EXPORT_FORMAT, schema: EXPORT_SCHEMA, app_version: opts.version, created: new Date().toISOString(), scope: opts.scope } as const;
  if (!opts.passphrase) return JSON.stringify({ ...base, encryption: null, payload: body } satisfies ExportEnvelope, null, 2);
  const kdf = newKdfParams();
  const key = await deriveKey(opts.passphrase, kdf, opts.onProgress);
  const sealed = await seal(key, JSON.stringify(body), AAD);
  const env: ExportEnvelope = { ...base, encryption: { alg: 'AES-256-GCM', kdf: 'scrypt', ...kdf, iv: sealed.iv }, payload: sealed.ct };
  return JSON.stringify(env, null, 2);
}

export class ExportError extends Error {
  constructor(message: string, public readonly code: 'format' | 'passphrase' | 'version') {
    super(message);
  }
}

export function readEnvelope(text: string): ExportEnvelope {
  let env: ExportEnvelope;
  try {
    env = JSON.parse(text) as ExportEnvelope;
  } catch {
    throw new ExportError('This file is not an Arthashala export.', 'format');
  }
  if (env?.format !== EXPORT_FORMAT) throw new ExportError('This file is not an Arthashala export.', 'format');
  if (env.schema > EXPORT_SCHEMA) throw new ExportError('This file was made by a newer version of Arthashala.', 'version');
  return env;
}

export async function openEnvelope(env: ExportEnvelope, passphrase: string | null, onProgress?: (p: number) => void): Promise<AppData> {
  if (!env.encryption) return migrate(env.payload);
  if (!passphrase) throw new ExportError('This file is encrypted. Enter its passphrase.', 'passphrase');
  const e = env.encryption;
  if (e.N > 2 ** 20 || e.r > 16 || e.p > 4) throw new ExportError('This file asks for unsafe decryption settings.', 'format');
  const key = await deriveKey(passphrase, { N: e.N, r: e.r, p: e.p, salt: e.salt }, onProgress);
  try {
    return migrate(JSON.parse(await open(key, { iv: e.iv, ct: env.payload as string }, AAD)));
  } catch {
    throw new ExportError('Wrong passphrase, or the file was changed.', 'passphrase');
  }
}

const byId = <T extends { id: string }>(a: T[], b: T[]): T[] => {
  const m = new Map(a.map((x) => [x.id, x]));
  for (const x of b) m.set(x.id, x);
  return [...m.values()];
};

/** Merge an import into existing data. Records with the same id are replaced by the imported copy. */
export function mergeData(current: AppData, incoming: AppData): AppData {
  const ov = new Map(current.overrides.map((o) => [`${o.key}|${o.year}`, o]));
  for (const o of incoming.overrides) ov.set(`${o.key}|${o.year}`, o);
  return {
    ...current,
    profiles: byId(current.profiles, incoming.profiles),
    activeProfileId: current.activeProfileId ?? incoming.activeProfileId,
    scenarios: byId(current.scenarios, incoming.scenarios),
    bankTemplates: byId(current.bankTemplates, incoming.bankTemplates),
    overrides: [...ov.values()],
    customPacks: byId(current.customPacks, incoming.customPacks),
    progress: {
      completedLessons: { ...current.progress.completedLessons, ...incoming.progress.completedLessons },
      quizResults: { ...current.progress.quizResults, ...incoming.progress.quizResults },
    },
    report: { ...current.report, items: byId(current.report.items, incoming.report.items) },
  };
}

export function summarize(data: AppData): { label: string; count: number }[] {
  return [
    { label: 'Households and scenarios', count: data.profiles.length },
    { label: 'Saved calculator scenarios', count: data.scenarios.length },
    { label: 'Report items', count: data.report.items.length },
    { label: 'Lessons completed', count: Object.keys(data.progress.completedLessons).length },
    { label: 'Rule overrides', count: data.overrides.length },
    { label: 'Bank file templates', count: data.bankTemplates.length },
  ];
}

/** Save text as a file through the browser's own download, without any network request. */
export function downloadText(filename: string, text: string, type = 'application/json'): void {
  downloadBlob(filename, new Blob([text], { type }));
}

export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function toCsv(columns: { id: string; label: string }[], rows: Record<string, unknown>[]): string {
  const esc = (v: unknown): string => {
    const s = v === null || v === undefined ? '' : String(v);
    // Neutralize spreadsheet formula injection.
    const safe = /^[=+\-@\t\r]/.test(s) && !/^-?\d/.test(s) ? `'${s}` : s;
    return /[",\n\r]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
  };
  return [columns.map((c) => esc(c.label)).join(','), ...rows.map((r) => columns.map((c) => esc(r[c.id])).join(','))].join('\r\n');
}

export const stamp = (): string => new Date().toISOString().slice(0, 10);

export { KDF, randomBytes, toB64 };
