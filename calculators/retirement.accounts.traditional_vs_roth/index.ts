import { Trace, cents, traditionalVsRoth } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'retirement.accounts.traditional_vs_roth',
    title: 'Traditional vs Roth',
    summary: 'Compare the after-tax value of the same pre-tax dollars in a traditional or Roth account.',
    track: 'J',
    module: 'J2',
    lesson_ids: ['j2-traditional-vs-roth-iras'],
    inputs: [
      { id: 'contribution', label: 'Pre-tax dollars set aside', type: 'money', default: 7000, min: 0 },
      { id: 'years', label: 'Years invested', type: 'years', default: 25, min: 1, max: 80 },
      { id: 'annual_return', label: 'Yearly return', type: 'percent', default: 6, min: -10, max: 20 },
      { id: 'tax_rate_now', label: 'Tax rate today', type: 'percent', default: 22, min: 0, max: 60 },
      { id: 'tax_rate_later', label: 'Tax rate when withdrawn', type: 'percent', default: 15, min: 0, max: 60 },
    ],
    outputs: [
      { id: 'traditional', label: 'Traditional, after tax', unit: 'USD' },
      { id: 'roth', label: 'Roth, after tax', unit: 'USD' },
      { id: 'difference', label: 'Roth minus traditional', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Both accounts earn the same return.', 'Tax on traditional withdrawals is a flat rate you choose.', 'The Roth contribution is what remains of the same pre-tax dollars after today’s tax.'],
    interpretation: 'When tax rates now and later are equal, the results are equal.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const x = traditionalVsRoth(read.num(v, 'contribution'), read.num(v, 'years'), read.num(v, 'annual_return'), read.num(v, 'tax_rate_now'), read.num(v, 'tax_rate_later'));
    t.add('Traditional grows to', x.traditionalGross, 'USD', 'contribution × (1+r)^n');
    t.add('Traditional after tax', x.traditionalAfterTax, 'USD', 'grown × (1 − later rate)');
    t.add('Roth contribution after today’s tax', x.rothContribution, 'USD', 'contribution × (1 − rate now)');
    t.add('Roth after tax', x.rothAfterTax, 'USD', 'Roth contribution × (1+r)^n');
    return result(t, {
      headline: { label: x.difference.gte(0) ? 'Roth comes out ahead by' : 'Traditional comes out ahead by', value: s(cents(x.difference.abs())), unit: 'USD' },
      meaning: 'The account taxed at the lower rate wins. If your tax rate later is lower than today, traditional tends to win; if higher, Roth does.',
      outputs: { traditional: s(x.traditionalAfterTax), roth: s(x.rothAfterTax), difference: s(x.difference) },
    });
  },
};
