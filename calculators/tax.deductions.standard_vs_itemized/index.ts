import { Trace, cents, d, phaseOut } from '@arthashala/engine';
import type { FilingStatus } from '@arthashala/engine';
import { FILING_STATUS_OPTIONS, type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tax.deductions.standard_vs_itemized',
    title: 'Standard vs itemized',
    summary: 'Compare the standard deduction with itemizing, including the SALT cap.',
    track: 'H',
    module: 'H1',
    lesson_ids: ['h1-standard-vs-itemized-salt'],
    inputs: [
      { id: 'filing_status', label: 'Filing status', type: 'select', default: 'mfj', options: FILING_STATUS_OPTIONS, profile: 'filing_status' },
      { id: 'magi', label: 'Modified AGI', type: 'money', default: 165000, min: 0 },
      { id: 'salt_paid', label: 'State and local taxes paid', type: 'money', default: 14500, min: 0 },
      { id: 'mortgage_interest', label: 'Mortgage interest', type: 'money', default: 11200, min: 0 },
      { id: 'charity', label: 'Gifts to charity', type: 'money', default: 2500, min: 0 },
      { id: 'other_itemized', label: 'Other itemized deductions', type: 'money', default: 0, min: 0 },
      { id: 'age65_count', label: 'Filers age 65 or older', type: 'integer', default: 0, min: 0, max: 2 },
      { id: 'blind_count', label: 'Filers who are blind', type: 'integer', default: 0, min: 0, max: 2 },
    ],
    outputs: [
      { id: 'standard', label: 'Standard deduction', unit: 'USD' },
      { id: 'itemized', label: 'Itemized total', unit: 'USD' },
      { id: 'salt_allowed', label: 'SALT allowed after cap', unit: 'USD' },
      { id: 'difference', label: 'Itemized minus standard', unit: 'USD' },
    ],
    rule_keys: [
      'tax.income.standard_deduction',
      'tax.income.additional_standard_deduction.married',
      'tax.income.additional_standard_deduction.unmarried',
      'tax.income.salt_cap.amount',
      'tax.income.salt_cap.phaseout_threshold',
      'tax.income.salt_cap.phaseout_rate',
      'tax.income.salt_cap.floor',
    ],
    assumptions: ['Mortgage interest is assumed to be fully deductible.', 'Charity is assumed to be within the yearly AGI limits.'],
    interpretation: 'The larger deduction lowers taxable income more.',
    disclaimers: ['An estimate for learning, not a tax return.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const t = new Trace();
    const fs = read.str(v, 'filing_status', 'single') as FilingStatus;
    const magi = read.num(v, 'magi');
    const cond = read.num(v, 'age65_count').plus(read.num(v, 'blind_count'));
    const married = fs === 'mfj' || fs === 'mfs' || fs === 'qss';
    let std = rules.moneyBy('tax.income.standard_deduction', fs);
    if (cond.gt(0)) std = std.plus(rules.money(married ? 'tax.income.additional_standard_deduction.married' : 'tax.income.additional_standard_deduction.unmarried').mul(cond));
    t.add('Standard deduction', std, 'USD', 'base + additional × conditions');
    const salt = read.num(v, 'salt_paid');
    const cap = phaseOut(
      rules.moneyBy('tax.income.salt_cap.amount', fs), magi,
      rules.moneyBy('tax.income.salt_cap.phaseout_threshold', fs), rules.rate('tax.income.salt_cap.phaseout_rate'),
      rules.moneyBy('tax.income.salt_cap.floor', fs),
    );
    const saltAllowed = d(salt).lt(cap) ? salt : cap;
    t.add('SALT cap at this income', cap, 'USD', 'cap − rate × (MAGI − threshold), not below the floor');
    t.add('SALT allowed', saltAllowed);
    const itemized = saltAllowed.plus(read.num(v, 'mortgage_interest')).plus(read.num(v, 'charity')).plus(read.num(v, 'other_itemized'));
    t.add('Itemized total', itemized, 'USD', 'SALT allowed + mortgage interest + charity + other');
    const diff = itemized.minus(std);
    return result(t, {
      headline: { label: diff.gt(0) ? 'Itemizing is larger by' : 'Standard deduction is larger by', value: s(cents(diff.abs())), unit: 'USD' },
      meaning: diff.gt(0)
        ? 'Itemizing would lower taxable income more than the standard deduction this year.'
        : 'The standard deduction lowers taxable income more, so itemizing would not help this year.',
      outputs: { standard: s(std), itemized: s(itemized), salt_allowed: s(saltAllowed), difference: s(diff) },
      interpretations: d(salt).gt(saltAllowed) ? [{ tone: 'info', text: `${cents(d(salt).minus(saltAllowed)).toString()} dollars of state and local tax is above the cap and does not count.` }] : [],
    });
  },
};
