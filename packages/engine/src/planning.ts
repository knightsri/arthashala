import { type Dec, type Num, ZERO, d, pct, pos, sum } from './money.ts';
import { annuityFactor, growth } from './tvm.ts';

/** Monthly amount needed to reach a target, saving at the end of each month. */
export function goalMonthly(target: Num, currentSavings: Num, months: Num, annualReturnPct: Num) {
  const n = d(months);
  if (n.lte(0)) throw new RangeError('Months must be greater than zero');
  const r = pct(annualReturnPct).div(12);
  const grownCurrent = d(currentSavings).mul(growth(r, n));
  const remaining = d(target).minus(grownCurrent);
  const monthly = remaining.gt(0) ? remaining.div(annuityFactor(r, n)) : ZERO;
  const contributions = monthly.mul(n);
  return { grownCurrent, remaining: pos(remaining), monthly, contributions, growthEarned: pos(d(target).minus(d(currentSavings)).minus(contributions)) };
}

export interface GoalRow {
  name: string;
  amount: Num;
  months: Num;
  importance: Num;
  urgency: Num;
}

export function prioritizeGoals(goals: readonly GoalRow[]) {
  const rows = goals.map((g, i) => {
    const importance = Math.min(5, Math.max(1, d(g.importance).toNumber()));
    const urgency = Math.min(5, Math.max(1, d(g.urgency).toNumber()));
    const quadrant =
      importance >= 3 && urgency >= 3 ? 'Do first' : importance >= 3 ? 'Schedule' : urgency >= 3 ? 'Keep small' : 'Revisit later';
    const months = d(g.months);
    return {
      i,
      name: g.name || `Goal ${i + 1}`,
      amount: d(g.amount),
      months,
      importance,
      urgency,
      score: importance * urgency,
      quadrant,
      monthly: months.gt(0) ? d(g.amount).div(months) : d(g.amount),
    };
  });
  rows.sort((a, b) => b.score - a.score || a.months.cmp(b.months) || a.i - b.i);
  return { rows, totalMonthly: sum(rows.map((r) => r.monthly)) };
}

export interface Line {
  name: string;
  amount: Num;
  kind: string;
}

export function totalsByKind(lines: readonly Line[]): Record<string, Dec> {
  const out: Record<string, Dec> = {};
  for (const l of lines) out[l.kind] = (out[l.kind] ?? ZERO).plus(d(l.amount));
  return out;
}

export function ratio(numerator: Num, denominator: Num): Dec | null {
  const den = d(denominator);
  if (den.isZero()) return null;
  return d(numerator).div(den);
}
