# PaperBack — Devpost submission pack

Everything below is ready to paste into the Devpost project page. Items only the human submitter
can do (joining the hackathon, filling in account/team fields, pressing Submit) are listed at the
bottom as handoff steps.

## 1. Snapshot

| Field | Value |
|---|---|
| Project name | **PaperBack** |
| One-liner | One sheet. Eight pages. Zero Wi-Fi. |
| Elevator pitch (252 chars) | PaperBack turns an 80–160 word lesson into an 8-page pocket zine on one sheet of paper. One fold, one cut, zero glue — and zero Wi-Fi, accounts, or batteries for learners. Teachers paste, print, fold; learners read, check themselves, and teach it back. |
| Live demo | https://thanamn.github.io/access-ed-hacks/ |
| Walkthrough video (1:48, silent, captioned) | https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4 · repo page with inline player: https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4 |
| Walkthrough transcript | https://github.com/thanamn/access-ed-hacks/blob/main/demo/transcript.md |
| Sample printed sheet (A4 PDF, 1 page) | https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf |
| Source code (public) | https://github.com/thanamn/access-ed-hacks |
| Built with AI help? | Yes — AI coding agent (OpenCode); **zero AI at runtime** (full disclosure below). |
| Theme doors | **Connect** (offline / low-bandwidth / shared devices) + **Afford** (reusable, low-cost materials) |
| Team | Solo — Devpost account `thanamn` (confirm display name on the submission form) |
| Event | AccessED Hacks (Devpost) — live schedule deadline **2026-12-20 22:00 UTC = 2026-12-21 05:00 ICT** |

## 2. Copy-paste: “About the project” (Devpost story)

### Inspiration

Most education-access projects at an AI hackathon start from the same assumption: the learner has
a charged device, a working connection, and an account. For millions of learners, all three fail
before the lesson starts. AccessED Hacks asked for one specific barrier removed. We picked the
device itself — and realised the most compatible learning device on earth is paper.

So instead of building another AI tutor that learners have to log into, we built the opposite: a
teacher-side maker that produces a complete **eight-page pocket zine on one sheet of paper**.
The teacher does the one digital step; the learner needs no app, no account, no battery, and no
Wi-Fi. PaperBack is built with AI help and **runs zero AI**.

### What it does

A teacher, tutor, or study-group host pastes a short lesson (80–160 words). PaperBack:

- splits it into **two short reading chunks**;
- drafts **two fill-in-the-blank checks** with simple word-scoring rules (not a model) — and makes
  manual edits stick;
- lays out **eight portrait pages on one landscape sheet** (A4 or Letter), with the top row printed
  upside down so the sheet folds into the right reading order.

One sheet contains everything a mini-lesson needs:

| Page | What the learner gets |
|---|---|
| 1 | Cover: title, “By the end, you can…”, name line, “No Wi-Fi needed” badge |
| 2 | **Think first** — a hook question and writing lines to activate prior knowledge |
| 3 | **Read** — the first half of the lesson |
| 4 | **Check 1** — a retrieval question and lines to answer |
| 5 | **Read more** — the second half |
| 6 | **Check 2** — a second retrieval question |
| 7 | **Teach it back** — a three-step explain-it-to-someone-else prompt |
| 8 | Back cover: **answers printed upside down**, so the learner turns the zine around after trying |

The teacher prints one side, folds it the long way, short way, and in half again, cuts once along
the orange dashed line through the two centre panels, opens it, and pushes the ends together. No
glue, staples, or tape. The maker shows a live sheet preview and a **Read pages 1–8** view, fits
text from 11.5 pt down to 8 pt automatically, and names any page that still overflows. Drafts stay
in the teacher’s browser only. After one visit, a service worker lets the maker reload offline.

**Learners never touch the app.** They receive paper they can write on, keep, and pass on.

### The barrier it removes — and one concrete before/after

**Who it is for:** teachers, tutors, and community-learning facilitators working with learners
who share limited devices or have little or no home internet — low-connectivity or
low-affordability settings, multigrade classrooms, after-school and community programs. The
content is subject-agnostic; the built-in sample is a 96-word media-literacy lesson, “Check Before
You Share,” for upper-primary through adult learners.

**Barriers removed for the learner:** device, data/connectivity, account, and battery/power. A
single sheet of paper replaces all four, and the only per-learner cost is one photocopy.

**Before:** A teacher has a 96-word lesson on checking a claim before sharing it. Seven of her 30
Grade 6 learners have no mobile data at home, and the school Wi-Fi ends at 3 p.m. Her options are
a flat text worksheet or an online lesson link that assumes a phone, a login, and a signal.

