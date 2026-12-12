import type { d} from '@arthashala/engine';
import { Trace, ratio } from '@arthashala/engine';
import { type Calculator, type Interpretation, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'picture.ratios.dashboard',
    title: 'Ratio dashboard',
    summary: 'Key financial ratios next to common planning benchmarks you can change.',
    track: 'B',
    module: 'B1',
    lesson_ids: ['b1-key-ratios'],
    inputs: [
      { id: 'liquid_assets', label: 'Liquid assets (cash, savings)', type: 'money', default: 13200, min: 0, profile: 'liquid_assets' },
      { id: 'monthly_expenses', label: 'Essential monthly expenses', type: 'money', default: 3320, min: 0, profile: 'monthly_expenses' },
      { id: 'current_liabilities', label: 'Debts due within a year', type: 'money', default: 2100, min: 0, profile: 'current_liabilities' },
      { id: 'gross_monthly_income', label: 'Gross monthly income (before tax)', type: 'money', default: 6800, min: 0, profile: 'gross_monthly_income' },
      { id: 'housing_cost', label: 'Monthly housing cost', type: 'money', default: 1650, min: 0, help: 'Rent, or mortgage payment plus property tax and insurance.' },
      { id: 'monthly_debt_payments', label: 'Monthly debt payments (including housing)', type: 'money', default: 2290, min: 0 },
      { id: 'monthly_savings', label: 'Monthly saving (including employer match)', type: 'money', default: 750, min: 0 },
      { id: 'net_worth', label: 'Net worth', type: 'money', default: 31600, profile: 'net_worth' },
      { id: 'age', label: 'Age', type: 'integer', default: 31, min: 0, max: 120, advanced: true },
    ],
    outputs: [
      { id: 'emergency_months', label: 'Emergency fund (months)', unit: 'months' },
      { id: 'current_ratio', label: 'Current ratio', unit: 'ratio' },
      { id: 'housing_ratio', label: 'Housing ratio', unit: 'percent' },
      { id: 'dti', label: 'Debt-to-income', unit: 'percent' },
      { id: 'savings_rate', label: 'Savings rate', unit: 'percent' },
      { id: 'net_worth_to_income', label: 'Net worth to yearly income', unit: 'ratio' },
    ],
    rule_keys: [
      'benchmarks.emergency_fund.months_min',
      'benchmarks.emergency_fund.months_max',
      'benchmarks.current_ratio.min',
      'benchmarks.housing_ratio.max',
      'benchmarks.debt_to_income.max',
      'benchmarks.savings_rate.target',
    ],
    assumptions: ['Benchmarks are planning conventions, not rules. Change them in Settings.'],
    interpretation: 'Each ratio is compared with its benchmark from the benchmarks pack.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v, { rules }) {
    const t = new Trace();
    const n = (id: string) => read.num(v, id);
    const gross = n('gross_monthly_income');
    const ef = ratio(n('liquid_assets'), n('monthly_expenses'));
    const cr = ratio(n('liquid_assets'), n('current_liabilities'));
    const hr = ratio(n('housing_cost'), gross);
    const dti = ratio(n('monthly_debt_payments'), gross);
    const sr = ratio(n('monthly_savings'), gross);
    const nwi = ratio(n('net_worth'), gross.mul(12));
    const efMin = rules.number('benchmarks.emergency_fund.months_min');
    const efMax = rules.number('benchmarks.emergency_fund.months_max');
    const crMin = rules.number('benchmarks.current_ratio.min');
    const hrMax = rules.rate('benchmarks.housing_ratio.max');
    const dtiMax = rules.rate('benchmarks.debt_to_income.max');
    const srT = rules.rate('benchmarks.savings_rate.target');
    const ints: Interpretation[] = [];
    const pctText = (x: ReturnType<typeof d>) => `${x.mul(100).toDecimalPlaces(1).toString()}%`;
    if (ef) {
      t.add('Emergency fund months', ef, 'months', 'liquid assets ÷ essential monthly expenses');
      ints.push({ tone: ef.gte(efMin) ? 'good' : 'watch', text: `Emergency fund covers ${ef.toDecimalPlaces(1).toString()} months; the common convention is ${efMin.toString()} to ${efMax.toString()}.` });
    }
    if (cr) {
      t.add('Current ratio', cr, 'ratio', 'liquid assets ÷ debts due within a year');
      ints.push({ tone: cr.gte(crMin) ? 'good' : 'watch', text: `Liquid assets are ${cr.toDecimalPlaces(2).toString()} times near-term debts (convention: at least ${crMin.toString()}).` });
    }
    if (hr) {
      t.add('Housing ratio', hr.mul(100), 'percent', 'housing cost ÷ gross monthly income');
      ints.push({ tone: hr.lte(hrMax) ? 'good' : 'watch', text: `Housing takes ${pctText(hr)} of gross income (convention: at most ${pctText(hrMax)}).` });
    }
    if (dti) {
      t.add('Debt-to-income', dti.mul(100), 'percent', 'monthly debt payments ÷ gross monthly income');
      ints.push({ tone: dti.lte(dtiMax) ? 'good' : 'concern', text: `Debt payments take ${pctText(dti)} of gross income (convention: at most ${pctText(dtiMax)}).` });
    }
    if (sr) {
      t.add('Savings rate', sr.mul(100), 'percent', 'monthly saving ÷ gross monthly income');
      ints.push({ tone: sr.gte(srT) ? 'good' : 'watch', text: `Saving ${pctText(sr)} of gross income (common target: ${pctText(srT)}).` });
    }
    if (nwi) t.add('Net worth to yearly income', nwi, 'ratio', 'net worth ÷ (gross monthly income × 12)');
    const ok = ints.filter((i) => i.tone === 'good').length;
    return result(t, {
      headline: { label: 'Ratios meeting their benchmark', value: `${ok} of ${ints.length}`, unit: 'text' },
      meaning: 'Each ratio is compared with a planning convention. Missing one is a signal to look closer, not a verdict.',
      outputs: {
        emergency_months: ef ? s(ef) : '',
        current_ratio: cr ? s(cr) : '',
        housing_ratio: hr ? s(hr.mul(100)) : '',
        dti: dti ? s(dti.mul(100)) : '',
        savings_rate: sr ? s(sr.mul(100)) : '',
        net_worth_to_income: nwi ? s(nwi) : '',
      },
      interpretations: ints,
    });
  },
};
