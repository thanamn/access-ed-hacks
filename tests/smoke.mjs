/* PaperBack smoke test — run with: npm test (server must be on :4173, or set BASE_URL)
   Covers the maker, tabs, persistence, print CSS, one-page PDFs, offline reload and axe-core. */
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';

const browser = await chromium.launch({ channel: 'chrome' });
const failures = [];
let passed = 0;

async function step(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`ok ${passed} - ${name}`);
  } catch (err) {
    failures.push({ name, err });
    console.error(`FAIL - ${name}\n  ${err.message.split('\n').slice(0, 4).join('\n  ')}`);
  }
}

function watch(page) {
  const errors = [];
  page.on('console', (m) => {
    const text = m.text();
    if (m.type() === 'error') errors.push('console: ' + text);
    if (/Failed to decode downloaded font|OTS parsing error/i.test(text)) errors.push('font: ' + text);
  });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  return errors;
}

async function open(ctx, wait = 220) {
  const page = await ctx.newPage();
  const errors = watch(page);
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(wait);
  return { page, errors };
}

function pdfInfo(buffer) {
  const s = buffer.toString('latin1');
  const count = (s.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const box = s.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/);
  return { pages: count, w: box ? Number(box[1]) : null, h: box ? Number(box[2]) : null };
}

const SAMPLE_TEXT_START = 'A surprising headline';

/* ---------- desktop: default state, rendering, content ---------- */

const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const { page, errors } = await open(desktop);

await step('loads with no console errors and loads bundled fonts', async () => {
  assert.deepEqual(errors, []);
  const fonts = await page.evaluate(() => ({
    atkinson: document.fonts.check('700 16px "Atkinson Hyperlegible Next"'),
    serif: document.fonts.check('400 16px "Instrument Serif"'),
    mono: document.fonts.check('400 12px "DM Mono"')
  }));
  assert.deepEqual(fonts, { atkinson: true, serif: true, mono: true });
});

await step('first load makes no third-party requests', async () => {
  const requests = await page.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name));
  const external = requests.filter((u) => !u.startsWith(base));
  assert.deepEqual(external, []);
});

await step('prints 8 pages in fold order with top row rotated 180°', async () => {
  const info = await page.evaluate(() => {
    const sheet = document.getElementById('print-sheet');
    return Array.from(sheet.querySelectorAll('.zpage')).map((el) => ({
      n: el.dataset.page,
      flipClass: el.classList.contains('flip'),
      transform: getComputedStyle(el).transform,
      text: el.textContent.replace(/\s+/g, ' ').trim()
    }));
  });
  assert.deepEqual(info.map((p) => p.n), ['5', '4', '3', '2', '6', '7', '8', '1']);
  assert.deepEqual(info.map((p) => p.flipClass), [true, true, true, true, false, false, false, false]);
  for (const p of info.slice(0, 4)) assert.equal(p.transform, 'matrix(-1, 0, 0, -1, 0, 0)');
  for (const p of info.slice(4)) assert.equal(p.transform, 'none');
  for (const p of info) assert.ok(p.text.length > 20, `page ${p.n} has text`);
  assert.match(info.find((p) => p.n === '1').text, /Check Before You Share/);
  assert.match(info.find((p) => p.n === '4').text, /What three clues help you check who made a post\?/);
  assert.match(info.find((p) => p.n === '8').text, /A name, a date, and a source you can find\./);
});

await step('reader order lists pages 1–8 and answers are rotated upside down', async () => {
  const cards = await page.evaluate(() => Array.from(document.querySelectorAll('#reader .reader-card')).map((li) => ({
    n: li.querySelector('.zpage').dataset.page,
    caption: li.querySelector('.reader-caption').textContent.trim(),
    flipped: li.querySelector('.zpage').classList.contains('flip')
  })));
  assert.deepEqual(cards.map((c) => c.n), ['1', '2', '3', '4', '5', '6', '7', '8']);
  assert.ok(cards.every((c) => !c.flipped));
  assert.match(cards[7].caption, /Page 8/);
  const rot = await page.evaluate(() => getComputedStyle(document.querySelector('#print-sheet .zpage[data-page="8"] .answers-rot')).transform);
  assert.equal(rot, 'matrix(-1, 0, 0, -1, 0, 0)');
  const normal = await page.evaluate(() => getComputedStyle(document.querySelector('#print-sheet .zpage[data-page="3"] .zfit')).transform);
  assert.equal(normal, 'none');
});