**After:** She pastes the 96 words into PaperBack on the classroom laptop during break, edits one
check, and clicks **Print** once on A4 at 100%. One sheet per learner. Fold once, cut once, fold
again. Every learner leaves with an eight-page zine — think-first question, two short reads, two
self-checks, a teach-it-back prompt, and an upside-down answer key — and it still works at home
with no internet. No learner logs in, and no learner device is needed.

### How we built it

PaperBack is plain static HTML, CSS, and vanilla JavaScript with **no framework, no build step, no
backend, and no runtime dependencies**. All three font families and the sample PDF are bundled
locally; after load, the site makes zero third-party requests.

- **Look & feel:** a sunny zine-club visual system — butter-paper cream, navy ink, marigold,
  tangerine and lagoon teal; hard offset shadows, a highlighter swipe on the hero, a spinning
  paper sun, sticker badges, a mint check-questions panel, a marigold fold-poster band, and a
  mint “honest edges” band. Printed pages stay ink-light: black text, one yellow badge, a thin
  marigold cover strip and the orange cut line.
- **Imposition:** a 4 × 2 CSS grid sized in real `mm`/`in` units lays out pages in fold order
  `5 4 3 2` (top row rotated 180°) over `6 7 8 1`. A second hidden copy is the print source, driven
  by `@page` + `@media print` so the browser prints only the sheet.
- **Fit engine:** each panel starts at 11.5 pt and steps down in 0.25 pt increments until its
  content no longer overflows; if a page still overflows at 8 pt, the live status names it
  (“Page 3 too full — trim a little”) instead of clipping silently.
- **Text handling:** paragraph/sentence balancing splits the lesson into two chunks; a short
  heuristic chooses a key word per chunk to draft a cloze check. Auto-drafts stop as soon as the
  teacher edits a question or answer; **Re-draft from lesson** is the explicit opt-in.
- **Paper guides:** fold/cut guides are part of the sheet and print source, and can be switched
  off for clean edges.
- **Offline & privacy:** drafts live in `localStorage`; a service worker caches the shell, fonts,
  and sample PDF. No cookies, analytics, accounts, or uploads.
- **Accessibility:** real ARIA tabs with arrow-key support, skip link, visible focus outlines,
  labelled fields, `role="status"` fit badge, semantic headings, reduced-motion support, and a
  **Read pages 1–8** view that exposes the zine content on screen and to screen readers.
- **Testing:** Playwright 1.66.1 drives the installed Chrome; axe-core 4.14.1 checks
  accessibility; `pypdf` cross-checked the generated sample PDF.
- **Hosting:** GitHub Pages serves the static files.

### Challenges we ran into

- **Exact print imposition.** A4 (297 × 210 mm) and Letter (11 × 8.5 in) have different aspect
  ratios, and both had to print to exactly one page. A Playwright quirk — calling
  `emulateMedia('screen')` persists into later `page.pdf()` calls — first produced a 9-page Letter
  PDF. Isolating print-to-PDF in a clean page context showed both sizes are truly one page and
  gave us a permanent regression test.
- **Drafting checks that help without taking over.** Generated checks update while the teacher
  types the lesson, then stop the moment a question or answer is edited; *Re-draft* is the only
  way to regenerate. We tested both paths.
- **Fitting real lessons on one sheet.** A 96-word sample must fit comfortably, while an
  over-long or lopsided lesson must warn clearly. The auto-fit range and overflow badge came
  directly from those tests.
- **Accessibility for a paper output.** Printed paper is not screen-reader-friendly. We made the
  maker fully keyboard/axe-clean, kept a digital reading-order view of the exact same eight pages,
  and state the limitation plainly rather than claiming paper is universally accessible.
- **Being honest about evidence.** We have verified geometry and PDF page counts, not a classroom
  trial. The UI and README say what has and has not been tested.

### Accomplishments we’re proud of

- A **working, live, free prototype** with zero runtime AI, zero accounts, and zero third-party
  requests — and a maker that still reloads offline.
- **26/26 end-to-end checks pass**, both locally and against the deployed URL: core editing flow,
  auto-drafting, tabs, A4/Letter print CSS, **exactly one page** for A4 and Letter PDFs, offline
  reload, persistence, 360 px mobile, and keyboard flow.
