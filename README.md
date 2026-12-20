# PaperBack

**One sheet. Eight pages. Zero Wi-Fi.**

PaperBack is a print-first pocket-lesson maker with a learning spine. A teacher, tutor or
study-group host pastes a short lesson (80–160 words); PaperBack turns it into a complete 8-page
mini-zine laid out on **one sheet of paper** — then helps the teacher check the lesson, run it in
10 minutes, and understand the evidence behind every panel. Learners need no phone, no laptop, no
account, no battery and no internet — only paper.

- **Live demo:** <https://thanamn.github.io/access-ed-hacks/>
- **2 min 11 s walkthrough (silent, captioned):** [`demo/paperback-walkthrough.mp4`](demo/paperback-walkthrough.mp4) · [transcript](demo/transcript.md)
- **Research notes & evidence base:** [`RESEARCH.md`](RESEARCH.md)
- **Printable sample sheet (1-page A4 PDF):** [`assets/paperback-sample.pdf`](assets/paperback-sample.pdf)
- **Entered in:** AccessED Hacks 2026 and Dev Winter of Creativity 2026 — both close 2026-12-20 22:00 UTC (2026-12-21 05:00 ICT)
- **Source:** <https://github.com/thanamn/access-ed-hacks>
- **Submission packs:** [`SUBMISSION.md`](SUBMISSION.md) (AccessED Hacks) · [`DEVWINTER-SUBMISSION.md`](DEVWINTER-SUBMISSION.md) (Dev Winter of Creativity)

![PaperBack landing page](screenshots/01-hero-1440.png)

## The idea

Most education-access projects — especially AI ones — ask the learner to bring *more*
technology: a newer device, a working data plan, a charged battery, an account, a quiet place to
talk to a chatbot. PaperBack flips that. The teacher does the one digital step; the learner
receives a pocket-size lesson that works in a blackout, on a shared desk, or at home with no
signal.

But PaperBack is not just “a printout” or a nostalgia play. Every panel is a deliberate move from
reading and learning research, and the site is built to show its work:

> **Paper isn’t magic. It wins where the page holds still.**
> A 2026 network meta-analysis of 56 studies ranked paper first for reading comprehension — with a
> clear edge when readers had to scroll on screens (Hedges’ g = 0.35–0.48) and only tiny
> differences when no scrolling was needed (g = 0.03–0.12). PaperBack does not assume “print is
> better”; it builds the condition where paper has an edge, then spends the rest of its design
> budget on retrieval, teaching expectancy, confidence before feedback, spacing, and a bounded
> 10-minute lesson.

| A typical online lesson asks for… | A PaperBack zine asks for… |
|---|---|
| a charged phone or laptop | one sheet of paper |
| Wi-Fi or mobile data | one fold and one cut |
| an account and a password | a pencil, if you like |
| a quiet place to plug in | no Wi-Fi, ever |
| often an AI model on the other end | nothing to charge |

**Who it is for:** teachers, tutors, and community-learning facilitators working with learners
who share limited devices or have little or no home internet. Content is subject-agnostic; three
ready-made mini-lessons are included (media literacy, the water cycle, fixed vs. growth mindset),
and it fits the AccessED Hacks **Connect** and **Afford** theme doors and the Dev Winter
**Education & Learning Innovation** domain.

## What one sheet contains

The maker lays out eight portrait pages on a single landscape sheet. The top row is printed
upside down on purpose (the imposed fold order is `5 4 3 2` on top, `6 7 8 1` below).

![The eight pages in reading order](screenshots/04-read-pages-1-8.png)

