import { type Calculator, type Values, calculatorMap, defaults } from '@arthashala/calculators';
import { ArrowLeft, BookOpen, Check, ChevronDown, FilePlus2, GitCompare, Link2, RotateCcw, Save, Sigma, Users } from 'lucide-react';
import { type ReactElement, Suspense, lazy, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { Chart } from '../components/Chart.tsx';
import { DataTable } from '../components/DataTable.tsx';
import { InputField, validateValues } from '../components/Fields.tsx';
import { Motif } from '../components/Geometry.tsx';
import { Badge, Callout, Modal } from '../components/ui.tsx';
import { t } from '../i18n/index.ts';
import { type Outcome, STATUS_TEXT, run, toReportItem } from '../lib/compute.ts';
import { MODULES, caseById, lessonById } from '../lib/content.ts';
import { formatValue } from '../lib/format.ts';
import { useHashQuery } from '../lib/hash.ts';
import { uid } from '../lib/model.ts';
import { applyProfile, queryFromValues, valuesFromQuery } from '../lib/prefill.ts';
import { rulesStale, useResolverFactory, useTaxYear } from '../lib/rules.ts';
import { useShallow } from 'zustand/react/shallow';
import { useActiveProfile, useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';
import { NotFound } from './NotFound.tsx';

const BankImport = lazy(() => import('./BankImport.tsx').then((m) => ({ default: m.BankImport })));

function initialValues(calc: Calculator, query: string): { values: Values; source: string | null } {
  const base = defaults(calc.manifest);
  const params = new URLSearchParams(query);
  const caseId = params.get('case');
  if (caseId) {
    const c = caseById.get(caseId);
    if (c) {
      const { values } = applyProfile(calc.manifest, base, c, new Date().getFullYear());
      return { values: { ...values, ...valuesFromQuery(calc.manifest, query) }, source: `Teaching case: ${c.meta.title}` };
    }
  }
  const fromQuery = valuesFromQuery(calc.manifest, query);
  return { values: { ...base, ...fromQuery }, source: Object.keys(fromQuery).length ? 'Values from the link you followed' : null };
}

export function CalculatorPage({ id }: { id: string }): ReactElement {
  const calc = calculatorMap.get(id);
  if (!calc) return <NotFound />;
  if (calc.manifest.kind === 'tool') {
    return (
      <Suspense fallback={<p className="hint">Loading…</p>}>
        <BankImport calc={calc} />
      </Suspense>
    );
  }
  return <CalculatorView key={id} calc={calc} />;
}

function CalculatorView({ calc }: { calc: Calculator }): ReactElement {
  const m = calc.manifest;
  const query = useHashQuery();
  const init = useMemo(() => initialValues(calc, query), [calc]); // eslint-disable-line react-hooks/exhaustive-deps
  const [values, setValues] = useState<Values>(init.values);
  const [source, setSource] = useState<string | null>(init.source);
  const [filled, setFilled] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [name, setName] = useState('');
  const profile = useActiveProfile();
  const year = useTaxYear();
  const makeResolver = useResolverFactory();
  const update = useStore((s) => s.update);
  const scenarios = useStore(useShallow((s) => s.data.scenarios.filter((x) => x.calculatorId === m.id)));
  const deferred = useDeferredValue(values);

  const errors = useMemo(() => validateValues(m.inputs, deferred), [m.inputs, deferred]);
  const outcome: Outcome | null = useMemo(() => (Object.keys(errors).length ? null : run(calc, deferred, makeResolver())), [calc, deferred, errors, makeResolver]);

  useEffect(() => {
    document.title = `${m.title} · Arthashala`;
    return () => {
      document.title = t('brand.full');
    };
  }, [m.title]);

  const visible = m.inputs.filter((i) => !i.showIf || i.showIf.in.includes(String(values[i.showIf.id])));
  const basic = visible.filter((i) => !i.advanced);
  const advanced = visible.filter((i) => i.advanced);
  const fieldError = (fid: string): string | undefined => errors[fid] ?? (outcome && !outcome.ok && outcome.kind === 'input' && outcome.field === fid ? outcome.message : undefined);
  const mod = MODULES.find((x) => x.code === m.module);
  const canPrefill = !!profile && m.inputs.some((i) => i.profile);
  const showStale = m.tax_sensitive && (rulesStale() || (outcome?.ok && outcome.stale));

  const setValue = (fid: string, v: unknown): void => {
    setValues((prev) => ({ ...prev, [fid]: v }));
    setFilled((f) => f.filter((x) => x !== fid));
  };

  const prefill = (): void => {
    if (!profile) return;
    const r = applyProfile(m, values, profile, year);
    setValues(r.values);
    setFilled(r.filled);
    setSource(`Filled from ${profile.name}`);
    toast(r.filled.length ? `Filled ${r.filled.length} field${r.filled.length === 1 ? '' : 's'} from your household` : 'Your household has nothing to fill here yet', r.filled.length ? 'good' : 'info');
  };

  const copyLink = async (): Promise<void> => {
    const url = `${location.origin}${location.pathname}#/calculators/${m.id}?${queryFromValues(m, values)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast('Link copied. It holds only these inputs.');
    } catch {
      toast('Copy is blocked in this browser', 'concern');
    }
  };

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link href="/calculators" className="inline-flex items-center gap-1 font-semibold">
          <ArrowLeft className="size-4" aria-hidden="true" /> Calculators
        </Link>
      </nav>
      <header className="relative mb-6 overflow-hidden rounded-[var(--r-lg)] border border-border bg-surface p-6 sm:p-7">
        <Motif kind={mod?.motif ?? 'square'} seed={m.id.length} className="absolute -right-6 -top-6 size-36 opacity-70" />
        <div className="relative max-w-[80%]">
          <div className="flex flex-wrap gap-2">
            <Badge>{m.module}</Badge>
            {m.tax_sensitive && <Badge tone="info">Tax year {year}</Badge>}
          </div>
          <h1 className="mt-2 text-3xl font-semibold">{m.title}</h1>
          <p className="mt-2 text-lg text-muted">{m.summary}</p>
          {m.lesson_ids.length > 0 && (
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <BookOpen className="size-4 text-primary" aria-hidden="true" />
              {m.lesson_ids
                .map((l) => lessonById.get(l))
                .filter((l) => !!l)
                .map((l) => (
                  <Link key={l.id} href={`/learn/${l.id}`} className="font-semibold">
                    {l.title}
                  </Link>
                ))}
            </p>
          )}
        </div>
      </header>

      {showStale && (
        <Callout tone="watch" title={t('stale.title')} className="mb-6">
          {t('stale.body', { year: outcome?.ok ? (outcome.effectiveYear ?? year) : year })}
        </Callout>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <section aria-labelledby="inputs-h" className="card h-fit p-5 lg:sticky lg:top-20">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 id="inputs-h" className="text-lg font-semibold">
              Your numbers
            </h2>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setValues(defaults(m));
                setFilled([]);
                setSource(null);
              }}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" /> {t('calc.reset')}
            </button>
          </div>
          {canPrefill && (
            <button type="button" className="btn btn-soft btn-sm mb-4 w-full" onClick={prefill}>
              <Users className="size-4" aria-hidden="true" /> {t('calc.prefill')}
            </button>
          )}
          {source && <p className="hint -mt-2 mb-3">{source}. Edit anything below.</p>}
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} noValidate>
            {basic.map((def) => (
              <InputField key={def.id} def={def} value={values[def.id]} onChange={(v) => setValue(def.id, v)} error={fieldError(def.id)} filled={filled.includes(def.id)} />
            ))}
            {advanced.length > 0 && (
              <div>
                <button type="button" className="btn btn-ghost btn-sm -ml-2" aria-expanded={showAdvanced} onClick={() => setShowAdvanced((v) => !v)}>
                  <ChevronDown className={`size-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} aria-hidden="true" />
                  More options ({advanced.length})
                </button>
                {showAdvanced && (
                  <div className="mt-3 flex flex-col gap-4">
                    {advanced.map((def) => (
                      <InputField key={def.id} def={def} value={values[def.id]} onChange={(v) => setValue(def.id, v)} error={fieldError(def.id)} filled={filled.includes(def.id)} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </form>
        </section>

        <section aria-labelledby="results-h" aria-live="polite" className="flex min-w-0 flex-col gap-5">
          <h2 id="results-h" className="sr-only">
            Results
          </h2>
          {!outcome ? (
            <Callout tone="info">Fix the highlighted fields to see results.</Callout>
          ) : !outcome.ok ? (
            <Callout tone={outcome.kind === 'input' ? 'watch' : 'concern'} title={outcome.kind === 'rule' ? 'A rule value is missing' : outcome.kind === 'input' ? 'Check your inputs' : 'Could not calculate'}>
              <p>{outcome.message}</p>
              {outcome.kind === 'rule' && (
                <p className="mt-2">
                  You can enter the value yourself from an official source in <Link href="/settings?section=rules">Settings, Tax rules</Link>, or choose a different tax year.
                </p>
              )}
            </Callout>
          ) : (
            <Results calc={calc} outcome={outcome} values={values} year={year} onSave={() => setSaveOpen(true)} onCompare={() => setCompareOpen(true)} onCopy={copyLink} scenarioCount={scenarios.length} />
          )}
        </section>
      </div>

      <Modal open={saveOpen} onClose={() => setSaveOpen(false)} title="Save this scenario">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = name.trim() || `Scenario ${scenarios.length + 1}`;
            update((d) => ({ ...d, scenarios: [...d.scenarios, { id: uid(), calculatorId: m.id, name: n, values: structuredClone(values), savedAt: new Date().toISOString() }] }));
            setSaveOpen(false);
            setName('');
            toast(`Saved “${n}”`);
          }}
        >
          <label className="label" htmlFor="scn-name">
            Name
          </label>
          <input id="scn-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={`Scenario ${scenarios.length + 1}`} maxLength={60} autoFocus />
          <p className="hint mt-2">Saved on this device. Compare saved scenarios side by side.</p>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" className="btn btn-ghost" onClick={() => setSaveOpen(false)}>
              {t('common.cancel')}
            </button>
            <button type="submit" className="btn btn-primary">
              {t('common.save')}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={compareOpen} onClose={() => setCompareOpen(false)} title="Compare scenarios" wide>
        <Compare calc={calc} current={values} onLoad={(v) => { setValues(v); setCompareOpen(false); setSource('Loaded a saved scenario'); }} />
      </Modal>
    </div>
  );
}

function Results({
  calc,
  outcome,
  values,
  year,
  onSave,
  onCompare,
  onCopy,
  scenarioCount,
}: {
  calc: Calculator;
  outcome: Extract<Outcome, { ok: true }>;
  values: Values;
  year: number;
  onSave: () => void;
  onCompare: () => void;
  onCopy: () => void;
  scenarioCount: number;
}): ReactElement {
  const m = calc.manifest;
  const r = outcome.result;
  const [math, setMath] = useState(false);
  const [added, setAdded] = useState(false);
  const update = useStore((s) => s.update);
  const shown = m.outputs.filter((o) => r.outputs[o.id] !== undefined && r.outputs[o.id] !== '' && o.label !== r.headline.label);

  return (
    <>
      <div className="card relative overflow-hidden p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-peach opacity-60" aria-hidden="true" />
        <p className="relative text-sm font-semibold text-muted">{r.headline.label}</p>
        <p className="num relative mt-1 font-display text-4xl font-semibold sm:text-5xl" data-testid="headline">
          {formatValue(r.headline.value, r.headline.unit)}
        </p>
        <p className="relative mt-3 max-w-2xl text-[1.02rem] leading-relaxed">{r.meaning}</p>
        <div className="relative mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              update((d) => ({ ...d, report: { ...d.report, items: [...d.report.items, toReportItem(calc, values, outcome, year)] } }));
              setAdded(true);
              toast('Added to your report');
            }}
          >
            {added ? <Check className="size-4" aria-hidden="true" /> : <FilePlus2 className="size-4" aria-hidden="true" />}
            {t('calc.addToReport')}
          </button>
          <button type="button" className="btn btn-soft btn-sm" onClick={onSave}>
            <Save className="size-4" aria-hidden="true" /> {t('calc.saveScenario')}
          </button>
          <button type="button" className="btn btn-soft btn-sm" onClick={onCompare} disabled={scenarioCount === 0} title={scenarioCount ? undefined : 'Save a scenario first'}>
            <GitCompare className="size-4" aria-hidden="true" /> {t('calc.compare')}
            {scenarioCount > 0 && ` (${scenarioCount})`}
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onCopy}>
            <Link2 className="size-4" aria-hidden="true" /> {t('calc.copyLink')}
          </button>
        </div>
      </div>

      {r.interpretations.map((x, i) => (
        <Callout key={i} tone={x.tone}>
          {x.text}
        </Callout>
      ))}

      {shown.length > 0 && (
        <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((o) => (
            <div key={o.id} className="rounded-[var(--r-md)] border border-border bg-surface p-4">
              <dt className="text-sm text-muted">{o.label}</dt>
              <dd className="num mt-1 text-xl font-semibold">{formatValue(r.outputs[o.id], o.unit, { cents: false })}</dd>
            </div>
          ))}
        </dl>
      )}

      {r.charts.map((c) => (
        <Chart key={c.id} spec={c} />
      ))}
      {r.tables.map((tb) => (
        <DataTable key={tb.id} table={tb} name={m.id} />
      ))}

      <div className="card">
        <button type="button" className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left" aria-expanded={math} onClick={() => setMath((v) => !v)}>
          <span className="flex items-center gap-2 font-semibold">
            <Sigma className="size-5 text-primary" aria-hidden="true" /> {t('calc.showMath')}
          </span>
          <ChevronDown className={`size-5 transition-transform ${math ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
        {math && (
          <div className="border-t border-border px-5 pb-5 pt-4">
            <ol className="flex flex-col gap-2">
              {r.steps.map((s, i) => (
                <li key={i} className="grid gap-1 rounded-[var(--r-sm)] bg-surface2 px-3 py-2 sm:grid-cols-[1fr_auto] sm:items-baseline">
                  <div>
                    <p className="font-medium">{s.label}</p>
                    {s.formula && <p className="font-mono text-xs text-muted">{s.formula}</p>}
                  </div>
                  <p className="num font-semibold sm:text-right">{s.unit === 'text' ? s.value : formatValue(s.value, s.unit === 'count' || s.unit === 'rate' ? 'number' : s.unit, { cents: s.unit === 'USD' })}</p>
                </li>
              ))}
            </ol>
            {outcome.rules.length > 0 && (
              <>
                <h3 className="mb-2 mt-6 font-semibold">{t('calc.rulesUsed')}</h3>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Rule values used">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-muted">
                        <th scope="col" className="py-1 pr-3 font-semibold">Rule</th>
                        <th scope="col" className="py-1 pr-3 font-semibold">Value</th>
                        <th scope="col" className="py-1 pr-3 font-semibold">Status</th>
                        <th scope="col" className="py-1 font-semibold">Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {toReportItem(calc, values, outcome, year).rules.map((rr) => (
                        <tr key={rr.key} className="border-t border-border align-top">
                          <td className="py-2 pr-3">{rr.label}</td>
                          <td className="num py-2 pr-3">{rr.value}</td>
                          <td className="py-2 pr-3">
                            <Badge tone={rr.overridden ? 'watch' : rr.status === 'official' || rr.status === 'statutory_fixed' ? 'good' : 'info'}>{STATUS_TEXT[rr.status] ?? rr.status}</Badge>
                          </td>
                          <td className="py-2 text-muted">{rr.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="hint mt-2">
                  Tax year {outcome.effectiveYear ?? year}
                  {outcome.stale ? ` (no ${year} pack; using the latest available)` : ''}. Change values in <Link href="/settings?section=rules">Settings, Tax rules</Link>.
                </p>
              </>
            )}
            <h3 className="mb-2 mt-6 font-semibold">{t('calc.assumptions')}</h3>
            <ul className="list-disc pl-5 text-sm text-muted">
              {[...m.assumptions, ...r.notes].map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="hint mt-3">How to read the result: {m.interpretation}</p>
          </div>
        )}
      </div>

      <p className="hint">
        {[...m.disclaimers, t('disclaimer.short')].join(' ')} Calculator version {m.version}.
      </p>
    </>
  );
}

function Compare({ calc, current, onLoad }: { calc: Calculator; current: Values; onLoad: (v: Values) => void }): ReactElement {
  const m = calc.manifest;
  const scenarios = useStore(useShallow((s) => s.data.scenarios.filter((x) => x.calculatorId === m.id)));
  const update = useStore((s) => s.update);
  const makeResolver = useResolverFactory();
  const cols = [{ id: 'current', name: 'Current inputs', values: current }, ...scenarios.map((s) => ({ id: s.id, name: s.name, values: s.values }))];
  const results = cols.map((c) => ({ ...c, out: run(calc, c.values, makeResolver()) }));
  const rows = [{ id: '__headline', label: 'Headline', unit: results.find((x) => x.out.ok)?.out.ok ? (results.find((x) => x.out.ok)!.out as Extract<Outcome, { ok: true }>).result.headline.unit : 'text' }, ...m.outputs];
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scenario comparison">
      <table className="num w-full text-sm">
        <thead>
          <tr>
            <th scope="col" className="py-2 pr-3 text-left">Result</th>
            {results.map((c) => (
              <th key={c.id} scope="col" className="px-3 py-2 text-right">
                {c.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((o) => (
            <tr key={o.id} className="border-t border-border">
              <th scope="row" className="py-2 pr-3 text-left font-normal text-muted">
                {o.label}
              </th>
              {results.map((c) => (
                <td key={c.id} className="px-3 py-2 text-right font-medium">
                  {c.out.ok ? formatValue(o.id === '__headline' ? c.out.result.headline.value : c.out.result.outputs[o.id], o.unit) : '—'}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-border">
            <td />
            {results.map((c) => (
              <td key={c.id} className="px-3 py-2 text-right">
                {c.id !== 'current' && (
                  <span className="inline-flex gap-1">
                    <button type="button" className="btn btn-soft btn-sm" onClick={() => onLoad(structuredClone(c.values))}>
                      Load
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm text-concern" onClick={() => update((d) => ({ ...d, scenarios: d.scenarios.filter((s) => s.id !== c.id) }))} aria-label={`Remove scenario ${c.name}`}>
                      Remove
                    </button>
                  </span>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
