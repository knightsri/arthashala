import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const lum = (hex: string) => {
  const c = hex.replace('#', '').match(/../g)!.map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
};

const themesDir = join(import.meta.dirname, '..', '..', 'themes');
for (const name of readdirSync(themesDir)) {
  const tokens = JSON.parse(readFileSync(join(themesDir, name, 'tokens.json'), 'utf8'));
  describe(`theme ${name} meets WCAG AA`, () => {
    for (const mode of Object.keys(tokens.modes)) {
      for (const [fg, bg] of tokens.contrast as [string, string][]) {
        it(`${mode}: ${fg} on ${bg}`, () => {
          const r = contrast(tokens.modes[mode][fg], tokens.modes[mode][bg]);
          expect(r, `${r.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
        });
      }
      it(`${mode}: chart colors are distinguishable from the background`, () => {
        for (const c of tokens.modes[mode].chart as string[]) expect(contrast(c, tokens.modes[mode].surface)).toBeGreaterThanOrEqual(2.5);
      });
    }
  });
}
