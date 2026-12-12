import { expect, test } from '@playwright/test';
import { ROUTES, ready } from './helpers.ts';

test('every page loads without script errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  for (const route of ROUTES) await ready(page, route);
  await ready(page, '/learn/a1-what-financial-planning-is');
  await ready(page, '/calculators/tax.federal.estimator');
  await ready(page, '/teaching/case-near-retiree');
  expect(errors).toEqual([]);
});

test('shows the brand and the education-only notice', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Arthashala - A school of Wealth/);
  await expect(page.getByText('A school of Wealth').filter({ visible: true }).first()).toBeVisible();
  await expect(page.getByText(/education/i).first()).toBeVisible();
});

test('unknown routes show a friendly not-found page', async ({ page }) => {
  await page.goto('/#/no-such-page');
  await expect(page.locator('main h1')).toBeVisible();
  await expect(page.getByRole('link', { name: /home|start/i }).first()).toBeVisible();
});
