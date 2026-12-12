import { Trace, ZERO, cents, d } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'budget.import.bank_csv',
    title: 'Bank CSV import',
    summary: 'Read a CSV export from your bank on this device and see spending by category.',
    track: 'B',
    module: 'B2',
    lesson_ids: ['b2-emergency-fund', 'b2-budget-methods'],
    kind: 'tool',
    inputs: [
      { id: 'transactions', label: 'Transactions', type: 'list', default: [], fields: [
        { id: 'date', label: 'Date', type: 'select', default: '' }, { id: 'description', label: 'Description', type: 'select', default: '' },
        { id: 'amount', label: 'Amount', type: 'money', default: 0 }, { id: 'category', label: 'Category', type: 'select', default: '' },
      ] },
      { id: 'months', label: 'Months covered by the file', type: 'number', default: 1, min: 1, max: 60 },
    ],
    outputs: [
      { id: 'spending', label: 'Total spending', unit: 'USD' },
      { id: 'income', label: 'Total money in', unit: 'USD' },
      { id: 'monthly_spending', label: 'Average monthly spending', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Parsing and categories happen only on this device. The file is never uploaded.', 'Transfers between your own accounts are left out of spending and income.'],
    interpretation: 'Summarizes the file; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const txns = read.list(v, 'transactions');
    const months = read.num(v, 'months').gt(0) ? read.num(v, 'months') : d(1);
    const byCat = new Map<string, ReturnType<typeof d>>();
    let spending = ZERO;
    let income = ZERO;
    for (const x of txns) {
      const cat = String(x.category ?? 'Uncategorized');
      if (cat === 'Transfers') continue;
      const amt = d(x.amount as number);
      if (amt.lt(0)) {
        spending = spending.plus(amt.abs());
        byCat.set(cat, (byCat.get(cat) ?? ZERO).plus(amt.abs()));
      } else income = income.plus(amt);
    }
    const monthly = spending.div(months);
    t.add('Total spending', spending, 'USD', 'sum of money out, excluding transfers');
    t.add('Months covered', months, 'months');
    t.add('Average monthly spending', monthly, 'USD', 'spending ÷ months');
    const cats = [...byCat.entries()].sort((a, b) => b[1].cmp(a[1]));
    return result(t, {
      headline: { label: 'Average monthly spending', value: s(cents(monthly)), unit: 'USD' },
      meaning: txns.length ? `Based on ${txns.length} transactions. Use the category totals as a starting point for your budget lines.` : 'Choose a CSV file exported from your bank to begin.',
      outputs: { spending: s(spending), income: s(income), monthly_spending: s(monthly) },
      tables: [{ id: 'categories', title: 'Spending by category', csv: true, columns: [ { id: 'category', label: 'Category', unit: 'text' }, { id: 'total', label: 'Total', unit: 'USD' }, { id: 'monthly', label: 'Per month', unit: 'USD' } ], rows: cats.map(([c, v2]) => ({ category: c, total: s(cents(v2)), monthly: s(cents(v2.div(months))) })) }],
      charts: cats.length ? [{ id: 'cats', kind: 'bar', title: 'Spending by category', xLabel: 'Category', yUnit: 'USD', xLabels: cats.map(([c]) => c), series: [{ name: 'Total', points: cats.map(([, v2], i) => [i, v2.toNumber()]) }], summary: `Largest category: ${cats[0]![0]}.` }] : [],
    });
  },
};
