import { Trace, cents, d, pct, simulateFixedPayment } from '@arthashala/engine';
import { type Calculator, InputError, read, requirePositive, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'debt.transfer.balance_transfer',
    title: 'Balance transfer analyzer',
    summary: 'Is a promotional balance transfer cheaper after the fee?',
    track: 'C',
    module: 'C2',
    lesson_ids: ['c2-consolidation-and-balance-transfers'],
    inputs: [
      { id: 'balance', label: 'Balance to move', type: 'money', default: 6000, min: 0 },
      { id: 'current_rate', label: 'Current APR', type: 'percent', default: 24, min: 0, max: 100 },
      { id: 'monthly_payment', label: 'Monthly payment', type: 'money', default: 300, min: 0 },
      { id: 'promo_rate', label: 'Promotional APR', type: 'percent', default: 0, min: 0, max: 100 },
      { id: 'promo_months', label: 'Promotional months', type: 'months', default: 15, min: 0, max: 60 },
      { id: 'transfer_fee_pct', label: 'Transfer fee', type: 'percent', default: 3, min: 0, max: 20 },
      { id: 'post_promo_rate', label: 'APR after the promotion', type: 'percent', default: 24, min: 0, max: 100 },
    ],
    outputs: [
      { id: 'stay_cost', label: 'Interest if you stay', unit: 'USD' },
      { id: 'transfer_cost', label: 'Fee plus interest if you transfer', unit: 'USD' },
      { id: 'savings', label: 'Difference', unit: 'USD' },
      { id: 'balance_at_promo_end', label: 'Balance left when the promotion ends', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['The fee is added to the transferred balance.', 'The same monthly payment is made in both cases.', 'No new purchases are made.'],
    interpretation: 'Compares total cost of the two paths.',
    disclaimers: ['Card terms vary. Late payments can end a promotional rate early.'],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const bal = read.num(v, 'balance');
    const pay = read.num(v, 'monthly_payment');
    requirePositive(bal, 'Balance', 'balance');
    requirePositive(pay, 'Monthly payment', 'monthly_payment');
    const cur = read.num(v, 'current_rate');
    const promo = read.num(v, 'promo_rate');
    const pm = read.int(v, 'promo_months');
    const post = read.num(v, 'post_promo_rate');
    const fee = cents(bal.mul(pct(read.num(v, 'transfer_fee_pct'))));
    const stay = simulateFixedPayment(bal, pay, () => cur);
    const move = simulateFixedPayment(bal.plus(fee), pay, (m) => (m <= pm ? promo : post));
    if (!stay.paidOff && !move.paidOff) throw new InputError('The payment does not cover the interest in either case. Try a larger payment.', 'monthly_payment');
    const stayCost = stay.totalInterest;
    const moveCost = move.totalInterest.plus(fee);
    const left = move.balances[pm - 1] ?? d(0);
    t.add('Transfer fee', fee, 'USD', 'balance × fee %');
    t.add('Interest if you stay', stayCost);
    t.add('Months if you stay', stay.months, 'months');
    t.add('Interest after transfer', move.totalInterest);
    t.add('Fee plus interest if you transfer', moveCost);
    t.add('Months if you transfer', move.months, 'months');
    const savings = stayCost.minus(moveCost);
    return result(t, {
      headline: { label: savings.gte(0) ? 'Transfer saves' : 'Transfer costs more by', value: s(cents(savings.abs())), unit: 'USD' },
      meaning: savings.gte(0)
        ? `After the ${fee.toString()} dollar fee, the transfer path costs ${cents(savings).toString()} dollars less, if every payment is on time and nothing new is charged.`
        : 'The fee and later rate outweigh the promotional savings at this payment.',
      outputs: { stay_cost: s(stayCost), transfer_cost: s(moveCost), savings: s(savings), balance_at_promo_end: s(left) },
      interpretations: left.gt(0) ? [{ tone: 'watch', text: `About ${cents(left).toString()} dollars would still be owed when the promotion ends and the rate rises.` }] : [{ tone: 'good', text: 'The balance is paid off before the promotion ends.' }],
    });
  },
};
