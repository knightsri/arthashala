import { Trace, cents, d, pos, sum } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'budget.reserve.sinking_funds',
    title: 'Sinking fund planner',
    summary: 'Spread known future costs into steady monthly amounts.',
    track: 'B',
    module: 'B2',
    lesson_ids: ['b2-sinking-funds'],
    inputs: [
      { id: 'items', label: 'Planned costs', type: 'list', default: [
        { name: 'Car insurance (every 6 months)', amount: 720, months: 6, saved: 0 },
        { name: 'Holiday gifts', amount: 900, months: 10, saved: 150 },
        { name: 'New tires', amount: 800, months: 12, saved: 0 },
      ], fields: [ { id: 'name', label: 'Cost', type: 'select', default: '' }, { id: 'amount', label: 'Amount', type: 'money', default: 0, min: 0 }, { id: 'months', label: 'Months away', type: 'months', default: 12, min: 1 }, { id: 'saved', label: 'Saved so far', type: 'money', default: 0, min: 0 } ] },
    ],
    outputs: [{ id: 'monthly_total', label: 'Monthly total', unit: 'USD' }],
    rule_keys: [],
    assumptions: ['No interest is assumed on the funds.'],
    interpretation: 'Pure arithmetic; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const rows = read.list(v, 'items').map((r) => {
      const months = d(r.months as number);
      const remaining = pos(d(r.amount as number).minus(d(r.saved as number)));
      const monthly = months.gt(0) ? remaining.div(months) : remaining;
      return { name: String(r.name ?? ''), remaining, months, monthly };
    });
    for (const r of rows) t.add(`${r.name || 'Item'}`, r.monthly, 'USD', '(amount − saved) ÷ months');
    const total = sum(rows.map((r) => r.monthly));
    t.add('Monthly total', total);
    return result(t, {
      headline: { label: 'Set aside each month', value: s(cents(total)), unit: 'USD' },
      meaning: 'Saving this each month means these known costs arrive already paid for, instead of landing on a credit card.',
      outputs: { monthly_total: s(total) },
      tables: [{ id: 'funds', title: 'Sinking funds', csv: true, columns: [ { id: 'name', label: 'Cost', unit: 'text' }, { id: 'remaining', label: 'Still needed', unit: 'USD' }, { id: 'months', label: 'Months', unit: 'number' }, { id: 'monthly', label: 'Per month', unit: 'USD' } ], rows: rows.map((r) => ({ name: r.name, remaining: s(r.remaining), months: r.months.toNumber(), monthly: s(cents(r.monthly)) })) }],
    });
  },
};
