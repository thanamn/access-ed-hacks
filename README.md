# PaperBack

**One sheet. Eight pages. Zero Wi-Fi.**

PaperBack is a print-first pocket-lesson maker. A teacher, tutor or study-group host pastes a
short lesson (80–160 words); PaperBack turns it into a complete 8-page mini-zine laid out on
**one sheet of paper**. Learners need no phone, no laptop, no account, no battery and no
internet — only paper.

- **Live demo:** <https://thanamn.github.io/access-ed-hacks/>
- **1 min 48 s walkthrough (silent, captioned):** [`demo/paperback-walkthrough.mp4`](demo/paperback-walkthrough.mp4) · [transcript](demo/transcript.md)
- **Printable sample sheet (1-page A4 PDF):** [`assets/paperback-sample.pdf`](assets/paperback-sample.pdf)
- **Built for:** AccessED Hacks 2026 (live schedule deadline: 2026-12-20 22:00 UTC)
- **Source:** <https://github.com/thanamn/access-ed-hacks>

![PaperBack landing page](screenshots/01-hero-1440.png)

## The barrier this removes

Most education-access projects — especially AI ones — ask the learner to bring *more*
technology: a newer device, a working data plan, a charged battery, an account, a quiet place to
talk to a chatbot. PaperBack flips that. The teacher does the one digital step; the learner
receives a pocket-size lesson that works in a blackout, on a shared desk, or at home with no
signal.

| A typical online lesson asks for… | A PaperBack zine asks for… |
|---|---|
| a charged phone or laptop | one sheet of paper |
| Wi-Fi or mobile data | one fold and one cut |
| an account and a password | a pencil, if you like |
| a quiet place to plug in | no Wi-Fi, ever |
| often an AI model on the other end | nothing to charge |

**Who it is for:** teachers, tutors, and community-learning facilitators working with learners
who share limited devices or have little or no home internet. Content is subject-agnostic; the
sample lesson is a 96-word media-literacy mini-lesson for upper-primary through adult learners.
It fits the AccessED Hacks **Connect** and **Afford** theme doors and directly targets learner
access barriers on **device, connectivity, cost, and account**.

## What one sheet contains

The maker lays out eight portrait pages on a single landscape sheet. The top row is printed
upside down on purpose (the imposed fold order is `5 4 3 2` on top, `6 7 8 1` below).

![The eight pages in reading order](screenshots/03-read-pages-1-8.png)

| Page | Name | Learning job |
|---|---|---|
| 1 | Cover | Title, “By the end, you can…”, name line, “No Wi-Fi needed” badge, optional maker credit |
| 2 | Think first | A hook question plus writing lines — activate what the learner already knows before reading |
| 3 | Read | First half of the lesson, with a margin tip for active reading |
| 4 | Check 1 | One retrieval check + writing lines |
| 5 | Read more | Second half of the lesson |
| 6 | Check 2 | Second retrieval check + writing lines |
| 7 | Teach it back | A three-step explain-it-to-someone-else prompt + lines |
| 8 | Back cover | Answer key printed **upside down**, so the learner physically turns the zine around after trying |

The sequence is deliberate: think → read → retrieve → read → retrieve → teach → check. The
sample lesson is synthetic and written for this project; no student data is used anywhere.

### How it folds

![Fold guide and printed sheet](screenshots/05-fold-guide.png)

1. Print **one side, landscape, at 100% / Actual size**, A4 or Letter, margins **None**. Turn on
   *Background graphics* for the yellow badge and orange cut line; black-and-white works too.
2. Fold the long edges together, crease, and open flat.
3. Fold short-edge to short-edge, then in half again, then open flat — eight panels.
4. Fold the long way again and cut only along the orange dashed line through the **two centre
   panels**.
5. Open, fold the long way again, and push the two ends toward each other — the cut opens into a
   diamond. Flatten with page 1 on the outside. No glue, staples, or tape.

