import { Trace, cents, d, min, pos, stackedRateTax, bracketTax } from '@arthashala/engine';
import type { FilingStatus } from '@arthashala/engine';
import { FILING_STATUS_OPTIONS, type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tax.capital_gains.estimator',
    title: 'Capital gains estimator',
    summary: 'Federal tax on long- and short-term gains, stacked on top of your other income, plus the net investment income tax.',
    track: 'H',
    module: 'H1',
    lesson_ids: ['h1-capital-gains-and-niit'],
    inputs: [
      { id: 'filing_status', label: 'Filing status', type: 'select', default: 'single', options: FILING_STATUS_OPTIONS, profile: 'filing_status' },
      { id: 'ordinary_taxable_income', label: 'Taxable income before these gains', type: 'money', default: 60000, min: 0, help: 'After deductions, not counting the gains below.' },
      { id: 'lt_gains', label: 'Long-term gains (held more than a year)', type: 'money', default: 15000 },
      { id: 'st_gains', label: 'Short-term gains', type: 'money', default: 0 },
      { id: 'magi', label: 'Modified AGI including the gains', type: 'money', default: 90000, min: 0 },
    ],
    outputs: [
      { id: 'gains_tax', label: 'Federal tax caused by the gains', unit: 'USD' },
      { id: 'lt_tax', label: 'Tax on long-term gains', unit: 'USD' },
      { id: 'st_tax', label: 'Tax on short-term gains', unit: 'USD' },
      { id: 'niit', label: 'Net investment income tax', unit: 'USD' },
      { id: 'rate_on_gains', label: 'Average rate on the gains', unit: 'percent' },
    ],
    rule_keys: ['tax.income.brackets', 'tax.capital_gains.brackets', 'tax.capital_gains.niit_rate', 'tax.capital_gains.niit_threshold'],
    assumptions: ['Short-term gains are taxed as ordinary income.', 'Losses are netted against gains in the same year only.', 'Investment income for NIIT is taken to be the gains.'],
    interpretation: 'Shows how the 0/15/20 bands and NIIT apply at your income.',
    disclaimers: ['An estimate for learning, not a tax return.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const t = new Trace();
    const fs = read.str(v, 'filing_status', 'single') as FilingStatus;
    const base = pos(read.num(v, 'ordinary_taxable_income'));
    const lt = read.num(v, 'lt_gains');
    const st = read.num(v, 'st_gains');
    const net = lt.plus(st);
    const netLt = pos(min(lt, net));
    const netSt = pos(net.minus(netLt));
    const ob = rules.brackets('tax.income.brackets', fs);
    const stTax = bracketTax(base.plus(netSt), ob).minus(bracketTax(base, ob));
    t.add('Net long-term gain', netLt, 'USD', 'long-term netted with short-term');
    t.add('Net short-term gain', netSt);
    t.add('Tax on short-term gains', stTax, 'USD', 'taxed at ordinary bracket rates');
    const ltTax = stackedRateTax(base.plus(netSt), netLt, rules.brackets('tax.capital_gains.brackets', fs));
    t.add('Tax on long-term gains', ltTax, 'USD', 'stacked above ordinary income at 0/15/20 rates');
    const magi = read.num(v, 'magi');
    const niit = min(pos(net), pos(magi.minus(rules.moneyBy('tax.capital_gains.niit_threshold', fs)))).mul(rules.rate('tax.capital_gains.niit_rate'));
    t.add('Net investment income tax', niit, 'USD', 'rate × smaller of gains and MAGI over threshold');
    const total = stTax.plus(ltTax).plus(niit);
    const avg = pos(net).gt(0) ? total.div(net).mul(100) : d(0);
    return result(t, {
      headline: { label: 'Federal tax from these gains', value: s(cents(total)), unit: 'USD' },
      meaning: pos(net).gt(0) ? `The gains raise federal tax by this amount, an average of ${avg.toDecimalPlaces(1).toString()}% of the net gain.` : 'Net gains are zero or negative, so they add no tax this year.',
      outputs: { gains_tax: s(total), lt_tax: s(ltTax), st_tax: s(stTax), niit: s(niit), rate_on_gains: s(avg) },
    });
  },
};
