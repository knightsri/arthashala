import { type Dec, type Num, ZERO, cents, d, max, min, pct, sum } from './money.ts';
import { payment } from './tvm.ts';

export const MAX_MONTHS = 1200;

export interface AmortRow {
  month: number;
  payment: Dec;
  interest: Dec;
  principal: Dec;
  balance: Dec;
}

/** Level monthly payment for a fully amortizing loan, rounded to cents. */
export function monthlyPayment(principal: Num, annualRatePct: Num, months: Num): Dec {
  const n = d(months);
  if (n.lte(0)) throw new RangeError('Term must be at least one month');
  const r = pct(annualRatePct).div(12);
  return cents(payment({ n, r, pv: d(principal).neg(), fv: 0 }));
}

/**
 * Amortization schedule. Interest accrues monthly on the balance, rounded to cents.
 * The last payment is reduced to the remaining balance plus interest.
 */
export function amortize(principal: Num, annualRatePct: Num, months: Num, extraMonthly: Num = 0) {
  const pay = monthlyPayment(principal, annualRatePct, months);
  const r = pct(annualRatePct).div(12);
  const extra = max(0, extraMonthly);
  const term = d(months).toNumber();
  let balance = cents(principal);
  const rows: AmortRow[] = [];
  let totalInterest = ZERO;
  let month = 0;
  while (balance.gt(0) && month < MAX_MONTHS) {
    month++;
    const interest = cents(balance.mul(r));
    let principalPaid = pay.plus(extra).minus(interest);
    if (principalPaid.lte(0)) throw new RangeError('The payment does not cover the monthly interest');
    // The final scheduled payment absorbs any cent left over from rounding the level payment.
    principalPaid = month >= term ? balance : min(principalPaid, balance);
    const paid = principalPaid.plus(interest);
    balance = balance.minus(principalPaid);
    totalInterest = totalInterest.plus(interest);
    rows.push({ month, payment: paid, interest, principal: principalPaid, balance });
  }
  return { payment: pay, rows, months: month, totalInterest, totalPaid: d(principal).plus(totalInterest) };
}

export interface DebtInput {
  name: string;
  balance: Num;
  /** APR in percent */
  rate: Num;
  minPayment: Num;
}

export type Strategy = 'avalanche' | 'snowball' | 'custom';

export interface PayoffResult {
  months: number;
  totalInterest: Dec;
  totalPaid: Dec;
  order: { name: string; month: number; interest: Dec }[];
  /** Total balance at the end of each month */
  balances: Dec[];
  paidOff: boolean;
}

/**
 * Simulates paying several debts with a fixed monthly budget. Every debt gets its minimum,
 * and whatever is left goes to the target debt chosen by the strategy. Minimums freed by
 * paid-off debts stay in the budget (the "roll over").
 */
export function payoffPlan(debts: readonly DebtInput[], monthlyBudget: Num, strategy: Strategy): PayoffResult {
  const list = debts
    .map((x, i) => ({
      i,
      name: x.name || `Debt ${i + 1}`,
      balance: cents(x.balance),
      r: pct(x.rate).div(12),
      rate: d(x.rate),
      min: cents(x.minPayment),
      interest: ZERO,
      month: 0,
    }))
    .filter((x) => x.balance.gt(0));
  const budget = cents(monthlyBudget);
  const minTotal = sum(list.map((x) => x.min));
  if (budget.lt(minTotal)) {
    throw new RangeError('The monthly budget is less than the total of the minimum payments');
  }
  const priority = [...list].sort((a, b) => {
    if (strategy === 'avalanche') return b.rate.cmp(a.rate) || a.balance.cmp(b.balance) || a.i - b.i;
    if (strategy === 'snowball') return a.balance.cmp(b.balance) || b.rate.cmp(a.rate) || a.i - b.i;
    return a.i - b.i;
  });
  const balances: Dec[] = [];
  let month = 0;
  let totalInterest = ZERO;
  let totalPaid = ZERO;
  while (list.some((x) => x.balance.gt(0)) && month < MAX_MONTHS) {
    month++;
    for (const x of list) {
      if (x.balance.lte(0)) continue;
      const interest = cents(x.balance.mul(x.r));
      x.balance = x.balance.plus(interest);
      x.interest = x.interest.plus(interest);
      totalInterest = totalInterest.plus(interest);
    }
    let available = budget;
    for (const x of list) {
      if (x.balance.lte(0)) continue;
      const p = min(x.min, x.balance, available);
      x.balance = x.balance.minus(p);
      available = available.minus(p);
      totalPaid = totalPaid.plus(p);
    }
    for (const x of priority) {
      if (available.lte(0)) break;
      if (x.balance.lte(0)) continue;
      const p = min(x.balance, available);
      x.balance = x.balance.minus(p);
      available = available.minus(p);
      totalPaid = totalPaid.plus(p);
    }
    for (const x of list) if (x.balance.lte(0) && x.month === 0) x.month = month;
    balances.push(sum(list.map((x) => x.balance)));
    if (month > 24 && balances[month - 1]!.gte(balances[month - 25]!)) break;
  }
  const paidOff = list.every((x) => x.balance.lte(0));
  return {
    months: month,
    totalInterest,
    totalPaid,
    order: [...list]
      .filter((x) => x.month > 0)
      .sort((a, b) => a.month - b.month)
      .map((x) => ({ name: x.name, month: x.month, interest: x.interest })),
    balances,
    paidOff,
  };
}

/** Pay one balance with a fixed payment where the APR can change by month. */
export function simulateFixedPayment(balance: Num, monthlyPayment: Num, rateForMonth: (m: number) => Dec) {
  let b = cents(balance);
  const pay = cents(monthlyPayment);
  let month = 0;
  let interestTotal = ZERO;
  const balances: Dec[] = [];
  while (b.gt(0) && month < MAX_MONTHS) {
    month++;
    const interest = cents(b.mul(rateForMonth(month).div(100).div(12)));
    if (pay.lte(interest)) {
      return { months: month, totalInterest: interestTotal, paidOff: false, balances };
    }
    b = b.plus(interest);
    interestTotal = interestTotal.plus(interest);
    b = b.minus(min(pay, b));
    balances.push(b);
  }
  return { months: month, totalInterest: interestTotal, paidOff: b.lte(0), balances };
}

/** Each debt paid at its own minimum until gone. */
export function minimumsOnly(debts: readonly DebtInput[]) {
  let months = 0;
  let totalInterest = ZERO;
  let paidOff = true;
  for (const x of debts) {
    if (d(x.balance).lte(0)) continue;
    const r = d(x.rate);
    const res = simulateFixedPayment(x.balance, x.minPayment, () => r);
    months = Math.max(months, res.months);
    totalInterest = totalInterest.plus(res.totalInterest);
    if (!res.paidOff) paidOff = false;
  }
  return { months, totalInterest, paidOff };
}
