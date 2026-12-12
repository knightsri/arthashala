import { Trace, cents, withdrawalPath } from '@arthashala/engine';
import { type Calculator, read, requirePositive, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'retirement.withdrawal.explorer',
    title: 'Withdrawal rate explorer',
    summary: 'How long a portfolio lasts at a starting withdrawal rate that rises with inflation.',
    track: 'J',
    module: 'J1',
    lesson_ids: ['j1-longevity-risk', 'j1-sequence-of-returns-risk'],
    inputs: [
      { id: 'portfolio', label: 'Portfolio at retirement', type: 'money', default: 1000000, min: 1 },
      { id: 'withdrawal_rate', label: 'First-year withdrawal rate', type: 'percent', default: 4, min: 0, max: 50 },
      { id: 'annual_return', label: 'Yearly return', type: 'percent', default: 5, min: -20, max: 20 },
      { id: 'inflation', label: 'Inflation', type: 'percent', default: 3, min: 0, max: 15 },
      { id: 'years', label: 'Years to test', type: 'years', default: 30, min: 1, max: 60 },
    ],
    outputs: [
      { id: 'first_withdrawal', label: 'First-year withdrawal', unit: 'USD' },
      { id: 'lasted_years', label: 'Years before money runs out', unit: 'years' },
      { id: 'ending_balance', label: 'Balance at the end', unit: 'USD' },
    ],
    rule_keys: ['benchmarks.retirement.withdrawal_rate_reference'],
    assumptions: ['The same return every year (no good or bad sequences).', 'Withdrawals at the start of each year, raised by inflation.'],
    interpretation: 'Shows the reference rate from research for context, not as a safe number.',
    disclaimers: ['Real returns vary by year; the order of returns can matter as much as the average.'],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v, { rules }) {
    const t = new Trace();
    const p = read.num(v, 'portfolio');
    requirePositive(p, 'Portfolio', 'portfolio');
    const w = withdrawalPath(p, read.num(v, 'withdrawal_rate'), read.num(v, 'annual_return'), read.num(v, 'inflation'), read.num(v, 'years'));
    const ref = rules.number('benchmarks.retirement.withdrawal_rate_reference');
    t.add('First-year withdrawal', w.firstWithdrawal, 'USD', 'portfolio × rate');
    t.add('Ending balance', w.endingBalance);
    const yrs = read.int(v, 'years');
    return result(t, {
      headline: w.lastedYears === null ? { label: `Balance after ${yrs} years`, value: s(cents(w.endingBalance)), unit: 'USD' } : { label: 'Money lasts', value: String(w.lastedYears), unit: 'years' },
      meaning: w.lastedYears === null ? `With a steady return, the portfolio still holds money after ${yrs} years.` : `With a steady return, withdrawals can be fully paid for ${w.lastedYears} years.`,
      outputs: { first_withdrawal: s(w.firstWithdrawal), lasted_years: w.lastedYears === null ? '' : String(w.lastedYears), ending_balance: s(w.endingBalance) },
      interpretations: [{ tone: 'info', text: `Research on historical U.S. returns is often summarized as a ${ref.toString()}% starting rate for 30 years. That is a reference point, not a guarantee.` }],
      charts: [{ id: 'balance', kind: 'line', title: 'Portfolio balance', xLabel: 'Year', yUnit: 'USD', series: [{ name: 'Start of year', points: w.rows.map((r) => [r.year, cents(r.start).toNumber()]) }], summary: 'Balance at the start of each year of withdrawals.' }],
      tables: [{ id: 'years', title: 'Year by year', csv: true, columns: [ { id: 'year', label: 'Year', unit: 'number' }, { id: 'start', label: 'Start', unit: 'USD' }, { id: 'withdrawal', label: 'Withdrawal', unit: 'USD' }, { id: 'end', label: 'End', unit: 'USD' } ], rows: w.rows.map((r) => ({ year: r.year, start: s(cents(r.start)), withdrawal: s(cents(r.withdrawal)), end: s(cents(r.end)) })) }],
    });
  },
};
