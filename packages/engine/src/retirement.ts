import { type Dec, type Num, ONE, ZERO, d, max, min, pct, pos, roundUpTo } from './money.ts';
import { type FilingStatus, MissingRuleError, type RuleSource } from './rules.ts';
import { annuityFactor, growingAnnuityPV, growth } from './tvm.ts';

export interface NeedsInput {
  currentAge: Num;
  retirementAge: Num;
  lifeExpectancy: Num;
  currentIncome: Num;
  method: 'replacement' | 'expense';
  /** percent */
  replacementRatio: Num;
  annualExpenses: Num;
  /** Pensions and Social Security per year in today's dollars */
  otherIncome: Num;
  inflation: Num;
  returnPre: Num;
  returnPost: Num;
  currentSavings: Num;
  annualContribution: Num;
}

/** Deterministic retirement needs: one average return and one inflation rate. */
export function retirementNeeds(x: NeedsInput) {
  const yearsToRetire = pos(d(x.retirementAge).minus(x.currentAge));
  const yearsInRetirement = pos(d(x.lifeExpectancy).minus(x.retirementAge));
  const needToday =
    x.method === 'replacement' ? d(x.currentIncome).mul(pct(x.replacementRatio)) : d(x.annualExpenses);
  const gapToday = pos(needToday.minus(x.otherIncome));
  const inf = pct(x.inflation);
  const firstYear = gapToday.mul(growth(inf, yearsToRetire));
  const nestEgg = growingAnnuityPV(firstYear, pct(x.returnPost), inf, yearsInRetirement, true);
  const rp = pct(x.returnPre);
  const projected = d(x.currentSavings)
    .mul(growth(rp, yearsToRetire))
    .plus(d(x.annualContribution).mul(annuityFactor(rp, yearsToRetire)));
  const gap = nestEgg.minus(projected);
  const factor = annuityFactor(rp, yearsToRetire);
  const extraAnnual = gap.gt(0) && factor.gt(0) ? gap.div(factor) : ZERO;
  return { yearsToRetire, yearsInRetirement, needToday, gapToday, firstYear, nestEgg, projected, gap, extraAnnual };
}

export function savingsGap(target: Num, current: Num, years: Num, annualReturnPct: Num, annualContribution: Num) {
  const r = pct(annualReturnPct);
  const projected = d(current).mul(growth(r, years)).plus(d(annualContribution).mul(annuityFactor(r, years)));
  const gap = d(target).minus(projected);
  const factor = annuityFactor(r, years);
  const extraAnnual = gap.gt(0) && factor.gt(0) ? gap.div(factor) : ZERO;
  return { projected, gap, extraAnnual, extraMonthly: extraAnnual.div(12) };
}

export interface WithdrawalYear {
  year: number;
  start: Dec;
  withdrawal: Dec;
  end: Dec;
}

/** Withdraw an inflation-adjusted amount at the start of each year, then grow the rest. */
export function withdrawalPath(portfolio: Num, withdrawalRatePct: Num, annualReturnPct: Num, inflationPct: Num, years: Num) {
  const r = pct(annualReturnPct);
  const inf = pct(inflationPct);
  const first = d(portfolio).mul(pct(withdrawalRatePct));
  const rows: WithdrawalYear[] = [];
  let balance = d(portfolio);
  let lastedYears: number | null = null;
  const N = Math.min(100, Math.max(1, d(years).toNumber()));
  for (let y = 1; y <= N; y++) {
    const want = first.mul(growth(inf, y - 1));
    const withdrawal = min(want, balance);
    const end = balance.minus(withdrawal).mul(ONE.plus(r));
    rows.push({ year: y, start: balance, withdrawal, end });
    balance = end;
    if (withdrawal.lt(want) || balance.lte(0)) {
      lastedYears = withdrawal.lt(want) ? y - 1 : y;
      if (balance.lte(0)) break;
    }
  }
  return { firstWithdrawal: first, rows, endingBalance: max(0, balance), lastedYears };
}

function tableLookup(rules: RuleSource, key: string, birthYear: number, field: string): number {
  for (const row of rules.table(key)) {
    const from = row.born_from === null || row.born_from === undefined ? -Infinity : Number(row.born_from);
    const to = row.born_to === null || row.born_to === undefined ? Infinity : Number(row.born_to);
    if (birthYear >= from && birthYear <= to) return Number(row[field]);
  }
  throw new MissingRuleError(key, `no row for birth year ${birthYear}`);
}

export function rmdStartAge(rules: RuleSource, birthYear: number): number {
  return tableLookup(rules, 'retirement.rmd.start_age', birthYear, 'age');
}

export function fullRetirementAgeMonths(rules: RuleSource, birthYear: number): number {
  return tableLookup(rules, 'social_security.full_retirement_age', birthYear, 'months');
}

