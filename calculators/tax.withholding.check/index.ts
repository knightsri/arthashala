import { Trace, cents, d, max, pos } from '@arthashala/engine';
import type { FilingStatus } from '@arthashala/engine';
import { FILING_STATUS_OPTIONS, type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tax.withholding.check',
    title: 'Withholding check',
    summary: 'Will withholding by year end cover your tax, and does it meet a safe harbor?',
    track: 'H',
    module: 'H1',
    lesson_ids: ['h1-withholding-and-safe-harbor'],
    inputs: [
      { id: 'filing_status', label: 'Filing status', type: 'select', default: 'single', options: FILING_STATUS_OPTIONS, profile: 'filing_status' },
      { id: 'projected_tax', label: 'Projected federal income tax for this year', type: 'money', default: 9800, min: 0, help: 'Use the federal tax estimator to get this.' },
      { id: 'withheld_to_date', label: 'Withheld so far this year', type: 'money', default: 6200, min: 0 },
      { id: 'per_paycheck', label: 'Withheld per paycheck', type: 'money', default: 310, min: 0 },
      { id: 'paychecks_left', label: 'Paychecks left this year', type: 'integer', default: 8, min: 0, max: 60 },
      { id: 'prior_year_tax', label: 'Last year’s total tax', type: 'money', default: 9100, min: 0 },
      { id: 'prior_year_agi', label: 'Last year’s AGI', type: 'money', default: 78000, min: 0 },
    ],
    outputs: [
      { id: 'projected_withholding', label: 'Projected withholding by year end', unit: 'USD' },
      { id: 'balance', label: 'Refund (+) or amount due (−)', unit: 'USD' },
      { id: 'safe_harbor', label: 'Safe-harbor target', unit: 'USD' },
      { id: 'extra_per_paycheck', label: 'Extra per paycheck to reach the target', unit: 'USD' },
    ],
    rule_keys: [
      'tax.estimated.penalty_threshold',
      'tax.estimated.safe_harbor_current_year',
      'tax.estimated.safe_harbor_prior_year',
      'tax.estimated.safe_harbor_prior_year_high_income',
      'tax.estimated.high_income_agi',
    ],
    assumptions: ['Withholding stays the same for the rest of the year.', 'No estimated tax payments are made.'],
    interpretation: 'Meeting the smaller of the two safe-harbor amounts generally avoids an underpayment penalty.',
    disclaimers: ['Penalty rules have exceptions; IRS Publication 505 explains them.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const t = new Trace();
    const fs = read.str(v, 'filing_status', 'single') as FilingStatus;
    const tax = read.num(v, 'projected_tax');
    const will = read.num(v, 'withheld_to_date').plus(read.num(v, 'per_paycheck').mul(read.num(v, 'paychecks_left')));
    t.add('Projected withholding', will, 'USD', 'withheld so far + per paycheck × paychecks left');
    const balance = will.minus(tax);
    t.add('Refund or amount due', balance, 'USD', 'withholding − projected tax');
    const current = tax.mul(rules.rate('tax.estimated.safe_harbor_current_year'));
    const high = read.num(v, 'prior_year_agi').gt(rules.moneyBy('tax.estimated.high_income_agi', fs));
    const priorShare = rules.rate(high ? 'tax.estimated.safe_harbor_prior_year_high_income' : 'tax.estimated.safe_harbor_prior_year');
    const prior = read.num(v, 'prior_year_tax').mul(priorShare);
    t.add('Current-year safe harbor', current, 'USD', 'projected tax × current-year share');
    t.add('Prior-year safe harbor', prior, 'USD', `last year’s tax × ${priorShare.mul(100).toString()}%`);
    const target = d(prior).lt(current) ? prior : current;
    t.add('Safe-harbor target', target, 'USD', 'the smaller of the two');
    const shortBy = pos(target.minus(will));
    const left = read.int(v, 'paychecks_left');
    const extra = left > 0 ? shortBy.div(left) : shortBy;
    const owe = pos(tax.minus(will));
    const underThreshold = owe.lt(rules.money('tax.estimated.penalty_threshold'));
    return result(t, {
      headline: { label: balance.gte(0) ? 'Projected refund' : 'Projected amount due', value: s(cents(balance.abs())), unit: 'USD' },
      meaning: shortBy.isZero()
        ? 'Projected withholding meets a safe harbor, so an underpayment penalty generally would not apply.'
        : underThreshold
          ? 'Withholding misses the safe harbor, but the amount due is under the penalty threshold.'
          : `Withholding is about ${cents(shortBy).toString()} dollars short of the safe harbor. Spreading that over the remaining paychecks is ${cents(extra).toString()} dollars each.`,
      outputs: { projected_withholding: s(will), balance: s(balance), safe_harbor: s(target), extra_per_paycheck: s(max(0, extra)) },
    });
  },
};