| Page | Name | What is printed | Learning job (and research cue) |
|---|---|---|---|
| 1 | Cover | Title, “By the end, you can…”, name line, “No Wi-Fi needed” badge, optional maker credit | Set the goal; make it a keepable object |
| 2 | Think first | Hook question, lines, and **“Your job: learn this well enough to teach it to someone on page 7.”** | Activate prior knowledge; install **teaching expectancy** before reading (Kobayashi, 2024) |
| 3 | Read | First short chunk + “underline one clue” tip | First encoding on a fixed page with no scrolling (Clinton-Lisell & Litzinger, 2026) |
| 4 | Check 1 | Retrieval question, lines, **“How sure?”** pills, no answers yet | Retrieval practice (Agarwal et al., 2021) + a confidence judgment before feedback (Butterfield & Metcalfe, 2006) |
| 5 | Read more | Second short chunk + “say it in your own words” tip | A second short segment after a reset (Bunce et al., 2010) |
| 6 | Check 2 | Second retrieval question, lines, **“How sure?”** pills | Second retrieval attempt across the whole idea (Adesope et al., 2017; Dunlosky et al., 2013) |
| 7 | Teach it back | Three-step explain-it-to-someone-else prompt + lines | Generative explanation with the expectancy set on page 2 (Kobayashi, 2024; Fiorella & Mayer, 2013) |
| 8 | Back cover | Answers printed **upside down**, a hypercorrection cue, and a **one-week re-test** prompt | Deliberate answer reveal; surprise as a learning cue; spacing (Butterfield & Metcalfe, 2006; Cepeda et al., 2006) |

**Lesson order vs. book order:** the folded zine reads 1 → 8, but in class we run
**2 → 3 → 4 → 5 → 6 → 8 → 7**: learners check their answers *before* teaching, so nobody rehearses
a misconception on page 7. The Lesson Clock below spells this out.

The sample lessons are original, synthetic texts written for this project; no student data is
used anywhere. Full citations and caveats: [`RESEARCH.md`](RESEARCH.md).

### How it folds

![Fold guide and printed sheet](screenshots/07-fold-guide.png)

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

## The maker: paste → check → print → run

![PaperBack maker](screenshots/02-maker.png)