- **axe-core: 0 violations** on the desktop maker, with the reading-order tab open, and at 360 px.
- A zine that is genuinely designed: real editorial typography in a sunny butter / marigold /
  tangerine / teal zine-club palette, a 96-word sample lesson on checking a claim before sharing
  it, and Atkinson Hyperlegible Next (Braille Institute) for the lesson text.
- A clean subversion of the expected AI hackathon entry: the AI happened at build time, and the
  learner gets paper.

### What we learned

- **The most inclusive interface can be no interface for the learner.** Moving the single digital
  step to the teacher removed four learner barriers at once.
- **Constraints improve learning design.** One sheet and 80–160 words forced a tighter sequence —
  think, read, retrieve, read, retrieve, teach, check — than a blank page would have.
- **Auto-drafting is a first draft, not a teacher.** Keeping the rules simple and explainable, and
  yielding to manual edits, mattered more than cleverness.
- **Printing is part of the UX.** Scale, margins, background graphics, and fold guides matter as
  much as the on-screen layout.
- **Automated checks catch real edge cases.** The test pass found the broken italic font download
  and an auto-draft bug before any judge saw the app.

### What’s next for PaperBack

- Physically print, fold, and cut a class set; test with a few learners and a teacher, measuring
  recall and teach-back quality before claiming any learning outcome.
- A one-page teacher prompt card and a library of example micro-lessons.
- Right-to-left layout support and a large-print export setting.
- More editable check formats (short answer, true/false) that still fit one sheet.

### Built with

`html5`, `css3`, `javascript`, `css-grid`, `print-css`, `service-worker`, `web-app-manifest`,
`localstorage`, `atkinson-hyperlegible-next`, `instrument-serif`, `dm-mono`, `playwright`,
`axe-core`, `github-pages`

### Try it out

- **Live demo:** https://thanamn.github.io/access-ed-hacks/ — the sample lesson is loaded; edit
  anything and the sheet updates. Click **Print / Save PDF** to get your sheet (A4 or Letter),
  landscape, 100% / Actual size, margins **None**, background graphics on.
