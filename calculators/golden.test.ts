import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Resolver, bundledPacks, registry } from '@arthashala/rules';
import { calculators } from './index.ts';

interface GoldenCase {
  name: string;
  year: number;
  inputs: Record<string, unknown>;
  expect: Record<string, string>;
  tolerance?: number;
  error?: string;
}

describe('every calculator ships golden tests', () => {
  for (const c of calculators) {
    const file = join(import.meta.dirname, c.manifest.id, c.manifest.tests);
    it(`${c.manifest.id} has ${c.manifest.tests}`, () => expect(existsSync(file)).toBe(true));
    if (!existsSync(file)) continue;
    const golden = JSON.parse(readFileSync(file, 'utf8')) as { source: string; cases: GoldenCase[] };
    describe(c.manifest.id, () => {
      it('cites the source of expected answers', () => expect(golden.source.length).toBeGreaterThan(5));
      for (const g of golden.cases) {
        it(g.name, () => {
          const rules = new Resolver({ year: g.year, packs: bundledPacks, registry });
          const values = { ...Object.fromEntries(c.manifest.inputs.map((i) => [i.id, i.default])), ...g.inputs };
          if (g.error) {
            expect(() => c.compute(values, { rules, year: g.year })).toThrow(g.error);
            return;
          }
          const r = c.compute(values, { rules, year: g.year });
          for (const [k, want] of Object.entries(g.expect)) {
            const got = r.outputs[k];
            expect(got, `output ${k}`).toBeDefined();
            if (/^-?\d+(\.\d+)?$/.test(want)) {
              expect(Math.abs(Number(got) - Number(want)), `${k}: got ${got}, want ${want}`).toBeLessThanOrEqual(g.tolerance ?? 0.005);
            } else {
              expect(got).toBe(want);
            }
          }
          for (const key of rules.usage().map((u) => u.key)) {
            expect(c.manifest.rule_keys, `${c.manifest.id} read ${key} without declaring it`).toContain(key);
          }
        });
      }
    });
  }
});
