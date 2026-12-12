import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  amortize,
  bracketTax,
  cents,
  d,
  doublingTime,
  futureValue,
  growingAnnuityPV,
  irr,
  monthlyPayment,
  npv,
  payment,
  payoffPlan,
  periods,
  presentValue,
  ratePerPeriod,
  realReturn,
  stackedRateTax,
  sum,
} from '../src/index.ts';

const close = (a: { toNumber(): number }, b: number, tol = 0.005) => expect(Math.abs(a.toNumber() - b)).toBeLessThanOrEqual(tol);

describe('decimal money', () => {
  it('adds without float error', () => {
    expect(d(0.1).plus(0.2).toString()).toBe('0.3');
    expect(cents('2.345').toString()).toBe('2.35');
  });
  it('parses formatted strings', () => expect(d('$1,234.50').toNumber()).toBe(1234.5));
});

describe('time value of money', () => {
  it('future value of a single sum', () => close(cents(futureValue({ n: 10, r: 0.06, pv: 10000, pmt: 0 })), 17908.48));
  it('present value is the inverse', () => close(presentValue({ n: 10, r: 0.06, pmt: 0, fv: 17908.48 }), 10000, 0.01));
  it('annuity future value, ordinary and due', () => {
    close(futureValue({ n: 5, r: 0.05, pv: 0, pmt: 1000 }), 5525.63);
    close(futureValue({ n: 5, r: 0.05, pv: 0, pmt: 1000, due: true }), 5801.91);
  });
  it('solves payment, periods and rate', () => {
    close(payment({ n: 360, r: 0.005, pv: -200000, fv: 0 }), 1199.10);
    close(periods({ r: 0.005, pv: -200000, pmt: 1199.101, fv: 0 }), 360, 0.01);
    close(ratePerPeriod({ n: 10, pv: 10000, pmt: 0, fv: 17908.48 }), 0.06, 0.00001);
  });
  it('zero rate cases', () => {
    close(futureValue({ n: 12, r: 0, pv: 100, pmt: 10 }), 220);
    close(payment({ n: 10, r: 0, pv: -1000 }), 100);
  });
  it('npv and irr', () => {
    close(irr([-100, 110]), 0.1, 1e-6);
    close(npv(0.1, [-1000, 500, 500, 500]), 243.43);
    close(irr([-1000, 500, 500, 500]), 0.233752, 1e-5);
  });
  it('rule of 72 and exact doubling', () => {
    const t = doublingTime(0.08);
    close(t.ruleOf72, 9);
    close(t.exact, 9.006, 0.001);
  });
  it('real return (Fisher)', () => close(realReturn(0.07, 0.03), 0.038835, 1e-6));
  it('growing annuity equals level annuity when g = 0', () => {
    close(growingAnnuityPV(1000, 0.05, 0, 10), 7721.73);
  });
});

describe('amortization', () => {
  it('standard 30-year mortgage payment', () => expect(monthlyPayment(200000, 6, 360).toString()).toBe('1199.1'));
  it('schedule principal sums to the loan', () => {
    const s = amortize(25000, 7.5, 60);
    expect(sum(s.rows.map((r) => r.principal)).toString()).toBe('25000');
    expect(s.rows.at(-1)!.balance.toNumber()).toBe(0);
  });
  it('extra payments shorten the loan and cut interest', () => {
    const base = amortize(200000, 6, 360);
    const extra = amortize(200000, 6, 360, 200);
    expect(extra.months).toBeLessThan(base.months);
    expect(extra.totalInterest.lt(base.totalInterest)).toBe(true);
  });
  it('property: principal always sums to the loan', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1000, max: 500000 }), fc.integer({ min: 0, max: 2500 }), fc.integer({ min: 6, max: 360 }), (p, rateBp, n) => {
        const s = amortize(p, rateBp / 100, n);
        return sum(s.rows.map((r) => r.principal)).eq(p);
      }),
      { numRuns: 500 },
    );
  });
  it('property: a meaningfully higher rate never lowers total interest', () => {
    // The level payment is rounded to the nearest cent, and the rounding error collects in the
    // final payment. That leftover does not grow with the loan, so on a small loan a tiny rate
    // change can move interest the "wrong" way by a few dollars ($1,000 over 134 months costs
    // $0.13 less at 17.53% than at 17.52%). Loans from $10,000 and rates at least a quarter point
    // apart keep the real effect of the rate far larger than any rounding.
    fc.assert(
      fc.property(fc.integer({ min: 10000, max: 300000 }), fc.integer({ min: 0, max: 2000 }), fc.integer({ min: 25, max: 500 }), fc.integer({ min: 12, max: 360 }), (p, r, bump, n) => {
        return amortize(p, (r + bump) / 100, n).totalInterest.gt(amortize(p, r / 100, n).totalInterest);
      }),
      { numRuns: 2000 },
    );
  });

  it('a tiny rate change can lower interest by cents because the payment is rounded', () => {
    const lower = amortize(1000, 17.52, 134);
    const higher = amortize(1000, 17.53, 134);
    expect(higher.payment.gt(lower.payment)).toBe(true);
    expect(lower.totalInterest.minus(higher.totalInterest).toFixed(2)).toBe('0.13');
  });
});

describe('debt payoff', () => {
  const debts = [
    { name: 'Card A', balance: 5000, rate: 24, minPayment: 150 },
    { name: 'Card B', balance: 1200, rate: 18, minPayment: 40 },
    { name: 'Auto', balance: 9000, rate: 6, minPayment: 250 },
  ];
  it('avalanche costs no more interest than snowball', () => {
    const a = payoffPlan(debts, 700, 'avalanche');
    const s = payoffPlan(debts, 700, 'snowball');
    expect(a.paidOff && s.paidOff).toBe(true);
    expect(a.totalInterest.lte(s.totalInterest)).toBe(true);
    expect(s.order[0]?.name).toBe('Card B');
  });
  it('rejects a budget below the minimums', () => expect(() => payoffPlan(debts, 300, 'avalanche')).toThrow());
  it('total paid equals balances plus interest', () => {
    const a = payoffPlan(debts, 700, 'avalanche');
    expect(a.totalPaid.toString()).toBe(d(15200).plus(a.totalInterest).toString());
  });
});

describe('bracket math', () => {
  const brackets = [
    { from: d(0), rate: d(0.1) },
    { from: d(10000), rate: d(0.2) },
    { from: d(50000), rate: d(0.3) },
  ];
  it('taxes each slice at its rate', () => {
    expect(bracketTax(5000, brackets).toNumber()).toBe(500);
    expect(bracketTax(60000, brackets).toNumber()).toBe(1000 + 8000 + 3000);
  });
  it('stacks preferential income on top of ordinary income', () => {
    const cg = [
      { from: d(0), rate: d(0) },
      { from: d(40000), rate: d(0.15) },
    ];
    expect(stackedRateTax(30000, 20000, cg).toNumber()).toBe(1500);
  });
  it('property: tax never decreases as income rises', () => {
    fc.assert(fc.property(fc.integer({ min: 0, max: 1e6 }), fc.integer({ min: 0, max: 1e5 }), (x, dx) => bracketTax(x + dx, brackets).gte(bracketTax(x, brackets))));
  });
});
