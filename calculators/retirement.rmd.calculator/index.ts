import { Trace, cents, rmd } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'retirement.rmd.calculator',
    title: 'RMD calculator',
    summary: 'Required minimum distribution from a traditional IRA or similar account for one year.',
    track: 'J',
    module: 'J2',
    lesson_ids: ['j2-required-minimum-distributions'],
    inputs: [
      { id: 'birth_year', label: 'Birth year', type: 'year', default: 1952, min: 1900, max: 2010, profile: 'birth_year' },
      { id: 'balance', label: 'Balance on December 31 of the prior year', type: 'money', default: 500000, min: 0 },
      { id: 'distribution_year', label: 'Distribution year', type: 'year', default: 2026, min: 2000, max: 2100 },
    ],
    outputs: [
      { id: 'rmd', label: 'Required minimum distribution', unit: 'USD' },
      { id: 'age', label: 'Age in the distribution year', unit: 'years' },
      { id: 'period', label: 'Distribution period', unit: 'years' },
      { id: 'start_age', label: 'Required beginning age', unit: 'years' },
    ],
    rule_keys: ['retirement.rmd.start_age', 'retirement.rmd.uniform_lifetime_table'],
    assumptions: ['Uses the Uniform Lifetime Table (not for a sole spouse beneficiary more than ten years younger).', 'The first RMD may be delayed to April 1 of the next year.'],
    interpretation: 'RMD = prior year-end balance ÷ distribution period.',
    disclaimers: ['Inherited accounts follow different rules.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const t = new Trace();
    const by = read.int(v, 'birth_year');
    const year = read.int(v, 'distribution_year');
    if (year - by < 0) throw new InputError('The distribution year must be after the birth year.', 'distribution_year');
    const x = rmd(rules, by, read.num(v, 'balance'), year);
    t.add('Age in the distribution year', x.age, 'years', 'distribution year − birth year');
    t.add('Required beginning age', x.startAge, 'years');
    if (!x.required) {
      return result(t, {
        headline: { label: 'RMD this year', value: '0', unit: 'USD' },
        meaning: `No RMD is required yet. Distributions begin for the year you reach ${x.startAge}.`,
        outputs: { rmd: '0', age: String(x.age), period: '', start_age: String(x.startAge) },
      });
    }
    t.add('Distribution period', x.period!, 'years', 'Uniform Lifetime Table at this age');
    t.add('RMD', x.amount, 'USD', 'balance ÷ distribution period');
    return result(t, {
      headline: { label: `RMD for ${year}`, value: s(cents(x.amount)), unit: 'USD' },
      meaning: 'At least this much must be withdrawn for the year. Withdrawing more is allowed; withdrawing less can bring an excise tax.',
      outputs: { rmd: s(x.amount), age: String(x.age), period: s(x.period!), start_age: String(x.startAge) },
    });
  },
};
