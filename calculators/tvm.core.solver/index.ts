import { Trace, cents, futureValue, payment, pct, periods, presentValue, ratePerPeriod } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';

const SOLVE = [
  { value: 'fv', label: 'Future value (FV)' },
  { value: 'pv', label: 'Present value (PV)' },
  { value: 'pmt', label: 'Payment each period (PMT)' },
  { value: 'n', label: 'Number of years (N)' },
  { value: 'rate', label: 'Yearly rate' },
];

export const calculator: Calculator = {
  manifest: {
    id: 'tvm.core.solver',
    title: 'Time value of money solver',
    summary: 'Solve for any one of years, rate, present value, payment or future value.',
    track: 'A',
    module: 'A3',
    lesson_ids: ['a3-future-and-present-value', 'a3-annuities-and-growing-annuities', 'a3-compounding-frequency-apr-apy'],
    inputs: [
      { id: 'solve_for', label: 'Solve for', type: 'select', default: 'fv', options: SOLVE },
      { id: 'n', label: 'Years', type: 'years', default: 10, min: 0, max: 100, showIf: { id: 'solve_for', in: ['fv', 'pv', 'pmt', 'rate'] } },
      { id: 'rate', label: 'Yearly rate', type: 'percent', default: 6, min: -99, max: 100, showIf: { id: 'solve_for', in: ['fv', 'pv', 'pmt', 'n'] } },
      { id: 'pv', label: 'Present value (what you start with)', type: 'money', default: 10000, help: 'Use a negative number for a loan balance you owe.', showIf: { id: 'solve_for', in: ['fv', 'pmt', 'n', 'rate'] } },
      { id: 'pmt', label: 'Payment each period', type: 'money', default: 0, help: 'Money added each period. Negative means money taken out or paid on a loan.', showIf: { id: 'solve_for', in: ['fv', 'pv', 'n', 'rate'] } },
      { id: 'fv', label: 'Future value (target)', type: 'money', default: 0, showIf: { id: 'solve_for', in: ['pv', 'pmt', 'n', 'rate'] } },
      { id: 'periods_per_year', label: 'Periods per year', type: 'select', default: '1', options: [
        { value: '1', label: 'Yearly' }, { value: '4', label: 'Quarterly' }, { value: '12', label: 'Monthly' }, { value: '365', label: 'Daily' },
      ] },
      { id: 'timing', label: 'Payments at', type: 'select', default: 'end', options: [ { value: 'end', label: 'End of each period' }, { value: 'begin', label: 'Start of each period' } ] },
    ],
    outputs: [{ id: 'answer', label: 'Answer', unit: 'number' }],
    rule_keys: [],
    assumptions: ['The rate is constant for the whole time.', 'Payments are the same size each period.', 'Money in is positive; money out is negative.'],
    interpretation: 'Pure math; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const solve = read.str(v, 'solve_for', 'fv');
    const m = Math.max(1, read.int(v, 'periods_per_year') || 1);
    const due = read.str(v, 'timing') === 'begin';
    const years = read.num(v, 'n');
    const n = years.mul(m);
    const r = pct(read.num(v, 'rate')).div(m);
    const pv = read.num(v, 'pv');
    const pmt = read.num(v, 'pmt');
    const fv = read.num(v, 'fv');
    t.add('Periods per year', m, 'count');
    try {
      switch (solve) {
        case 'fv': {
          t.add('Rate per period', r.mul(100), 'percent', 'yearly rate ÷ periods per year');
          t.add('Number of periods', n, 'count', 'years × periods per year');
          const x = futureValue({ n, r, pv, pmt, due });
          t.add('Future value', x, 'USD', due ? 'PV(1+r)^n + PMT × ((1+r)^n − 1)/r × (1+r)' : 'PV(1+r)^n + PMT × ((1+r)^n − 1)/r');
          return result(t, { headline: { label: 'Future value', value: s(cents(x)), unit: 'USD' }, meaning: `After ${years.toString()} years, the account would hold this amount.`, outputs: { answer: s(x) } });
        }
        case 'pv': {
          const x = presentValue({ n, r, pmt, fv, due });
          t.add('Present value', x, 'USD', '(FV − PMT × annuity factor) ÷ (1+r)^n');
          return result(t, { headline: { label: 'Present value', value: s(cents(x)), unit: 'USD' }, meaning: 'This is what the future amounts are worth in today’s dollars at this rate.', outputs: { answer: s(x) } });
        }
        case 'pmt': {
          if (n.lte(0)) throw new InputError('Years must be greater than zero.', 'n');
          const x = payment({ n, r, pv, fv, due });
          t.add('Payment per period', x, 'USD', '(FV − PV(1+r)^n) ÷ annuity factor');
          return result(t, {
            headline: { label: 'Payment each period', value: s(cents(x)), unit: 'USD' },
            meaning: x.lt(0) ? 'A negative payment means this amount comes out of the account (or is paid on the loan) each period.' : 'This is the amount to add each period to reach the target.',
            outputs: { answer: s(x) },
          });
        }
        case 'n': {
          const x = periods({ r, pv, pmt, fv, due }).div(m);
          t.add('Years', x, 'years', 'ln((FV·r + PMT′) ÷ (PV·r + PMT′)) ÷ ln(1+r), ÷ periods per year');
          return result(t, { headline: { label: 'Years needed', value: s(x.toDecimalPlaces(2)), unit: 'years' }, meaning: 'How long it takes to reach the target with these amounts and this rate.', outputs: { answer: s(x) } });
        }
        case 'rate': {
          if (n.lte(0)) throw new InputError('Years must be greater than zero.', 'n');
          const per = ratePerPeriod({ n, pv, pmt, fv, due });
          const x = per.mul(m).mul(100);
          t.add('Rate per period', per.mul(100), 'percent', 'found by search so that the values balance');
          t.add('Yearly rate (nominal)', x, 'percent', 'rate per period × periods per year');
          return result(t, { headline: { label: 'Yearly rate', value: s(x.toDecimalPlaces(4)), unit: 'percent' }, meaning: 'The steady yearly rate that turns the starting amounts into the target.', outputs: { answer: s(x) } });
        }
      }
    } catch (e) {
      if (e instanceof RangeError) throw new InputError(e.message);
      throw e;
    }
    throw new InputError('Pick what to solve for.', 'solve_for');
  },
};
