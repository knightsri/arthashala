import { create } from 'zustand';
import { type AppData, type Profile, blankProfile, emptyData } from './model.ts';
import * as storage from './storage.ts';

type Phase = 'loading' | 'locked' | 'ready' | 'error';

interface State {
  phase: Phase;
  error: string | null;
  data: AppData;
  meta: storage.Meta | null;
  saving: boolean;
  /** Set after a failed write so the UI can warn */
  saveError: string | null;
  init(): Promise<void>;
  unlock(passphrase: string, onProgress?: (p: number) => void): Promise<boolean>;
  lockNow(): void;
  update(fn: (d: AppData) => AppData, opts?: { countsAsChange?: boolean }): void;
  replaceAll(data: AppData): void;
  enableLock(passphrase: string, onProgress?: (p: number) => void): Promise<void>;
  disableLock(): Promise<void>;
  deleteEverything(): Promise<void>;
}

let key: CryptoKey | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;

export const useStore = create<State>((set, get) => {
  const persist = (): void => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      const { data, meta } = get();
      if (!meta || get().phase !== 'ready') return;
      set({ saving: true });
      storage
        .saveState(data, meta, key)
        .then(() => set({ saving: false, saveError: null }))
        .catch((e: unknown) => set({ saving: false, saveError: e instanceof Error ? e.message : 'Could not save' }));
    }, 250);
  };

  return {
    phase: 'loading',
    error: null,
    data: emptyData(),
    meta: null,
    saving: false,
    saveError: null,

    async init() {
      try {
        const meta = await storage.loadMeta();
        if (meta.lock) {
          set({ meta, phase: 'locked' });
          return;
        }
        const data = await storage.loadState(meta, null);
        set({ meta, data, phase: 'ready' });
      } catch (e) {
        set({ phase: 'error', error: e instanceof Error ? e.message : 'Could not open local storage' });
      }
    },

    async unlock(passphrase, onProgress) {
      const meta = get().meta;
      if (!meta) return false;
      try {
        key = await storage.unlockKey(meta, passphrase, onProgress);
        const data = await storage.loadState(meta, key);
        set({ data, phase: 'ready' });
        return true;
      } catch {
        key = null;
        return false;
      }
    },

    lockNow() {
      if (!get().meta?.lock) return;
      if (timer) clearTimeout(timer);
      const { data, meta } = get();
      if (meta && key) void storage.saveState(data, meta, key);
      key = null;
      set({ phase: 'locked', data: emptyData() });
    },

    update(fn, opts) {
      set((s) => {
        const next = fn(s.data);
        if (opts?.countsAsChange === false) return { data: next };
        return { data: { ...next, settings: { ...next.settings, changesSinceBackup: next.settings.changesSinceBackup + 1 } } };
      });
      persist();
    },

    replaceAll(data) {
      set({ data });
      persist();
    },

    async enableLock(passphrase, onProgress) {
      const r = await storage.setLock(get().data, passphrase, onProgress);
      key = r.key;
      set({ meta: r.meta });
    },

    async disableLock() {
      const meta = await storage.removeLock(get().data);
      key = null;
      set({ meta });
    },

    async deleteEverything() {
      if (timer) clearTimeout(timer);
      await storage.deleteEverything();
      key = null;
      const meta = await storage.loadMeta();
      set({ data: emptyData(), meta, phase: 'ready' });
    },
  };
});

/** The active household, or null before the user creates one. */
export function useActiveProfile(): Profile | null {
  return useStore((s) => s.data.profiles.find((p) => p.id === s.data.activeProfileId) ?? null);
}

export function ensureProfile(): Profile {
  const s = useStore.getState();
  const found = s.data.profiles.find((p) => p.id === s.data.activeProfileId);
  if (found) return found;
  const p = blankProfile();
  s.update((d) => ({ ...d, profiles: [...d.profiles, p], activeProfileId: p.id }));
  return p;
}

export function updateProfile(id: string, fn: (p: Profile) => Profile): void {
  useStore.getState().update((d) => ({
    ...d,
    profiles: d.profiles.map((p) => (p.id === id ? { ...fn(p), updatedAt: new Date().toISOString() } : p)),
  }));
}
