/* Records the silent, captioned 1:48 walkthrough from the real app.
   Run: npm run record   (starts a local server if :4173 is not up; needs Chrome + `npx playwright install ffmpeg`)
   Output: a raw .webm in the OS temp dir (paperback-demo/raw.webm); the trimmed, H.264-encoded
   demo/paperback-walkthrough.mp4 is produced from it with ffmpeg (system ffmpeg, libx264):
     ffmpeg -y -ss 0.8 -i raw.webm -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart -an demo/paperback-walkthrough.mp4
   The lead-in (blank frames before the caption appears) is printed at the end of the run. */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = process.env.PORT || '4173';
const base = process.env.BASE_URL || `http://127.0.0.1:${port}/`;
const tmp = path.join(os.tmpdir(), 'paperback-demo');
fs.mkdirSync(tmp, { recursive: true });
const rawVideo = path.join(tmp, 'raw.webm');
const timelineFile = path.join(tmp, 'timeline.json');

/* ---------- local server if needed ---------- */
function reachable() {
  return new Promise((resolve) => {
    const req = http.get({ host: '127.0.0.1', port, path: '/', timeout: 1500 }, (res) => { res.resume(); resolve(res.statusCode === 200); });
    req.on('timeout', () => { req.destroy(); resolve(false); });
    req.on('error', () => resolve(false));
  });
}
let server = null;
if (!(await reachable())) {
  server = spawn('python', ['-m', 'http.server', port, '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
  for (let i = 0; i < 40 && !(await reachable()); i++) await new Promise((r) => setTimeout(r, 200));
  if (!(await reachable())) throw new Error('Server did not start');
}

/* ---------- assets embedded into the recording overlay ---------- */
const printShot = fs.readFileSync(path.join(root, 'screenshots', '04-print-sheet-a4.png')).toString('base64');

/* ---------- helpers ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let created = 0; // set right after the page is created — Playwright starts recording at page creation
let t0 = 0;
const timeline = [];
function mark(label, caption) {
  const t = (Date.now() - t0) / 1000;
  timeline.push({ t: Number(t.toFixed(1)), label, caption: caption || '' });
  console.log(`${t.toFixed(1).padStart(6)}s  ${label}`);
}

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  deviceScaleFactor: 1,
  recordVideo: { dir: tmp, size: { width: 1280, height: 720 } }
});
const page = await context.newPage();
created = Date.now();
const video = page.video();
await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await sleep(300);

const DEMO_CSS = `
  #demo-caption { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483646; height: 94px; box-sizing: border-box;
    background: #1E2547; color: #FFF3D6; padding: 14px 26px 14px 24px; display: flex; align-items: center; gap: 16px;
    font-family: "Atkinson Hyperlegible Next", "Segoe UI", sans-serif; font-size: 21px; line-height: 1.28;
    border-top: 3px solid #F0522B; pointer-events: none; }
  #demo-caption .demo-num { flex: none; font-family: "DM Mono", monospace; font-size: 11px; letter-spacing: .1em; color: #1E2547;
    background: #FFD24C; padding: 5px 8px; border-radius: 3px; font-weight: 600; text-transform: uppercase; white-space: nowrap; min-width: 54px; text-align: center; }
  #demo-caption .demo-text { font-weight: 700; text-wrap: balance; }
  #demo-caption .demo-sub { display: block; font-weight: 400; font-size: 14.5px; color: #D3CEE4; margin-top: 3px; }
  #demo-cursor { position: fixed; z-index: 2147483647; left: -100px; top: -100px; width: 22px; height: 22px; margin: -11px 0 0 -11px;
    border-radius: 50%; background: rgba(240, 82, 43, .38); border: 2.5px solid #D94315; box-shadow: 0 0 0 3px rgba(255, 255, 255, .72);
    pointer-events: none; opacity: 0; transition: left .55s cubic-bezier(.3, .7, .3, 1), top .55s cubic-bezier(.3, .7, .3, 1), opacity .3s; }
  #demo-print { position: fixed; inset: 0 0 94px 0; z-index: 2147483000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
    background-color: #1E2547; background-image: radial-gradient(rgba(255, 243, 214, .1) 1px, transparent 1px); background-size: 7px 7px; }
  #demo-print .demo-print-label { font-family: "DM Mono", monospace; font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase;
    color: #FFF3D6; background: rgba(20, 24, 46, .92); padding: 6px 12px; border: 1px solid rgba(255, 243, 214, .45); border-radius: 4px; }
  #demo-print img { width: min(800px, 80vw); height: auto; display: block; box-shadow: 12px 14px 0 rgba(0, 0, 0, .38); border: 1px solid rgba(0, 0, 0, .45); }
  #demo-end { position: fixed; inset: 0; z-index: 2147483650; background-color: #1E2547;
    background-image: radial-gradient(rgba(255, 243, 214, .1) 1.2px, transparent 1.4px), radial-gradient(circle at 82% 18%, rgba(20, 184, 166, .22) 0, rgba(20, 184, 166, 0) 22rem), radial-gradient(circle at 14% 84%, rgba(255, 210, 76, .16) 0, rgba(255, 210, 76, 0) 20rem);
    background-size: 13px 13px, auto, auto; color: #FFF3D6; display: flex; flex-direction: column;
    align-items: center; justify-content: center; text-align: center; gap: 6px; padding: 36px; }
  #demo-end .demo-end-kicker { font-family: "DM Mono", monospace; font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: #FFD24C; display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  #demo-end .demo-end-kicker::before { content: ""; width: 10px; height: 10px; background: #F0522B; border: 1.5px solid #FFF3D6; transform: rotate(-8deg); display: inline-block; }
  #demo-end .demo-end-title { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 96px; line-height: .95; letter-spacing: -.02em; margin: 0; }
  #demo-end .demo-end-title em { color: #FFD24C; font-style: italic; }
  #demo-end .demo-end-url { font-family: "DM Mono", monospace; font-size: 16px; letter-spacing: .02em; border: 1.5px solid #FFF3D6; padding: 10px 18px; border-radius: 8px; margin-top: 22px; color: #fff; background: rgba(255, 210, 76, .08); }
  #demo-end .demo-end-foot { font-family: "Atkinson Hyperlegible Next", sans-serif; font-size: 15px; color: #CFC9E0; margin-top: 10px; }
`;

async function setupChrome() {
  await page.evaluate((css) => {
    if (!document.getElementById('demo-style')) {
      const st = document.createElement('style');
      st.id = 'demo-style';
      st.textContent = css;
      document.head.appendChild(st);
    }
    if (!document.getElementById('demo-caption')) {
      const cap = document.createElement('div');
      cap.id = 'demo-caption';
      cap.innerHTML = '<span class="demo-num" id="demo-num"></span><span><span class="demo-text" id="demo-text"></span><span class="demo-sub" id="demo-sub"></span></span>';
      document.body.appendChild(cap);
      const cur = document.createElement('div');
      cur.id = 'demo-cursor';
      document.body.appendChild(cur);
    }
  }, DEMO_CSS);
}

async function caption(step, total, text, sub = '') {
  await page.evaluate(([step, total, text, sub]) => {
    const num = document.getElementById('demo-num');
    if (!num) return;
    num.textContent = step ? `${String(step).padStart(2, '0')} / ${String(total).padStart(2, '0')}` : '';
    document.getElementById('demo-text').textContent = text;
    document.getElementById('demo-sub').textContent = sub;
  }, [step, total, text, sub]);
}

async function hideCursor() {
  await page.evaluate(() => { const c = document.getElementById('demo-cursor'); if (c) c.style.opacity = '0'; });
}

async function moveCursorTo(selector, dx = 0, dy = 0) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) return;
  await page.evaluate(([x, y]) => {
    const c = document.getElementById('demo-cursor');
    if (!c) return;
    c.style.opacity = '1';
    c.style.left = `${x}px`;
    c.style.top = `${y}px`;
  }, [box.x + box.width / 2 + dx, box.y + box.height / 2 + dy]);
  await sleep(700);
}

async function moveCursorXY(selector, rx, ry) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) return;
  await page.evaluate(([x, y]) => {
    const c = document.getElementById('demo-cursor');
    if (!c) return;
    c.style.opacity = '1';
    c.style.left = `${x}px`;
    c.style.top = `${y}px`;
  }, [box.x + rx, box.y + ry]);
  await sleep(700);
}

async function cursorClick(selector) {
  await page.locator(selector).first().scrollIntoViewIfNeeded();
  await sleep(250);
  await moveCursorTo(selector);
  await page.locator(selector).first().click();
}

async function scrollToSelector(selector, offset = 84, settle = 1100) {
  await hideCursor();
  await page.evaluate(([sel, off]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - off;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, [selector, offset]);
  await sleep(settle);
}

/* ---------- the walkthrough ---------- */
const TOTAL = 9;

t0 = Date.now();
await setupChrome();

/* 1 — Hook */
await caption(1, TOTAL, 'Most AI education tools ask learners to bring more technology.', 'PaperBack asks the teacher to press print.');
mark('hook', 'Most AI education tools ask learners to bring more technology. PaperBack asks the teacher to press print.');
await sleep(2300);
await moveCursorTo('.hero-actions .btn-primary');
await sleep(3200);

/* 2 — Contrast */
await scrollToSelector('.contrast', 84);
await caption(2, TOTAL, 'A typical online lesson needs a device, Wi-Fi, an account, and power.', 'A PaperBack zine needs one sheet of paper, one fold, and one cut.');
mark('contrast', 'A typical online lesson needs a device, Wi-Fi, an account, and power. A PaperBack zine needs one sheet of paper, one fold, and one cut.');
await moveCursorXY('.need-paper', 250, 170);
await sleep(6000);

/* 3 — Maker overview */
await scrollToSelector('#maker', 84);
await caption(3, TOTAL, 'The teacher pastes 80–160 words. PaperBack splits it into two reads and drafts two checks.', 'Drafting uses a few lines of simple rules — not a model.');
mark('maker overview', 'The teacher pastes 80–160 words. PaperBack splits it into two reads and drafts two checks. Drafting uses a few lines of simple rules — not a model.');
await sleep(1800);
await moveCursorXY('.preview .sheet-viewport', 0, -40);
await sleep(5200);

/* 4 — Start blank, type a real lesson, watch checks draft */
await caption(4, TOTAL, 'Start blank. Type a title and a short lesson — the checks draft themselves as you type.');
mark('blank typing', 'Start blank. Type a title and a short lesson — the checks draft themselves as you type.');
await cursorClick('#btn-blank');
await sleep(700);
await page.locator('#btn-blank').scrollIntoViewIfNeeded();
await page.locator('#in-title').click();
await page.keyboard.type('The Water Cycle', { delay: 45 });
await sleep(350);
await page.locator('#in-text').click();
await page.keyboard.type('Water moves from the sea into the air as vapor. The sun heats the water and it rises.', { delay: 16 });
await page.keyboard.press('Enter');
await page.keyboard.press('Enter');
await page.keyboard.type('Then the vapor cools into clouds, and rain falls back down.', { delay: 16 });
await sleep(900);
await scrollToSelector('.questions-field', 150);
await moveCursorXY('#in-q1', 160, 10);
await sleep(3100);
await moveCursorXY('#in-a1', 140, 0);
await sleep(2200);

/* 5 — Load the sample lesson */
await scrollToSelector('#maker', 84);
await caption(5, TOTAL, 'Or load the built-in 96-word sample: “Check Before You Share.”', 'Fits on one sheet — auto-fit shrinks type from 11.5 pt to 8 pt if needed.');
mark('load sample', 'Or load the built-in 96-word sample: “Check Before You Share.” Fits on one sheet — auto-fit shrinks type from 11.5 pt to 8 pt if needed.');
await cursorClick('#btn-sample');
await sleep(1100);
await moveCursorXY('#fit-status', 0, 0);
await sleep(3600);

/* 6 — Reading order */
await caption(6, TOTAL, 'Read pages 1–8: think first, read, check, read more, check again, teach it back.', 'Page 8 holds the answers upside down — on purpose.');
mark('reader tab', 'Read pages 1–8: think first, read, check, read more, check again, teach it back. Page 8 holds the answers upside down — on purpose.');
await cursorClick('#tab-reader');
await sleep(600);
await scrollToSelector('.preview', 84);
await sleep(2300);
for (let i = 0; i < 4; i++) {
  await hideCursor();
  await page.evaluate(() => window.scrollBy({ top: 405, behavior: 'smooth' }));
  await sleep(1900);
  if (i === 1) await moveCursorXY('#panel-reader .reader-card:nth-child(4) .zpage', 60, 120);
}
await sleep(1400);

/* 7 — The printed sheet (actual print output) */
await caption(7, TOTAL, 'Print / Save PDF gives exactly one A4 or Letter page.', 'The test suite checks page count and panel geometry on every run.');
mark('print sheet', 'Print / Save PDF gives exactly one A4 or Letter page. The test suite checks page count and panel geometry on every run.');
await hideCursor();
await page.evaluate((b64) => {
  const el = document.createElement('div');
  el.id = 'demo-print';
  el.innerHTML = `<span class="demo-print-label">Actual A4 print output · 1 page</span><img alt="" src="data:image/png;base64,${b64}">`;
  document.body.appendChild(el);
}, printShot);
await sleep(6800);
await page.evaluate(() => document.getElementById('demo-print')?.remove());

/* 8 — Fold guide */
await caption(8, TOTAL, 'Fold long ways, short ways, then cut once through the two centre panels.', 'Push the ends together, flatten — no glue, staples, or tape.');
mark('fold guide', 'Fold long ways, short ways, then cut once through the two centre panels. Push the ends together, flatten — no glue, staples, or tape.');
await scrollToSelector('#fold', 84);
await sleep(1400);
await moveCursorXY('.fold-sheet', 195, 190);
await sleep(1200);
await moveCursorXY('.fold-steps .fold-step:nth-child(4)', 60, 60);
await sleep(3000);
await moveCursorXY('.fold-sheet', 255, 191);
await sleep(2600);

/* 9 — Offline & limits */
await scrollToSelector('#maker', 84);
await caption(9, TOTAL, 'No accounts, no cookies, no uploads — and after one visit, it reloads offline.');
mark('offline readiness', 'No accounts, no cookies, no uploads — and after one visit, it reloads offline.');
await sleep(3600);
await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 15000 });
await hideCursor();
await context.setOffline(true);
await page.reload({ waitUntil: 'domcontentloaded' });
await page.evaluate(() => document.fonts.ready);
await sleep(900);
await setupChrome();
await scrollToSelector('#maker', 84);
await caption(9, TOTAL, 'Offline reload: served from cache, and editing still updates the zine.', 'Limits: paper isn’t screen-reader-first, checks are simple rules, and we haven’t tested with a class yet.');
mark('offline reload + limits', 'Offline reload: served from cache, and editing still updates the zine. Limits: paper isn’t screen-reader-first, checks are simple rules, and we haven’t tested with a class yet.');
await moveCursorXY('#in-title', 0, 0);
await page.locator('#in-title').click();
await page.keyboard.press('End');
await sleep(200);
await page.keyboard.type(' — offline', { delay: 55 });
await sleep(700);
await moveCursorXY('.preview-head', -120, 20);
await sleep(2900);
await scrollToSelector('#limits', 84, 1300);
await moveCursorXY('.limits-grid .limit-card:nth-child(2)', 0, 40);
await sleep(5200);
await context.setOffline(false);

