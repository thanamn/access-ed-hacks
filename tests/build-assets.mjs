/* Generates the bundled sample PDF and PWA icons from the app itself.
   Run: node tests/build-assets.mjs  (needs the local server on :4173) */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ channel: 'chrome' });

// 1) Sample PDF — fresh browser context without any media emulation.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const fit = await page.locator('#fit-status').textContent();
  if (!/fits/i.test(fit || '')) throw new Error('Sample does not fit: ' + fit);
  await page.pdf({
    path: path.join(root, 'assets', 'paperback-sample.pdf'),
    preferCSSPageSize: true,
    printBackground: true
  });
  await ctx.close();
}

// 2) PWA icons from the favicon mark.
{
  const svg = fs.readFileSync(path.join(root, 'assets', 'favicon.svg'), 'utf8');
  for (const size of [192, 512]) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><html><body style="margin:0;background:#f3ecdf">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
    await page.screenshot({ path: path.join(root, 'assets', `icon-${size}.png`), omitBackground: false });
    await page.close();
  }
}

await browser.close();
console.log('Built assets/paperback-sample.pdf, assets/icon-192.png, assets/icon-512.png');
