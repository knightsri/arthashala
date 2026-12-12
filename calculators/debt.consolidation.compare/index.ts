import { Trace, amortize, cents, d, minimumsOnly, pct, sum } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';
import { DEBT_FIELDS, DEFAULT_DEBTS, toDebts } from '../debt.payoff.planner/index.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'debt.consolidation.compare',
    title: 'Consolidation comparison',
    summary: 'Compare paying debts separately with rolling them into one loan.',
    track: 'C',
    module: 'C2',
    lesson_ids: ['c2-consolidation-and-balance-transfers'],
    inputs: [
      { id: 'debts', label: 'Debts', type: 'list', profile: 'debts', default: DEFAULT_DEBTS.slice(0, 2), fields: DEBT_FIELDS },
      { id: 'loan_rate', label: 'Consolidation loan APR', type: 'percent', default: 12, min: 0, max: 100 },
      { id: 'loan_term_months', label: 'Loan term in months', type: 'months', default: 36, min: 1, max: 360 },
      { id: 'origination_fee_pct', label: 'Origination fee', type: 'percent', default: 4, min: 0, max: 20 },
    ],
    outputs: [
      { id: 'current_interest', label: 'Interest paying minimums', unit: 'USD' },
      { id: 'current_months', label: 'Months paying minimums', unit: 'months' },
      { id: 'loan_payment', label: 'Loan payment', unit: 'USD' },
      { id: 'loan_cost', label: 'Loan interest plus fee', unit: 'USD' },
      { id: 'difference', label: 'Difference', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Current debts are paid at their minimums until gone.', 'The fee is added to the loan amount.', 'No new charges on the old cards.'],
    interpretation: 'Compares total cost and timeline.',
    disclaimers: ['A lower payment from a longer term can cost more in total.'],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const debts = toDebts(read.list(v, 'debts'));
    const total = sum(debts.map((x) => d(x.balance)));
    if (total.lte(0)) throw new InputError('Add at least one debt with a balance.', 'debts');
    const now = minimumsOnly(debts);
    const fee = cents(total.mul(pct(read.num(v, 'origination_fee_pct'))));
    const loan = amortize(total.plus(fee), read.num(v, 'loan_rate'), read.num(v, 'loan_term_months'));
    const loanCost = loan.totalInterest.plus(fee);
    const diff = now.totalInterest.minus(loanCost);
    const mins = sum(debts.map((x) => d(x.minPayment)));
    t.add('Total balances', total);
    t.add('Interest at minimums', now.totalInterest);
    t.add('Origination fee', fee, 'USD', 'balances × fee %');
    t.add('Loan payment', loan.payment);
    t.add('Loan interest plus fee', loanCost);
    if (!now.paidOff) t.note('At least one minimum payment does not cover its interest, so that debt would never be paid off at the minimum.');
    return result(t, {
      headline: { label: diff.gte(0) ? 'Consolidating saves' : 'Consolidating costs more by', value: s(cents(diff.abs())), unit: 'USD' },
      meaning: `The loan payment is ${loan.payment.toString()} dollars a month versus ${cents(mins).toString()} in current minimums, and it ends in ${loan.months} months versus ${now.months}.`,
      outputs: { current_interest: s(now.totalInterest), current_months: String(now.months), loan_payment: s(loan.payment), loan_cost: s(loanCost), difference: s(diff) },
    });
  },
};
