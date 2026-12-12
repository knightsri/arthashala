import DecimalBase from 'decimal.js';

/** Decimal type used for every money and rate computation. Never use binary floats for currency. */
export const Decimal = DecimalBase.clone({
  precision: 40,
  rounding: DecimalBase.ROUND_HALF_UP,
  toExpNeg: -40,
  toExpPos: 40,
});
export type Dec = InstanceType<typeof Decimal>;
export type Num = Dec | number | string;

export const ZERO = new Decimal(0);
export const ONE = new Decimal(1);
export const HUNDRED = new Decimal(100);

/** Convert a number, string or Decimal to a Decimal. Non-finite input becomes zero. */
export function d(v: Num | null | undefined): Dec {
  if (v === null || v === undefined || v === '') return ZERO;
  if (v instanceof Decimal) return v;
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) return ZERO;
    return new Decimal(String(v));
  }
  try {
    return new Decimal(v.replace(/[$,\s]/g, ''));
  } catch {
    return ZERO;
  }
}

/** Percent points (6.2) to a fraction (0.062). */
export const pct = (v: Num): Dec => d(v).div(HUNDRED);

/** Round half up to cents. */
export const cents = (v: Num): Dec => d(v).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);

/** Round half up to whole dollars. */
export const dollars = (v: Num): Dec => d(v).toDecimalPlaces(0, Decimal.ROUND_HALF_UP);

export const sum = (values: readonly Num[]): Dec => values.reduce<Dec>((a, v) => a.plus(d(v)), ZERO);
export const max = (...values: Num[]): Dec => Decimal.max(...values.map(d));
export const min = (...values: Num[]): Dec => Decimal.min(...values.map(d));
export const pos = (v: Num | null | undefined): Dec => Decimal.max(ZERO, d(v));

/** Round up to the next multiple of `step`. */
export function roundUpTo(v: Num, step: Num): Dec {
  const s = d(step);
  if (s.isZero()) return d(v);
  return d(v).div(s).ceil().mul(s);
}

/** Serialize a Decimal for results: exact string. */
export const str = (v: Num): string => d(v).toString();

/** Convert to a JS number for display or charting only. Never feed the result back into money math. */
export const num = (v: Num): number => d(v).toNumber();
