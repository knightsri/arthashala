import { Trace, cents, growth, pct, retirementNeeds } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'retirement.needs.analysis',
    title: 'Retirement needs',
    summary: 'Estimate the nest egg a retirement needs and whether current saving gets there.',
    track: 'J',
    module: 'J1',
    lesson_ids: ['j1-replacement-ratio-vs-expense-method', 'j1-inflation-and-retirement', 'j1-longevity-risk'],
    inputs: [
      { id: 'current_age', label: 'Current age', type: 'integer', default: 40, min: 15, max: 100, profile: 'current_age' },
      { id: 'retirement_age', label: 'Retirement age', type: 'integer', default: 67, min: 30, max: 100 },
      { id: 'life_expectancy', label: 'Plan to age', type: 'integer', default: 95, min: 50, max: 120, help: 'Planning to a later age guards against outliving savings.' },
      { id: 'current_income', label: 'Current yearly income', type: 'money', default: 90000, min: 0, profile: 'annual_income' },
      { id: 'method', label: 'Method', type: 'select', default: 'replacement', options: [ { value: 'replacement', label: 'Replacement ratio' }, { value: 'expense', label: 'Expense method' } ] },
      { id: 'replacement_ratio', label: 'Replacement ratio', type: 'percent', default: 80, min: 0, max: 150, showIf: { id: 'method', in: ['replacement'] } },
      { id: 'annual_expenses', label: 'Expected yearly expenses in retirement (today’s dollars)', type: 'money', default: 60000, min: 0, showIf: { id: 'method', in: ['expense'] } },
      { id: 'other_income', label: 'Social Security and pensions per year (today’s dollars)', type: 'money', default: 26000, min: 0, help: 'Your Social Security statement at ssa.gov shows an estimate.' },
      { id: 'inflation', label: 'Inflation', type: 'percent', default: 3, min: 0, max: 15 },
      { id: 'return_pre', label: 'Return before retirement', type: 'percent', default: 6, min: -10, max: 20 },
      { id: 'return_post', label: 'Return during retirement', type: 'percent', default: 4.5, min: -10, max: 20 },
      { id: 'current_savings', label: 'Retirement savings today', type: 'money', default: 120000, min: 0, profile: 'retirement_savings' },
      { id: 'annual_contribution', label: 'Saving per year (including employer money)', type: 'money', default: 12000, min: 0 },
    ],
    outputs: [
      { id: 'nest_egg', label: 'Nest egg needed at retirement', unit: 'USD' },
      { id: 'projected', label: 'Projected savings at retirement', unit: 'USD' },
      { id: 'gap', label: 'Gap (− means surplus)', unit: 'USD' },
      { id: 'extra_annual', label: 'Extra saving per year to close the gap', unit: 'USD' },
      { id: 'first_year_need', label: 'First-year withdrawal (future dollars)', unit: 'USD' },
    ],
    rule_keys: ['benchmarks.retirement.replacement_ratio_min', 'benchmarks.retirement.replacement_ratio_max'],
    assumptions: ['One steady return and one inflation rate (real markets vary year to year).', 'Withdrawals rise with inflation and start at the beginning of each year.', 'Contributions are level and made at year end.', 'Taxes on withdrawals are not modeled separately.'],
    interpretation: 'Compares projected savings with the nest egg needed.',
    disclaimers: ['A single average return hides sequence-of-returns risk. Simulation ranges come in a later release.'],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v, { rules }) {
    const t = new Trace();
    const n = (id: string) => read.num(v, id);
    if (n('retirement_age').lt(n('current_age'))) throw new InputError('Retirement age must be at or after your current age.', 'retirement_age');
    if (n('life_expectancy').lte(n('retirement_age'))) throw new InputError('Plan-to age must be after retirement age.', 'life_expectancy');
    const method = read.str(v, 'method', 'replacement') as 'replacement' | 'expense';
    const x = retirementNeeds({
      currentAge: n('current_age'), retirementAge: n('retirement_age'), lifeExpectancy: n('life_expectancy'), currentIncome: n('current_income'),
      method, replacementRatio: n('replacement_ratio'), annualExpenses: n('annual_expenses'), otherIncome: n('other_income'), inflation: n('inflation'),
      returnPre: n('return_pre'), returnPost: n('return_post'), currentSavings: n('current_savings'), annualContribution: n('annual_contribution'),
    });
    t.add('Yearly need, today’s dollars', x.needToday, 'USD', method === 'replacement' ? 'income × replacement ratio' : 'expected expenses');
    t.add('Covered by savings, today’s dollars', x.gapToday, 'USD', 'need − Social Security and pensions');
    t.add('First-year withdrawal at retirement', x.firstYear, 'USD', 'today’s gap × (1 + inflation)^years to retirement');
    t.add('Nest egg needed', x.nestEgg, 'USD', 'present value of a growing annuity due over the retirement years');
    t.add('Projected savings', x.projected, 'USD', 'savings × (1+r)^n + yearly saving × ((1+r)^n − 1)/r');
    t.add('Gap', x.gap, 'USD', 'needed − projected');
    const ints = [];
    if (method === 'replacement') {
      const lo = rules.number('benchmarks.retirement.replacement_ratio_min');
      const hi = rules.number('benchmarks.retirement.replacement_ratio_max');
      ints.push({ tone: 'info' as const, text: `A commonly cited range for replacement ratios is ${lo.toString()}% to ${hi.toString()}% of pre-retirement income; needs vary widely.` });
    }
    const yrs = x.yearsToRetire.toNumber();
    const r = pct(n('return_pre'));
    const pts: [number, number][] = [];
    for (let y = 0; y <= yrs; y++) pts.push([n('current_age').toNumber() + y, cents(n('current_savings').mul(growth(r, y)).plus(r.isZero() ? n('annual_contribution').mul(y) : n('annual_contribution').mul(growth(r, y).minus(1)).div(r))).toNumber()]);
    return result(t, {
      headline: { label: x.gap.gt(0) ? 'Projected shortfall' : 'Projected surplus', value: s(cents(x.gap.abs())), unit: 'USD' },
      meaning: x.gap.gt(0)
        ? `With these assumptions, savings fall short by this much at retirement. Saving about ${cents(x.extraAnnual).toString()} dollars more each year would close it.`
        : 'With these assumptions, projected savings cover the nest egg. Small changes in return or inflation move this a lot, so try a few scenarios.',
      outputs: { nest_egg: s(x.nestEgg), projected: s(x.projected), gap: s(x.gap), extra_annual: s(x.extraAnnual), first_year_need: s(x.firstYear) },
      interpretations: ints,
      charts: [{ id: 'growth', kind: 'line', title: 'Savings until retirement', xLabel: 'Age', yUnit: 'USD', series: [{ name: 'Projected savings', points: pts }, { name: 'Nest egg needed', points: [[n('retirement_age').toNumber(), cents(x.nestEgg).toNumber()]] }], summary: `Projected savings reach ${cents(x.projected).toString()} dollars by age ${n('retirement_age').toString()} against ${cents(x.nestEgg).toString()} needed.` }],
    });
  },
};
