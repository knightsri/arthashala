// Renders apps/web/public/icon.svg to the PNG sizes listed in the web manifest.
// Run after changing the icon: node scripts/make-icons.mjs
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { ROOT } from './lib.mjs';

const pub = join(ROOT, 'apps/web/public');
const svg = readFileSync(join(pub, 'icon.svg'), 'utf8');
const browser = await chromium.launch();
for (const size of [192, 512]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<html><body style="margin:0">${svg.replace('<svg', `<svg width="${size}" height="${size}"`)}</body></html>`);
  await page.screenshot({ path: join(pub, `icon-${size}.png`), omitBackground: true });
  await page.close();
}
await browser.close();
console.log('Wrote icon-192.png and icon-512.png');
