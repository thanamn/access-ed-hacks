/* Regenerates the README/Devpost screenshots from the running app.
   Run: npm run capture  (server on :4173, or BASE_URL) */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const out = path.join(root, 'screenshots');
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const errors = [];

async function ready(page) {
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
}

/* Desktop */
const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
{
  const page = await desktop.newPage();
  await ready(page);
  await page.screenshot({ path: path.join(out, '01-hero-1440.png') });

  // Section shots: unpin the header and preview so element captures are not offset by sticky positioning.
  await page.addStyleTag({ content: '.site-header{position:static !important} .preview{position:static !important}' });
  await page.locator('.maker-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('.maker-grid').screenshot({ path: path.join(out, '02-maker.png') });
  await page.locator('#checkup').screenshot({ path: path.join(out, '03-checkup.png') });

  await page.locator('#tab-reader').click();
  await page.waitForTimeout(300);
  await page.locator('.preview').screenshot({ path: path.join(out, '04-read-pages-1-8.png') });
  await page.locator('#tab-sheet').click();

  await page.locator('#run').scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.locator('#run').screenshot({ path: path.join(out, '06-lesson-clock.png') });
  await page.locator('#fold').screenshot({ path: path.join(out, '07-fold-guide.png') });
  await page.locator('#why').screenshot({ path: path.join(out, '08-evidence.png') });
  await page.locator('#limits').screenshot({ path: path.join(out, '09-limits.png') });
}

/* Print media sheet (A4 landscape, exactly what the printer gets) */
{
  const page = await desktop.newPage();
  await ready(page);
  await page.setViewportSize({ width: 1122, height: 794 });
  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(out, '05-print-sheet-a4.png') });
  await page.close();
}
await desktop.close();

/* Mobile */
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
{
  const page = await mobile.newPage();
  await ready(page);
  await page.screenshot({ path: path.join(out, '10-mobile-hero-390.png') });
}
await mobile.close();

await browser.close();
if (errors.length) {
  console.error('Console errors during capture:', errors);
  process.exitCode = 1;
} else {
  console.log('Screenshots written to screenshots/');
}