The printed sheet (and the dashboard’s print source) adds this fold/cut guide by default; it can
be switched off for clean page edges. The sample [print PDF](assets/paperback-sample.pdf) is
exactly one A4 landscape page.

## Using the maker

![PaperBack maker](screenshots/02-maker.png)

1. Open the [maker](https://thanamn.github.io/access-ed-hacks/#maker). The sample lesson loads
   from the start; a plain 1-page [sample PDF](assets/paperback-sample.pdf) is also available.
2. Edit the title, the “By the end, you can…” promise, and the lesson text. PaperBack splits the
   text into two reading chunks and **auto-drafts two fill-in-the-blank checks** with simple
   word-scoring rules (a few lines of JavaScript — not a model). Edit or replace them; manual
   edits stick when the lesson changes. *Re-draft from lesson* regenerates them.
3. Optionally add a think-first question and a maker credit. Choose A4 or Letter, and whether to
   print fold/cut guides.
4. Check the green **Fits on one sheet** badge (it names a page if content overflows), flip to
   **Read pages 1–8** to check the final reading order, then **Print / Save PDF**.

Everything runs in the browser. Drafts are saved to `localStorage` only — nothing is uploaded,
there are no cookies, analytics, accounts, or runtime network calls after load. A service worker
caches the app shell and fonts, so after one visit the maker keeps working offline.

## Screenshots

| | |
|---|---|
| ![The printed sheet](screenshots/04-print-sheet-a4.png) A4 print sheet (print media) | ![Why paper](screenshots/06-why-paper.png) Why paper |
| ![Honest edges](screenshots/07-limits.png) Limitations in the UI | ![Mobile maker](screenshots/09-mobile-maker-390.png) Mobile maker (390 px) |

## Run locally

Requirements: Node 20+ (tested on Node 24), Python 3.12+ (only for the tiny static server),
and a local browser. Tests use Google Chrome through Playwright (`channel: 'chrome'`).

```powershell
npm install          # devDependencies only: playwright, axe-core
npm run serve        # http://127.0.0.1:4173/  (static file server, no build step)
npm test             # starts its own server if needed; runs 26 end-to-end checks
npm run capture      # regenerates screenshots/ (server must be running)
npm run assets       # regenerates assets/paperback-sample.pdf + PWA icons (server must be running)
npm run record       # re-records the walkthrough (needs Playwright's ffmpeg + ffmpeg on PATH)
```

- **Walkthrough:** [`demo/paperback-walkthrough.mp4`](demo/paperback-walkthrough.mp4) is a 1 min
  48 s, 1280 × 720, H.264 screen recording with all narration burned in as captions (no audio
  track). It records the real app; the caption strip, cursor highlight, printed-sheet frame and
  end card are overlays added in the recording context by
  [`tests/record-demo.mjs`](tests/record-demo.mjs). The full narration is in
  [`demo/transcript.md`](demo/transcript.md).

- The site is plain static files (`index.html`, `styles.css`, `app.js`, `sw.js`, `assets/`). There
  is no framework, bundler, backend, or build step.
- Opening `index.html` directly from disk also works; the optional offline cache needs
  `http://` or `https://`.
- Tests need Chrome installed. Without Chrome, run `npx playwright install chromium` and swap
  `channel: 'chrome'` for the bundled Chromium in `tests/*.mjs`.

## Testing and evidence (20 December 2026)

`npm test` runs [`tests/smoke.mjs`](tests/smoke.mjs) against Chrome via Playwright and reports
**26 passed, 0 failed**. Verified by that run:

- **Core flow** — sample lesson loads and fits; editing title, promise, and maker credit updates
  the cover in the preview and reading-order view; *Start blank* clears the form and focuses the
  title; typing a blank lesson auto-drafts two questions; manual question/answer edits survive
  lesson edits; *Re-draft* replaces them.
- **Imposition** — print source renders 8 panels in fold order `5 4 3 2 / 6 7 8 1`, with the top
  row rotated 180° (`matrix(-1, 0, 0, -1, 0, 0)`), and the upside-down answer block on page 8.
- **Fit engine** — the 96-word sample fits at full size; an intentionally overloaded lesson shows
  “Page 3 too full — trim a little”; *Load sample* recovers to “Fits on one sheet”.
- **Printing** — Chromium print-to-PDF produces **exactly 1 page** at A4 (841.92 × 594.96 pt) and
  **exactly 1 page** at Letter (792 × 612 pt); under print media the site chrome is hidden and all
  8 panels sit inside the single sheet rectangle.
- **Tabs and controls** — click and arrow-key/Home tab switching updates `aria-selected`,
  `tabindex`, and panel visibility; A4/Letter updates the `@page` rule; the guide toggle updates
  preview and print source.
- **Accessibility** — **axe-core 4.14.1: 0 violations** on the desktop maker, with the
  reading-order tab open, and at a 360 px phone viewport. Keyboard checks confirm the skip link is
  the first tab stop, jumps to the maker, focus outlines are visible, and typing updates the
  cover. The page has no horizontal overflow at 1440 px, 360 px, or 640 px (~200% zoom on a
  1280 px laptop).
- **Offline and privacy** — on first load every resource comes from the app's own origin; the
  service worker caches the shell, sample PDF, and fonts; after going offline the page reloads in
  the maker, fonts render, and editing still works. Draft text and paper size persist across a
  reload.
- **Hygiene** — no console errors, no page errors, and no failed font decodes across the run.

Additional spot checks done during development: `pypdf` confirmed the generated
[`assets/paperback-sample.pdf`](assets/paperback-sample.pdf) is 1 page (841.92 × 594.96 pt);
screenshots in [`screenshots/`](screenshots/) were regenerated from the final build by
`npm run capture`.

**Not yet tested (honest gaps):** no physical print-and-fold trial on paper yet, and no
classroom or learner trial yet. Both are next steps before claiming learning gains. The print
imposition follows established 8-page zine folds; the PDF geometry is verified, but a human
should fold one sheet and confirm page order before a class set is made.

## Accessibility and inclusion

- **Learner side:** high-contrast black on white, 100% scale print, readable type, black-and-white
  safe, one sheet per learner, no login, no data, works offline, low cost.
- **Teacher side:** keyboard-operable maker and tabs, skip link, visible focus rings, labelled
  form fields, an `aria-live` fit status, real `aria-selected` tabs, semantic headings, and a
  **Read pages 1–8** view so the zine content is readable on screen or by a screen reader before
  printing.
- **Type:** Atkinson Hyperlegible Next (designed by the Braille Institute for low-vision readers)
  for lesson text and UI; Instrument Serif for display; DM Mono for labels. All bundled locally.
- **Motion & contrast:** respects `prefers-reduced-motion`; ink/paper colours were chosen and
  checked with axe-core’s contrast rules.
- **What paper cannot fix:** a printed zine is not screen-reader-friendly on its own. The
  reading-order tab keeps the same text accessible digitally, and a blind learner would still
  need a person or a different format. The maker is the accessible surface; paper is the
  distribution medium.

## Honest limitations

- **Micro-lessons only.** One sheet comfortably holds about 80–160 words. It is not a chapter, a
  worksheet packet, or a multi-day unit.
- **Auto-drafted checks are a writing prompt, not comprehension coaching.** They pick one
  word per chunk with simple rules; a teacher should read and edit them before printing.
- **No images.** That keeps ink low and avoids alt-text gaps; learners can draw in the margins.
- **Printing still exists.** Someone needs access to a printer or copier, and the teacher needs a
  browser once. PaperBack removes the *learner's* device barrier, not the school's printer.
- **Fit is bounded.** Text auto-shrinks from 11.5 pt down to 8 pt; beyond that the badge names the
  overflowing page instead of silently clipping.
- **Local drafts only.** A draft lives in one browser's `localStorage`. There is no sync, sharing,
  or multi-user workspace (and no learner data is ever created).
- **Not yet validated with learners.** No claims are made about learning gains; the next step is
  a small teach-back trial with a few learners plus a teacher review.

## How this was built, and AI disclosure

- **Human direction:** the submitter chose the AccessED Hacks event, supplied the workspace rules
  and the requirement to subvert typical AI hackathon ideas, authorised browser-based research,
  asked for a livelier, more cheerful visual direction and brighter palette, and reviewed the
  result.
- **Design:** a sunny zine-club palette — butter-paper cream `#FFF3D6`, navy ink `#1E2547`,
  marigold `#FFD24C`, tangerine `#F0522B`, lagoon teal `#0B6E66` and mint tints — with hard offset
  shadows, a highlighter swipe on “Eight pages.”, a spinning paper sun, sticker badges, a
  marigold fold-poster band and a mint “honest edges” band. Text/accent pairs are chosen for
  WCAG AA contrast and verified by axe-core; the printed pages stay ink-light (black text, one
  yellow badge, a thin marigold cover strip and the orange cut line).
- **AI assistance:** PaperBack was built with an **AI coding agent (OpenCode)**. The agent
  researched the event rules, proposed and critiqued directions, chose the PaperBack concept,
  wrote the first and final drafts of the HTML/CSS/JS, tests, copy, docs, and ran the
  verification commands. Every claim in this README comes from those local runs and files.
- **AI at runtime:** **none.** The deployed site makes zero AI calls, has no model, no API keys,
  no backend, and no third-party requests. That is the point of the project.
- **Walkthrough:** the 1:48 captioned recording was captured and encoded with Playwright and
  ffmpeg; all narration is in the on-screen captions and in [`demo/transcript.md`](demo/transcript.md).
- **Event window:** all PaperBack app code, copy, tests, and documentation were created on
  **20 December 2026** (UTC), inside the live Devpost schedule window. No pre-existing PaperBack
  code or template was used. The event's Rules/Overview text still shows an older October–November
  dates window while the live Schedule page gives 20 December 2026, 22:00 UTC; this work follows
  the live schedule.
- **Pre-existing and third-party work:** only the fonts (SIL OFL) and dev tools listed in
  [CREDITS.md](CREDITS.md). The sample lesson is original, synthetic, and CC BY 4.0.

## Repository layout

```text
index.html               single-page site + maker + fold guide + print source
styles.css               sunny zine-club theme (butter, marigold, tangerine, teal, navy), sheet imposition, @media print rules
app.js                   maker logic: chunking, check drafting, fit engine, tabs, storage
sw.js                    optional offline cache (app shell, fonts, sample PDF)
manifest.webmanifest     PWA metadata
assets/
  fonts/                 bundled woff2 + OFL license texts
  paperback-sample.pdf   generated 1-page A4 sample sheet
  favicon.svg, icons     app icons
screenshots/             final screenshots regenerated by npm run capture
demo/                    captioned walkthrough (mp4 + poster + transcript)
tests/
  smoke.mjs              26 Playwright checks (core flow, print PDFs, offline, axe, mobile)
  run-smoke.mjs          starts a local server if needed and runs the smoke tests
  capture.mjs            regenerates screenshots/
  build-assets.mjs       regenerates the sample PDF and PWA icons from the app
  record-demo.mjs        records the captioned walkthrough from the real app
SUBMISSION.md            Devpost copy, transcript, artifact checklist and rule-based audit
CREDITS.md               third-party credits and licenses
LICENSE                  MIT (code); fonts OFL; sample lesson CC BY 4.0
```

## License

Code and site copy: [MIT](LICENSE). Fonts: SIL OFL 1.1. Sample lesson “Check Before You Share”:
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
