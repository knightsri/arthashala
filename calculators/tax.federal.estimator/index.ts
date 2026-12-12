import { cents, federalTax } from '@arthashala/engine';
import { type Calculator, result, s } from '../framework.ts';
import { TAX_INPUTS, TAX_RULE_KEYS, toTaxInput } from './shared.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tax.federal.estimator',
    title: 'Federal income tax estimator',
    summary: 'Estimate federal income tax for the year, with a simple state estimate and payroll taxes.',
    track: 'H',
    module: 'H1',
    lesson_ids: ['h1-gross-to-taxable-income', 'h1-marginal-vs-effective-rates', 'h1-newer-deductions', 'h1-deductions-vs-credits'],
    inputs: TAX_INPUTS,
    outputs: [
      { id: 'federal_income_tax', label: 'Federal income tax', unit: 'USD' },
      { id: 'agi', label: 'Adjusted gross income', unit: 'USD' },
      { id: 'taxable_income', label: 'Taxable income', unit: 'USD' },
      { id: 'marginal_rate', label: 'Marginal bracket', unit: 'percent' },
      { id: 'effective_rate', label: 'Effective federal rate', unit: 'percent' },
      { id: 'state_tax', label: 'State tax estimate', unit: 'USD' },
      { id: 'payroll_tax', label: 'Payroll taxes (employee share)', unit: 'USD' },
      { id: 'balance', label: 'Refund (+) or amount due (−)', unit: 'USD' },
    ],
    rule_keys: TAX_RULE_KEYS,
    assumptions: ['Uses the bracket formula, not the IRS tax table bands.', 'Modified AGI is treated as AGI.', 'State tax is one effective rate you choose.'],
    interpretation: 'Explains marginal versus effective rate; no benchmark applies.',
    disclaimers: ['An estimate for learning, not a tax return.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const r = federalTax(toTaxInput(v), rules);
    const t = r.trace;
    return result(t, {
      headline: { label: `Federal income tax, ${rules.taxYear}`, value: s(r.federalIncomeTax), unit: 'USD' },
      meaning: `Your top bracket is ${r.marginalRate.mul(100).toString()}%, but overall federal income tax is ${r.effectiveRate.mul(100).toDecimalPlaces(1).toString()}% of total income, because each slice of income is taxed at its own rate.`,
      outputs: {
        federal_income_tax: s(r.federalIncomeTax),
        agi: s(r.agi),
        taxable_income: s(r.taxableIncome),
        marginal_rate: s(r.marginalRate.mul(100)),
        effective_rate: s(r.effectiveRate.mul(100)),
        state_tax: s(r.stateTax),
        payroll_tax: s(r.payroll.total),
        balance: s(r.balance),
        deduction: s(r.deduction),
        used_itemized: r.usedItemized ? 'yes' : 'no',
      },
      interpretations: r.withholding.gt(0)
        ? [{ tone: r.balance.gte(0) ? 'good' : 'watch', text: r.balance.gte(0) ? `Withholding covers the estimate with ${cents(r.balance).toString()} dollars to spare.` : `Withholding falls ${cents(r.balance.abs()).toString()} dollars short of the estimate.` }]
        : [],
      tables: [{
        id: 'summary', title: 'Tax summary', csv: true,
        columns: [ { id: 'line', label: 'Line', unit: 'text' }, { id: 'amount', label: 'Amount', unit: 'USD' } ],
        rows: [
          ['Total income', r.grossIncome], ['Adjusted gross income', r.agi], [r.usedItemized ? 'Itemized deduction' : 'Standard deduction', r.deduction],
          ['Senior deduction', r.seniorDeduction], ['Tips, overtime and car loan deductions', r.tipsDeduction.plus(r.overtimeDeduction).plus(r.carLoanDeduction)],
          ['Taxable income', r.taxableIncome], ['Tax before credits', r.taxBeforeCredits], ['Credits', r.nonrefundableCredits.plus(r.refundableCredits)],
          ['Federal income tax', r.federalIncomeTax], ['State tax estimate', r.stateTax], ['Payroll taxes', r.payroll.total],
        ].map(([line, amount]) => ({ line: String(line), amount: s(cents(amount as never)) })),
      }],
    });
  },
};
