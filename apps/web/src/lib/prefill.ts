import type { CalculatorManifest, InputDef, Values } from '@arthashala/calculators';
import type { Frequency, Profile } from './model.ts';

const PER_YEAR: Record<Frequency, number> = { weekly: 52, biweekly: 26, semimonthly: 24, monthly: 12, quarterly: 4, yearly: 1 };
export const monthly = (amount: number, f: Frequency): number => (amount * PER_YEAR[f]) / 12;
const round2 = (n: number): number => Math.round(n * 100) / 100;

const LIQUID = new Set(['checking', 'savings', 'cd']);
const RETIREMENT = new Set(['401k', '403b', '457', 'ira', 'roth_ira']);
const CURRENT_DEBT = new Set(['credit_card', 'bnpl']);

/** Values the household profile can supply, keyed by the manifest's `profile` field. */
export function profileValues(p: Profile, year: number): Record<string, unknown> {
  const primary = p.persons[0];
  const wages = p.persons.reduce((s, x) => s + (x.employment === 'employee' ? x.earnedIncome : 0), 0);
  const grossYear = p.income.filter((i) => i.basis === 'gross').reduce((s, i) => s + monthly(i.amount, i.frequency) * 12, 0);
  const netMonth = p.income.filter((i) => i.basis === 'net').reduce((s, i) => s + monthly(i.amount, i.frequency), 0);
  const essential = p.expenses.filter((e) => e.essential).reduce((s, e) => s + monthly(e.amount, e.frequency), 0);
  const liquid = p.accounts.filter((a) => LIQUID.has(a.type)).reduce((s, a) => s + a.balance, 0);
  const retirement = p.accounts.filter((a) => RETIREMENT.has(a.type)).reduce((s, a) => s + a.balance, 0);
  const totalAssets = p.accounts.reduce((s, a) => s + a.balance, 0) + p.assets.reduce((s, a) => s + a.value, 0);
  const totalDebt = p.debts.reduce((s, d) => s + d.balance, 0);
  const annualIncome = grossYear || p.persons.reduce((s, x) => s + x.earnedIncome, 0);
  const out: Record<string, unknown> = {
    filing_status: p.filingStatus,
    state_rate: p.stateRate,
    wages: wages || undefined,
    annual_income: annualIncome || undefined,
    gross_monthly_income: annualIncome ? round2(annualIncome / 12) : undefined,
    take_home: netMonth ? round2(netMonth) : undefined,
    monthly_expenses: essential ? round2(essential) : undefined,
    liquid_assets: liquid || undefined,
    retirement_savings: retirement || undefined,
    net_worth: totalAssets || totalDebt ? totalAssets - totalDebt : undefined,
    current_liabilities: p.debts.filter((d) => CURRENT_DEBT.has(d.type)).reduce((s, d) => s + d.balance, 0) || undefined,
    birth_year: primary?.birthYear,
    current_age: primary ? year - primary.birthYear : undefined,
    children: p.dependents.filter((k) => year - k.birthYear < 17).length,
  };
  if (p.debts.length) {
    out.debts = p.debts.map((d) => ({ name: d.label, balance: d.balance, rate: d.rate, min_payment: d.payment }));
  }
  if (p.accounts.length || p.assets.length) {
    out.assets = [
      ...p.accounts.map((a) => ({ name: a.label, kind: LIQUID.has(a.type) ? 'liquid' : RETIREMENT.has(a.type) || a.type === 'hsa' ? 'retirement' : 'invested', value: a.balance })),
      ...p.assets.map((a) => ({ name: a.label, kind: a.type === 'rental' || a.type === 'business' ? 'invested' : 'use', value: a.value })),
    ];
  }
  if (p.debts.length) {
    out.liabilities = p.debts.map((d) => ({ name: d.label, kind: CURRENT_DEBT.has(d.type) ? 'current' : 'long_term', balance: d.balance }));
  }
  if (p.income.length) {
    out.income = p.income.map((i) => ({ name: i.source, monthly: round2(monthly(i.amount, i.frequency)) }));
  }
  if (p.expenses.length) {
    out.expenses = p.expenses.map((e) => ({ name: e.category, monthly: round2(monthly(e.amount, e.frequency)), kind: e.kind }));
  }
  if (p.snapshots.length) {
    out.snapshots = p.snapshots.map((s) => ({ date: s.date.slice(0, 10), net_worth: s.netWorth }));
  }
  return out;
}

