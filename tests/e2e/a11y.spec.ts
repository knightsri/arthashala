import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { ready } from './helpers.ts';

const PAGES = ['/', '/learn', '/learn/a1-what-financial-planning-is', '/calculators', '/calculators/debt.payoff.planner', '/household', '/report', '/settings', '/glossary', '/teaching', '/teaching/case-early-renter', '/verify', '/privacy'];

test.describe.configure({ timeout: 90_000 });

for (const theme of ['light', 'dark'] as const) {
  for (const path of PAGES) {
    test(`${path} has no WCAG A/AA violations (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await ready(page, path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(' ')} — ${v.help}`);
      expect(summary).toEqual([]);
    });
  }
}
