import { Trace, goalMonthly, cents, d, growth, pct } from '@arthashala/engine';
import { type Calculator, read, requirePositive, requireNonNegative, result, money2, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'planning.goals.planner',
    title: 'Goal planner',
    summary: 'How much to set aside each month to reach a goal by a date.',
    track: 'A',
    module: 'A1',
    lesson_ids: ['a1-setting-smart-goals', 'a1-prioritizing-competing-goals'],
    inputs: [
      { id: 'target', label: 'Goal amount', type: 'money', default: 12000, min: 0, help: 'What the goal will cost, in dollars.' },
      { id: 'current_savings', label: 'Already saved', type: 'money', default: 2000, min: 0 },
      { id: 'months', label: 'Months until the goal', type: 'months', default: 24, min: 1, max: 600 },
      { id: 'annual_return', label: 'Expected yearly return on savings', type: 'percent', default: 4, min: -50, max: 50, help: 'An assumption. Savings accounts and CDs pay less than long-term investments but are steadier.' },
    ],
    outputs: [
      { id: 'monthly', label: 'Monthly amount needed', unit: 'USD' },
      { id: 'contributions', label: 'Total you put in', unit: 'USD' },
      { id: 'growth', label: 'Growth earned', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Deposits are made at the end of each month.', 'The return is steady and compounds monthly.'],
    interpretation: 'Compares the required monthly amount with zero; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const target = read.num(v, 'target');
    const current = read.num(v, 'current_savings');
    const months = read.num(v, 'months');
    requirePositive(months, 'Months until the goal', 'months');
    requireNonNegative(target, 'Goal amount', 'target');
    requireNonNegative(current, 'Already saved', 'current_savings');
    const rate = read.num(v, 'annual_return');
    const g = goalMonthly(target, current, months, rate);
    t.add('Monthly rate', pct(rate).div(12).mul(100), 'percent', 'yearly return ÷ 12');
    t.add('What you have now grows to', g.grownCurrent, 'USD', 'already saved × (1 + monthly rate)^months');
    t.add('Still needed at the goal date', g.remaining, 'USD', 'goal − grown savings');
    t.add('Monthly amount', g.monthly, 'USD', 'still needed × monthly rate ÷ ((1 + monthly rate)^months − 1)');
    const done = g.monthly.isZero();
    const balances: [number, number][] = [];
    const r = pct(rate).div(12);
    for (let m = 0; m <= months.toNumber(); m++) {
      const bal = current.mul(growth(r, m)).plus(r.isZero() ? g.monthly.mul(m) : g.monthly.mul(growth(r, m).minus(1)).div(r));
      balances.push([m, cents(bal).toNumber()]);
    }
    return result(t, {
      headline: { label: 'Set aside each month', value: money2(g.monthly), unit: 'USD' },
      meaning: done
        ? 'What you have already saved is on track to reach this goal without new deposits, if the return holds.'
        : `Saving this amount every month for ${months.toString()} months reaches ${cents(target).toString()} dollars, assuming a steady ${rate.toString()}% yearly return.`,
      outputs: { monthly: s(g.monthly), contributions: s(g.contributions), growth: s(g.growthEarned) },
      charts: [
        {
          id: 'balance',
          kind: 'line',
          title: 'Projected balance',
          xLabel: 'Month',
          yUnit: 'USD',
          series: [{ name: 'Balance', points: balances }],
          summary: `The balance grows from ${current.toString()} to about ${cents(d(target)).toString()} dollars over ${months.toString()} months.`,
        },
      ],
    });
  },
};
