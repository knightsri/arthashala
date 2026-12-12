import { Trace, cents, contributionLimits } from '@arthashala/engine';
import type { FilingStatus } from '@arthashala/engine';
import { FILING_STATUS_OPTIONS, type Calculator, type Interpretation, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'retirement.accounts.limit_checker',
    title: 'Contribution limit checker',
    summary: 'Your workplace plan and IRA limits for the year, including catch-ups and income phase-outs.',
    track: 'J',
    module: 'J2',
    lesson_ids: ['j2-401k-403b-and-457b-plans', 'j2-traditional-vs-roth-iras', 'j2-catch-up-contributions', 'j2-roth-catch-up-for-higher-earners'],
    inputs: [
      { id: 'birth_year', label: 'Birth year', type: 'year', default: 1975, min: 1900, max: 2020, profile: 'birth_year' },
      { id: 'filing_status', label: 'Filing status', type: 'select', default: 'single', options: FILING_STATUS_OPTIONS, profile: 'filing_status' },
      { id: 'magi', label: 'Modified AGI', type: 'money', default: 95000, min: 0 },
      { id: 'prior_year_fica_wages', label: 'Last year’s Social Security wages from this employer', type: 'money', default: 95000, min: 0 },
      { id: 'covered_by_plan', label: 'Covered by a workplace retirement plan', type: 'boolean', default: true },
      { id: 'spouse_covered', label: 'Spouse covered by a workplace plan', type: 'boolean', default: false },
      { id: 'planned_deferral', label: 'Planned 401(k)/403(b)/457(b) deferrals', type: 'money', default: 12000, min: 0 },
      { id: 'planned_ira', label: 'Planned IRA contributions', type: 'money', default: 3000, min: 0 },
    ],
    outputs: [
      { id: 'deferral_limit', label: 'Workplace plan deferral limit', unit: 'USD' },
      { id: 'deferral_room', label: 'Room left in the workplace plan', unit: 'USD' },
      { id: 'ira_limit', label: 'IRA limit', unit: 'USD' },
      { id: 'deductible_ira', label: 'Deductible traditional IRA amount', unit: 'USD' },
      { id: 'roth_limit', label: 'Roth IRA contribution allowed', unit: 'USD' },
      { id: 'roth_catch_up_required', label: 'Catch-ups must be Roth', unit: 'text' },
    ],
    rule_keys: [
      'retirement.401k.elective_deferral_limit',
      'retirement.401k.catch_up_50',
      'retirement.401k.catch_up_60_63',
      'retirement.401k.roth_catch_up_wage_threshold',
      'retirement.ira.contribution_limit',
      'retirement.ira.catch_up_50',
      'retirement.ira.deduction_phaseout.covered',
      'retirement.ira.deduction_phaseout.spouse_covered',
      'retirement.roth_ira.income_phaseout',
      'retirement.ira.phaseout_rounding',
      'retirement.ira.phaseout_minimum',
    ],
    assumptions: ['Age is your age on December 31 of the tax year.', 'The IRA limit is shared between traditional and Roth IRAs.', 'Plans decide whether to offer catch-ups.'],
    interpretation: 'Compares planned contributions with the limits.',
    disclaimers: ['Some plans and employers have additional limits.'],
    tests: 'golden.json',
    version: '1.0.0',
    tax_sensitive: true,
  },
  compute(v, { rules }) {
    const t = new Trace();
    const x = contributionLimits(rules, {
      birthYear: read.int(v, 'birth_year'),
      filingStatus: read.str(v, 'filing_status', 'single') as FilingStatus,
      magi: read.num(v, 'magi'),
      priorYearFicaWages: read.num(v, 'prior_year_fica_wages'),
      coveredByPlan: read.bool(v, 'covered_by_plan'),
      spouseCovered: read.bool(v, 'spouse_covered'),
      plannedDeferral: read.num(v, 'planned_deferral'),
      plannedIra: read.num(v, 'planned_ira'),
    });
    t.add('Age at year end', x.age, 'years', 'tax year − birth year');
    t.add('Base deferral limit', x.deferralBase);
    if (x.catchUp.gt(0)) t.add(x.catchUpKind === '60-63' ? 'Catch-up (ages 60 to 63)' : 'Catch-up (age 50+)', x.catchUp);
    t.add('Workplace plan limit', x.deferralLimit, 'USD', 'base + catch-up');
    t.add('IRA limit', x.iraLimit);
    t.add('Deductible traditional IRA', x.deductibleIra, 'USD', x.deductionRule === 'full' ? 'no phase-out applies' : 'limit × (end − MAGI) ÷ (end − start), rounded up');
    t.add('Roth IRA allowed', x.rothLimit, 'USD', 'limit × (end − MAGI) ÷ (end − start), rounded up');
    const ints: Interpretation[] = [];
    if (x.deferralRoom.lt(0)) ints.push({ tone: 'concern', text: `Planned deferrals exceed the limit by ${cents(x.deferralRoom.abs()).toString()} dollars.` });
    else ints.push({ tone: 'good', text: `${cents(x.deferralRoom).toString()} dollars of room left in the workplace plan.` });
    if (x.iraRoom.lt(0)) ints.push({ tone: 'concern', text: `Planned IRA contributions exceed the limit by ${cents(x.iraRoom.abs()).toString()} dollars.` });
    if (x.rothCatchUpRequired) ints.push({ tone: 'info', text: 'Last year’s wages were above the threshold, so catch-up contributions must go in as Roth.' });
    return result(t, {
      headline: { label: `Workplace plan limit, ${rules.taxYear}`, value: s(x.deferralLimit), unit: 'USD' },
      meaning: `At age ${x.age} you can defer up to this amount into a 401(k), 403(b) or governmental 457(b), and contribute up to ${x.iraLimit.toString()} dollars across IRAs.`,
      outputs: {
        deferral_limit: s(x.deferralLimit), deferral_room: s(x.deferralRoom), ira_limit: s(x.iraLimit), deductible_ira: s(x.deductibleIra), roth_limit: s(x.rothLimit),
        roth_catch_up_required: x.rothCatchUpRequired ? 'yes' : 'no', age: String(x.age),
      },
      interpretations: ints,
    });
  },
};
