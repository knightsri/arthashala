import { type Page, expect } from '@playwright/test';

export const ROUTES = ['/', '/learn', '/calculators', '/household', '/report', '/settings', '/glossary', '/teaching', '/verify', '/privacy'];

/** Records every request that leaves the origin and every Content-Security-Policy violation. */
export async function watchNetwork(page: Page, origin: string): Promise<{ external: string[]; violations: string[] }> {
  const external: string[] = [];
  const violations: string[] = [];
  page.on('request', (req) => {
    const url = req.url();
    if (url.startsWith('data:') || url.startsWith('blob:')) return;
    if (new URL(url).origin !== origin) external.push(url);
  });
  await page.exposeFunction('__reportViolation', (v: string) => violations.push(v));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      (window as unknown as { __reportViolation: (v: string) => void }).__reportViolation(`${e.violatedDirective} ${e.blockedURI}`);
    });
  });
  return { external, violations };
}

export async function ready(page: Page, path: string): Promise<void> {
  await page.goto(`/#${path}`);
  await expect(page.locator('main h1').first()).toBeVisible();
}