await step('sample lesson fits on one sheet, is in the sweet spot, and textarea does not scroll', async () => {
  assert.equal(await page.locator('#fit-status').textContent(), 'Fits on one sheet');
  assert.match(await page.locator('#word-count').textContent(), /96 words · sweet spot/);
  const ta = await page.evaluate(() => { const t = document.getElementById('in-text'); return { sh: t.scrollHeight, ch: t.clientHeight }; });
  assert.ok(ta.sh <= ta.ch + 2, `textarea scrolls (${ta.sh} > ${ta.ch})`);
  const sample = await page.inputValue('#in-text');
  assert.ok(sample.startsWith(SAMPLE_TEXT_START));
});

await step('editing title, promise and credit updates cover in preview and reader', async () => {
  await page.fill('#in-title', 'Photosynthesis in One Leaf');
  await page.fill('#in-promise', 'explain how a leaf makes food from light');
  await page.locator('.touches summary').click();
  await page.fill('#in-maker', "Ms. Ploy's Grade 6");
  await page.waitForTimeout(220);
  const cover = await page.locator('#reader .reader-card:nth-child(1) .zpage').innerText();
  assert.match(cover, /Photosynthesis in One Leaf/);
  assert.match(cover, /explain how a leaf makes food from light/);
  assert.match(cover, /Made by Ms\. Ploy's Grade 6/);
  assert.equal(await page.locator('#fit-status').textContent(), 'Fits on one sheet');
});

/* ---------- blank lesson + auto-draft + manual override ---------- */

await step('Start blank clears the form and focuses the title', async () => {
  await page.click('#btn-blank');
  await page.waitForTimeout(180);
  assert.equal(await page.inputValue('#in-title'), '');
  assert.equal(await page.inputValue('#in-text'), '');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'in-title');
  assert.equal(await page.locator('#fit-status').textContent(), 'Fits on one sheet');
  const cover = await page.locator('#reader .reader-card:nth-child(1) .zpage').innerText();
  assert.match(cover, /Your lesson title/);
});

await step('typing a blank lesson auto-drafts two check questions from the text', async () => {
  await page.fill('#in-title', 'The Water Cycle');
  const lesson = 'Water moves from the sea into the air as vapor. The sun heats the water and it rises.\n\nThe vapor cools and forms clouds. Then rain falls back to the ground.';
  await page.fill('#in-text', lesson);
  await page.waitForTimeout(220);
  const qa = await page.evaluate(() => ['in-q1', 'in-a1', 'in-q2', 'in-a2'].map((id) => document.getElementById(id).value));
  assert.ok(qa[0].includes('_____') && qa[1].length >= 4, 'Q1 drafted: ' + JSON.stringify(qa));
  assert.ok(qa[2].includes('_____') && qa[3].length >= 4, 'Q2 drafted: ' + JSON.stringify(qa));
  const printPages = await page.evaluate(() => {
    const get = (n) => document.querySelector(`#print-sheet .zpage[data-page="${n}"]`).textContent;
    return { p3: get(3), p5: get(5), p4: get(4), p6: get(6) };
  });
  assert.match(printPages.p3, /Water moves from the sea/);
  assert.match(printPages.p5, /The vapor cools and forms clouds/);
  assert.match(printPages.p4, /_____/);
  assert.match(printPages.p6, /_____/);
  assert.equal(await page.locator('#fit-status').textContent(), 'Fits on one sheet');
});

await step('manual edits to checks stick when the lesson changes; Re-draft replaces them', async () => {
  await page.fill('#in-q1', 'Where does water go when the sun heats it?');
  await page.fill('#in-a1', 'Up into the air as vapor.');
  await page.fill('#in-text', 'Water moves from the sea into the air as vapor. The sun heats the water and it rises.\n\nThe vapor cools and forms clouds. Then rain falls back to the ground. Snow can fall too.');
  await page.waitForTimeout(220);
  assert.equal(await page.inputValue('#in-q1'), 'Where does water go when the sun heats it?');
  assert.equal(await page.inputValue('#in-a1'), 'Up into the air as vapor.');
  await page.click('#btn-redraft');
  await page.waitForTimeout(220);
  const q1 = await page.inputValue('#in-q1');
  assert.ok(q1.includes('_____'), 're-drafted question has a blank: ' + q1);
  assert.notEqual(q1, 'Where does water go when the sun heats it?');
});

