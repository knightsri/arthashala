import { type Dec, type Num, ZERO, cents, d, max, min, pos } from './money.ts';
import { type Bracket, type FilingStatus, type RuleSource } from './rules.ts';
import { Trace } from './trace.ts';

export interface TaxInput {
  filingStatus: FilingStatus;
  wages: Num;
  taxableInterest?: Num;
  ordinaryDividends?: Num;
  /** Part of ordinary dividends that is qualified */
  qualifiedDividends?: Num;
  ltGains?: Num;
  stGains?: Num;
  otherIncome?: Num;
  /** Pre-tax workplace retirement contributions taken out of wages */
  pretaxRetirement?: Num;
  iraDeduction?: Num;
  itemize?: 'auto' | 'standard' | 'itemized';
  saltPaid?: Num;
  mortgageInterest?: Num;
  charity?: Num;
  otherItemized?: Num;
  /** Number of filers age 65 or older (0-2) */
  age65Count?: Num;
  blindCount?: Num;
  qualifiedTips?: Num;
  qualifiedOvertime?: Num;
  carLoanInterest?: Num;
  children?: Num;
  otherDependents?: Num;
  /** Generic state effective rate in percent, applied to federal AGI */
  stateRate?: Num;
  withholding?: Num;
}

export interface TaxResult {
  grossIncome: Dec;
  agi: Dec;
  magi: Dec;
  standardDeduction: Dec;
  itemizedDeduction: Dec;
  saltAllowed: Dec;
  usedItemized: boolean;
  deduction: Dec;
  seniorDeduction: Dec;
  tipsDeduction: Dec;
  overtimeDeduction: Dec;
  carLoanDeduction: Dec;
  charitableNonItemizer: Dec;
  taxableIncome: Dec;
  ordinaryTaxable: Dec;
  preferentialIncome: Dec;
  ordinaryTax: Dec;
  capitalGainsTax: Dec;
  niit: Dec;
  taxBeforeCredits: Dec;
  nonrefundableCredits: Dec;
  refundableCredits: Dec;
  federalIncomeTax: Dec;
  marginalRate: Dec;
  effectiveRate: Dec;
  stateTax: Dec;
  payroll: { socialSecurity: Dec; medicare: Dec; additionalMedicare: Dec; total: Dec };
  totalTax: Dec;
  withholding: Dec;
  balance: Dec;
  trace: Trace;
}

/** Tax on income using a bracket schedule (rates as fractions). */
export function bracketTax(income: Num, brackets: readonly Bracket[]): Dec {
  const x = pos(income);
  let tax = ZERO;
  brackets.forEach((b, i) => {
    const next = brackets[i + 1]?.from;
    const top = next ? min(x, next) : x;
    if (top.gt(b.from)) tax = tax.plus(top.minus(b.from).mul(b.rate));
  });
  return tax;
}

/** Marginal bracket rate at a taxable income. */
export function marginalBracket(income: Num, brackets: readonly Bracket[]): Dec {
  const x = d(income);
  let rate = brackets[0]?.rate ?? ZERO;
  for (const b of brackets) if (x.gte(b.from)) rate = b.rate;
  return rate;
}

/** Tax on preferential income stacked on top of ordinary taxable income. */
export function stackedRateTax(ordinary: Num, preferential: Num, brackets: readonly Bracket[]): Dec {
  const lo = pos(ordinary);
  const hi = lo.plus(pos(preferential));
  let tax = ZERO;
  brackets.forEach((b, i) => {
    const next = brackets[i + 1]?.from;
    const start = max(lo, b.from);
    const end = next ? min(hi, next) : hi;
    if (end.gt(start)) tax = tax.plus(end.minus(start).mul(b.rate));
  });
  return tax;
}

/** Linear phase-out: amount reduced by rate x (magi - threshold), not below floor. */
export function phaseOut(amount: Num, magi: Num, threshold: Num, rate: Num, floor: Num = 0): Dec {
  const reduction = pos(d(magi).minus(threshold)).mul(rate);
  return max(floor, d(amount).minus(reduction));
}

const MARRIED: FilingStatus[] = ['mfj', 'mfs', 'qss'];

/**
 * Federal income tax estimate for one year. Uses the exact bracket formula (the IRS Tax Table
 * for incomes under $100,000 uses income bands, so filed returns can differ by a few dollars).
 */
