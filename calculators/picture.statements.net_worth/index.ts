import { Trace, ZERO, cents, d, sum } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

const ASSET_KINDS = [
  { value: 'liquid', label: 'Cash and near-cash' },
  { value: 'invested', label: 'Invested (taxable)' },
  { value: 'retirement', label: 'Retirement accounts' },
  { value: 'use', label: 'Use assets (home, car)' },
];
const DEBT_KINDS = [
  { value: 'current', label: 'Due within a year' },
  { value: 'long_term', label: 'Long-term' },
];

export const calculator: Calculator = {
  manifest: {
    id: 'picture.statements.net_worth',
    title: 'Net worth statement',
    summary: 'A personal balance sheet: what you own, what you owe, and the difference.',
    track: 'B',
    module: 'B1',
    lesson_ids: ['b1-personal-balance-sheet'],
    inputs: [
      {
        id: 'assets', label: 'Assets', type: 'list', profile: 'assets',
        default: [
          { name: 'Checking', kind: 'liquid', value: 4200 },
          { name: 'Savings', kind: 'liquid', value: 9000 },
          { name: '401(k)', kind: 'retirement', value: 38000 },
          { name: 'Car', kind: 'use', value: 14000 },
        ],
        fields: [
          { id: 'name', label: 'Name', type: 'select', default: '' },
          { id: 'kind', label: 'Type', type: 'select', default: 'liquid', options: ASSET_KINDS },
          { id: 'value', label: 'Value', type: 'money', default: 0, min: 0 },
        ],
      },
      {
        id: 'liabilities', label: 'Liabilities', type: 'list', profile: 'liabilities',
        default: [
          { name: 'Credit card', kind: 'current', balance: 2100 },
          { name: 'Car loan', kind: 'long_term', balance: 9500 },
          { name: 'Student loan', kind: 'long_term', balance: 22000 },
        ],
        fields: [
          { id: 'name', label: 'Name', type: 'select', default: '' },
          { id: 'kind', label: 'Type', type: 'select', default: 'long_term', options: DEBT_KINDS },
          { id: 'balance', label: 'Balance', type: 'money', default: 0, min: 0 },
        ],
      },
    ],
    outputs: [
      { id: 'net_worth', label: 'Net worth', unit: 'USD' },
      { id: 'total_assets', label: 'Total assets', unit: 'USD' },
      { id: 'total_liabilities', label: 'Total liabilities', unit: 'USD' },
      { id: 'liquid', label: 'Liquid assets', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Assets are listed at what they would sell for today, not what you paid.'],
    interpretation: 'Net worth is a snapshot; the trend over time matters more than one number.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const assets = read.list(v, 'assets');
    const debts = read.list(v, 'liabilities');
    const byKind = (rows: typeof assets, field: string) => {
      const out: Record<string, ReturnType<typeof d>> = {};
      for (const r of rows) out[String(r.kind ?? 'other')] = (out[String(r.kind ?? 'other')] ?? ZERO).plus(d(r[field] as number));
      return out;
    };
    const a = byKind(assets, 'value');
    const l = byKind(debts, 'balance');
    const totalA = sum(assets.map((r) => d(r.value as number)));
    const totalL = sum(debts.map((r) => d(r.balance as number)));
    const nw = totalA.minus(totalL);
    for (const k of ASSET_KINDS) if (a[k.value]) t.add(k.label, a[k.value]!);
    t.add('Total assets', totalA, 'USD', 'sum of all assets');
    t.add('Total liabilities', totalL, 'USD', 'sum of all balances owed');
    t.add('Net worth', nw, 'USD', 'assets − liabilities');
    return result(t, {
      headline: { label: 'Net worth', value: s(cents(nw)), unit: 'USD' },
      meaning: nw.gte(0)
        ? 'If you sold everything and paid every debt today, this is roughly what would be left.'
        : 'You owe more than you own right now. That is common early in a career or after a big loan, and the trend is what to watch.',
      outputs: { net_worth: s(nw), total_assets: s(totalA), total_liabilities: s(totalL), liquid: s(a.liquid ?? ZERO) },
      charts: [{
        id: 'mix', kind: 'bar', title: 'What you own and owe', xLabel: 'Category', yUnit: 'USD',
        xLabels: [...ASSET_KINDS.map((k) => k.label), 'Due within a year', 'Long-term debt'],
        series: [{ name: 'Amount', points: [...ASSET_KINDS.map((k, i) => [i, (a[k.value] ?? ZERO).toNumber()] as [number, number]), [4, -(l.current ?? ZERO).toNumber()], [5, -(l.long_term ?? ZERO).toNumber()]] }],
        summary: `Assets total ${cents(totalA).toString()} dollars and liabilities total ${cents(totalL).toString()} dollars.`,
      }],
      tables: [{
        id: 'statement', title: 'Balance sheet', csv: true,
        columns: [{ id: 'side', label: 'Side', unit: 'text' }, { id: 'name', label: 'Item', unit: 'text' }, { id: 'amount', label: 'Amount', unit: 'USD' }],
        rows: [
          ...assets.map((r) => ({ side: 'Asset', name: String(r.name ?? ''), amount: s(d(r.value as number)) })),
          ...debts.map((r) => ({ side: 'Liability', name: String(r.name ?? ''), amount: s(d(r.balance as number)) })),
        ],
      }],
    });
  },
};
