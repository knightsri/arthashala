import { Resolver, type RuleOverride, availableYears, bundledPacks, formatRuleValue, registry, validatePack } from '@arthashala/rules';
import { Bot, Database, Download, HardDrive, KeyRound, Palette, Scale, Upload } from 'lucide-react';
import { type ReactElement, useEffect, useMemo, useState } from 'react';
import { NumberInput } from '../components/Fields.tsx';
import { Badge, Callout, Modal, PageHeader, Section, Switch } from '../components/ui.tsx';
import { STATUS_TEXT } from '../lib/compute.ts';
import { passphraseScore } from '../lib/crypto.ts';
import { type ExportEnvelope, type ExportScope, buildExport, downloadText, mergeData, openEnvelope, readEnvelope, stamp, summarize } from '../lib/exporter.ts';
import { dateLabel } from '../lib/format.ts';
import { useHashQuery } from '../lib/hash.ts';
import type { AppData } from '../lib/model.ts';
import { rulesStale, useTaxYear } from '../lib/rules.ts';
import { requestPersistence, storageEstimate } from '../lib/storage.ts';
import { useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';

const SECTIONS = [
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'rules', label: 'Tax rules', icon: Scale },
  { id: 'lock', label: 'App lock', icon: KeyRound },
  { id: 'data', label: 'Backup & data', icon: Database },
  { id: 'ai', label: 'AI tutor', icon: Bot },
] as const;

export function Settings(): ReactElement {
  const section = new URLSearchParams(useHashQuery()).get('section');
  useEffect(() => {
    if (section) setTimeout(() => document.getElementById(`${section}-section`)?.scrollIntoView({ behavior: 'smooth' }), 50);
  }, [section]);
  return (
    <>
      <PageHeader eyebrow="Settings" title="Settings" lead="Everything here is stored on this device." />
      <nav aria-label="Settings sections" className="mb-6 flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#/settings?section=${s.id}`} className="btn btn-soft btn-sm no-underline">
            <s.icon className="size-4" aria-hidden="true" /> {s.label}
          </a>
        ))}
      </nav>
      <div className="flex flex-col gap-6">
        <Appearance />
        <Rules />
        <LockSettings />
        <DataSettings />
        <Section title="AI tutor" id="ai" description="Off in this version.">
          <p className="text-muted">
            Arthashala has no AI features turned on and sends nothing anywhere. A future optional tutor would only ever talk to a model you run yourself on your own computer, and would
            stay off unless you switch it on.
          </p>
          <div className="mt-3">
            <Badge>AI mode: off</Badge>
          </div>
        </Section>
      </div>
    </>
  );
}

function Appearance(): ReactElement {
  const s = useStore((x) => x.data.settings);
  const update = useStore((x) => x.update);
  const set = (patch: Partial<AppData['settings']>): void => update((d) => ({ ...d, settings: { ...d.settings, ...patch } }), { countsAsChange: false });
  return (
    <Section title="Appearance" id="appearance">
      <fieldset>
        <legend className="label">Theme</legend>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['system', 'Match device'],
              ['light', 'Temple (light)'],
              ['dark', 'Temple Night (dark)'],
            ] as const
          ).map(([v, l]) => (
            <label key={v} className={`btn btn-sm cursor-pointer ${s.theme === v ? 'btn-primary' : 'btn-soft'}`}>
              <input type="radio" name="theme" className="sr-only" checked={s.theme === v} onChange={() => set({ theme: v })} />
              {l}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5">
        <Switch checked={s.reducedMotion === 'reduce'} onChange={(v) => set({ reducedMotion: v ? 'reduce' : 'system' })} label="Reduce motion" description="Turns off animations even if your device setting allows them." />
      </div>
    </Section>
  );
}

function isScalarMap(v: unknown): v is Record<string, number> {
  return typeof v === 'object' && v !== null && !Array.isArray(v) && Object.values(v).every((x) => typeof x === 'number');
}

