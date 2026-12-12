import { ArrowDown, ArrowUp, FileDown, FileText, X } from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { Link } from 'wouter';
import { Motif } from '../components/Geometry.tsx';
import { EmptyState, PageHeader, Section } from '../components/ui.tsx';
import { downloadBlob, stamp } from '../lib/exporter.ts';
import { dateLabel, formatValue, money } from '../lib/format.ts';
import { uid } from '../lib/model.ts';
import { useActiveProfile, useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';

export function Report(): ReactElement {
  const report = useStore((s) => s.data.report);
  const update = useStore((s) => s.update);
  const profile = useActiveProfile();
  const [busy, setBusy] = useState(false);
  const setReport = (fn: (r: typeof report) => typeof report): void => update((d) => ({ ...d, report: fn(d.report) }));

  const last = profile?.snapshots.find((s) => s.id === report.lastSnapshotId) ?? null;
  const now = profile
    ? (() => {
        const a = profile.accounts.reduce((s, x) => s + x.balance, 0) + profile.assets.reduce((s, x) => s + x.value, 0);
        const l = profile.debts.reduce((s, x) => s + x.balance, 0);
        return { a, l, nw: a - l };
      })()
    : null;
  const changes =
    last && now
      ? [
          { label: 'Net worth', before: last.netWorth, after: now.nw },
          { label: 'Total assets', before: last.totalAssets, after: now.a },
          { label: 'Total liabilities', before: last.totalLiabilities, after: now.l },
        ]
      : [];

  const move = (i: number, dir: -1 | 1): void =>
    setReport((r) => {
      const items = [...r.items];
      const j = i + dir;
      if (j < 0 || j >= items.length) return r;
      [items[i], items[j]] = [items[j]!, items[i]!];
      return { ...r, items };
    });

  const exportPdf = async (): Promise<void> => {
    setBusy(true);
    try {
      const { buildReportPdf } = await import('../lib/pdf.ts');
      const bytes = await buildReportPdf({
        title: report.title,
        householdName: profile?.name ?? null,
        notes: report.notes,
        items: report.items,
        changes,
        version: __APP_VERSION__,
        buildHash: window.__ARTHASHALA_BUILD__?.hash ?? 'development',
      });
      downloadBlob(`arthashala-report-${stamp()}.pdf`, new Blob([bytes as BlobPart], { type: 'application/pdf' }));
      const snapId = uid();
      update((d) => ({
        ...d,
        report: { ...d.report, lastExportedAt: new Date().toISOString(), lastSnapshotId: now && d.activeProfileId ? snapId : d.report.lastSnapshotId },
        profiles: d.profiles.map((p) =>
          p.id === d.activeProfileId && now ? { ...p, snapshots: [...p.snapshots, { id: snapId, date: new Date().toISOString(), netWorth: now.nw, totalAssets: now.a, totalLiabilities: now.l, ratios: {}, notes: 'Report export' }] } : p,
        ),
      }));
      toast('PDF saved to your downloads');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Report"
        title="Your plan on paper"
        lead="Collect results from any calculator, add notes, and save a PDF made entirely on this device."
        actions={
          <button type="button" className="btn btn-primary" onClick={() => void exportPdf()} disabled={busy || report.items.length === 0}>
            <FileDown className="size-4" aria-hidden="true" /> {busy ? 'Building PDF…' : 'Save as PDF'}
          </button>
        }
      />
      <div className="flex flex-col gap-5">
        <Section title="Cover">
          <div className="grid gap-4">
            <div>
              <label className="label" htmlFor="r-title">
                Title
              </label>
              <input id="r-title" className="field" value={report.title} maxLength={80} onChange={(e) => setReport((r) => ({ ...r, title: e.target.value }))} />
            </div>
            <div>
              <label className="label" htmlFor="r-notes">
                Notes
              </label>
              <textarea id="r-notes" className="field min-h-28" value={report.notes} maxLength={4000} onChange={(e) => setReport((r) => ({ ...r, notes: e.target.value }))} placeholder="What you decided, questions for a professional, next review date…" />
            </div>
            {report.lastExportedAt && <p className="hint">Last saved as PDF {dateLabel(report.lastExportedAt)}.</p>}
          </div>
        </Section>

        {changes.length > 0 && (
          <Section title="What changed since the last report" description={last ? `Compared with ${dateLabel(last.date)}.` : undefined}>
            <div className="grid gap-3 sm:grid-cols-3">
              {changes.map((c) => {
                const diff = c.after - c.before;
                const good = c.label === 'Total liabilities' ? diff <= 0 : diff >= 0;
                return (
                  <div key={c.label} className="rounded-[var(--r-md)] border border-border p-4">
                    <p className="text-sm text-muted">{c.label}</p>
                    <p className="num text-xl font-semibold">{money(c.after)}</p>
                    <p className={`num text-sm font-semibold ${good ? 'text-good' : 'text-concern'}`}>
                      {diff >= 0 ? '+' : ''}
                      {money(diff)}
                    </p>
                  </div>
                );
              })}
            </div>
          </Section>
        )}

        {report.items.length === 0 ? (
          <EmptyState title="Nothing in your report yet" art={<Motif kind="square" seed={1} />} action={<Link href="/calculators" className="btn btn-primary no-underline">Open a calculator</Link>}>
            On any calculator result, choose “Add to report”.
          </EmptyState>
        ) : (
          <ol className="flex flex-col gap-3">
            {report.items.map((item, i) => (
              <li key={item.id} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 font-semibold">
                      <FileText className="size-4 text-primary" aria-hidden="true" />
                      {item.title}
                    </p>
                    <p className="hint">
                      Tax year {item.year} · added {dateLabel(item.addedAt)}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button type="button" className="btn btn-ghost btn-sm !px-2" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${item.title} up`}>
                      <ArrowUp className="size-4" aria-hidden="true" />
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm !px-2" onClick={() => move(i, 1)} disabled={i === report.items.length - 1} aria-label={`Move ${item.title} down`}>
                      <ArrowDown className="size-4" aria-hidden="true" />
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm !px-2 text-concern" onClick={() => setReport((r) => ({ ...r, items: r.items.filter((x) => x.id !== item.id) }))} aria-label={`Remove ${item.title}`}>
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <p className="num mt-3 text-2xl font-semibold">
                  <span className="text-base font-normal text-muted">{item.headline.label}: </span>
                  {formatValue(item.headline.value, item.headline.unit)}
                </p>
                <p className="mt-1 text-muted">{item.meaning}</p>
                <label className="label mt-3" htmlFor={`note-${item.id}`}>
                  Your note
                </label>
                <input
                  id={`note-${item.id}`}
                  className="field"
                  value={item.note ?? ''}
                  maxLength={500}
                  onChange={(e) => setReport((r) => ({ ...r, items: r.items.map((x) => (x.id === item.id ? { ...x, note: e.target.value } : x)) }))}
                />
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}
