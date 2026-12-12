import { type DebtInput, Trace, cents, d, payoffPlan, sum } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';

export const DEBT_FIELDS = [
  { id: 'name', label: 'Debt', type: 'select' as const, default: '' },
  { id: 'balance', label: 'Balance', type: 'money' as const, default: 0, min: 0 },
  { id: 'rate', label: 'APR', type: 'percent' as const, default: 0, min: 0, max: 100 },
  { id: 'min_payment', label: 'Minimum payment', type: 'money' as const, default: 0, min: 0 },
];

export const DEFAULT_DEBTS = [
  { name: 'Store card', balance: 1200, rate: 26.99, min_payment: 40 },
  { name: 'Visa', balance: 5400, rate: 22.9, min_payment: 160 },
  { name: 'Car loan', balance: 9000, rate: 6.5, min_payment: 285 },
];

export const toDebts = (rows: Record<string, unknown>[]): DebtInput[] =>
  rows.map((r) => ({ name: String(r.name ?? ''), balance: r.balance as number, rate: r.rate as number, minPayment: r.min_payment as number }));

export const calculator: Calculator = {
  manifest: {
    id: 'debt.payoff.planner',
    title: 'Debt payoff planner',
    summary: 'Compare avalanche, snowball or your own order for paying off several debts.',
    track: 'C',
    module: 'C2',
    lesson_ids: ['c2-avalanche-vs-snowball'],
    inputs: [
      { id: 'debts', label: 'Debts', type: 'list', profile: 'debts', default: DEFAULT_DEBTS, fields: DEBT_FIELDS },
      { id: 'monthly_budget', label: 'Total paid toward debts each month', type: 'money', default: 700, min: 0 },
      { id: 'strategy', label: 'Order', type: 'select', default: 'avalanche', options: [
        { value: 'avalanche', label: 'Avalanche (highest rate first)' }, { value: 'snowball', label: 'Snowball (smallest balance first)' }, { value: 'custom', label: 'Custom (the order listed)' },
      ] },
    ],
    outputs: [
      { id: 'months', label: 'Months to debt-free', unit: 'months' },
      { id: 'total_interest', label: 'Total interest', unit: 'USD' },
      { id: 'avalanche_interest', label: 'Avalanche interest', unit: 'USD' },
      { id: 'snowball_interest', label: 'Snowball interest', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Rates and minimums stay the same.', 'No new charges are added.', 'Money freed when a debt is paid off goes to the next one.'],
    interpretation: 'Compares strategies against each other; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const debts = toDebts(read.list(v, 'debts'));
    if (!debts.some((x) => d(x.balance).gt(0))) throw new InputError('Add at least one debt with a balance.', 'debts');
    const budget = read.num(v, 'monthly_budget');
    const strategy = read.str(v, 'strategy', 'avalanche') as 'avalanche' | 'snowball' | 'custom';
    let plan, av, sb;
    try {
      plan = payoffPlan(debts, budget, strategy);
      av = payoffPlan(debts, budget, 'avalanche');
      sb = payoffPlan(debts, budget, 'snowball');
    } catch (e) {
      throw new InputError((e as Error).message, 'monthly_budget');
    }
    const mins = sum(debts.map((x) => d(x.minPayment)));
    t.add('Total of minimum payments', mins);
    t.add('Extra above minimums', budget.minus(mins), 'USD', 'budget − minimums');
    t.add('Months to debt-free', plan.months, 'months');
    t.add('Total interest', plan.totalInterest);
    t.add('Avalanche interest', av.totalInterest);
    t.add('Snowball interest', sb.totalInterest);
    if (!plan.paidOff) t.note('At this budget the balances do not reach zero within the time simulated.');
    const diff = sb.totalInterest.minus(av.totalInterest);
    return result(t, {
      headline: { label: 'Debt-free in', value: String(plan.months), unit: 'months' },
      meaning: plan.paidOff
        ? `Paying ${cents(budget).toString()} dollars a month clears every debt in ${plan.months} months, with ${cents(plan.totalInterest).toString()} dollars of interest. Snowball costs ${cents(diff).toString()} dollars more interest than avalanche here${sb.months !== av.months ? ` and takes ${sb.months - av.months} months longer` : ''}.`
        : 'This budget does not pay the debts off. More money each month is needed.',
      outputs: { months: String(plan.months), total_interest: s(plan.totalInterest), avalanche_interest: s(av.totalInterest), snowball_interest: s(sb.totalInterest) },
      charts: [{ id: 'balances', kind: 'line', title: 'Total balance', xLabel: 'Month', yUnit: 'USD', series: [
        { name: 'Avalanche', points: av.balances.map((b, i) => [i + 1, b.toNumber()]) }, { name: 'Snowball', points: sb.balances.map((b, i) => [i + 1, b.toNumber()]) },
      ], summary: `Avalanche finishes in ${av.months} months; snowball in ${sb.months}.` }],
      tables: [{ id: 'order', title: 'Payoff order', csv: true, columns: [ { id: 'name', label: 'Debt', unit: 'text' }, { id: 'month', label: 'Paid off in month', unit: 'number' }, { id: 'interest', label: 'Interest paid', unit: 'USD' } ], rows: plan.order.map((o) => ({ name: o.name, month: o.month, interest: s(o.interest) })) }],
    });
  },
};
