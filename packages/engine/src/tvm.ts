import { Decimal, type Dec, type Num, ONE, ZERO, d, pct } from './money.ts';

/**
 * Sign convention: money going into the account is positive (pv you start with, pmt you add).
 * A negative pmt means money taken out each period (for example, a loan payment when pv is a loan balance).
 * fv is the account value at the end.
 */
export interface TvmInput {
  /** Number of periods */
  n: Num;
  /** Rate per period as a fraction */
  r: Num;
  pv: Num;
  pmt: Num;
  fv?: Num;
  /** Payments at the beginning of each period */
  due?: boolean;
}

/** (1+r)^n */
export function growth(r: Num, n: Num): Dec {
  const rate = d(r);
  const periods = d(n);
  if (periods.isInteger() && periods.abs().lt(100000)) {
    return ONE.plus(rate).pow(periods.toNumber());
  }
  return ONE.plus(rate).pow(periods);
}

/** Future value of a level annuity of 1 per period. */
export function annuityFactor(r: Num, n: Num, due = false): Dec {
  const rate = d(r);
  const base = rate.isZero() ? d(n) : growth(rate, n).minus(ONE).div(rate);
  return due ? base.mul(ONE.plus(rate)) : base;
}

export function futureValue({ n, r, pv, pmt, due = false }: Omit<TvmInput, 'fv'>): Dec {
  return d(pv).mul(growth(r, n)).plus(d(pmt).mul(annuityFactor(r, n, due)));
}

export function presentValue({ n, r, pmt, fv = 0, due = false }: Omit<TvmInput, 'pv'>): Dec {
  const g = growth(r, n);
  return d(fv).minus(d(pmt).mul(annuityFactor(r, n, due))).div(g);
}

export function payment({ n, r, pv, fv = 0, due = false }: Omit<TvmInput, 'pmt'>): Dec {
  const f = annuityFactor(r, n, due);
  if (f.isZero()) throw new RangeError('Number of periods must be greater than zero');
  return d(fv).minus(d(pv).mul(growth(r, n))).div(f);
}

export function periods({ r, pv, pmt, fv = 0, due = false }: Omit<TvmInput, 'n'>): Dec {
  const rate = d(r);
  const P = d(pv);
  const A = d(pmt);
  const F = d(fv);
  if (rate.isZero()) {
    if (A.isZero()) throw new RangeError('With a zero rate, a payment is needed to reach the target');
    return F.minus(P).div(A);
  }
  const adj = due ? A.mul(ONE.plus(rate)) : A;
  const num = F.mul(rate).plus(adj);
  const den = P.mul(rate).plus(adj);
  if (den.isZero() || num.div(den).lte(0)) throw new RangeError('The target cannot be reached with these values');
  return num.div(den).ln().div(ONE.plus(rate).ln());
}

/** Find a root of f on [lo, hi] by bisection after scanning for a sign change. */
export function solveRoot(f: (x: Dec) => Dec, lo: Num = -0.99, hi: Num = 10, iterations = 200): Dec {
  const a0 = d(lo);
  const b0 = d(hi);
  const steps = 400;
  const width = b0.minus(a0).div(steps);
  let a = a0;
  let fa = f(a);
  for (let i = 1; i <= steps; i++) {
    const b = a0.plus(width.mul(i));
    const fb = f(b);
    if (fa.isZero()) return a;
    if (fa.isNeg() !== fb.isNeg()) {
      let x = a;
      let y = b;
      let fx = fa;
      for (let k = 0; k < iterations; k++) {
        const m = x.plus(y).div(2);
        const fm = f(m);
        if (fm.isZero()) return m;
        if (fx.isNeg() === fm.isNeg()) {
          x = m;
          fx = fm;
        } else {
          y = m;
        }
      }
      return x.plus(y).div(2);
    }
    a = b;
    fa = fb;
  }
  throw new RangeError('No rate solves these values');
}

export function ratePerPeriod({ n, pv, pmt, fv = 0, due = false }: Omit<TvmInput, 'r'>): Dec {
  return solveRoot((r) => futureValue({ n, r, pv, pmt, due }).minus(d(fv)), -0.99, 5);
}

/** Net present value. cashflows[0] occurs now (time 0). */
export function npv(rate: Num, cashflows: readonly Num[]): Dec {
  const r = d(rate);
  return cashflows.reduce<Dec>((acc, cf, t) => acc.plus(d(cf).div(growth(r, t))), ZERO);
}

/** Internal rate of return per period. Requires at least one sign change in the cash flows. */
export function irr(cashflows: readonly Num[]): Dec {
  const values = cashflows.map(d);
  const hasPos = values.some((v) => v.gt(0));
  const hasNeg = values.some((v) => v.lt(0));
  if (!hasPos || !hasNeg) throw new RangeError('IRR needs at least one negative and one positive cash flow');
  return solveRoot((r) => npv(r, values), -0.99, 10);
}

/** Growing annuity present value: first payment W at the end of period 1 (or start if due), growing at g. */
export function growingAnnuityPV(W: Num, r: Num, g: Num, n: Num, due = false): Dec {
  const rate = d(r);
  const gr = d(g);
  const N = d(n);
  let pv: Dec;
  if (rate.eq(gr)) {
    pv = d(W).mul(N).div(ONE.plus(rate));
  } else {
    const ratio = ONE.plus(gr).div(ONE.plus(rate));
    pv = d(W).mul(ONE.minus(growth(ratio.minus(ONE), N))).div(rate.minus(gr));
  }
  return due ? pv.mul(ONE.plus(rate)) : pv;
}

/** Effective annual rate from a nominal annual rate compounded m times per year. */
export function effectiveAnnualRate(nominalPct: Num, m: Num): Dec {
  const periodsPerYear = d(m);
  return growth(pct(nominalPct).div(periodsPerYear), periodsPerYear).minus(ONE);
}

/** Exact real return (Fisher): (1+nominal)/(1+inflation) - 1, fractions in and out. */
export function realReturn(nominal: Num, inflation: Num): Dec {
  return ONE.plus(d(nominal)).div(ONE.plus(d(inflation))).minus(ONE);
}

/** Years to double at an annual rate (fraction): exact and the rule of 72 estimate. */
export function doublingTime(rate: Num): { exact: Dec; ruleOf72: Dec } {
  const r = d(rate);
  if (r.lte(0)) throw new RangeError('Rate must be greater than zero');
  return {
    exact: new Decimal(2).ln().div(ONE.plus(r).ln()),
    ruleOf72: new Decimal(72).div(r.mul(100)),
  };
}
