import { Trace, cents, savingsGap } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'retirement.needs.savings_gap',
    title: 'Savings gap',
    summary: 'How far current saving falls short of a target, and the extra needed each month.',
    track: 'J',
    module: 'J1',
    lesson_ids: ['j1-replacement-ratio-vs-expense-method'],
    inputs: [
      { id: 'target', label: 'Target amount', type: 'money', default: 1200000, min: 0 },
      { id: 'current_savings', label: 'Saved today', type: 'money', default: 120000, min: 0, profile: 'retirement_savings' },
      { id: 'years', label: 'Years until the target date', type: 'years', default: 27, min: 1, max: 80 },
      { id: 'annual_return', label: 'Yearly return', type: 'percent', default: 6, min: -10, max: 20 },
      { id: 'annual_contribution', label: 'Saving per year', type: 'money', default: 12000, min: 0 },
    ],
    outputs: [
      { id: 'projected', label: 'Projected value', unit: 'USD' },
      { id: 'gap', label: 'Gap (− means surplus)', unit: 'USD' },
      { id: 'extra_annual', label: 'Extra per year', unit: 'USD' },
      { id: 'extra_monthly', label: 'Extra per month (approx.)', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Steady return, contributions at year end.'],
    interpretation: 'Pure projection; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const g = savingsGap(read.num(v, 'target'), read.num(v, 'current_savings'), read.num(v, 'years'), read.num(v, 'annual_return'), read.num(v, 'annual_contribution'));
    t.add('Projected value', g.projected, 'USD', 'savings × (1+r)^n + yearly saving × ((1+r)^n − 1)/r');
    t.add('Gap', g.gap, 'USD', 'target − projected');
    t.add('Extra per year', g.extraAnnual, 'USD', 'gap ÷ ((1+r)^n − 1)/r');
    return result(t, {
      headline: { label: g.gap.gt(0) ? 'Gap' : 'Surplus', value: s(cents(g.gap.abs())), unit: 'USD' },
      meaning: g.gap.gt(0) ? `Adding about ${cents(g.extraAnnual).toString()} dollars a year (${cents(g.extraMonthly).toString()} a month) would close the gap under these assumptions.` : 'Current saving reaches the target under these assumptions.',
      outputs: { projected: s(g.projected), gap: s(g.gap), extra_annual: s(g.extraAnnual), extra_monthly: s(g.extraMonthly) },
    });
  },
};