1. Open the [maker](https://thanamn.github.io/access-ed-hacks/#maker). Start from the default
   sample, pick one of three **ready-made lessons**, click *Start blank*, or paste your own lesson.
2. Edit the title, the “By the end, you can…” promise, and the lesson text. PaperBack splits the
   text into two reading chunks and **auto-drafts two fill-in-the-blank checks** with simple
   word-scoring rules (a few lines of JavaScript — not a model). Edit or replace them; manual
   edits stick when the lesson changes. *Re-draft from lesson* regenerates them.
3. Read the **Lesson checkup** below the maker (next section).
4. Check the green **Fits on one sheet** badge (it names any page that overflows), flip to
   **Read pages 1–8** to check the reading order, then **Print / Save PDF**.

Everything runs in the browser. Drafts are saved to `localStorage` only — nothing is uploaded,
there are no cookies, analytics, accounts, or runtime network calls after load. A service worker
caches the app shell, clock, fonts and sample PDF, so after one visit the whole site keeps working
offline.

### The Lesson checkup

![Lesson checkup](screenshots/03-checkup.png)

A copy editor for lesson design, computed locally with plain rules — **not a model**:

- **Pace** — word count and approximate read time (150 wpm). Sweet spot 80–160 words; over 160
  warns that the sheet will shrink the type.
- **Readability** — Flesch–Kincaid grade estimate (with an English-only guard: non-Latin scripts
  are not scored rather than mis-scored). Grade 8 or below reads as “plain language.”
- **Chunk balance** — words in *Read* vs. *Read more* from the same split used for print; flags
  chunks more than 1.6× apart.
- **Checks** — both question/answer pairs written; if a check is a cloze (`_____`), its answer
  must appear word-for-word in that chunk’s reading.
- **Editor’s notes** — concrete tune-ups, e.g. quoting the longest sentence (over 24 words) so it
  can be split, or naming the check whose answer is missing from the text.

The verdict changes from “Looks ready to print.” through “Ready to print — N optional tune-ups.”
to “N fixes before you print.” The checkup never blocks printing and says plainly that it is a
copy editor, not a judge of whether an explanation is good.

### The Lesson Clock

![The Lesson Clock](screenshots/06-lesson-clock.png)

A silent, local 10-minute timer for the actual classroom moment — with no account, no sound and no
connection. Six beats sum to 10:00: Think first (1:30) → Read (2:00) → Check 1 (1:30) → Read more +
Check 2 (2:30) → Turn & check (1:00) → Teach it back (1:30). Start, pause, resume, skip a beat or
reset; the current beat card highlights, the total time left counts down, and a polite live
region announces beat changes to screen readers. It is optional — the zine works with no device at
all — and the timings are a starting point, not a rule.

### Why it works: the evidence

![Evidence section](screenshots/08-evidence.png)

The site includes a full evidence section (and the longer [`RESEARCH.md`](RESEARCH.md)): what each
study found, the number, what PaperBack does with it, and what it does **not** justify. In brief:

| Source | Finding used in the design |
|---|---|
| Clinton-Lisell & Litzinger (2026), *Educ. Inf. Technol.* 31, 1611–1643 — network meta-analysis, 56 studies | Paper ranked first for comprehension; **g = 0.35–0.48** advantage when readers must scroll, **g = 0.03–0.12** when they don’t → fixed pages, two short chunks, no scroll |
| Agarwal, Nunes & Blunt (2021), *Educ. Psychol. Rev.* 33 — 50 classroom experiments, n = 5,374 | 57% medium/large benefits from retrieval practice; Karpicke et al. (2009) find learners lean on rereading → answers come after two write-in checks |
| Kobayashi (2024), *Educ. Psychol. Rev.* 36, 26 — 39 studies | Learning-by-teaching overall **g = 0.27**; with **teaching expectancy g = 0.48** vs. **−0.02** without → “Your job: learn this well enough to teach it” appears on page 2 |
| Butterfield & Metcalfe (2006), *Metacogn. Learn.* 1, 69–84 | High-confidence errors are more likely to be corrected after feedback → “How sure?” circles before the upside-down answer reveal; “that surprise is a cue” note |
| Bunce, Flens & Neiles (2010), *J. Chem. Educ.* 87, 1438–1443 | Attention lapses are cyclic and drop after questions/activity shifts → 10-minute lesson, a check every couple of minutes, Lesson Clock beats |
| Dunlosky et al. (2013); Adesope et al. (2017); Cepeda et al. (2006) | Practice testing and distributed practice as high-utility techniques → second check and a one-week re-test invitation on the back cover |
| Levy (2020); Scheper (2023) | Zines as a low-cost, participatory, authored classroom medium → one-sheet format, name line, room to write, pass-it-on |

**Not claimed:** that PaperBack raises test scores or works better than any other method. The
research informs the design; the product itself has not yet been evaluated in a classroom.

## Screenshots

| | |
|---|---|
| ![The printed sheet](screenshots/05-print-sheet-a4.png) A4 print sheet (print media) | ![Evidence](screenshots/08-evidence.png) Evidence & learning spine |
| ![Lesson clock](screenshots/06-lesson-clock.png) Lesson Clock | ![Honest edges](screenshots/09-limits.png) Honest edges |
| ![Mobile](screenshots/10-mobile-hero-390.png) Mobile hero (390 px) | ![Lesson checkup](screenshots/03-checkup.png) Lesson checkup |

## Run locally

Requirements: Node 20+ (tested on Node 24), Python 3.12+ (only for the tiny static server),
and a local browser. Tests use Google Chrome through Playwright (`channel: 'chrome'`).

```powershell
npm install          # devDependencies only: playwright, axe-core
npm run serve        # http://127.0.0.1:4173/  (static file server, no build step)
npm test             # starts its own server if needed; runs 32 end-to-end checks
npm run capture      # regenerates screenshots/ (server must be running)
npm run assets       # regenerates assets/paperback-sample.pdf + PWA icons (server must be running)
npm run record       # re-records the walkthrough (needs Playwright's ffmpeg + ffmpeg on PATH)
```

- **Walkthrough:** [`demo/paperback-walkthrough.mp4`](demo/paperback-walkthrough.mp4) is a 2 min
  11 s, 1280 × 720, H.264 screen recording with all narration burned in as captions (no audio
  track). It records the real app; the caption strip, cursor highlight, printed-sheet frame and
  end card are overlays added in the recording context by
  [`tests/record-demo.mjs`](tests/record-demo.mjs). The full narration is in
  [`demo/transcript.md`](demo/transcript.md).
- The site is plain static files (`index.html`, `styles.css`, `app.js`, `clock.js`, `sw.js`,
  `assets/`). There is no framework, bundler, backend, or build step.
- Opening `index.html` directly from disk also works; the optional offline cache needs
  `http://` or `https://`.
- Tests need Chrome installed. Without Chrome, run `npx playwright install chromium` and swap
  `channel: 'chrome'` for the bundled Chromium in `tests/*.mjs`.

## Testing and evidence (20 December 2026)

`npm test` runs [`tests/smoke.mjs`](tests/smoke.mjs) against Chrome via Playwright and reports
**32 passed, 0 failed**. Verified by that run:

- **Core flow** — sample lessons load and fit; editing title, promise, and maker credit updates the
  cover in the preview and reading-order view; *Start blank* clears the form and focuses the title;
  typing a blank lesson auto-drafts two questions; manual question/answer edits survive lesson
  edits; *Re-draft* replaces them.
- **Ready-made lessons** — all three chips load, fit one sheet, update the active chip/`aria-pressed`,
  and *Load sample* falls back to the default when the draft is blank or edited.
- **Lesson checkup** — the default sample is clean (96 words, approximate 40 s read, Grade 2.8,
  48/48 chunk balance, 2/2 checks, “No notes”); a deliberately dense, one-chunk lesson with a missing
  answer warns with specific notes (missing answer, short length, high grade, 26-word longest
  sentence, single chunk); a cloze answer changed to a word not in the reading is flagged; samples
  reset the verdict.
- **Research cues on the zine** — page 2 carries the “Your job” teaching-expectancy box; pages 4 and
  6 each carry the three confidence pills; page 8 carries the hypercorrection cue and the one-week
  re-test line — while all eight pages still fit at 11.5 pt.
- **Lesson Clock** — six beats; the display starts at 01:30 with 10:00 total; starting ticks the
  timer and announces it; pausing holds the value; *Next beat* updates phase, page, time-left,
  active/done states and `aria-current`; stepping to the last beat and pressing next completes the
  lesson (00:00, disabled next, “Run it again”); reset returns to beat 1.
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
- **Accessibility** — **axe-core 4.14.1: 0 violations** on the full desktop page (maker, checkup,
  Lesson Clock, evidence section, limits), with the reading-order tab open, and at a 360 px phone
  viewport. Keyboard checks confirm the skip link is the first tab stop, jumps to the maker, focus
  outlines are visible, and typing updates the cover. No horizontal overflow at 1440 px, 360 px, or
  640 px (~200% zoom on a 1280 px laptop); clock and checkup controls stay inside a 360 px viewport.
- **Offline and privacy** — on first load every resource comes from the app's own origin; the
  service worker caches the shell, clock script, sample PDF, and fonts; after going offline the
  page reloads in the maker, fonts render, and editing still works. Draft text and paper size
  persist across a reload.
- **Hygiene** — no console errors, no page errors, and no failed font decodes across the run.

Additional spot checks done during development: `pypdf` confirmed the generated
[`assets/paperback-sample.pdf`](assets/paperback-sample.pdf) is 1 page (841.92 × 594.96 pt);
citations were checked against publisher records (DOI pages / Crossref) on 20 Dec 2026; screenshots
in [`screenshots/`](screenshots/) were regenerated from the final build by `npm run capture`.

**Not yet tested (honest gaps):** no physical print-and-fold trial on paper yet, and no
classroom or learner trial yet. Both are next steps before claiming learning gains. The print
imposition follows established 8-page zine folds; the PDF geometry is verified, but a human
should fold one sheet and confirm page order before a class set is made.

## Accessibility and inclusion

- **Learner side:** high-contrast black on white, 100% scale print, readable type, black-and-white
  safe, one sheet per learner, no login, no data, works offline, low cost. The zine itself carries
  the confidence and spacing cues — no learner device is needed to use them.
- **Teacher side:** keyboard-operable maker, tabs, checkup and Lesson Clock; skip link; visible
  focus rings; labelled form fields; a live `role="status"` fit badge; a polite live region for
  clock beat changes (the ticking clock itself does not spam announcements); real `aria-selected`
  tabs; semantic headings; and a **Read pages 1–8** view so the zine content is readable on screen
  or by a screen reader before printing.
- **Type:** Atkinson Hyperlegible Next (designed by the Braille Institute for low-vision readers)
  for lesson text and UI; Instrument Serif for display; DM Mono for labels. All bundled locally.
- **Motion & contrast:** respects `prefers-reduced-motion`; ink/paper/accent pairs were chosen and
  checked with axe-core’s contrast rules.
- **What paper cannot fix:** a printed zine is not screen-reader-friendly on its own. The
  reading-order tab keeps the same text accessible digitally, and a blind learner would still
  need a person or a different format. The maker is the accessible surface; paper is the
  distribution medium.

## Honest limitations

- **Research-informed, not research-proven.** The cited findings shape the design; PaperBack itself
  has not been tested in a classroom, and no learning-gain claims are made.
- **The checkup is a copy editor, not a judge.** Word counts, Flesch–Kincaid, chunk balance and
  answer matching are heuristics (tuned for English prose) that can misread good lessons; they never
  block printing.
- **Micro-lessons only.** One sheet comfortably holds about 80–160 words. It is not a chapter, a
  worksheet packet, or a multi-day unit.
- **Auto-drafted checks are a writing prompt, not comprehension coaching.** They pick one word per
  chunk with simple rules; a teacher should read and edit them before printing.
- **No images.** That keeps ink low and avoids alt-text gaps; learners can draw in the margins.
- **Printing still exists.** Someone needs access to a printer or copier, and the teacher needs a
  browser once. PaperBack removes the *learner's* device barrier, not the school's printer.
- **Fit is bounded.** Text auto-shrinks from 11.5 pt down to 8 pt; beyond that the badge names the
  overflowing page instead of silently clipping.
- **Local drafts only.** A draft lives in one browser's `localStorage`. There is no sync, sharing,
  or multi-user workspace (and no learner data is ever created).
- **The clock is a pacing aid, not a law.** The six beats are a starting point; real classrooms
  will need more or less time.

## How this was built, and AI disclosure

- **Human direction:** the submitter chose the AccessED Hacks event, supplied the workspace rules
  and the requirement to subvert typical AI hackathon ideas, authorised browser-based research,
  asked for a livelier, more cheerful visual direction and brighter palette, then pushed for real
  depth and originality beyond a simple maker, and reviewed the result.
- **Research:** recent reading-media, retrieval-practice, learning-by-teaching, hypercorrection and
  attention research was searched and checked (20 Dec 2026), then translated into concrete design
  moves: fixed pages, retrieval before answers, teaching expectancy on page 2, confidence before
  the upside-down reveal, a one-week re-test, a 10-minute run sheet, and the plain-rule checkup.
  Sources and caveats live in [`RESEARCH.md`](RESEARCH.md) and in the site’s Sources panel.
- **Design:** a sunny zine-club palette — butter-paper cream `#FFF3D6`, navy ink `#1E2547`,
  marigold `#FFD24C`, tangerine `#F0522B`, lagoon teal `#0B6E66`, mint tints and a peach run band
  — with hard offset shadows, a highlighter swipe on “Eight pages.”, a spinning paper sun, sticker
  badges, a marigold fold-poster band, an ink evidence lead card, a teal “learning spine” strip and
  a peach Lesson Clock band. Text/accent pairs are chosen for WCAG AA contrast and verified by
  axe-core; the printed pages stay ink-light (black text, one yellow badge, a thin marigold cover
  strip and the orange cut line).
- **AI assistance:** PaperBack was built with an **AI coding agent (OpenCode)**. The agent
  researched the event rules and papers, proposed and critiqued directions, wrote the HTML/CSS/JS
  (including the checkup heuristics and Lesson Clock), tests, copy, docs, and ran the verification
  commands. Every claim in this README comes from those local runs and files.
- **AI at runtime:** **none.** The deployed site makes zero AI calls, has no model, no API keys,
  no backend, and no third-party requests. The checkup is plain JavaScript arithmetic, not a
  model. That is the point of the project.
- **Walkthrough:** the 2:11 captioned recording was captured and encoded with Playwright and
  ffmpeg; all narration is in the on-screen captions and in [`demo/transcript.md`](demo/transcript.md).
- **Event windows & dual entry:** all PaperBack app code, copy, tests, and documentation were
  created on **20 December 2026** (UTC). That is inside the live AccessED Hacks schedule (rules
  text still shows an older October–November window, but the live schedule gives 20 December
  2026, 22:00 UTC) and inside the **Dev Winter of Creativity** submission window (2 December
  9:45 AM EST → 20 December 5:00 PM EST). The same original project is entered in both events;
  neither event's rules prohibit parallel entry, and it was built from scratch today. Both packs
  disclose the dual entry.
- **Pre-existing and third-party work:** only the fonts (SIL OFL) and dev tools listed in
  [CREDITS.md](CREDITS.md). The sample lessons are original, synthetic, and CC BY 4.0.

## Repository layout

```text
index.html               single-page site: hero, swap, maker, checkup, Lesson Clock, fold, evidence, limits
styles.css               sunny zine-club theme, deep-layer components, sheet imposition, @media print rules
app.js                   maker logic: samples, chunking, check drafting, checkup heuristics, fit engine, tabs, storage
clock.js                 Lesson Clock: six-beat 10-minute timer (local, silent, no dependencies)
sw.js                    optional offline cache (app shell, clock, fonts, sample PDF)
manifest.webmanifest     PWA metadata
assets/
  fonts/                 bundled woff2 + OFL license texts
  paperback-sample.pdf   generated 1-page A4 sample sheet
  favicon.svg, icons     app icons
screenshots/             final screenshots regenerated by npm run capture
demo/                    captioned walkthrough (mp4 + poster + transcript)
tests/
  smoke.mjs              32 Playwright checks (core flow, checkup, samples, clock, print PDFs, offline, axe, mobile)
  run-smoke.mjs          starts a local server if needed and runs the smoke tests
  capture.mjs            regenerates screenshots/
  build-assets.mjs       regenerates the sample PDF and PWA icons from the app
  record-demo.mjs        records the captioned walkthrough from the real app
RESEARCH.md              annotated evidence base, design mapping, checkup spec, evaluation plan, references
SUBMISSION.md            AccessED Hacks pack: Devpost copy, transcript, artifact checklist, audit
DEVWINTER-SUBMISSION.md  Dev Winter of Creativity pack: Rules Card, tailored copy, certificate checklist
CREDITS.md               third-party credits and licenses
LICENSE                  MIT (code); fonts OFL; sample lessons CC BY 4.0
```

## License

Code and site copy: [MIT](LICENSE). Fonts: SIL OFL 1.1. Sample lessons (“Check Before You Share,”
“The Water Cycle,” “Fixed or Growth Mindset”): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
