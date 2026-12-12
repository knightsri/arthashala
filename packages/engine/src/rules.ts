import type { Dec } from './money.ts';

export type FilingStatus = 'single' | 'mfj' | 'mfs' | 'hoh' | 'qss';
export const FILING_STATUSES: readonly FilingStatus[] = ['single', 'mfj', 'mfs', 'hoh', 'qss'];

export interface Bracket {
  from: Dec;
  /** Fraction, e.g. 0.22 */
  rate: Dec;
}

export interface Range {
  start: Dec;
  end: Dec;
}

export type TableRow = Record<string, number | string | null>;

/** Raised when a calculation needs a rule value that the active packs do not provide. */
export class MissingRuleError extends Error {
  constructor(public readonly key: string, public readonly detail?: string) {
    super(`Rule value unavailable: ${key}${detail ? ` (${detail})` : ''}`);
    this.name = 'MissingRuleError';
  }
}

/**
 * The only way the engine reads law-derived or convention values.
 * Implementations apply user overrides and record every value used.
 */
export interface RuleSource {
  readonly taxYear: number;
  money(key: string): Dec;
  /** Percent value as a fraction (6.2 -> 0.062). */
  rate(key: string): Dec;
  number(key: string): Dec;
  moneyBy(key: string, status: FilingStatus): Dec;
  rangeBy(key: string, status: FilingStatus): Range;
  brackets(key: string, status: FilingStatus): Bracket[];
  table(key: string): TableRow[];
  has(key: string): boolean;
}