/* ---------- overflow warning + recovery ---------- */

await step('an over-long lesson names the overloaded page, then sample recovers', async () => {
  const big = 'A cell is the smallest unit of life and it has a membrane. Cells use energy and make proteins from instructions. '.repeat(12);
  await page.fill('#in-text', big + '\n\nCells copy themselves before an organism grows.');
  await page.waitForTimeout(260);
  const status = await page.locator('#fit-status').textContent();
  assert.match(status, /Page 3 too full — trim a little/, status);
  assert.ok(await page.locator('#fit-status').evaluate((el) => el.classList.contains('is-warn')));
  await page.click('#btn-sample');
  await page.waitForTimeout(240);
  assert.equal(await page.locator('#fit-status').textContent(), 'Fits on one sheet');
  assert.ok(!(await page.locator('#fit-status').evaluate((el) => el.classList.contains('is-warn'))));
  assert.ok((await page.inputValue('#in-text')).startsWith(SAMPLE_TEXT_START));
});

/* ---------- tabs, size, guides ---------- */

await step('tabs switch by click and arrow keys with correct ARIA state', async () => {
  await page.focus('#tab-sheet');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(120);
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'tab-reader');
  assert.equal(await page.getAttribute('#tab-reader', 'aria-selected'), 'true');
  assert.equal(await page.getAttribute('#tab-sheet', 'aria-selected'), 'false');
  assert.equal(await page.locator('#panel-sheet').isVisible(), false);
  assert.equal(await page.locator('#panel-reader').isVisible(), true);
  assert.equal(await page.getAttribute('#tab-reader', 'tabindex'), '0');
  assert.equal(await page.getAttribute('#tab-sheet', 'tabindex'), '-1');
  await page.keyboard.press('Home');
  await page.waitForTimeout(120);
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'tab-sheet');
  assert.equal(await page.locator('#panel-sheet').isVisible(), true);
  assert.equal(await page.locator('#panel-reader').isVisible(), false);
  await page.click('#tab-reader');
  await page.click('#tab-sheet');
});

await step('A4/Letter segmented control updates sheet class and @page rule', async () => {
  await page.click('#size-letter');
  await page.waitForTimeout(150);
  assert.ok(await page.locator('#print-sheet').evaluate((el) => el.classList.contains('size-letter')));
  assert.match(await page.locator('#page-rule').textContent(), /size: Letter landscape/);
  assert.equal(await page.getAttribute('#size-letter', 'aria-pressed'), 'true');
  await page.click('#size-a4');
  await page.waitForTimeout(150);
  assert.ok(!(await page.locator('#print-sheet').evaluate((el) => el.classList.contains('size-letter'))));
  assert.match(await page.locator('#page-rule').textContent(), /size: A4 landscape/);
});

await step('print guides toggle hides and restores guides in preview and print source', async () => {
  await page.uncheck('#toggle-guides');
  assert.ok(await page.locator('#print-sheet').evaluate((el) => el.classList.contains('no-guides')));
  assert.ok(await page.locator('#sheet').evaluate((el) => el.classList.contains('no-guides')));
  await page.check('#toggle-guides');
  assert.ok(!(await page.locator('#sheet').evaluate((el) => el.classList.contains('no-guides'))));
});

await step('desktop page has no horizontal overflow', async () => {
  const dims = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  assert.ok(dims.sw <= dims.iw, JSON.stringify(dims));
});

/* ---------- axe-core accessibility ---------- */

async function runAxe(target, label) {
  await target.addScriptTag({ content: axeSource });
  const res = await target.evaluate(async () => {
    const r = await window.axe.run(document, { resultTypes: ['violations'] });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }));
  });
  assert.deepEqual(res, [], `${label} axe violations: ${JSON.stringify(res)}`);
}

await step('axe-core: no violations on default maker (desktop)', async () => {
  await page.locator('.touches summary').click(); // close optional touches again
  await page.click('#tab-sheet');
  await runAxe(page, 'desktop');
});

