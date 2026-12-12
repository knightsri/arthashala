import { calculatorMap } from '@arthashala/calculators';
import { ArrowLeft, Copy, GraduationCap, Link2 } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link } from 'wouter';
import { Motif } from '../components/Geometry.tsx';
import { Callout, PageHeader, Stat } from '../components/ui.tsx';
import { caseById, teachingCases } from '../lib/content.ts';
import { money } from '../lib/format.ts';
import { go } from '../lib/hash.ts';
import { type Profile, uid } from '../lib/model.ts';
import { monthly } from '../lib/prefill.ts';
import { useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';
import { NotFound } from './NotFound.tsx';

const CASE_CALCS = ['picture.statements.net_worth', 'picture.statements.cash_flow', 'picture.ratios.dashboard', 'budget.reserve.emergency_fund', 'debt.payoff.planner', 'tax.federal.estimator', 'retirement.needs.savings_gap', 'retirement.accounts.limit_checker'];

function summary(p: Profile): { nw: number; income: number; spend: number; debt: number } {
  const assets = p.accounts.reduce((s, a) => s + a.balance, 0) + p.assets.reduce((s, a) => s + a.value, 0);
  const debt = p.debts.reduce((s, d) => s + d.balance, 0);
  return {
    nw: assets - debt,
    debt,
    income: p.income.filter((i) => i.basis === 'gross').reduce((s, i) => s + monthly(i.amount, i.frequency), 0),
    spend: p.expenses.reduce((s, e) => s + monthly(e.amount, e.frequency), 0),
  };
}

export function Teaching({ caseId }: { caseId?: string }): ReactElement {
  const update = useStore((s) => s.update);
  if (caseId) {
    const c = caseById.get(caseId);
    if (!c) return <NotFound />;
    const s = summary(c);
    const practice = (): void => {
      const { meta: _meta, ...rest } = c;
      const copy: Profile = { ...structuredClone(rest), id: uid(), kind: 'scenario', name: `${c.meta.title} (practice copy)`, updatedAt: new Date().toISOString() };
      update((d) => ({ ...d, profiles: [...d.profiles, copy], activeProfileId: copy.id }));
      toast('Practice copy created and made active');
      go('/household');
    };
    return (
      <>
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link href="/teaching" className="inline-flex items-center gap-1 font-semibold">
            <ArrowLeft className="size-4" aria-hidden="true" /> Teaching
          </Link>
        </nav>
        <PageHeader eyebrow={`Case · ${c.meta.lifeStage}`} title={c.meta.title} lead={c.meta.summary} actions={<button type="button" className="btn btn-primary" onClick={practice}><Copy className="size-4" aria-hidden="true" /> Practice on a copy</button>} />
        <Callout tone="info" className="mb-6">
          This household is fictional. The case itself is read-only; a practice copy lets learners change anything.
        </Callout>
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Net worth" value={money(s.nw)} />
          <Stat label="Gross income per month" value={money(s.income)} />
          <Stat label="Expenses per month" value={money(s.spend)} />
          <Stat label="Total debt" value={money(s.debt)} />
        </div>
        <h2 className="mb-3 text-xl font-semibold">Open a calculator with this case</h2>
        <ul className="mb-8 grid gap-3 sm:grid-cols-2">
          {CASE_CALCS.map((id) => calculatorMap.get(id))
            .filter((x) => !!x)
            .map((calc) => (
              <li key={calc.manifest.id} className="card flex items-center justify-between gap-3 p-4">
                <Link href={`/calculators/${calc.manifest.id}?case=${c.id}`} className="font-semibold">
                  {calc.manifest.title}
                </Link>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  aria-label={`Copy classroom link for ${calc.manifest.title}`}
                  onClick={() => void navigator.clipboard.writeText(`${location.origin}${location.pathname}#/calculators/${calc.manifest.id}?case=${c.id}`).then(() => toast('Classroom link copied'))}
                >
                  <Link2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
        </ul>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-5">
            <h3 className="mb-2 font-semibold">People</h3>
            <ul className="text-sm">
              {c.persons.map((p) => (
                <li key={p.id}>
                  {p.label}, born {p.birthYear}, {p.employment.replace('_', '-')} · earns {money(p.earnedIncome)} a year
                </li>
              ))}
              {c.dependents.map((k) => (
                <li key={k.id}>
                  {k.label}, born {k.birthYear}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5">
            <h3 className="mb-2 font-semibold">Debts</h3>
            <ul className="text-sm">
              {c.debts.length === 0 && <li className="text-muted">None</li>}
              {c.debts.map((d) => (
                <li key={d.id}>
                  {d.label}: {money(d.balance)} at {d.rate}% · {money(d.payment)} a month
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <PageHeader eyebrow="Teaching mode" title="Practice households" lead="Five fictional cases for classrooms and self-study. Share a link that opens any calculator with a case loaded; links never carry anyone's real data." art={<GraduationCap className="size-20 text-primary" />} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {teachingCases.map((c, i) => {
          const s = summary(c);
          return (
            <Link key={c.id} href={`/teaching/${c.id}`} className="card group relative overflow-hidden p-5 text-ink no-underline hover:shadow-lg">
              <Motif kind={(['circle', 'petal', 'square', 'triangle', 'spiral'] as const)[i % 5]!} seed={i} className="absolute -right-5 -top-5 size-24 opacity-70" />
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent">{c.meta.lifeStage}</p>
              <h2 className="mt-1 max-w-[75%] text-xl font-semibold">{c.meta.title}</h2>
              <p className="mt-2 text-sm text-muted">{c.meta.summary}</p>
              <p className="num mt-3 text-sm">
                Net worth <strong>{money(s.nw)}</strong> · Debt <strong>{money(s.debt)}</strong>
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
