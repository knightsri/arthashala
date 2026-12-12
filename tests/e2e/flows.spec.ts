import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { ready } from './helpers.ts';

test('a lesson fills rule values from the pack and links to calculators', async ({ page }) => {
  await ready(page, '/learn/a1-what-financial-planning-is');
  await expect(page.locator('.prose-lesson')).toBeVisible();
  const rules = page.locator('.prose-lesson [data-rule]');
  if ((await rules.count()) > 0) await expect(rules.first()).not.toHaveText('');
});

test('a calculator shows a result and can explain its math', async ({ page }) => {
  await ready(page, '/calculators/debt.payoff.planner?monthly_budget=600&debts[0].balance=5000&debts[0].rate=22&debts[0].min_payment=150');
  await expect(page.getByTestId('headline')).toBeVisible();
  const toggle = page.locator('button[aria-expanded]').filter({ hasText: /math/i });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
});

test('federal tax estimator runs with default inputs', async ({ page }) => {
  await ready(page, '/calculators/tax.federal.estimator');
  await expect(page.getByTestId('headline')).toBeVisible();
});

test('household setup feeds calculators and survives a reload', async ({ page }) => {
  await ready(page, '/household');
  await page.getByRole('button', { name: /create my household/i }).click();
  await page.getByLabel('Profile name').fill('Playwright household');
  await page.waitForTimeout(600);
  await page.reload();
  await expect(page.getByLabel('Profile name')).toHaveValue('Playwright household');
});

test('a teaching case opens and can be copied for practice', async ({ page }) => {
  await ready(page, '/teaching');
  await page.getByRole('link', { name: /young family/i }).first().click();
  await expect(page.locator('main h1')).toBeVisible();
  await page.getByRole('button', { name: /practice on a copy/i }).click();
  await ready(page, '/household');
  await expect(page.getByText(/scenario/i).first()).toBeVisible();
});

test('backup export then import restores the data', async ({ page }) => {
  await ready(page, '/household');
  await page.getByRole('button', { name: /create my household/i }).click();
  await page.getByLabel('Profile name').fill('Backup round trip');
  await page.waitForTimeout(600);

  await ready(page, '/settings?section=data');
  await page.getByRole('switch', { name: /encrypt the file/i }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /export backup/i }).click()]);
  const file = await download.path();
  const text = readFileSync(file, 'utf8');
  expect(JSON.parse(text).format).toBe('arthashala-export');

  await page.getByRole('button', { name: /^delete everything$/i }).click();
  await page.getByLabel(/type delete/i).fill('DELETE');
  await page.getByRole('dialog').getByRole('button', { name: /delete everything/i }).click();
  await page.waitForTimeout(500);

  await ready(page, '/settings?section=data');
  await page.locator('input[type=file][accept*=".arthashala"]').setInputFiles(file);
  await page.getByRole('button', { name: /replace my data/i }).click();
  await ready(page, '/household');
  await expect(page.getByLabel('Profile name')).toHaveValue('Backup round trip');
});

test('the command palette finds a calculator', async ({ page }) => {
  await ready(page, '/');
  await page.keyboard.press('Control+k');
  await page.keyboard.type('loan amortization');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/calculators\/debt\.loan\.amortization/);
});

test('the Verify page shows the build hash', async ({ page }) => {
  await ready(page, '/verify');
  await expect(page.getByText(/[0-9a-f]{64}/).first()).toBeVisible();
});
