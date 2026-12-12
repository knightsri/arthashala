import { Trace, cents, d, pos } from '@arthashala/engine';
import { type Calculator, read, requireNonNegative, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'budget.reserve.emergency_fund',
    title: 'Emergency fund target',
    summary: 'Size an emergency fund and see how long it takes to build.',
    track: 'B',
    module: 'B2',
    lesson_ids: ['b2-emergency-fund'],
    inputs: [
      { id: 'monthly_essential', label: 'Essential monthly expenses', type: 'money', default: 3000, min: 0, profile: 'monthly_expenses', help: 'Housing, food, utilities, insurance, minimum debt payments, transportation.' },
      { id: 'months_target', label: 'Months to cover', type: 'number', default: 6, min: 0, max: 36, help: 'The common convention is shown below. Variable income or one earner often means aiming higher.' },
      { id: 'current_fund', label: 'Saved so far', type: 'money', default: 4500, min: 0, profile: 'liquid_assets' },
      { id: 'monthly_saving', label: 'Saving toward it each month', type: 'money', default: 400, min: 0 },
    ],
    outputs: [
      { id: 'target', label: 'Target', unit: 'USD' },
      { id: 'gap', label: 'Still needed', unit: 'USD' },
      { id: 'months_to_goal', label: 'Months to reach it', unit: 'months' },
    ],
    rule_keys: ['benchmarks.emergency_fund.months_min', 'benchmarks.emergency_fund.months_max'],
    assumptions: ['Savings are not assumed to earn interest, to stay conservative.'],
    interpretation: 'Compares your chosen months with the conventional range from the benchmarks pack.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v, { rules }) {
    const t = new Trace();
    const monthly = read.num(v, 'monthly_essential');
    requireNonNegative(monthly, 'Monthly expenses', 'monthly_essential');
    const months = read.num(v, 'months_target');
    const have = read.num(v, 'current_fund');
    const save = read.num(v, 'monthly_saving');
    const target = monthly.mul(months);
    const gap = pos(target.minus(have));
    const lo = rules.number('benchmarks.emergency_fund.months_min');
    const hi = rules.number('benchmarks.emergency_fund.months_max');
    t.add('Target', target, 'USD', 'essential monthly expenses × months');
    t.add('Still needed', gap, 'USD', 'target − saved');
    const toGoal = gap.isZero() ? d(0) : save.gt(0) ? gap.div(save).ceil() : null;
    if (toGoal) t.add('Months to reach it', toGoal, 'months', 'still needed ÷ monthly saving, rounded up');
    return result(t, {
      headline: { label: 'Emergency fund target', value: s(cents(target)), unit: 'USD' },
      meaning: gap.isZero()
        ? 'The fund already meets this target.'
        : toGoal
          ? `At ${cents(save).toString()} dollars a month, the fund reaches the target in about ${toGoal.toString()} months.`
          : 'Add a monthly saving amount to see how long it takes.',
      outputs: { target: s(target), gap: s(gap), months_to_goal: toGoal ? s(toGoal) : '' },
      interpretations: [
        { tone: 'info', text: `Common convention: ${lo.toString()} to ${hi.toString()} months of essential expenses, or ${cents(monthly.mul(lo)).toString()} to ${cents(monthly.mul(hi)).toString()} dollars here.` },
        { tone: have.div(monthly.gt(0) ? monthly : 1).gte(lo) ? 'good' : 'watch', text: `Saved so far covers ${monthly.gt(0) ? have.div(monthly).toDecimalPlaces(1).toString() : '—'} months.` },
      ],
    });
  },
};
