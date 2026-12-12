import { FILING_STATUS_OPTIONS } from '@arthashala/calculators';
import { Camera, Copy, Plus, Star, X } from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { Link } from 'wouter';
import { Chart } from '../components/Chart.tsx';
import { NumberInput } from '../components/Fields.tsx';
import { HeroArt } from '../components/Geometry.tsx';
import { Callout, EmptyState, Modal, PageHeader, Section, Stat, Tabs } from '../components/ui.tsx';
import { dateLabel, money } from '../lib/format.ts';
import { type Account, type Asset, type Debt, type Dependent, type Expense, type Goal, type IncomeStream, type Person, type Profile, type Snapshot, blankProfile, uid } from '../lib/model.ts';
import { monthly } from '../lib/prefill.ts';
import { updateProfile, useActiveProfile, useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';

type FieldType = 'text' | 'money' | 'percent' | 'number' | 'year' | 'select' | 'bool' | 'date';
interface Field<T> {
  key: keyof T & string;
  label: string;
  type: FieldType;
  options?: { value: string; label: string }[];
  wide?: boolean;
}

const FREQ = ['weekly', 'biweekly', 'semimonthly', 'monthly', 'quarterly', 'yearly'].map((v) => ({ value: v, label: v[0]!.toUpperCase() + v.slice(1) }));
const opts = (pairs: [string, string][]): { value: string; label: string }[] => pairs.map(([value, label]) => ({ value, label }));

function RecordList<T extends { id: string }>({ title, items, fields, make, onChange, description }: { title: string; items: T[]; fields: Field<T>[]; make: () => T; onChange: (items: T[]) => void; description?: string }): ReactElement {
  const set = (i: number, k: keyof T, v: unknown): void => onChange(items.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <Section title={title} description={description}>
      <div className="flex flex-col gap-2">
        {items.length === 0 && <p className="hint">Nothing added yet.</p>}
        {items.map((item, i) => (
          <div key={item.id} className="flex flex-wrap items-end gap-2 rounded-[var(--r-sm)] bg-surface2 p-3">
            {fields.map((f) => {
              const v = item[f.key] as unknown;
              const label = `${f.label}, ${title} ${i + 1}`;
              return (
                <div key={f.key} className={`min-w-0 ${f.wide ? 'min-w-40 flex-[2]' : f.type === 'bool' ? '' : 'min-w-28 flex-1'}`}>
                  <span className="hint mb-1 block" aria-hidden="true">
                    {f.label}
                  </span>
                  {f.type === 'text' || f.type === 'date' ? (
                    <input className="field min-h-9 py-1" type={f.type === 'date' ? 'date' : 'text'} value={String(v ?? '')} onChange={(e) => set(i, f.key, e.target.value)} aria-label={label} maxLength={80} />
                  ) : f.type === 'select' ? (
                    <select className="field min-h-9 py-1" value={String(v ?? '')} onChange={(e) => set(i, f.key, e.target.value)} aria-label={label}>
                      {f.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  ) : f.type === 'bool' ? (
                    <input type="checkbox" className="m-2 size-5 accent-[var(--c-primary)]" checked={v === true} onChange={(e) => set(i, f.key, e.target.checked)} aria-label={label} />
                  ) : (
                    <NumberInput type={f.type === 'year' ? 'year' : f.type} value={v} onChange={(n) => set(i, f.key, n === '' ? 0 : n)} label={label} compact />
                  )}
                </div>
              );
            })}
            <button type="button" className="btn btn-ghost btn-sm !px-2 text-concern" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label={`Remove ${title} ${i + 1}`}>
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-soft btn-sm mt-3" onClick={() => onChange([...items, make()])}>
        <Plus className="size-4" aria-hidden="true" /> Add
      </button>
    </Section>
  );
}

type Tab = 'basics' | 'cash' | 'own' | 'owe' | 'goals' | 'assumptions' | 'snapshots' | 'scenarios';

function totals(p: Profile): Omit<Snapshot, 'id' | 'date' | 'notes'> & { income: number; spend: number } {
  const totalAssets = p.accounts.reduce((s, a) => s + a.balance, 0) + p.assets.reduce((s, a) => s + a.value, 0);
  const totalLiabilities = p.debts.reduce((s, d) => s + d.balance, 0);
  const income = p.income.reduce((s, i) => s + monthly(i.amount, i.frequency), 0);
  const spend = p.expenses.reduce((s, e) => s + monthly(e.amount, e.frequency), 0);
  const liquid = p.accounts.filter((a) => ['checking', 'savings', 'cd'].includes(a.type)).reduce((s, a) => s + a.balance, 0);
  const essential = p.expenses.filter((e) => e.essential).reduce((s, e) => s + monthly(e.amount, e.frequency), 0);
  const debtPay = p.debts.reduce((s, d) => s + d.payment, 0);
  const gross = p.income.filter((i) => i.basis === 'gross').reduce((s, i) => s + monthly(i.amount, i.frequency), 0);
  return {
    netWorth: totalAssets - totalLiabilities,
    totalAssets,
    totalLiabilities,
    income,
    spend,
    ratios: {
      emergency_months: essential ? Math.round((liquid / essential) * 10) / 10 : null,
      debt_to_income: gross ? Math.round((debtPay / gross) * 1000) / 10 : null,
      debt_to_assets: totalAssets ? Math.round((totalLiabilities / totalAssets) * 1000) / 10 : null,
    },
  };
}

export function Household(): ReactElement {
  const profile = useActiveProfile();
  const profiles = useStore((s) => s.data.profiles);
  const update = useStore((s) => s.update);
  const [tab, setTab] = useState<Tab>('basics');

  if (!profile) {
    return (
      <>
        <PageHeader eyebrow="Household" title="Your household profile" />
        <EmptyState
          title="Set up your household once, use it everywhere"
          art={<HeroArt />}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const p = blankProfile();
                  update((d) => ({ ...d, profiles: [...d.profiles, p], activeProfileId: p.id }));
                }}
              >
                <Plus className="size-4" aria-hidden="true" /> Create my household
              </button>
              <Link href="/teaching" className="btn btn-soft no-underline">
                Explore a sample case first
              </Link>
            </div>
          }
        >
          Calculators can fill themselves from your profile. Use labels like “Me” and “Checking”; never enter account numbers or Social Security numbers. Everything stays on this device.
        </EmptyState>
        {profiles.length > 0 && <ProfileSwitcher />}
      </>
    );
  }

  const p = profile;
  const set = <K extends keyof Profile>(k: K, v: Profile[K]): void => updateProfile(p.id, (x) => ({ ...x, [k]: v }));
  const tt = totals(p);

  return (
    <>
      <PageHeader
        eyebrow={p.kind === 'scenario' ? 'Scenario' : 'Household'}
        title={p.name}
        lead="Labels only. Do not enter account numbers, Social Security numbers or addresses."
        actions={<ProfileActions profile={p} />}
      />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Net worth" value={money(tt.netWorth)} tone={tt.netWorth < 0 ? 'concern' : undefined} />
        <Stat label="Monthly money in" value={money(tt.income)} />
        <Stat label="Monthly spending" value={money(tt.spend)} />
        <Stat label="Emergency fund" value={tt.ratios.emergency_months === null ? '—' : `${tt.ratios.emergency_months} months`} hint="Cash ÷ essential monthly expenses" />
      </div>
      <div className="mb-6">
        <Tabs
          label="Household sections"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'basics', label: 'Basics' },
            { id: 'cash', label: 'Income & spending' },
            { id: 'own', label: 'What you own' },
            { id: 'owe', label: 'What you owe' },
            { id: 'goals', label: 'Goals' },
            { id: 'assumptions', label: 'Assumptions' },
            { id: 'snapshots', label: 'Snapshots' },
            { id: 'scenarios', label: 'Scenarios' },
          ]}
        />
      </div>

      <div className="flex flex-col gap-5" role="tabpanel">
        {tab === 'basics' && (
          <>
            <Section title="Tax basics">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="label" htmlFor="hh-name">
                    Profile name
                  </label>
                  <input id="hh-name" className="field" value={p.name} onChange={(e) => set('name', e.target.value)} maxLength={60} />
                </div>
                <div>
                  <label className="label" htmlFor="hh-fs">
                    Filing status
                  </label>
                  <select id="hh-fs" className="field" value={p.filingStatus} onChange={(e) => set('filingStatus', e.target.value as Profile['filingStatus'])}>
                    {FILING_STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="hh-state">
                    State (two letters)
                  </label>
                  <input id="hh-state" className="field uppercase" value={p.stateCode} onChange={(e) => set('stateCode', e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2))} />
                </div>
                <div>
                  <label className="label" htmlFor="hh-sr">
                    State effective tax rate
                  </label>
                  <NumberInput id="hh-sr" type="percent" value={p.stateRate} onChange={(v) => set('stateRate', v === '' ? 0 : v)} />
                </div>
              </div>
              <p className="hint mt-3">State tax is a single estimated rate in this version. State rule packs are planned.</p>
            </Section>
            <RecordList<Person>
              title="People"
              items={p.persons}
              onChange={(v) => set('persons', v)}
              make={() => ({ id: uid(), label: 'Partner', birthYear: 1990, employment: 'employee', earnedIncome: 0, coveredByPlan: false })}
              fields={[
                { key: 'label', label: 'Label', type: 'text', wide: true },
                { key: 'birthYear', label: 'Birth year', type: 'year' },
                { key: 'employment', label: 'Work', type: 'select', options: opts([['employee', 'Employee'], ['self_employed', 'Self-employed'], ['gig', 'Gig work'], ['retired', 'Retired'], ['not_working', 'Not working'], ['student', 'Student']]) },
                { key: 'earnedIncome', label: 'Yearly earned income', type: 'money' },
                { key: 'coveredByPlan', label: 'Workplace plan', type: 'bool' },
              ]}
            />
            <RecordList<Dependent>
              title="Dependents"
              items={p.dependents}
              onChange={(v) => set('dependents', v)}
              make={() => ({ id: uid(), label: `Child ${p.dependents.length + 1}`, birthYear: new Date().getFullYear() - 5, student: false, disability: false })}
              fields={[
                { key: 'label', label: 'Label', type: 'text', wide: true },
                { key: 'birthYear', label: 'Birth year', type: 'year' },
                { key: 'student', label: 'Student', type: 'bool' },
                { key: 'disability', label: 'Disability', type: 'bool' },
              ]}
            />
          </>
        )}
        {tab === 'cash' && (
          <>
            <RecordList<IncomeStream>
              title="Income"
              description="Enter each paycheck or source as you receive it. Mark take-home pay as net."
              items={p.income}
              onChange={(v) => set('income', v)}
              make={() => ({ id: uid(), source: 'Paycheck', amount: 0, frequency: 'biweekly', basis: 'net' })}
              fields={[
                { key: 'source', label: 'Source', type: 'text', wide: true },
                { key: 'amount', label: 'Amount', type: 'money' },
                { key: 'frequency', label: 'How often', type: 'select', options: FREQ },
                { key: 'basis', label: 'Basis', type: 'select', options: opts([['gross', 'Before tax (gross)'], ['net', 'Take-home (net)']]) },
              ]}
            />
            <RecordList<Expense>
              title="Expenses"
              description="Essential expenses size your emergency fund."
              items={p.expenses}
              onChange={(v) => set('expenses', v)}
              make={() => ({ id: uid(), category: 'Groceries', amount: 0, frequency: 'monthly', kind: 'variable', essential: true })}
              fields={[
                { key: 'category', label: 'Category', type: 'text', wide: true },
                { key: 'amount', label: 'Amount', type: 'money' },
                { key: 'frequency', label: 'How often', type: 'select', options: FREQ },
                { key: 'kind', label: 'Type', type: 'select', options: opts([['fixed', 'Fixed'], ['variable', 'Variable']]) },
                { key: 'essential', label: 'Essential', type: 'bool' },
              ]}
            />
            <p className="hint">
              Have a bank export? <Link href="/calculators/budget.import.bank_csv">Import a CSV</Link> to see spending by category.
            </p>
          </>
        )}
        {tab === 'own' && (
          <>
            <RecordList<Account>
              title="Accounts"
              items={p.accounts}
              onChange={(v) => set('accounts', v)}
              make={() => ({ id: uid(), type: 'savings', label: 'Savings', owner: p.persons[0]?.id ?? '', balance: 0 })}
              fields={[
                { key: 'label', label: 'Label', type: 'text', wide: true },
                { key: 'type', label: 'Type', type: 'select', options: opts([['checking', 'Checking'], ['savings', 'Savings'], ['cd', 'CD'], ['brokerage', 'Brokerage'], ['401k', '401(k)'], ['403b', '403(b)'], ['457', '457(b)'], ['ira', 'Traditional IRA'], ['roth_ira', 'Roth IRA'], ['hsa', 'HSA'], ['529', '529 plan'], ['able', 'ABLE account'], ['crypto', 'Crypto'], ['other', 'Other']]) },
                { key: 'owner', label: 'Owner', type: 'select', options: p.persons.map((x) => ({ value: x.id, label: x.label })) },
                { key: 'balance', label: 'Balance', type: 'money' },
                { key: 'contributionRate', label: 'Contribution %', type: 'percent' },
              ]}
            />
            <RecordList<Asset>
              title="Other assets"
              items={p.assets}
              onChange={(v) => set('assets', v)}
              make={() => ({ id: uid(), type: 'vehicle', label: 'Car', value: 0 })}
              fields={[
                { key: 'label', label: 'Label', type: 'text', wide: true },
                { key: 'type', label: 'Type', type: 'select', options: opts([['home', 'Home'], ['vehicle', 'Vehicle'], ['rental', 'Rental property'], ['business', 'Business'], ['collectible', 'Collectible'], ['other', 'Other']]) },
                { key: 'value', label: 'Value', type: 'money' },
              ]}
            />
          </>
        )}
        {tab === 'owe' && (
          <RecordList<Debt>
            title="Debts"
            items={p.debts}
            onChange={(v) => set('debts', v)}
            make={() => ({ id: uid(), type: 'credit_card', label: 'Credit card', balance: 0, rate: 0, payment: 0 })}
            fields={[
              { key: 'label', label: 'Label', type: 'text', wide: true },
              { key: 'type', label: 'Type', type: 'select', options: opts([['mortgage', 'Mortgage'], ['heloc', 'HELOC'], ['auto', 'Auto loan'], ['student_federal', 'Federal student loan'], ['student_private', 'Private student loan'], ['credit_card', 'Credit card'], ['bnpl', 'Buy now, pay later'], ['personal', 'Personal loan'], ['other', 'Other']]) },
              { key: 'balance', label: 'Balance', type: 'money' },
              { key: 'rate', label: 'APR', type: 'percent' },
              { key: 'payment', label: 'Monthly payment', type: 'money' },
            ]}
          />
        )}
        {tab === 'goals' && (
          <RecordList<Goal>
            title="Goals"
            items={p.goals}
            onChange={(v) => set('goals', v)}
            make={() => ({ id: uid(), name: 'New goal', target: 0, date: `${new Date().getFullYear() + 2}-12-31`, priority: 2 })}
            fields={[
              { key: 'name', label: 'Goal', type: 'text', wide: true },
              { key: 'target', label: 'Target', type: 'money' },
              { key: 'date', label: 'By', type: 'date' },
              { key: 'priority', label: 'Priority (1 high)', type: 'number' },
            ]}
          />
        )}
        {tab === 'assumptions' && (
          <Section title="Planning assumptions" description="Used by retirement and growth calculators. These are your assumptions, not predictions.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {(
                [
                  ['inflation', 'Inflation', 'percent'],
                  ['returnPre', 'Return before retirement', 'percent'],
                  ['returnPost', 'Return in retirement', 'percent'],
                  ['wageGrowth', 'Wage growth', 'percent'],
                  ['lifeExpectancy', 'Plan to age', 'integer'],
                ] as const
              ).map(([k, label, type]) => (
                <div key={k}>
                  <label className="label" htmlFor={`as-${k}`}>
                    {label}
                  </label>
                  <NumberInput id={`as-${k}`} type={type} value={p.assumptions[k]} onChange={(v) => set('assumptions', { ...p.assumptions, [k]: v === '' ? 0 : v })} />
                </div>
              ))}
            </div>
          </Section>
        )}
        {tab === 'snapshots' && <Snapshots profile={p} />}
        {tab === 'scenarios' && <ProfileSwitcher />}
      </div>
    </>
  );
}