export function uniformLifetimePeriod(rules: RuleSource, age: number): Dec {
  const rows = rules.table('retirement.rmd.uniform_lifetime_table');
  let best: Dec | null = null;
  for (const row of rows) {
    const a = Number(row.age);
    if (a === age) return d(row.period as number);
    if (a <= age) best = d(row.period as number);
  }
  if (best === null) throw new MissingRuleError('retirement.rmd.uniform_lifetime_table', `no row for age ${age}`);
  return best;
}

export function rmd(rules: RuleSource, birthYear: number, balance: Num, distributionYear: number) {
  const age = distributionYear - birthYear;
  const startAge = rmdStartAge(rules, birthYear);
  if (age < startAge) return { required: false as const, age, startAge, period: null, amount: ZERO };
  const period = uniformLifetimePeriod(rules, age);
  return { required: true as const, age, startAge, period, amount: d(balance).div(period) };
}

/** Partial-limit formula shared by the IRA deduction and Roth contribution phase-outs. */
export function phasedLimit(rules: RuleSource, limit: Dec, magi: Num, start: Dec, end: Dec): Dec {
  const m = d(magi);
  if (m.lte(start)) return limit;
  if (m.gte(end)) return ZERO;
  const raw = limit.mul(end.minus(m)).div(end.minus(start));
  const rounded = roundUpTo(raw, rules.money('retirement.ira.phaseout_rounding'));
  return min(limit, max(rounded, rules.money('retirement.ira.phaseout_minimum')));
}

export interface LimitInput {
  birthYear: number;
  filingStatus: FilingStatus;
  magi: Num;
  priorYearFicaWages: Num;
  coveredByPlan: boolean;
  spouseCovered: boolean;
  plannedDeferral: Num;
  plannedIra: Num;
}

export function contributionLimits(rules: RuleSource, x: LimitInput) {
  const age = rules.taxYear - x.birthYear;
  const base = rules.money('retirement.401k.elective_deferral_limit');
  let catchUp = ZERO;
  let catchUpKind: 'none' | '50' | '60-63' = 'none';
  if (age >= 60 && age <= 63 && rules.has('retirement.401k.catch_up_60_63')) {
    catchUp = rules.money('retirement.401k.catch_up_60_63');
    catchUpKind = '60-63';
  } else if (age >= 50) {
    catchUp = rules.money('retirement.401k.catch_up_50');
    catchUpKind = '50';
  }
  const deferralLimit = base.plus(catchUp);
  const rothCatchUpRequired =
    catchUp.gt(0) && d(x.priorYearFicaWages).gt(rules.money('retirement.401k.roth_catch_up_wage_threshold'));

  const iraBase = rules.money('retirement.ira.contribution_limit');
  const iraLimit = age >= 50 ? iraBase.plus(rules.money('retirement.ira.catch_up_50')) : iraBase;

  let deductibleIra = iraLimit;
  let deductionRule: 'full' | 'covered' | 'spouse_covered' = 'full';
  const fs = x.filingStatus;
  if (x.coveredByPlan) {
    const range = rules.rangeBy('retirement.ira.deduction_phaseout.covered', fs);
    deductibleIra = phasedLimit(rules, iraLimit, x.magi, range.start, range.end);
    deductionRule = 'covered';
  } else if (x.spouseCovered && fs === 'mfj') {
    const range = rules.rangeBy('retirement.ira.deduction_phaseout.spouse_covered', fs);
    deductibleIra = phasedLimit(rules, iraLimit, x.magi, range.start, range.end);
    deductionRule = 'spouse_covered';
  }
  const rothRange = rules.rangeBy('retirement.roth_ira.income_phaseout', fs);
  const rothLimit = phasedLimit(rules, iraLimit, x.magi, rothRange.start, rothRange.end);

  return {
    age,
    deferralBase: base,
    catchUp,
    catchUpKind,
    deferralLimit,
    rothCatchUpRequired,
    deferralRoom: deferralLimit.minus(x.plannedDeferral),
    iraLimit,
    deductibleIra,
    deductionRule,
    rothLimit,
    iraRoom: iraLimit.minus(x.plannedIra),
  };
}

/** Same pre-tax dollars into a traditional account vs a Roth account. */
export function traditionalVsRoth(contribution: Num, years: Num, annualReturnPct: Num, taxNowPct: Num, taxLaterPct: Num) {
  const g = growth(pct(annualReturnPct), years);
  const traditionalGross = d(contribution).mul(g);
  const traditionalAfterTax = traditionalGross.mul(ONE.minus(pct(taxLaterPct)));
  const rothContribution = d(contribution).mul(ONE.minus(pct(taxNowPct)));
  const rothAfterTax = rothContribution.mul(g);
  return { traditionalGross, traditionalAfterTax, rothContribution, rothAfterTax, difference: rothAfterTax.minus(traditionalAfterTax) };
}