- **Walkthrough video (1:48, silent, captions on screen):**
  https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4 — also on the repo
  page with an inline player:
  https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4
  (transcript: https://github.com/thanamn/access-ed-hacks/blob/main/demo/transcript.md). The app
  is shown live; the caption strip, cursor highlight, printed-sheet frame and end card are
  recording overlays.
- **Sample sheet PDF:** https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf
- **Source & setup:** https://github.com/thanamn/access-ed-hacks — `npm install`, `npm run serve`
  → http://127.0.0.1:4173/, `npm test`. No build step, no keys, no data.
- **No login or test account is required.**

### AI disclosure, credits & pre-existing work

- **AI assistance:** built with an AI coding agent (OpenCode) from the human submitter’s direction.
  The agent researched the event rules, drafted and critiqued ideas, wrote the app, tests, copy,
  and docs, and ran the local verification commands reported here. The submitter chose the
  direction and reviewed the work.
- **At runtime the app uses zero AI:** no model, no API calls, no API keys, no backend.
- **Event-window contribution:** all PaperBack code, copy, tests, and documentation were created
  on **20 December 2026 (UTC)** for this event. No pre-existing app code, template, or theme was
  used. Note: the event’s Rules/Overview text still shows an Oct 17–Nov 20 window, while the live
  Schedule tab gives 20 December 2026, 22:00 UTC; this entry follows the live schedule.
- **Third-party work:** only bundled fonts (Atkinson Hyperlegible Next, Instrument Serif, DM Mono —
  all SIL OFL 1.1), dev tools (Playwright Apache-2.0, axe-core MPL-2.0), and the public-domain
  single-sheet zine folding method (see `CREDITS.md`). The sample lesson is original, synthetic,
  and released CC BY 4.0. No student data was used.
- **License:** MIT for code and copy; fonts OFL; sample lesson CC BY 4.0.

### Limitations — what PaperBack does not do

- **Micro-lessons only:** one sheet holds about 80–160 words comfortably, not a chapter or packet.
- **Draft checks are simple rules**, not comprehension coaching — edit them before printing.
- **No images** (keeps ink low and avoids alt-text gaps; learners can draw in the margins).
- **A printer/copier is still needed** at the school or site, and the teacher needs a browser once.
- **Drafts live in one browser’s `localStorage`** — no sync or sharing.
- **Not screen-reader-first for learners:** printed paper is inherently visual; the reading-order
  tab keeps the text accessible digitally, but a blind learner would need a person or a different
  format.
- **Not yet tested with a class or physically folded by the team.** PDF geometry and page count
  are verified; a human should print and fold one sheet before making a class set. No claims are
  made about learning gains.

## 3. Learning story (short version for a custom form field)

> PaperBack removes the learner’s device barrier by turning a short lesson into an eight-page
> pocket zine printed on one sheet of paper. A teacher pastes 80–160 words; PaperBack splits it
> into two reading chunks, drafts two checks, and lays out a foldable mini-lesson with a
> think-first question, retrieval checks, a teach-it-back prompt, and an upside-down answer key.
> Learners need no device, account, battery, or Wi-Fi. Built with AI help on the teacher side;
> runs zero AI for learners. Verified: 26/26 browser checks pass on the live URL, A4 and Letter
> PDFs are exactly one page, axe-core reports 0 violations, and the maker reloads offline. Not yet
> tested with a class; next step is a physical fold check and a small learner trial.

## 4. Recorded walkthrough (1:48, silent, captioned)

- **File:** [`demo/paperback-walkthrough.mp4`](demo/paperback-walkthrough.mp4) — 1280 × 720, H.264,
  1 min 48 s, no audio track; every word of narration is burned in as an on-screen caption.
- **Links:** <https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4> (direct
  MP4) and <https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4>
  (repo page with inline player).
- **Transcript + shot list:** [`demo/transcript.md`](demo/transcript.md).
- **What it shows:** 0:00 hero hook → 0:07 online-vs-paper contrast → 0:15 maker overview → 0:23
  *Start blank*, typing “The Water Cycle” and watching the checks auto-draft → 0:40 *Load sample*
  → 0:46 *Read pages 1–8* through the zine → 1:03 the app's actual one-page A4 print output →
  1:10 the fold guide → 1:22 service-worker offline reload with live editing → 1:28 honest
  limits → 1:42 end card with the live URL.
- **How it was produced:** Playwright recorded the real local build of the deployed app
  (`tests/record-demo.mjs`); the caption strip, cursor highlight, printed-sheet frame and end
  card are overlays injected only for recording; ffmpeg trimmed the lead-in and encoded H.264.
  Nothing on screen is mocked or composited from other footage.
- **Attaching it on Devpost:** Devpost's dedicated video field may only accept YouTube/Vimeo
  links. If it rejects the MP4 URL, paste the repo/Pages link into the “Try it out” links and
  leave the video field empty (the video is optional), or upload the MP4 to YouTube as unlisted
  and use that URL.

## 5. Artifact checklist

| Artifact | Status | Where |
|---|---|---|
| Public source repository | **Done** | https://github.com/thanamn/access-ed-hacks |
| README: description, setup, run/test, evidence, limits, AI disclosure | **Done** | `README.md` in repo |
| Live working demo (no login) | **Done — verified logged out** | https://thanamn.github.io/access-ed-hacks/ |
| Printable sample output, 1 page | **Done — 1 page verified** | https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf |
| Automated tests | **Done — 26/26 pass locally and on live URL** | `npm test` → `tests/smoke.mjs` |
| Accessibility scan | **Done — 0 axe violations (desktop, reader tab, 360 px)** | inside `tests/smoke.mjs` |
| Offline reload check | **Done** | inside `tests/smoke.mjs` |
| Screenshots for Devpost gallery | **Done** | `screenshots/01`–`09` (recommended order below) |
| Credits & licenses | **Done** | `CREDITS.md`, `LICENSE`, `assets/fonts/OFL-*.txt` |
| Walkthrough video (optional, encouraged) | **Done — 1:48, silent, captioned** | `demo/paperback-walkthrough.mp4`, `demo/transcript.md`; links in section 4 |
| AI-assistance & event-window disclosure | **Done** | README + `SUBMISSION.md` + section 2 above |
| Join AccessED Hacks on Devpost | **Human step** | https://accessed-hacks.devpost.com/ |
| Eligibility confirmation (student at recognized institution + above legal age of majority) | **Human step** | Rules page |
| Devpost project created + fields pasted + submitted | **Human step** | Must be done by the account holder before the deadline |

**Suggested gallery order:** `01-hero-1440.png`, `02-maker.png`, `03-read-pages-1-8.png`,
`04-print-sheet-a4.png`, `05-fold-guide.png`, `08-mobile-hero-390.png`, `09-mobile-maker-390.png`.
(Choose a max of 5–8 if Devpost limits the gallery; keep 01–04 at minimum.)

## 6. Rubric self-audit (honest, not a judge prediction)

Rubric: each criterion 1–5, equal weight; tie-break goes to Barrier Removed, then Learning Value.

| Criterion | Self-check | Evidence | Risk |
|---|---|---|---|
| **Barrier Removed** | Strong: specific obstacle (learner device/data/account/power) and a credible swap; one concrete before/after; real classroom constraints (A4/Letter, B&W safe, 80–160 words, one copy per learner). | Contrast band, page 2 “before/after” above, PDF 1-page tests, limitations. | Judge may ask how a learner with no access to a printer gets the zine — answer: the teacher/site prints a class set on an existing school copier. |
| **Learning Value** | Good: concrete learning tasks on every page — think-first hook, two reads, two retrieval checks, teach-back, answer key. No unsupported learning-gain claims. | Zine pages 2–8, sample 96-word lesson, sample PDF, README table. | Checks are auto-drafted by simple rules, not comprehension coaching; we say so and teachers can edit them. Not yet trialed with learners. |
| **Inclusive Experience** | Good: keyboard/axe-clean maker, ARIA tabs, skip link, visible focus, low-bandwidth/offline, Atkinson Hyperlegible Next, 360 px/zoom checks; honest that paper is not screen-reader-first. | axe-core 0 violations, keyboard/mobile/offline tests, reading-order tab. | We tested with automated tools and browser emulation, not with disabled users or a low-vision reviewer. |
| **Working Prototype & Explanation** | Strong: live working app, one-step demo, 1:48 captioned walkthrough with transcript, verified one-page PDFs for A4 + Letter, repeatable test suite, clear setup, credits, AI disclosure, limitations. | Live URL, walkthrough video, repo, 26/26 tests, screenshots. | The walkthrough is silent (captions only) and is hosted in the repo/Pages rather than YouTube; a judge who only opens Devpost's video field should still find it under “Try it out”. |

**Top three things that would most improve the entry if time allows**
1. Attach the walkthrough link in the Devpost “Try it out”/video fields (and, if you want it in
   the dedicated video field, upload the MP4 to YouTube as unlisted and paste that URL).
2. Print and fold one physical sheet, then add a photo of the folded zine to the gallery and
   README. This closes the main “verified on screen, not on paper” gap.
3. Ask one teacher or tutor for 10 minutes of feedback on the sample zine and add one sentence
   to “What we learned”.

## 7. Handoff: what only the submitter can do

The workspace rules and Devpost both require the account holder to perform account actions. Do
these in order (estimated 15–25 minutes total):

1. **Confirm eligibility** on the [rules page](https://accessed-hacks.devpost.com/rules): you must
   be a student at a recognised educational institution and above the legal age of majority in
   your country, and not in an excluded jurisdiction.
2. **Join the hackathon** on [Devpost](https://accessed-hacks.devpost.com/) (button “Join
   hackathon”). If asked about the dates, note the live Schedule tab says submissions close
   **20 Dec 2026, 5:00 PM EST = 22:00 UTC = 05:00 ICT on 21 Dec**; the Rules/Overview text still
   shows Nov dates. Treat **22:00 UTC today** as the binding deadline and submit well before it.
3. **Create the Devpost project**: title **PaperBack**, tagline/pitch from section 1, paste the
   story from section 2 into the description fields, add `Built with` tags, and paste the live
   URL, repo URL, and sample PDF URL.
4. **Upload screenshots** from `screenshots/` (order in section 5).
5. **Attach the walkthrough:** paste the video link from section 4 under “Try it out”. If the
   dedicated video field accepts a URL, use
   `https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4`; if it only accepts
   YouTube/Vimeo, leave that field blank or upload the MP4 as an unlisted YouTube video and use
   that link.
6. **Team:** add yourself; if you want teammates added they must be listed on the submission.
7. **Preview, submit, and save the confirmation** (screenshot/email). Do not submit after
   **2026-12-20 22:00 UTC / 2026-12-21 05:00 ICT**.

### Verified commands and results (20 Dec 2026, ICT)

```
npm test                 → 26 passed, 0 failed  (local, auto-starts static server)
BASE_URL=https://thanamn.github.io/access-ed-hacks/ node tests/smoke.mjs → 26 passed, 0 failed
npm run assets           → built assets/paperback-sample.pdf (pypdf: 1 page, 841.92 × 594.96 pt)
npm run capture          → wrote screenshots/01…09
npm run record + ffmpeg  → demo/paperback-walkthrough.mp4 (1:48, 1280×720, H.264, no audio)
git push origin main     → GitHub Pages deployed; https://thanamn.github.io/access-ed-hacks/ returns 200
```
