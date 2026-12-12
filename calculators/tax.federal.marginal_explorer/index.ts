import { cents, d, federalTax } from '@arthashala/engine';
import { type Calculator, read, requirePositive, result, s } from '../framework.ts';
import { TAX_INPUTS, TAX_RULE_KEYS, toTaxInput } from '../tax.federal.estimator/shared.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tax.federal.marginal_explorer',
    title: 'Marginal rate explorer',
    summary: 'How much federal tax the next slice of income adds, including phase-outs.',
    track: 'H',
    module: 'H1',
    lesson_ids: ['h1-marginal-vs-effective-rates', 'h1-kiddie-tax'],
    inputs: [...TAX_INPUTS, { id: 'extra_income', label: 'Extra income to test', type: 'money', default: 1000, min: 1 }],
    outputs: [
      { id: 'extra_tax', label: 'Added federal income tax', unit: 'USD' },
      { id: 'true_marginal', label: 'Tax on the next dollar', unit: 'percent' },
      { id: 'bracket', label: 'Bracket rate', unit: 'percent' },
    ],
    rule_keys: TAX_RULE_KEYS,
    assumptions: ['The extra income is ordinary income such as wages or interest.', 'Payroll tax on extra wages is shown separately.'],
    interpretation: 'A true marginal rate above the bracket rate signals a phase-out or credit loss in this range.',
    disclaimers: ['An estimate for learning, not a tax return.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const extra = read.num(v, 'extra_income');
    requirePositive(extra, 'Extra income', 'extra_income');
    const base = federalTax(toTaxInput(v), rules);
    const more = federalTax({ ...toTaxInput(v), otherIncome: d(read.num(v, 'other_income')).plus(extra) }, rules);
    const added = more.federalIncomeTax.minus(base.federalIncomeTax);
    const rate = added.div(extra).mul(100);
    const t = more.trace;
    t.steps.length = 0;
    t.add('Tax now', base.federalIncomeTax);
    t.add('Tax with extra income', more.federalIncomeTax);
    t.add('Added tax', added, 'USD', 'difference');
    t.add('Tax on the next dollar', rate, 'percent', 'added tax ÷ extra income');
    t.add('Bracket rate', base.marginalRate.mul(100), 'percent');
    const above = rate.minus(base.marginalRate.mul(100)).abs().gt(0.5);
    return result(t, {
      headline: { label: `Tax on the next ${cents(extra).toString()} dollars`, value: s(cents(added)), unit: 'USD' },
      meaning: `Each extra dollar here adds about ${rate.toDecimalPlaces(1).toString()} cents of federal income tax. Earning more never lowers take-home pay through brackets alone, because only the new slice is taxed at the higher rate.`,
      outputs: { extra_tax: s(added), true_marginal: s(rate), bracket: s(base.marginalRate.mul(100)) },
      interpretations: above ? [{ tone: 'watch', text: 'The rate on the next dollar differs from the bracket rate, which means a deduction or credit is phasing out (or capital gains are being pushed into a higher band) in this range.' }] : [],
    });
  },
};
