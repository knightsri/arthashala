import { Trace, cents, d, sum } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'picture.statements.cash_flow',
    title: 'Cash flow statement',
    summary: 'Money in, money out, and what is left each month.',
    track: 'B',
    module: 'B1',
    lesson_ids: ['b1-cash-flow-statement'],
    inputs: [
      { id: 'income', label: 'Monthly income (take-home)', type: 'list', profile: 'income', default: [{ name: 'Paycheck', monthly: 5200 }], fields: [ { id: 'name', label: 'Source', type: 'select', default: '' }, { id: 'monthly', label: 'Per month', type: 'money', default: 0, min: 0 } ] },
      { id: 'expenses', label: 'Monthly expenses', type: 'list', profile: 'expenses', default: [
        { name: 'Rent', monthly: 1650, kind: 'fixed' }, { name: 'Groceries', monthly: 620, kind: 'variable' }, { name: 'Car payment', monthly: 340, kind: 'fixed' },
        { name: 'Utilities and phone', monthly: 260, kind: 'variable' }, { name: 'Eating out and fun', monthly: 450, kind: 'variable' },
      ], fields: [ { id: 'name', label: 'Expense', type: 'select', default: '' }, { id: 'monthly', label: 'Per month', type: 'money', default: 0, min: 0 }, { id: 'kind', label: 'Type', type: 'select', default: 'fixed', options: [ { value: 'fixed', label: 'Fixed' }, { value: 'variable', label: 'Variable' } ] } ] },
      { id: 'savings', label: 'Planned monthly saving', type: 'list', default: [{ name: 'Emergency fund', monthly: 400 }], fields: [ { id: 'name', label: 'Goal', type: 'select', default: '' }, { id: 'monthly', label: 'Per month', type: 'money', default: 0, min: 0 } ] },
    ],
    outputs: [
      { id: 'income', label: 'Income', unit: 'USD' },
      { id: 'expenses', label: 'Expenses', unit: 'USD' },
      { id: 'savings', label: 'Planned saving', unit: 'USD' },
      { id: 'surplus', label: 'Left over', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Amounts are monthly. Convert yearly bills by dividing by 12.'],
    interpretation: 'A negative surplus means spending and saving plans add up to more than income.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const total = (id: string) => sum(read.list(v, id).map((r) => d(r.monthly as number)));
    const inc = total('income');
    const exp = total('expenses');
    const sav = total('savings');
    const fixed = sum(read.list(v, 'expenses').filter((r) => r.kind === 'fixed').map((r) => d(r.monthly as number)));
    const surplus = inc.minus(exp).minus(sav);
    t.add('Income', inc);
    t.add('Fixed expenses', fixed);
    t.add('Variable expenses', exp.minus(fixed));
    t.add('Planned saving', sav);
    t.add('Left over', surplus, 'USD', 'income − expenses − saving');
    return result(t, {
      headline: { label: surplus.gte(0) ? 'Left over each month' : 'Short each month', value: s(cents(surplus.abs())), unit: 'USD' },
      meaning: surplus.gte(0)
        ? 'Money not yet assigned. Giving it a job (saving, debt, a goal) keeps it from drifting into spending.'
        : 'Plans add up to more than income. Something has to give: a lower expense, a smaller saving goal for now, or more income.',
      outputs: { income: s(inc), expenses: s(exp), savings: s(sav), surplus: s(surplus) },
      interpretations: [{ tone: surplus.gte(0) ? 'good' : 'concern', text: inc.gt(0) ? `Expenses take ${exp.div(inc).mul(100).toDecimalPlaces(1).toString()}% of income; planned saving takes ${sav.div(inc).mul(100).toDecimalPlaces(1).toString()}%.` : 'Add income to see shares.' }],
    });
  },
};
