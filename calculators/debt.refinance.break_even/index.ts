import { Trace, amortize, cents } from '@arthashala/engine';
import { type Calculator, read, requirePositive, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'debt.refinance.break_even',
    title: 'Refinance break-even',
    summary: 'How many months until a lower payment repays the cost of refinancing.',
    track: 'C',
    module: 'C2',
    lesson_ids: ['c2-refinancing-and-helocs'],
    inputs: [
      { id: 'balance', label: 'Current balance', type: 'money', default: 240000, min: 0 },
      { id: 'current_rate', label: 'Current rate', type: 'percent', default: 7.25, min: 0, max: 50 },
      { id: 'remaining_months', label: 'Months left on current loan', type: 'months', default: 330, min: 1 },
      { id: 'new_rate', label: 'New rate', type: 'percent', default: 6.25, min: 0, max: 50 },
      { id: 'new_term_months', label: 'New term in months', type: 'months', default: 360, min: 1 },
      { id: 'closing_costs', label: 'Closing costs paid in cash', type: 'money', default: 4800, min: 0 },
    ],
    outputs: [
      { id: 'current_payment', label: 'Current payment', unit: 'USD' },
      { id: 'new_payment', label: 'New payment', unit: 'USD' },
      { id: 'monthly_savings', label: 'Monthly savings', unit: 'USD' },
      { id: 'break_even_months', label: 'Break-even', unit: 'months' },
      { id: 'lifetime_difference', label: 'Lifetime cost difference', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Closing costs are paid in cash, not added to the loan.', 'You keep the loan until it is paid off.'],
    interpretation: 'Break-even shorter than the time you expect to keep the loan favors refinancing on cost alone.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const bal = read.num(v, 'balance');
    requirePositive(bal, 'Balance', 'balance');
    const cur = amortize(bal, read.num(v, 'current_rate'), read.num(v, 'remaining_months'));
    const neu = amortize(bal, read.num(v, 'new_rate'), read.num(v, 'new_term_months'));
    const costs = read.num(v, 'closing_costs');
    const save = cur.payment.minus(neu.payment);
    t.add('Current payment', cur.payment, 'USD', 'amortizing payment on the remaining term');
    t.add('New payment', neu.payment);
    t.add('Monthly savings', save, 'USD', 'current − new');
    const be = save.gt(0) ? costs.div(save).ceil() : null;
    if (be) t.add('Break-even', be, 'months', 'closing costs ÷ monthly savings, rounded up');
    const life = cur.totalInterest.minus(neu.totalInterest.plus(costs));
    t.add('Remaining interest now', cur.totalInterest);
    t.add('Interest on new loan + costs', neu.totalInterest.plus(costs));
    if (neu.months > cur.months) t.note('The new loan runs longer than the current one, so lower payments can still mean more total interest.');
    return result(t, {
      headline: { label: 'Break-even', value: be ? be.toString() : '—', unit: be ? 'months' : 'text' },
      meaning: be
        ? `The ${cents(costs).toString()} dollars of costs are repaid by lower payments after ${be.toString()} months.`
        : 'The new payment is not lower, so there is no break-even on payments.',
      outputs: { current_payment: s(cur.payment), new_payment: s(neu.payment), monthly_savings: s(save), break_even_months: be ? be.toString() : '', lifetime_difference: s(life) },
      interpretations: [{ tone: life.gte(0) ? 'good' : 'watch', text: life.gte(0) ? `Over the full life, total cost falls by ${cents(life).toString()} dollars.` : `Over the full life, total cost rises by ${cents(life.abs()).toString()} dollars, mostly from restarting the term.` }],
    });
  },
};
