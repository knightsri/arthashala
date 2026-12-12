import { describe, expect, it } from 'vitest';
import { MissingRuleError } from '@arthashala/engine';
import { Resolver, bundledPacks, registry } from '../src/index.ts';

const make = (year: number, overrides = []) => new Resolver({ year, packs: bundledPacks, registry, overrides });

describe('resolver', () => {
  it('uses the pack for the requested year', () => {
    const r = make(2026);
    expect(r.stale).toBe(false);
    expect(r.effectiveYear).toBe(2026);
  });
  it('falls back to the latest pack and marks stale', () => {
    const r = make(2099);
    expect(r.stale).toBe(true);
    expect(r.effectiveYear).toBe(Math.max(...bundledPacks.map((p) => p.tax_year ?? 0)));
  });
  it('applies overrides and logs usage', () => {
    const r = new Resolver({
      year: 2026,
      packs: bundledPacks,
      registry,
      overrides: [{ key: 'benchmarks.emergency_fund.months_min', value: 9, year: null }],
    });
    expect(r.number('benchmarks.emergency_fund.months_min').toNumber()).toBe(9);
    const used = r.usage();
    expect(used[0]?.overridden).toBe(true);
    expect(used[0]?.status).toBe('user_override');
    expect(used[0]?.originalValue).toBe(3);
  });
  it('throws MissingRuleError for unknown keys', () => {
    expect(() => make(2026).money('tax.not.a.key')).toThrow(MissingRuleError);
  });
  it('reads brackets as fractions', () => {
    const b = make(2026).brackets('tax.income.brackets', 'single');
    expect(b[0]?.from.toNumber()).toBe(0);
    expect(b[0]?.rate.lt(1)).toBe(true);
  });
});
