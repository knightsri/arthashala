import { type Calculator, type ColumnMap, type Txn, DEFAULT_RULES } from '@arthashala/calculators';
import { ArrowLeft, FileUp, Lock, Save } from 'lucide-react';
import { type ReactElement, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Chart } from '../components/Chart.tsx';
import { DataTable } from '../components/DataTable.tsx';
import { Callout, Modal, PageHeader } from '../components/ui.tsx';
import { run } from '../lib/compute.ts';
import { formatValue } from '../lib/format.ts';
import { uid } from '../lib/model.ts';
import { useResolverFactory } from '../lib/rules.ts';
import { useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';
import type { CsvResponse } from '../workers/csv.worker.ts';

const MAX_BYTES = 10 * 1024 * 1024;
const CATEGORIES = [...new Set([...DEFAULT_RULES.map((r) => r.category), 'Uncategorized'])];

const signature = (header: string[]): string => header.map((h) => h.trim().toLowerCase()).join('|');

export function BankImport({ calc }: { calc: Calculator }): ReactElement {
  const worker = useRef<Worker | null>(null);
  const [rows, setRows] = useState<string[][] | null>(null);
  const [map, setMap] = useState<ColumnMap | null>(null);
  const [txns, setTxns] = useState<Txn[]>([]);
  const [months, setMonths] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tplOpen, setTplOpen] = useState(false);
  const [tplName, setTplName] = useState('');
  const templates = useStore((s) => s.data.bankTemplates);
  const update = useStore((s) => s.update);
  const makeResolver = useResolverFactory();

  useEffect(() => {
    const w = new Worker(new URL('../workers/csv.worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e: MessageEvent<CsvResponse>) => {
      setBusy(false);
      const msg = e.data;
      if (msg.type === 'error') setError(msg.message);
      else if (msg.type === 'parsed') {
        setRows(msg.rows);
        const sig = signature(msg.rows[0] ?? []);
        const tpl = useStore.getState().data.bankTemplates.find((t) => t.headerSignature === sig);
        setMap(tpl ? tpl.map : msg.guess);
        if (tpl) toast(`Using your saved template “${tpl.name}”`, 'info');
      } else setTxns(msg.txns);
    };
    worker.current = w;
    return () => w.terminate();
  }, []);

  useEffect(() => {
    if (rows && map) worker.current?.postMessage({ type: 'map', rows, map });
  }, [rows, map]);

  useEffect(() => {
    const dates = txns.map((t) => Date.parse(t.date)).filter((n) => Number.isFinite(n));
    if (dates.length > 1) setMonths(Math.max(1, Math.round((Math.max(...dates) - Math.min(...dates)) / (30.44 * 864e5))));
  }, [txns]);

  const outcome = useMemo(() => run(calc, { transactions: txns, months }, makeResolver()), [calc, txns, months, makeResolver]);

  const onFile = async (f: File | undefined): Promise<void> => {
    setError(null);
    if (!f) return;
    if (f.size > MAX_BYTES) {
      setError('That file is larger than 10 MB. Export a shorter date range.');
      return;
    }
    setBusy(true);
    worker.current?.postMessage({ type: 'parse', text: await f.text() });
  };

  const header = rows?.[0] ?? [];
  const colOpts = header.map((h, i) => ({ value: i, label: map?.hasHeader ? h || `Column ${i + 1}` : `Column ${i + 1}` }));
  const setCol = (k: keyof ColumnMap, v: number | boolean): void => setMap((m) => (m ? { ...m, [k]: v } : m));

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link href="/calculators" className="inline-flex items-center gap-1 font-semibold">
          <ArrowLeft className="size-4" aria-hidden="true" /> Calculators
        </Link>
      </nav>
      <PageHeader eyebrow="B2 · Tool" title={calc.manifest.title} lead={calc.manifest.summary} />
      <Callout tone="good" title="Your file stays here" className="mb-6">
        The file is read by this browser tab only. It is never uploaded and the raw file is not saved.
      </Callout>

      <label className="card flex cursor-pointer flex-col items-center gap-2 border-2 border-dashed p-8 text-center hover:bg-surface2">
        <FileUp className="size-8 text-primary" aria-hidden="true" />
        <span className="font-semibold">{busy ? 'Reading…' : 'Choose a CSV file exported from your bank'}</span>
        <span className="hint">Most banks offer “Download transactions” as CSV.</span>
        <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => void onFile(e.target.files?.[0])} />
      </label>
      {error && (
        <Callout tone="concern" className="mt-4">
          {error}
        </Callout>
      )}

      {rows && map && (
        <section className="card mt-6 p-5" aria-labelledby="map-h">
          <h2 id="map-h" className="text-lg font-semibold">
            Match the columns
          </h2>
          <p className="hint">We guessed from the header row. Fix anything that looks wrong.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ['date', 'Date'],
                ['description', 'Description'],
                ['amount', 'Amount (signed)'],
                ['debit', 'Money out column'],
                ['credit', 'Money in column'],
              ] as const
            ).map(([k, label]) => (
              <div key={k}>
                <label className="label" htmlFor={`col-${k}`}>
                  {label}
                </label>
                <select id={`col-${k}`} className="field" value={map[k]} onChange={(e) => setCol(k, Number(e.target.value))}>
                  {(k === 'amount' || k === 'debit' || k === 'credit') && <option value={-1}>Not used</option>}
                  {colOpts.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <div className="flex flex-col justify-end gap-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={map.hasHeader} onChange={(e) => setCol('hasHeader', e.target.checked)} /> First row is a header
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={map.invert} onChange={(e) => setCol('invert', e.target.checked)} /> Spending shows as positive
              </label>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <div>
              <label className="label" htmlFor="months">
                Months covered
              </label>
              <input id="months" className="field w-28" inputMode="numeric" value={months} onChange={(e) => setMonths(Math.min(60, Math.max(1, Number(e.target.value) || 1)))} />
            </div>
            <button type="button" className="btn btn-soft" onClick={() => setTplOpen(true)}>
              <Save className="size-4" aria-hidden="true" /> Save as template
            </button>
            {templates.length > 0 && <span className="hint">{templates.length} saved template(s)</span>}
          </div>
        </section>
      )}

      {txns.length > 0 && (
        <section className="mt-6 flex flex-col gap-5" aria-label="Results">
          {outcome.ok && (
            <div className="card p-6">
              <p className="text-sm font-semibold text-muted">{outcome.result.headline.label}</p>
              <p className="num font-display text-4xl font-semibold">{formatValue(outcome.result.headline.value, 'USD')}</p>
              <p className="mt-2">{outcome.result.meaning}</p>
            </div>
          )}
          {outcome.ok && outcome.result.charts.map((c) => <Chart key={c.id} spec={c} />)}
          {outcome.ok && outcome.result.tables.map((tb) => <DataTable key={tb.id} table={tb} name="bank-import" />)}
          <div className="card overflow-hidden">
            <h3 className="border-b border-border px-4 py-3 font-semibold">Transactions ({txns.length})</h3>
            <div className="max-h-96 overflow-auto" tabIndex={0} role="region" aria-label="Imported transactions">
              <table className="num w-full text-sm">
                <thead className="sticky top-0 bg-surface2">
                  <tr>
                    <th scope="col" className="px-3 py-2 text-left">
                      Date
                    </th>
                    <th scope="col" className="px-3 py-2 text-left">
                      Description
                    </th>
                    <th scope="col" className="px-3 py-2 text-right">
                      Amount
                    </th>
                    <th scope="col" className="px-3 py-2 text-left">
                      Category
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {txns.slice(0, 500).map((tx, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="px-3 py-1">{tx.date}</td>
                      <td className="max-w-64 truncate px-3 py-1">{tx.description}</td>
                      <td className={`px-3 py-1 text-right ${tx.amount < 0 ? '' : 'text-good'}`}>{formatValue(tx.amount, 'USD', { cents: true })}</td>
                      <td className="px-3 py-1">
                        <select
                          className="field min-h-8 py-0.5 text-sm"
                          value={tx.category}
                          aria-label={`Category for ${tx.description}`}
                          onChange={(e) => setTxns((all) => all.map((x, j) => (j === i ? { ...x, category: e.target.value } : x)))}
                        >
                          {[...new Set([...CATEGORIES, tx.category])].map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="hint flex items-center gap-1">
            <Lock className="size-3.5" aria-hidden="true" /> Leaving this page discards the transactions. Copy the category totals into your household expenses to keep them.
          </p>
        </section>
      )}

      <Modal open={tplOpen} onClose={() => setTplOpen(false)} title="Save column template">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const name = tplName.trim();
            if (!name || !map) return;
            const sig = signature(header);
            update((d) => ({ ...d, bankTemplates: [...d.bankTemplates.filter((t) => t.headerSignature !== sig), { id: uid(), name, headerSignature: sig, map }] }));
            setTplOpen(false);
            setTplName('');
            toast('Template saved for next time');
          }}
        >
          <label className="label" htmlFor="tpl-name">
            Template name
          </label>
          <input id="tpl-name" className="field" value={tplName} onChange={(e) => setTplName(e.target.value)} placeholder="For example, the bank's name" maxLength={60} />
          <p className="hint mt-2">Only the column choices are saved, never the file.</p>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" className="btn btn-ghost" onClick={() => setTplOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={!tplName.trim()}>
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