function Snapshots({ profile: p }: { profile: Profile }): ReactElement {
  const take = (): void => {
    const t = totals(p);
    const snap: Snapshot = { id: uid(), date: new Date().toISOString(), netWorth: t.netWorth, totalAssets: t.totalAssets, totalLiabilities: t.totalLiabilities, ratios: t.ratios };
    updateProfile(p.id, (x) => ({ ...x, snapshots: [...x.snapshots, snap] }));
    toast('Snapshot saved');
  };
  const sorted = [...p.snapshots].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <Section
      title="Snapshots over time"
      description="Save your totals every month or quarter to see progress."
      actions={
        <button type="button" className="btn btn-primary btn-sm" onClick={take}>
          <Camera className="size-4" aria-hidden="true" /> Take snapshot now
        </button>
      }
    >
      {sorted.length >= 2 && (
        <div className="mb-4">
          <Chart
            spec={{
              id: 'nw',
              kind: 'line',
              title: 'Net worth over time',
              xLabel: 'Snapshot',
              yUnit: 'USD',
              xLabels: sorted.map((s) => dateLabel(s.date)),
              series: [{ name: 'Net worth', points: sorted.map((s, i) => [i, s.netWorth]) }],
              summary: `From ${money(sorted[0]!.netWorth)} to ${money(sorted[sorted.length - 1]!.netWorth)} across ${sorted.length} snapshots.`,
            }}
          />
        </div>
      )}
      {sorted.length === 0 ? (
        <p className="hint">No snapshots yet.</p>
      ) : (
        <table className="num w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th scope="col" className="py-1">Date</th>
              <th scope="col" className="py-1 text-right">Assets</th>
              <th scope="col" className="py-1 text-right">Liabilities</th>
              <th scope="col" className="py-1 text-right">Net worth</th>
              <th scope="col" className="py-1">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {[...sorted].reverse().map((s) => (
              <tr key={s.id} className="border-t border-border">
                <td className="py-2">{dateLabel(s.date)}</td>
                <td className="py-2 text-right">{money(s.totalAssets)}</td>
                <td className="py-2 text-right">{money(s.totalLiabilities)}</td>
                <td className="py-2 text-right font-semibold">{money(s.netWorth)}</td>
                <td className="py-2 text-right">
                  <button type="button" className="btn btn-ghost btn-sm !px-2 text-concern" aria-label={`Remove snapshot from ${dateLabel(s.date)}`} onClick={() => updateProfile(p.id, (x) => ({ ...x, snapshots: x.snapshots.filter((y) => y.id !== s.id) }))}>
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Section>
  );
}

function ProfileActions({ profile }: { profile: Profile }): ReactElement {
  const update = useStore((s) => s.update);
  return (
    <button
      type="button"
      className="btn btn-soft"
      onClick={() => {
        const copy: Profile = { ...structuredClone(profile), id: uid(), kind: 'scenario', baseId: profile.id, name: `${profile.name} — what if`, snapshots: [], updatedAt: new Date().toISOString() };
        update((d) => ({ ...d, profiles: [...d.profiles, copy], activeProfileId: copy.id }));
        toast('Scenario created. Changes here do not touch the original.');
      }}
    >
      <Copy className="size-4" aria-hidden="true" /> Make a what-if scenario
    </button>
  );
}

function ProfileSwitcher(): ReactElement {
  const profiles = useStore((s) => s.data.profiles);
  const active = useStore((s) => s.data.activeProfileId);
  const update = useStore((s) => s.update);
  const [confirm, setConfirm] = useState<Profile | null>(null);
  return (
    <Section title="Households and scenarios" description="Scenarios are copies you can change freely. The active one fills calculators.">
      <ul className="flex flex-col gap-2">
        {profiles.map((p) => (
          <li key={p.id} className={`flex flex-wrap items-center gap-3 rounded-[var(--r-sm)] border p-3 ${p.id === active ? 'border-primary bg-primary-soft' : 'border-border'}`}>
            <span className="flex-1">
              <span className="font-semibold">{p.name}</span> <span className="chip ml-1">{p.kind === 'scenario' ? 'Scenario' : 'Household'}</span>
              <span className="hint block">Updated {dateLabel(p.updatedAt)}</span>
            </span>
            {p.id === active ? (
              <span className="chip tone-good">
                <Star className="size-3" aria-hidden="true" /> Active
              </span>
            ) : (
              <button type="button" className="btn btn-soft btn-sm" onClick={() => update((d) => ({ ...d, activeProfileId: p.id }), { countsAsChange: false })}>
                Make active
              </button>
            )}
            <button type="button" className="btn btn-ghost btn-sm text-concern" onClick={() => setConfirm(p)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="btn btn-soft btn-sm mt-3"
        onClick={() => {
          const p = blankProfile(`Household ${profiles.length + 1}`);
          update((d) => ({ ...d, profiles: [...d.profiles, p], activeProfileId: p.id }));
        }}
      >
        <Plus className="size-4" aria-hidden="true" /> New blank household
      </button>
      <Modal open={!!confirm} onClose={() => setConfirm(null)} title="Remove this profile?">
        <p>
          “{confirm?.name}” and its snapshots will be removed from this device. This cannot be undone unless you have an export.
        </p>
        <Callout tone="watch" className="mt-3">
          Export a backup first if you might want it later.
        </Callout>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => setConfirm(null)}>
            Keep it
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              const id = confirm!.id;
              update((d) => {
                const rest = d.profiles.filter((x) => x.id !== id);
                return { ...d, profiles: rest, activeProfileId: d.activeProfileId === id ? (rest[0]?.id ?? null) : d.activeProfileId };
              });
              setConfirm(null);
            }}
          >
            Remove
          </button>
        </div>
      </Modal>
    </Section>
  );
}