await step('axe-core: no violations with reading-order tab open', async () => {
  await page.click('#tab-reader');
  await page.waitForTimeout(180);
  await runAxe(page, 'reader tab');
  await page.click('#tab-sheet');
});

await step('no console errors after the whole desktop pass', async () => {
  await page.waitForTimeout(200);
  assert.deepEqual(errors, []);
});
await desktop.close();

/* ---------- print: one-page PDFs + print media layout ---------- */

const printCtx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
{
  const { page: pp, errors: perr } = await open(printCtx);

  await step('A4 print-to-PDF is exactly one landscape page (297 × 210 mm)', async () => {
    // Clean page, no media emulation: page.pdf() uses print CSS.
    const info = pdfInfo(await pp.pdf({ preferCSSPageSize: true, printBackground: true }));
    assert.equal(info.pages, 1, JSON.stringify(info));
    assert.ok(Math.abs(info.w - 841.92) < 1 && Math.abs(info.h - 594.96) < 1, JSON.stringify(info));
  });

  await step('Letter print-to-PDF is exactly one landscape page (11 × 8.5 in)', async () => {
    await pp.click('#size-letter');
    await pp.waitForTimeout(300);
    const info = pdfInfo(await pp.pdf({ preferCSSPageSize: true, printBackground: true }));
    assert.equal(info.pages, 1, JSON.stringify(info));
    assert.ok(Math.abs(info.w - 792) < 1 && Math.abs(info.h - 612) < 1, JSON.stringify(info));
    await pp.click('#size-a4');
    await pp.waitForTimeout(250);
  });

  await step('print media hides the site chrome and lays out all 8 panels on one sheet', async () => {
    await pp.emulateMedia({ media: 'print' });
    const info = await pp.evaluate(() => {
      const sheet = document.getElementById('print-sheet');
      const sr = sheet.getBoundingClientRect();
      return {
        mainDisplay: getComputedStyle(document.querySelector('main')).display,
        headerDisplay: getComputedStyle(document.querySelector('.site-header')).display,
        rootVis: getComputedStyle(document.getElementById('print-root')).visibility,
        sheet: { w: sr.width, h: sr.height, top: sr.top, left: sr.left },
        panels: Array.from(sheet.querySelectorAll('.zpage')).map((z) => {
          const r = z.getBoundingClientRect();
          return { top: r.top - sr.top, left: r.left - sr.left, bottom: r.bottom - sr.top, right: r.right - sr.left };
        }),
        pageCount: sheet.querySelectorAll('.zpage').length
      };
    });
    assert.equal(info.mainDisplay, 'none');
    assert.equal(info.headerDisplay, 'none');
    assert.equal(info.rootVis, 'visible');
    assert.equal(info.pageCount, 8);
    assert.ok(Math.abs(info.sheet.w - 1122.5) < 1.5 && Math.abs(info.sheet.h - 793.7) < 1.5, JSON.stringify(info.sheet));
    for (const p of info.panels) {
      assert.ok(p.top >= 0 && p.left >= 0 && p.bottom <= info.sheet.h + 0.6 && p.right <= info.sheet.w + 0.6, 'panel within sheet: ' + JSON.stringify(p));
    }
    // two rows: 4 panels on top, 4 on the bottom half
    const topRow = info.panels.filter((p) => p.bottom < info.sheet.h / 2 + 1);
    assert.equal(topRow.length, 4);
    await pp.emulateMedia({ media: null });
  });

  await step('print pass made no console errors', async () => assert.deepEqual(perr, []));
}
await printCtx.close();

/* ---------- persistence + offline ---------- */