function Rules(): ReactElement {
  const year = useTaxYear();
  const overrides = useStore((s) => s.data.overrides);
  const customPacks = useStore((s) => s.data.customPacks);
  const update = useStore((s) => s.update);
  const [filter, setFilter] = useState('');
  const [edit, setEdit] = useState<string | null>(null);
  const [diffFrom, setDiffFrom] = useState(availableYears[0] ?? year);
  const [diffTo, setDiffTo] = useState(availableYears[availableYears.length - 1] ?? year);
  const packs = useMemo(() => [...bundledPacks, ...customPacks], [customPacks]);
  const resolver = useMemo(() => new Resolver({ year, packs, registry, overrides }), [year, packs, overrides]);

  const rows = registry.filter((r) => !filter || `${r.label} ${r.key}`.toLowerCase().includes(filter.toLowerCase()));
  const diff = useMemo(() => {
    const a = new Resolver({ year: diffFrom, packs, registry });
    const b = new Resolver({ year: diffTo, packs, registry });
    return registry
      .map((r) => {
        const va = a.lookup(r.key);
        const vb = b.lookup(r.key);
        const fa = va ? formatRuleValue(va.value, r) : 'not in pack';
        const fb = vb ? formatRuleValue(vb.value, r) : 'not in pack';
        return { key: r.key, label: r.label, fa, fb };
      })
      .filter((x) => x.fa !== x.fb);
  }, [diffFrom, diffTo, packs]);

  const setYear = (y: number): void => update((d) => ({ ...d, settings: { ...d.settings, taxYear: y } }), { countsAsChange: false });
  const saveOverride = (o: RuleOverride | null, key: string): void =>
    update((d) => ({ ...d, overrides: [...d.overrides.filter((x) => !(x.key === key && (x.year === year || x.year === null))), ...(o ? [o] : [])] }));

  const editing = edit ? resolver.lookup(edit) : null;
  const editEntry = edit ? registry.find((r) => r.key === edit) : null;
  const [draft, setDraft] = useState<unknown>(null);
  const [note, setNote] = useState('');
  useEffect(() => {
    setDraft(editing ? structuredClone(editing.value) : null);
    setNote(editing?.overridden ? (editing.notes ?? '') : '');
  }, [edit]); // eslint-disable-line react-hooks/exhaustive-deps

  const importPack = async (f: File | undefined): Promise<void> => {
    if (!f) return;
    try {
      const { pack, issues } = validatePack(JSON.parse(await f.text()), registry);
      if (!pack) {
        toast(`Pack rejected: ${issues[0]?.message ?? 'invalid file'}`, 'concern');
        return;
      }
      update((d) => ({ ...d, customPacks: [...d.customPacks.filter((p) => p.id !== pack.id), pack] }));
      toast(`Imported ${pack.id} with ${pack.rules.length} values`);
    } catch {
      toast('That file is not a valid rule pack', 'concern');
    }
  };

  return (
    <Section title="Tax year and rules" id="rules" description="Law-based values come from rule packs with sources. You can override any value for your own planning.">
      {rulesStale() && (
        <Callout tone="watch" className="mb-4">
          The newest bundled tax year is {availableYears[availableYears.length - 1]}. Install an updated build when one is published.
        </Callout>
      )}
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="label" htmlFor="tax-year">
            Tax year
          </label>
          <select id="tax-year" className="field w-40" value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {availableYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <label className="btn btn-soft cursor-pointer">
          <Upload className="size-4" aria-hidden="true" /> Import a rule pack
          <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => void importPack(e.target.files?.[0])} />
        </label>
        {customPacks.length > 0 && (
          <span className="hint">
            Imported: {customPacks.map((p) => p.id).join(', ')}{' '}
            <button type="button" className="font-semibold text-link underline" onClick={() => update((d) => ({ ...d, customPacks: [] }))}>
              Remove imported packs
            </button>
          </span>
        )}
      </div>

      <div className="mt-6">
        <input className="field max-w-md" placeholder="Filter rules" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter rules" />
        <div className="mt-3 max-h-[28rem] overflow-auto rounded-[var(--r-md)] border border-border" tabIndex={0} role="region" aria-label="Rule values">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-surface2">
              <tr className="text-left">
                <th scope="col" className="px-3 py-2">Rule</th>
                <th scope="col" className="px-3 py-2">Value for {year}</th>
                <th scope="col" className="px-3 py-2">Status</th>
                <th scope="col" className="px-3 py-2">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const v = resolver.lookup(r.key);
                return (
                  <tr key={r.key} className="border-t border-border align-top">
                    <td className="px-3 py-2">
                      <span className="font-medium">{r.label}</span>
                      <span className="block font-mono text-[0.7rem] text-muted">{r.key}</span>
                    </td>
                    <td className="num max-w-sm px-3 py-2">{v ? formatRuleValue(v.value, r) : <span className="text-concern">Not in pack</span>}</td>
                    <td className="px-3 py-2">{v && <Badge tone={v.overridden ? 'watch' : 'info'}>{STATUS_TEXT[v.status] ?? v.status}</Badge>}</td>
                    <td className="px-3 py-2 text-right">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEdit(r.key)}>
                        {v?.overridden ? 'Edit override' : 'Override'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold">What changed between years</h3>
        <div className="mt-2 flex flex-wrap items-end gap-3">
          {(
            [
              ['From', diffFrom, setDiffFrom],
              ['To', diffTo, setDiffTo],
            ] as const
          ).map(([l, v, s]) => (
            <div key={l}>
              <label className="label" htmlFor={`diff-${l}`}>
                {l}
              </label>
              <select id={`diff-${l}`} className="field w-32" value={v} onChange={(e) => s(Number(e.target.value))}>
                {availableYears.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </div>
          ))}
          <span className="hint pb-2">{diff.length} values differ</span>
        </div>
        {diff.length > 0 && (
          <div className="mt-3 max-h-80 overflow-auto rounded-[var(--r-md)] border border-border" tabIndex={0} role="region" aria-label="Differences between years">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-surface2 text-left">
                <tr>
                  <th scope="col" className="px-3 py-2">Rule</th>
                  <th scope="col" className="px-3 py-2">{diffFrom}</th>
                  <th scope="col" className="px-3 py-2">{diffTo}</th>
                </tr>
              </thead>
              <tbody>
                {diff.map((x) => (
                  <tr key={x.key} className="border-t border-border align-top">
                    <td className="px-3 py-2 font-medium">{x.label}</td>
                    <td className="num px-3 py-2 text-muted">{x.fa}</td>
                    <td className="num px-3 py-2">{x.fb}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={editEntry ? `Override: ${editEntry.label}` : 'Override'}>
        {editEntry && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveOverride({ key: editEntry.key, value: draft as RuleOverride['value'], year, ...(note ? { note } : {}) }, editEntry.key);
              setEdit(null);
              toast('Override saved for this tax year');
            }}
          >
            {editing?.source && (
              <p className="hint mb-3">
                Pack value from {editing.source.title}, {editing.source.section}.
              </p>
            )}
            {typeof draft === 'number' ? (
              <NumberInput type={editEntry.unit === 'USD' ? 'money' : editEntry.unit === 'percent' ? 'percent' : 'number'} value={draft} onChange={(v) => setDraft(v === '' ? 0 : v)} label="Value" />
            ) : isScalarMap(draft) ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {Object.entries(draft).map(([k, v]) => (
                  <div key={k}>
                    <span className="label">{k}</span>
                    <NumberInput type={editEntry.unit === 'USD' ? 'money' : editEntry.unit === 'percent' ? 'percent' : 'number'} value={v} onChange={(n) => setDraft({ ...draft, [k]: n === '' ? 0 : n })} label={k} />
                  </div>
                ))}
              </div>
            ) : (
              <Callout tone="info">This value is a table or range. To change it, import a rule pack file that includes it.</Callout>
            )}
            <label className="label mt-4" htmlFor="ov-note">
              Where did this value come from?
            </label>
            <input id="ov-note" className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder="For example, the agency's announcement" maxLength={200} />
            <div className="mt-5 flex flex-wrap justify-between gap-2">
              {editing?.overridden ? (
                <button
                  type="button"
                  className="btn btn-ghost text-concern"
                  onClick={() => {
                    saveOverride(null, editEntry.key);
                    setEdit(null);
                  }}
                >
                  Use pack value
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={typeof draft !== 'number' && !isScalarMap(draft)}>
                  Save override
                </button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </Section>
  );
}

function Strength({ value }: { value: string }): ReactElement {
  const s = passphraseScore(value);
  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i < s ? (s >= 3 ? 'bg-good' : 'bg-watch') : 'bg-border'}`} />
        ))}
      </div>
      <p className="hint mt-1">Strength: {labels[s]}. A few unrelated words works well.</p>
    </div>
  );
}

function LockSettings(): ReactElement {
  const locked = useStore((s) => !!s.meta?.lock);
  const enableLock = useStore((s) => s.enableLock);
  const disableLock = useStore((s) => s.disableLock);
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const ok = passphraseScore(p1) >= 2 && p1 === p2;
  return (
    <Section title="App lock" id="lock" description="Encrypt everything on this device with a passphrase. You will enter it each time you open Arthashala.">
      {locked && (
        <Callout tone="good" className="mb-4">
          App lock is on. Your data is encrypted at rest with AES-256-GCM.
        </Callout>
      )}
      <form
        className="grid max-w-md gap-3"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!ok) return;
          setBusy(true);
          await enableLock(p1, setProgress);
          setBusy(false);
          setP1('');
          setP2('');
          toast(locked ? 'Passphrase changed' : 'App lock turned on');
        }}
      >
        <div>
          <label className="label" htmlFor="lp1">
            {locked ? 'New passphrase' : 'Passphrase'}
          </label>
          <input id="lp1" type="password" autoComplete="new-password" className="field" value={p1} onChange={(e) => setP1(e.target.value)} />
          {p1 && <Strength value={p1} />}
        </div>
        <div>
          <label className="label" htmlFor="lp2">
            Repeat passphrase
          </label>
          <input id="lp2" type="password" autoComplete="new-password" className="field" value={p2} onChange={(e) => setP2(e.target.value)} aria-invalid={p2 !== '' && p1 !== p2 ? true : undefined} />
          {p2 !== '' && p1 !== p2 && <p className="mt-1 text-sm text-concern">The passphrases do not match.</p>}
        </div>
        <Callout tone="watch">There is no recovery. If you forget the passphrase, the data cannot be opened. Keep an encrypted export somewhere safe.</Callout>
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn btn-primary" disabled={!ok || busy}>
            {busy ? `Encrypting… ${Math.round(progress * 100)}%` : locked ? 'Change passphrase' : 'Turn on app lock'}
          </button>
          {locked && (
            <button
              type="button"
              className="btn btn-ghost text-concern"
              onClick={async () => {
                await disableLock();
                toast('App lock turned off. Data is no longer encrypted on this device.', 'info');
              }}
            >
              Turn off app lock
            </button>
          )}
        </div>
      </form>
    </Section>
  );
}

function DataSettings(): ReactElement {
  const data = useStore((s) => s.data);
  const update = useStore((s) => s.update);
  const replaceAll = useStore((s) => s.replaceAll);
  const wipe = useStore((s) => s.deleteEverything);
  const [scope, setScope] = useState<ExportScope>('everything');
  const [encrypt, setEncrypt] = useState(true);
  const [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false);
  const [env, setEnv] = useState<ExportEnvelope | null>(null);
  const [importPass, setImportPass] = useState('');
  const [preview, setPreview] = useState<AppData | null>(null);
  const [importErr, setImportErr] = useState<string | null>(null);
  const [wipeOpen, setWipeOpen] = useState(false);
  const [wipeText, setWipeText] = useState('');
  const [est, setEst] = useState<{ usage: number; quota: number } | null>(null);
  useEffect(() => {
    void storageEstimate().then(setEst);
  }, []);

  const doExport = async (): Promise<void> => {
    setBusy(true);
    try {
      const text = await buildExport(data, { scope, passphrase: encrypt ? pass : null, version: __APP_VERSION__ });
      downloadText(`arthashala-${scope}-${stamp()}.arthashala`, text);
      update((d) => ({ ...d, settings: { ...d.settings, lastBackupAt: new Date().toISOString(), changesSinceBackup: 0 } }), { countsAsChange: false });
      toast('Backup saved to your downloads');
      setPass('');
    } finally {
      setBusy(false);
    }
  };

  const openFile = async (f: File | undefined): Promise<void> => {
    setImportErr(null);
    setPreview(null);
    setEnv(null);
    if (!f) return;
    try {
      const e = readEnvelope(await f.text());
      setEnv(e);
      if (!e.encryption) setPreview(await openEnvelope(e, null));
    } catch (err) {
      setImportErr(err instanceof Error ? err.message : 'Could not read the file');
    }
  };

  return (
    <Section title="Backup and data" id="data" description="Your data exists only in this browser. Exports are the only copy anywhere else.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 font-semibold">
            <Download className="size-4" aria-hidden="true" /> Export
          </h3>
          <label className="label mt-3" htmlFor="ex-scope">
            What to include
          </label>
          <select id="ex-scope" className="field" value={scope} onChange={(e) => setScope(e.target.value as ExportScope)}>
            <option value="everything">Everything</option>
            <option value="profiles">Households and scenarios only</option>
            <option value="progress">Learning progress only</option>
          </select>
          <div className="mt-3">
            <Switch checked={encrypt} onChange={setEncrypt} label="Encrypt the file" description="Recommended. Uses a passphrase you choose." />
          </div>
          {encrypt ? (
            <>
              <label className="label mt-3" htmlFor="ex-pass">
                Passphrase for this file
              </label>
              <input id="ex-pass" type="password" autoComplete="new-password" className="field" value={pass} onChange={(e) => setPass(e.target.value)} />
              {pass && <Strength value={pass} />}
            </>
          ) : (
            <Callout tone="watch" className="mt-3">
              An unencrypted file can be read by anyone who gets it. Keep it somewhere private.
            </Callout>
          )}
          <button type="button" className="btn btn-primary mt-4" disabled={busy || (encrypt && passphraseScore(pass) < 2)} onClick={() => void doExport()}>
            {busy ? 'Preparing…' : 'Export backup'}
          </button>
          <p className="hint mt-2">Last backup: {data.settings.lastBackupAt ? dateLabel(data.settings.lastBackupAt) : 'never'}.</p>
          <label className="label mt-4" htmlFor="remind">
            Remind me to back up every
          </label>
          <select id="remind" className="field w-40" value={data.settings.backupReminderDays} onChange={(e) => update((d) => ({ ...d, settings: { ...d.settings, backupReminderDays: Number(e.target.value) } }), { countsAsChange: false })}>
            {[7, 14, 30, 60, 90, 3650].map((n) => (
              <option key={n} value={n}>
                {n === 3650 ? 'Never' : `${n} days`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-semibold">
            <Upload className="size-4" aria-hidden="true" /> Import
          </h3>
          <label className="btn btn-soft mt-3 cursor-pointer">
            Choose an .arthashala file
            <input type="file" accept=".arthashala,application/json" className="sr-only" onChange={(e) => void openFile(e.target.files?.[0])} />
          </label>
          {importErr && (
            <Callout tone="concern" className="mt-3">
              {importErr}
            </Callout>
          )}
          {env?.encryption && !preview && (
            <form
              className="mt-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setImportErr(null);
                try {
                  setPreview(await openEnvelope(env, importPass));
                  setImportPass('');
                } catch (err) {
                  setImportErr(err instanceof Error ? err.message : 'Could not open the file');
                }
              }}
            >
              <label className="label" htmlFor="im-pass">
                This file is encrypted. Passphrase:
              </label>
              <input id="im-pass" type="password" className="field" value={importPass} onChange={(e) => setImportPass(e.target.value)} />
              <button type="submit" className="btn btn-primary btn-sm mt-2" disabled={!importPass}>
                Open
              </button>
            </form>
          )}
          {preview && env && (
            <div className="mt-3 rounded-[var(--r-md)] border border-border p-4">
              <p className="font-semibold">
                Preview: made {dateLabel(env.created)} by version {env.app_version}
              </p>
              <ul className="mt-2 text-sm">
                {summarize(preview).map((s) => (
                  <li key={s.label}>
                    {s.label}: <strong>{s.count}</strong>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    replaceAll(mergeData(data, preview));
                    setPreview(null);
                    setEnv(null);
                    toast('Imported and merged');
                  }}
                >
                  Merge with my data
                </button>
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => {
                    replaceAll({ ...preview, settings: { ...preview.settings, lastBackupAt: data.settings.lastBackupAt } });
                    setPreview(null);
                    setEnv(null);
                    toast('Replaced with the imported data');
                  }}
                >
                  Replace my data
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <h3 className="flex items-center gap-2 font-semibold">
          <HardDrive className="size-4" aria-hidden="true" /> Storage on this device
        </h3>
        <p className="hint mt-1">
          {est ? `Using ${(est.usage / 1024).toFixed(0)} KB.` : 'Usage unknown.'} Persistent storage: {data.settings.persistentStorage}.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={async () => {
              const r = await requestPersistence();
              update((d) => ({ ...d, settings: { ...d.settings, persistentStorage: r } }), { countsAsChange: false });
              toast(r === 'granted' ? 'The browser will keep your data' : 'The browser did not grant persistent storage; keep backups', r === 'granted' ? 'good' : 'info');
            }}
          >
            Ask the browser to keep my data
          </button>
          <button type="button" className="btn btn-danger btn-sm" onClick={() => setWipeOpen(true)}>
            Delete everything
          </button>
        </div>
      </div>

      <Modal open={wipeOpen} onClose={() => setWipeOpen(false)} title="Delete everything on this device?">
        <p>This permanently erases every household, scenario, report, setting and lesson progress stored by Arthashala in this browser, and its offline cache. It cannot be undone.</p>
        <label className="label mt-4" htmlFor="wipe">
          Type DELETE to confirm
        </label>
        <input id="wipe" className="field" value={wipeText} onChange={(e) => setWipeText(e.target.value)} autoComplete="off" />
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => setWipeOpen(false)}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            disabled={wipeText !== 'DELETE'}
            onClick={async () => {
              await wipe();
              setWipeOpen(false);
              setWipeText('');
              toast('Everything was deleted from this device', 'info');
            }}
          >
            Delete everything
          </button>
        </div>
      </Modal>
    </Section>
  );
}
