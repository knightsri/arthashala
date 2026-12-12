import { expect, test } from '@playwright/test';
import { ROUTES, ready, watchNetwork } from './helpers.ts';

// The core privacy promise: nothing leaves the device. A build made with ARTHASHALA_CANARY=1
// plants an outbound image request, and this test must fail against it.
test('makes no request outside its own origin and triggers no policy violation', async ({ page, baseURL }) => {
  const net = await watchNetwork(page, new URL(baseURL!).origin);
  for (const route of ROUTES) await ready(page, route);
  await ready(page, '/learn/a1-what-financial-planning-is');
  await ready(page, '/calculators/debt.payoff.planner');
  await ready(page, '/teaching/case-young-family');
  await page.waitForTimeout(500);
  expect(net.external, 'requests to other origins').toEqual([]);
  expect(net.violations, 'Content-Security-Policy violations').toEqual([]);
});

test('ships a strict Content-Security-Policy', async ({ page }) => {
  await page.goto('/');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("connect-src 'none'");
  expect(csp).toContain("default-src 'self'");
  expect(await page.evaluate(() => document.cookie)).toBe('');
});