const offlineCtx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
{
  const { page: op, errors: oerr } = await open(offlineCtx, 300);

  await step('service worker takes control and caches the app shell', async () => {
    await op.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 15000 });
    const keys = await op.evaluate(async () => {
      const names = await caches.keys();
      const cache = await caches.open(names[0]);
      const reqs = await cache.keys();
      return { names, urls: reqs.map((r) => new URL(r.url).pathname) };
    });
    assert.ok(keys.names.includes('paperback-v3'), JSON.stringify(keys.names));
    for (const need of ['/index.html', '/styles.css', '/app.js', '/assets/paperback-sample.pdf', '/assets/fonts/instrument-serif-latin.woff2']) {
      assert.ok(keys.urls.some((u) => u.endsWith(need)), `cache missing ${need}: ${keys.urls.join(', ')}`);
    }
  });

  await step('after going offline the maker reloads, keeps fonts, and still edits', async () => {
    await offlineCtx.setOffline(true);
    await op.reload({ waitUntil: 'domcontentloaded' });
    await op.evaluate(() => document.fonts.ready);
    await op.waitForTimeout(350);
    assert.match(await op.title(), /PaperBack/);
    const fontOk = await op.evaluate(() => document.fonts.check('400 16px "Instrument Serif"'));
    assert.equal(fontOk, true);
    assert.equal(await op.locator('#fit-status').textContent(), 'Fits on one sheet');
    await op.fill('#in-title', 'Offline Lesson');
    await op.waitForTimeout(220);
    assert.match(await op.locator('#reader .reader-card:nth-child(1) .zpage').innerText(), /Offline Lesson/);
    assert.deepEqual(oerr, []);
    await offlineCtx.setOffline(false);
  });

  await step('draft text and paper size persist across an online reload', async () => {
    await op.fill('#in-text', 'Soil is a mix of minerals, water, air, and bits of dead plants. Worms and roots move air into it.\n\nHealthy soil holds water like a sponge. It also gives plants the minerals they need to grow strong.');
    await op.click('#size-letter');
    await op.waitForTimeout(550);
    await op.reload({ waitUntil: 'networkidle' });
    await op.evaluate(() => document.fonts.ready);
    await op.waitForTimeout(250);
    assert.equal(await op.inputValue('#in-title'), 'Offline Lesson');
    assert.match(await op.inputValue('#in-text'), /Healthy soil holds water/);
    assert.ok(await op.locator('#print-sheet').evaluate((el) => el.classList.contains('size-letter')));
    assert.match(await op.locator('#fit-status').textContent(), /Fits on one sheet|too full/);
  });
}
await offlineCtx.close();

/* ---------- mobile + keyboard ---------- */

const mobileCtx = await browser.newContext({ viewport: { width: 360, height: 780 } });
{
  const { page: mp, errors: merr } = await open(mobileCtx);
  await step('360 px viewport has no horizontal overflow and controls are on-screen', async () => {
    const dims = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
    assert.ok(dims.sw <= dims.iw, JSON.stringify(dims));
    for (const id of ['in-title', 'in-text', 'btn-print', 'tab-sheet', 'tab-reader', 'size-a4']) {
      const box = await mp.locator('#' + id).boundingBox();
      assert.ok(box && box.x >= 0 && box.x + box.width <= 360.5, `${id} outside viewport: ${JSON.stringify(box)}`);
    }
    await runAxe(mp, 'mobile');
    assert.deepEqual(merr, []);
  });
}
await mobileCtx.close();

const keyCtx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
{
  const { page: kp } = await open(keyCtx);
  await step('keyboard: skip link is first, jumps to maker, and focus outlines are visible', async () => {
    await kp.keyboard.press('Tab');
    const first = await kp.evaluate(() => ({ tag: document.activeElement?.tagName, cls: document.activeElement?.className }));
    assert.equal(first.cls, 'skip-link');
    await kp.keyboard.press('Enter');
    await kp.waitForTimeout(400);
    assert.equal(await kp.evaluate(() => location.hash), '#maker');
    await kp.focus('#in-title');
    const outline = await kp.evaluate(() => {
      const cs = getComputedStyle(document.activeElement);
      return { style: cs.outlineStyle, width: parseFloat(cs.outlineWidth) };
    });
    assert.ok(outline.style !== 'none' && outline.width >= 2, JSON.stringify(outline));
    await kp.keyboard.press('Control+A');
    await kp.keyboard.type('Keyboard Lesson');
    await kp.waitForTimeout(200);
    assert.equal(await kp.inputValue('#in-title'), 'Keyboard Lesson');
    assert.match(await kp.locator('#reader .reader-card:nth-child(1) .zpage').innerText(), /Keyboard Lesson/);
  });
}
await keyCtx.close();

await browser.close();

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exitCode = 1;