/** Fill inputs that declare a profile field. Returns the ids that were filled. */
export function applyProfile(manifest: CalculatorManifest, values: Values, p: Profile, year: number): { values: Values; filled: string[] } {
  const pv = profileValues(p, year);
  const next = { ...values };
  const filled: string[] = [];
  for (const input of manifest.inputs) {
    if (!input.profile) continue;
    const v = pv[input.profile];
    if (v === undefined || v === null) continue;
    if (input.type === 'list') {
      const fields = input.fields ?? [];
      next[input.id] = (v as Values[]).map((row) => {
        const r: Values = {};
        for (const f of fields) r[f.id] = row[f.id] ?? structuredClone(f.default);
        return r;
      });
    } else next[input.id] = v;
    filled.push(input.id);
  }
  return { values: next, filled };
}

function coerce(def: InputDef | undefined, raw: string): unknown {
  if (!def) return raw;
  switch (def.type) {
    case 'boolean':
      return raw === 'true' || raw === '1';
    case 'select':
      return raw;
    default: {
      const n = Number(raw);
      return Number.isFinite(n) ? n : raw;
    }
  }
}

/**
 * Read calculator inputs from a link such as `?rate=6&debts[0].balance=4200&debts[0].rate=24`.
 * Unknown parameters are ignored so a link can never inject other state.
 */
export function valuesFromQuery(manifest: CalculatorManifest, search: string): Values {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const byId = new Map(manifest.inputs.map((i) => [i.id, i]));
  const out: Values = {};
  const lists = new Map<string, Map<number, Values>>();
  for (const [k, raw] of params) {
    const m = /^([a-z0-9_]+)\[(\d{1,3})\]\.([a-z0-9_]+)$/.exec(k);
    if (m) {
      const [, id, idx, field] = m as unknown as [string, string, string, string];
      const def = byId.get(id);
      if (def?.type !== 'list') continue;
      const fdef = def.fields?.find((f) => f.id === field);
      if (!fdef) continue;
      const rows = lists.get(id) ?? new Map<number, Values>();
      const row = rows.get(Number(idx)) ?? {};
      row[field] = coerce(fdef, raw);
      rows.set(Number(idx), row);
      lists.set(id, rows);
      continue;
    }
    const def = byId.get(k);
    if (def && def.type !== 'list') out[k] = coerce(def, raw);
  }
  for (const [id, rows] of lists) {
    const def = byId.get(id)!;
    out[id] = [...rows.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([, r]) => {
        const full: Values = {};
        for (const f of def.fields ?? []) full[f.id] = r[f.id] ?? structuredClone(f.default);
        return full;
      });
  }
  return out;
}

/** Build a shareable link holding only calculator inputs, never household data unless the user typed it. */
export function queryFromValues(manifest: CalculatorManifest, values: Values): string {
  const params = new URLSearchParams();
  for (const input of manifest.inputs) {
    const v = values[input.id];
    if (input.type === 'list' && Array.isArray(v)) {
      v.forEach((row: Values, i) => {
        for (const f of input.fields ?? []) if (row[f.id] !== undefined && row[f.id] !== '') params.set(`${input.id}[${i}].${f.id}`, String(row[f.id]));
      });
    } else if (v !== undefined && v !== null && v !== '') params.set(input.id, String(v));
  }
  return params.toString().replaceAll('%5B', '[').replaceAll('%5D', ']');
}
