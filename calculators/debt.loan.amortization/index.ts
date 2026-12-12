import { Trace, amortize, cents, pct } from '@arthashala/engine';
import { type Calculator, InputError, read, requirePositive, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'debt.loan.amortization',
    title: 'Loan amortization',
    summary: 'Monthly payment, full schedule, and what extra payments save.',
    track: 'C',
    module: 'C2',
    lesson_ids: ['c2-how-amortization-works', 'c2-refinancing-and-helocs'],
    inputs: [
      { id: 'principal', label: 'Loan amount', type: 'money', default: 25000, min: 1 },
      { id: 'rate', label: 'Interest rate (APR)', type: 'percent', default: 7.5, min: 0, max: 100 },
      { id: 'term_months', label: 'Term in months', type: 'months', default: 60, min: 1, max: 600 },
      { id: 'extra_monthly', label: 'Extra paid each month', type: 'money', default: 0, min: 0 },
    ],
    outputs: [
      { id: 'payment', label: 'Monthly payment', unit: 'USD' },
      { id: 'total_interest', label: 'Total interest', unit: 'USD' },
      { id: 'months', label: 'Months to pay off', unit: 'months' },
      { id: 'interest_saved', label: 'Interest saved by extra payments', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Interest accrues monthly at APR ÷ 12 and is rounded to cents.', 'Extra payments go entirely to principal.'],
    interpretation: 'Shows cost of borrowing; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const p = read.num(v, 'principal');
    requirePositive(p, 'Loan amount', 'principal');
    const rate = read.num(v, 'rate');
    const n = read.num(v, 'term_months');
    requirePositive(n, 'Term', 'term_months');
    const extra = read.num(v, 'extra_monthly');
    let base;
    let withExtra;
    try {
      base = amortize(p, rate, n);
      withExtra = extra.gt(0) ? amortize(p, rate, n, extra) : base;
    } catch (e) {
      throw new InputError((e as Error).message);
    }
    const saved = base.totalInterest.minus(withExtra.totalInterest);
    t.add('Monthly rate', pct(rate).div(12).mul(100), 'percent', 'APR ÷ 12');
    t.add('Monthly payment', base.payment, 'USD', 'P × r ÷ (1 − (1 + r)^−n)');
    t.add('Total interest (no extra)', base.totalInterest);
    if (extra.gt(0)) {
      t.add('Total interest with extra', withExtra.totalInterest);
      t.add('Months with extra', withExtra.months, 'months');
    }
    const rows = withExtra.rows;
    const yearly: [number, number][] = rows.filter((r) => r.month % 12 === 0 || r.month === rows.length).map((r) => [r.month, r.balance.toNumber()]);
    return result(t, {
      headline: { label: 'Monthly payment', value: s(base.payment), unit: 'USD' },
      meaning: extra.gt(0)
        ? `Paying ${cents(extra).toString()} dollars extra each month ends the loan in ${withExtra.months} months instead of ${base.months} and saves ${cents(saved).toString()} dollars of interest.`
        : `Over ${base.months} months, the loan costs ${cents(base.totalInterest).toString()} dollars in interest on top of the amount borrowed.`,
      outputs: { payment: s(base.payment), total_interest: s(withExtra.totalInterest), months: String(withExtra.months), interest_saved: s(saved) },
      charts: [{ id: 'balance', kind: 'line', title: 'Balance over time', xLabel: 'Month', yUnit: 'USD', series: [{ name: 'Balance', points: [[0, p.toNumber()], ...yearly] }], summary: `The balance falls to zero in month ${withExtra.months}.` }],
      tables: [{ id: 'schedule', title: 'Amortization schedule', csv: true, columns: [
        { id: 'month', label: 'Month', unit: 'number' }, { id: 'payment', label: 'Payment', unit: 'USD' }, { id: 'interest', label: 'Interest', unit: 'USD' }, { id: 'principal', label: 'Principal', unit: 'USD' }, { id: 'balance', label: 'Balance', unit: 'USD' },
      ], rows: rows.map((r) => ({ month: r.month, payment: s(r.payment), interest: s(r.interest), principal: s(r.principal), balance: s(r.balance) })) }],
    });
  },
};