export function federalTax(input: TaxInput, rules: RuleSource): TaxResult {
  const t = new Trace();
  const fs = input.filingStatus;
  const wages = pos(input.wages);
  const pretax = min(pos(input.pretaxRetirement), wages);
  const interest = pos(input.taxableInterest);
  const ordDiv = pos(input.ordinaryDividends);
  const qualDiv = min(pos(input.qualifiedDividends), ordDiv);
  const lt = d(input.ltGains);
  const st = d(input.stGains);
  const other = d(input.otherIncome);

  // Capital gains netting
  const netCap = lt.plus(st);
  let capIncluded = netCap;
  if (netCap.lt(0)) {
    const limit = rules.moneyBy('tax.capital_gains.loss_deduction_limit', fs);
    capIncluded = max(netCap, limit.neg());
    t.note('Net capital losses beyond the yearly limit carry forward to later years.');
  }
  const netCapitalGain = pos(min(lt, netCap));

  const grossIncome = wages.minus(pretax).plus(interest).plus(ordDiv).plus(capIncluded).plus(other);
  t.add('Wages after pre-tax retirement contributions', wages.minus(pretax), 'USD', 'wages − pre-tax contributions');
  t.add('Total income', grossIncome, 'USD', 'wages + interest + dividends + capital gain or loss + other');
  const agi = pos(grossIncome.minus(pos(input.iraDeduction)));
  t.add('Adjusted gross income (AGI)', agi, 'USD', 'total income − IRA deduction');
  const magi = agi;
  t.note('Modified AGI is treated as equal to AGI, which holds for most households without foreign income exclusions.');

  // Standard deduction
  const conditions = pos(input.age65Count).plus(pos(input.blindCount));
  const addKey = MARRIED.includes(fs)
    ? 'tax.income.additional_standard_deduction.married'
    : 'tax.income.additional_standard_deduction.unmarried';
  const baseStd = rules.moneyBy('tax.income.standard_deduction', fs);
  const standardDeduction = conditions.gt(0) ? baseStd.plus(rules.money(addKey).mul(conditions)) : baseStd;
  t.add('Standard deduction', standardDeduction, 'USD', 'base amount + additional amount × (age 65+ and blind conditions)');

  // Itemized with SALT cap
  const saltPaid = pos(input.saltPaid);
  let saltAllowed = saltPaid;
  if (saltPaid.gt(0)) {
    const cap = phaseOut(
      rules.moneyBy('tax.income.salt_cap.amount', fs),
      magi,
      rules.moneyBy('tax.income.salt_cap.phaseout_threshold', fs),
      rules.rate('tax.income.salt_cap.phaseout_rate'),
      rules.moneyBy('tax.income.salt_cap.floor', fs),
    );
    saltAllowed = min(saltPaid, cap);
    t.add('SALT cap after income phase-down', cap, 'USD', 'cap − rate × (MAGI − threshold), not below the floor');
  }
  const itemizedDeduction = saltAllowed
    .plus(pos(input.mortgageInterest))
    .plus(pos(input.charity))
    .plus(pos(input.otherItemized));
  t.add('Itemized deductions', itemizedDeduction, 'USD', 'allowed SALT + mortgage interest + charity + other');
  const mode = input.itemize ?? 'auto';
  const usedItemized = mode === 'itemized' || (mode === 'auto' && itemizedDeduction.gt(standardDeduction));
  const deduction = usedItemized ? itemizedDeduction : standardDeduction;
  t.add(usedItemized ? 'Deduction used: itemized' : 'Deduction used: standard', deduction);

  // Deductions available whether or not itemizing
  let charitableNonItemizer = ZERO;
  if (!usedItemized && pos(input.charity).gt(0) && rules.has('tax.charitable.non_itemizer_deduction')) {
    charitableNonItemizer = min(pos(input.charity), rules.moneyBy('tax.charitable.non_itemizer_deduction', fs));
    t.add('Charitable deduction for non-itemizers', charitableNonItemizer);
  }

  const jointOnly = fs === 'mfs';
  let seniorDeduction = ZERO;
  const seniors = min(pos(input.age65Count), fs === 'mfj' || fs === 'qss' ? 2 : 1);
  if (seniors.gt(0)) {
    if (jointOnly) {
      t.note('The senior deduction is not available to married people filing separately.');
    } else {
      const each = phaseOut(
        rules.money('tax.income.senior_deduction.amount'),
        magi,
        rules.moneyBy('tax.income.senior_deduction.phaseout_threshold', fs),
        rules.rate('tax.income.senior_deduction.phaseout_rate'),
      );
      seniorDeduction = each.mul(seniors);
      t.add('Senior deduction', seniorDeduction, 'USD', '(amount − rate × (MAGI − threshold)) × people 65+');
    }
  }

  let tipsDeduction = ZERO;
  if (pos(input.qualifiedTips).gt(0)) {
    if (jointOnly) t.note('The tips deduction requires married couples to file jointly.');
    else {
      const allowed = phaseOut(
        rules.money('tax.income.tips_deduction.cap'),
        magi,
        rules.moneyBy('tax.income.tips_deduction.phaseout_threshold', fs),
        rules.rate('tax.income.tips_deduction.phaseout_rate'),
      );
      tipsDeduction = min(pos(input.qualifiedTips), allowed);
      t.add('Qualified tips deduction', tipsDeduction, 'USD', 'smaller of tips and the cap after phase-out');
    }
  }

  let overtimeDeduction = ZERO;
  if (pos(input.qualifiedOvertime).gt(0)) {
    if (jointOnly) t.note('The overtime deduction requires married couples to file jointly.');
    else {
      const allowed = phaseOut(
        rules.moneyBy('tax.income.overtime_deduction.cap', fs),
        magi,
        rules.moneyBy('tax.income.overtime_deduction.phaseout_threshold', fs),
        rules.rate('tax.income.overtime_deduction.phaseout_rate'),
      );
      overtimeDeduction = min(pos(input.qualifiedOvertime), allowed);
      t.add('Qualified overtime deduction', overtimeDeduction, 'USD', 'smaller of overtime premium and the cap after phase-out');
    }
  }

  let carLoanDeduction = ZERO;
  if (pos(input.carLoanInterest).gt(0)) {
    const allowed = phaseOut(
      rules.money('tax.income.car_loan_interest.cap'),
      magi,
      rules.moneyBy('tax.income.car_loan_interest.phaseout_threshold', fs),
      rules.rate('tax.income.car_loan_interest.phaseout_rate'),
    );
    carLoanDeduction = min(pos(input.carLoanInterest), allowed);
    t.add('Car loan interest deduction', carLoanDeduction, 'USD', 'smaller of interest paid and the cap after phase-out');
  }
  if (tipsDeduction.gt(0) || overtimeDeduction.gt(0) || carLoanDeduction.gt(0)) {
    t.note('Phase-outs are applied as a smooth rate. The law reduces some deductions in $1,000 steps, so the exact figure can differ slightly.');
  }

  const taxableIncome = pos(
    agi
      .minus(deduction)
      .minus(charitableNonItemizer)
      .minus(seniorDeduction)
      .minus(tipsDeduction)
      .minus(overtimeDeduction)
      .minus(carLoanDeduction),
  );
  t.add('Taxable income', taxableIncome, 'USD', 'AGI − deductions');

  const preferentialIncome = min(taxableIncome, qualDiv.plus(netCapitalGain));
  const ordinaryTaxable = taxableIncome.minus(preferentialIncome);
  const ordBrackets = rules.brackets('tax.income.brackets', fs);
  const ordinaryTax = bracketTax(ordinaryTaxable, ordBrackets);
  t.add('Tax on ordinary income', ordinaryTax, 'USD', 'each slice of income × its bracket rate');
  let capitalGainsTax = ZERO;
  if (preferentialIncome.gt(0)) {
    capitalGainsTax = stackedRateTax(ordinaryTaxable, preferentialIncome, rules.brackets('tax.capital_gains.brackets', fs));
    t.add('Tax on qualified dividends and long-term gains', capitalGainsTax, 'USD', 'stacked on top of ordinary income at 0/15/20 rates');
  }

  const nii = interest.plus(ordDiv).plus(pos(netCap));
  let niit = ZERO;
  if (nii.gt(0)) {
    const excess = pos(magi.minus(rules.moneyBy('tax.capital_gains.niit_threshold', fs)));
    niit = min(nii, excess).mul(rules.rate('tax.capital_gains.niit_rate'));
    if (niit.gt(0)) t.add('Net investment income tax', niit, 'USD', 'rate × smaller of investment income and MAGI over the threshold');
  }
  const taxBeforeCredits = ordinaryTax.plus(capitalGainsTax).plus(niit);

  // Child tax credit and credit for other dependents
  const kids = pos(input.children);
  const others = pos(input.otherDependents);
  let nonrefundableCredits = ZERO;
  let refundableCredits = ZERO;
  if (kids.gt(0) || others.gt(0)) {
    const ctcEach = rules.money('tax.credits.child_tax_credit.amount');
    const odcEach = others.gt(0) ? rules.money('tax.credits.other_dependent_credit.amount') : ZERO;
    const full = kids.mul(ctcEach).plus(others.mul(odcEach));
    const threshold = rules.moneyBy('tax.credits.child_tax_credit.phaseout_threshold', fs);
    const excess = pos(magi.minus(threshold));
    const steps = excess.div(1000).ceil();
    const reduction = steps.mul(1000).mul(rules.rate('tax.credits.child_tax_credit.phaseout_rate'));
    const credit = pos(full.minus(reduction));
    t.add('Child and dependent credits after phase-out', credit, 'USD', 'credits − rate × each $1,000 (or part) of MAGI over the threshold');
    nonrefundableCredits = min(credit, taxBeforeCredits.minus(niit));
    const unused = credit.minus(nonrefundableCredits);
    if (unused.gt(0) && kids.gt(0)) {
      const earned = wages.minus(pretax);
      const earnedLimit = pos(earned.minus(rules.money('tax.credits.child_tax_credit.refundable_earned_income_threshold'))).mul(
        rules.rate('tax.credits.child_tax_credit.refundable_rate'),
      );
      const kidsShare = min(unused, kids.mul(ctcEach));
      refundableCredits = min(kidsShare, kids.mul(rules.money('tax.credits.child_tax_credit.refundable_max')), earnedLimit);
      if (refundableCredits.gt(0)) t.add('Refundable child tax credit', refundableCredits, 'USD', 'limited by the per-child maximum and earned income');
    }
  }

  const federalIncomeTax = taxBeforeCredits.minus(nonrefundableCredits).minus(refundableCredits);
  t.add('Federal income tax', federalIncomeTax, 'USD', 'tax − credits');

  const marginalRate = marginalBracket(ordinaryTaxable, ordBrackets);
  const effectiveRate = grossIncome.gt(0) ? pos(federalIncomeTax).div(grossIncome) : ZERO;
  t.add('Effective federal rate', effectiveRate.mul(100), 'percent', 'federal income tax ÷ total income');

  const stateRate = pos(input.stateRate);
  const stateTax = agi.mul(stateRate).div(100);
  if (stateRate.gt(0)) {
    t.add('State tax estimate', stateTax, 'USD', 'your state effective rate × federal AGI');
    t.note('State tax uses one effective rate you entered. Real state rules vary.');
  }

  // Payroll taxes on wages
  const ss = min(wages, rules.money('payroll.social_security.wage_base')).mul(rules.rate('payroll.social_security.employee_rate'));
  const medicare = wages.mul(rules.rate('payroll.medicare.employee_rate'));
  const addl = pos(wages.minus(rules.moneyBy('payroll.additional_medicare.threshold', fs))).mul(rules.rate('payroll.additional_medicare.rate'));
  const payrollTotal = ss.plus(medicare).plus(addl);
  t.add('Employee payroll taxes (Social Security and Medicare)', payrollTotal, 'USD', 'wages up to the wage base × OASDI rate + wages × Medicare rate (+ additional Medicare)');
  t.note('Payroll taxes for two earners are computed on combined wages, which can overstate Social Security tax when each spouse earns under the wage base.');

  const withholding = pos(input.withholding);
  const balance = withholding.minus(federalIncomeTax);
  t.note('Not modeled: alternative minimum tax, self-employment tax, education and earned income credits, and itemized deduction limits for the top bracket.');

  return {
    grossIncome,
    agi,
    magi,
    standardDeduction,
    itemizedDeduction,
    saltAllowed,
    usedItemized,
    deduction,
    seniorDeduction,
    tipsDeduction,
    overtimeDeduction,
    carLoanDeduction,
    charitableNonItemizer,
    taxableIncome,
    ordinaryTaxable,
    preferentialIncome,
    ordinaryTax: cents(ordinaryTax),
    capitalGainsTax: cents(capitalGainsTax),
    niit: cents(niit),
    taxBeforeCredits: cents(taxBeforeCredits),
    nonrefundableCredits: cents(nonrefundableCredits),
    refundableCredits: cents(refundableCredits),
    federalIncomeTax: cents(federalIncomeTax),
    marginalRate,
    effectiveRate,
    stateTax: cents(stateTax),
    payroll: { socialSecurity: cents(ss), medicare: cents(medicare), additionalMedicare: cents(addl), total: cents(payrollTotal) },
    totalTax: cents(federalIncomeTax.plus(stateTax)),
    withholding,
    balance: cents(balance),
    trace: t,
  };
}