/* End card */
await hideCursor();
await page.evaluate(() => {
  const cap = document.getElementById('demo-caption');
  if (cap) cap.style.display = 'none';
  const end = document.createElement('div');
  end.id = 'demo-end';
  end.innerHTML = `
    <div class="demo-end-kicker">A pocket lesson</div>
    <div class="demo-end-title">One sheet. Eight pages.<br><em>Zero Wi-Fi.</em></div>
    <div class="demo-end-url">thanamn.github.io/access-ed-hacks</div>
    <div class="demo-end-foot">Built with AI help. Runs zero AI. · Sample PDF, source and tests are in the repo.</div>`;
  document.body.appendChild(end);
});
mark('end card', 'One sheet. Eight pages. Zero Wi-Fi. thanamn.github.io/access-ed-hacks — Built with AI help. Runs zero AI.');
await sleep(6800);

const endOffset = (Date.now() - created) / 1000;
await page.close();
await context.close();
if (video) await video.saveAs(rawVideo); // must run after the page closes, before the browser closes
await browser.close();

fs.writeFileSync(timelineFile, JSON.stringify({ leadInSeconds: Number(((t0 - created) / 1000).toFixed(2)), timeline, endOffsetSeconds: Number(endOffset.toFixed(1)), rawVideo }, null, 2));
if (server) server.kill();
console.log('Raw video:', rawVideo);
console.log('Timeline:', timelineFile);
console.log(`Lead-in: ${((t0 - created) / 1000).toFixed(2)}s, total recording: ${endOffset.toFixed(1)}s, content: ${((Date.now() - t0) / 1000).toFixed(1)}s`);
