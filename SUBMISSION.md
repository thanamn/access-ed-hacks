# PaperBack — Devpost submission pack (AccessED Hacks)

Everything below is ready to paste for **AccessED Hacks**. For **Dev Winter of Creativity 2026**
see [`DEVWINTER-SUBMISSION.md`](DEVWINTER-SUBMISSION.md); the same Devpost project can be submitted
to both events (both packs disclose the dual entry). Only the human submitter can perform account
actions — those are listed in §7.

## 1. Snapshot

| Field | Value |
|---|---|
| Project name | **PaperBack** |
| One-liner | One sheet. Eight pages. Zero Wi-Fi. |
| Elevator pitch (252 chars) | PaperBack turns an 80–160 word lesson into an 8-page pocket zine on one sheet of paper. One fold, one cut, zero glue — and zero Wi-Fi, accounts, or batteries for learners. Teachers paste, print, fold; learners read, check themselves, and teach it back. |
| Live demo | https://thanamn.github.io/access-ed-hacks/ |
| Walkthrough video (2:11, silent, captioned) | https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4 · inline player: https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4 |
| Walkthrough transcript | https://github.com/thanamn/access-ed-hacks/blob/main/demo/transcript.md |
| Research notes & evidence base | https://github.com/thanamn/access-ed-hacks/blob/main/RESEARCH.md |
| Sample printed sheet (A4 PDF, 1 page) | https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf |
| Source code (public) | https://github.com/thanamn/access-ed-hacks |
| Built with AI help? | Yes — AI coding agent (OpenCode); **zero AI at runtime** (full disclosure in §2). |
| Theme doors | **Connect** (offline / low-bandwidth / shared devices) + **Afford** (reusable, low-cost materials) |
| Team | Solo — Devpost account `thanamn` (confirm display name on the form) |
| Event | AccessED Hacks (Devpost) — live schedule deadline **2026-12-20 22:00 UTC = 2026-12-21 05:00 ICT**; also entered in Dev Winter of Creativity 2026 (same deadline) |
| Everything new today | All code, copy, tests, research notes, sample lessons, walkthrough and screenshots were created on 20 Dec 2026 (UTC) |

## 2. Copy-paste: “About the project” (Devpost story)

### Inspiration

Most education-access projects at an AI hackathon start from the same assumption: the learner has
a charged device, a working connection, and an account. For millions of learners, all three fail
before the lesson starts. AccessED Hacks asked for one specific barrier removed. We picked the
device itself — and realised the most compatible learning device on earth is paper.

We also asked a second question: what would make a printed lesson *actually good* rather than a
cute printout? So instead of building another AI tutor that learners have to log into, we built the
opposite: a teacher-side **pocket-lesson maker with a learning spine** — and then gave it the
substance to back that claim:

- **research-grounded learning moves baked into the paper** (fixed pages, two retrieval checks,
  teaching expectancy before reading, confidence before answers, an upside-down answer reveal, a
  one-week re-test);
- a live **Lesson Checkup** that reads the teacher’s lesson with plain rules — pace, readability,
  chunk balance, check coverage — and gives concrete editor notes;
- a silent **Lesson Clock** that runs the whole thing as a six-beat, 10-minute lesson;
- a transparent **evidence section** with real citations, effect sizes, and honest limits.

PaperBack is built with AI help and **runs zero AI**.

### What it does

A teacher, tutor, or study-group host pastes a short lesson (80–160 words) — or starts from one of
three ready-made mini-lessons: *Check Before You Share* (media literacy), *The Water Cycle*
(science), or *Fixed or Growth Mindset* (study skills). PaperBack:

- splits it into **two short reading chunks**;
- drafts **two fill-in-the-blank checks** with simple word-scoring rules (not a model) — and makes
  manual edits stick;
- lays out **eight portrait pages on one landscape sheet** (A4 or Letter), with the top row printed
  upside down so the sheet folds into the right reading order;
- scores the lesson in a **Lesson Checkup** (pace, Flesch–Kincaid readability, chunk balance, check
  coverage, and concrete notes such as “the longest sentence has 26 words — try splitting it”);
- gives the teacher a **Lesson Clock**: a six-beat, 10-minute timer with the teacher moves and page
  references for running the lesson live.

One sheet contains everything a mini-lesson needs — and each panel does a specific learning job:

| Page | What the learner gets | Why it is there |
|---|---|---|
| 1 | Cover: title, “By the end, you can…”, name line, “No Wi-Fi needed” badge | A personal, keepable object |
| 2 | **Think first** — hook question, lines, and **“Your job: learn this well enough to teach it to someone on page 7.”** | Activates prior knowledge and sets **teaching expectancy** before reading |
| 3 | **Read** — the first short chunk + “underline one clue” tip | First encoding on a fixed page with no scroll |
| 4 | **Check 1** — a retrieval question, lines, and **“How sure?”** pills (Not yet / Almost / Got it) | Retrieval + a confidence judgment before any feedback |
| 5 | **Read more** — the second short chunk | A second short segment after a reset |
| 6 | **Check 2** — a second retrieval question and confidence pills | A second retrieval attempt across the whole idea |
| 7 | **Teach it back** — a three-step explain-it-to-someone-else prompt | Generative explanation; the expectancy from page 2 pays off |
| 8 | Back cover: **answers printed upside down**, a “missed one you felt sure about?” cue, and a **one-week re-test** prompt | A deliberate reveal; surprise as a cue; spacing |

The teacher prints one side, folds it long-way, short-way, and in half again, cuts once along the
orange dashed line through the two centre panels, opens it, and pushes the ends together. No glue,
staples, or tape. The maker’s auto-fit keeps text at 11.5 pt down to 8 pt and names any page that
still overflows. Drafts stay in the teacher’s browser only, and after one visit a service worker
lets the whole site — including the clock — reload offline.

**Learners never touch the app.** They receive paper they can write on, keep, and pass on.

### The barrier it removes — and one concrete before/after

**Who it is for:** teachers, tutors, and community-learning facilitators working with learners
who share limited devices or have little or no home internet — low-connectivity or
low-affordability settings, multigrade classrooms, after-school and community programs. Content is
subject-agnostic; the default sample is a 96-word media-literacy lesson for upper-primary through
adult learners.

**Barriers removed for the learner:** device, data/connectivity, account, and battery/power. A
single sheet of paper replaces all four, and the only per-learner cost is one photocopy.

**Before:** A teacher has a 96-word lesson on checking a claim before sharing it. Seven of her 30
Grade 6 learners have no mobile data at home, and the school Wi-Fi ends at 3 p.m. Her options are
a flat text worksheet or an online lesson link that assumes a phone, a login, and a signal.

**After:** She pastes the 96 words into PaperBack on the classroom laptop during break. The checkup
reads back “96 words, Grade 2.8, 48/48 balanced, 2/2 checks — Looks ready to print.” She edits one
check, clicks **Print** once on A4 at 100%, and presses start on the 10-minute Lesson Clock. One
sheet per learner; fold once, cut once, fold again. Every learner leaves with an eight-page zine —
think-first question, two short reads, two self-checks with confidence pills, a teach-it-back
prompt, and an upside-down answer key with a one-week re-test — and it still works at home with no
internet. No learner logs in, and no learner device is needed.

### How we built it

PaperBack is plain static HTML, CSS and vanilla JavaScript with **no framework, no build step, no
backend and no runtime dependencies**. All three font families and the sample PDF are bundled
locally; after load, the site makes zero third-party requests.

- **From research to design moves:** before choosing features, we read recent meta-analyses and
  reviews (a January 2026 network meta-analysis of 56 studies on reading media; retrieval-practice,
  learning-by-teaching, hypercorrection and attention research). Each panel and feature maps to a
  cited finding — and we kept a “what this does *not* justify” column for every claim.
  The headline: *paper isn’t magic; it wins where the page holds still.* So PaperBack builds fixed
  pages with no scroll, then adds the learning moves with the strongest support.
- **Zine cues:** page 2 installs teaching expectancy before reading (meta-analytic g = 0.48 with
  expectancy vs. −0.02 without); pages 4 and 6 add “How sure?” pills before the answer reveal
  (hypercorrection: high-confidence errors are corrected more after feedback); page 8 adds a
  one-week re-test (spacing). Pages still fit at 11.5 pt.
- **Lesson Checkup (plain rules, no model):** word count + reading time at 150 wpm; Flesch–Kincaid
  grade with an English-only guard; chunk balance from the same split used for print; check
  coverage including word-for-word cloze answer matching; and editor notes that quote the longest
  sentence (over 24 words), flag uneven chunks, and name missing answers. It never blocks printing.
- **Lesson Clock:** a dependency-free six-beat timer (90 s, 120 s, 90 s, 150 s, 60 s, 90 s = 10:00)
  with start/pause/resume, next beat, reset, total time left, active/up-next cards, and polite
  live-region announcements of beat changes. Timestamp-based ticks (not naive decrements) stay
  accurate in throttled tabs and clamp after sleeps.
- **Imposition:** a 4 × 2 CSS grid in real `mm`/`in` units lays out pages in fold order
  `5 4 3 2` (top row rotated 180°) over `6 7 8 1`. A hidden duplicate is the print source, driven
  by `@page` + `@media print`, so the browser prints only the sheet.
- **Fit engine:** each panel starts at 11.5 pt and steps down in 0.25 pt increments until its
  content fits; if a page still overflows at 8 pt, a live status names it (“Page 3 too full — trim
  a little”).
- **Ready-made lessons:** three original, synthetic lessons with authored checks; chips load them
  in one click and reflect which one is active.
- **Design:** a sunny “zine club” identity — butter cream, navy ink, marigold, tangerine, lagoon
  teal, mint and peach bands — with hard offset shadows, a highlighter swipe, a spinning paper
  sun, sticker badges, a marigold fold-poster, an ink evidence card, a teal learning-spine strip
  and a peach Lesson Clock band. Printed pages stay ink-light.
- **Accessibility:** ARIA tabs with arrow-key support, skip link, visible focus rings, labelled
  fields, live status regions, semantic headings, reduced-motion support, and a **Read pages 1–8**
  view that exposes the zine content to screen readers.
- **Testing:** Playwright 1.66.1 on installed Chrome; axe-core 4.14.1; `pypdf` for PDF spot checks.
  **32/32 checks pass locally and on the live URL.**
- **Walkthrough:** a 2 min 11 s silent, captioned recording of the real app (Playwright
  `recordVideo` + ffmpeg), with a complete transcript.
- **Hosting:** GitHub Pages.

### Challenges we ran into

- **Exact print imposition.** A4 (297 × 210 mm) and Letter (11 × 8.5 in) have different aspect
  ratios, and both had to print to exactly one page. A Playwright quirk first produced a 9-page
  Letter PDF; isolating print-to-PDF in a clean page context showed both sizes are truly one page
  and gave us a permanent regression test.
- **Giving the project depth without feature bloat.** The first version was a working maker but
  felt thin — “simple with nothing behind it.” We spent the second build on substance: real
  research translated into specific zine cues, a checkup that is useful without pretending to be
  AI, and a classroom clock that fits the 10-minute lesson. Every addition had to earn its place
  and still fit one sheet.
- **Keeping the research honest.** The 2026 reading meta-analysis does *not* say paper always
  beats screens (differences shrink to g = 0.03–0.12 without scrolling), and the teaching
  meta-analysis finds near-zero benefit without expectancy. We state those limits on the site and
  in `RESEARCH.md` rather than overselling.
- **A checkup that helps without scolding.** Letting every sample pass (“Looks ready to print”)
  while dense or lopsided text produces specific, fixable notes took tuning, and it is covered by
  tests. We guard Flesch–Kincaid so it doesn’t pretend to score non-Latin scripts.
- **Making a timer testable and calm.** Pause must hold the clock, *Next* must be deterministic
  while paused, finishing must mark all beats done and disable *Next*, and ticking must not spam
  screen readers — so the live region only announces beat changes.
- **Making room on the paper.** Adding the teaching-expectancy box, confidence pills and
  back-cover cues without shrinking the sample below 11.5 pt took spacing work (for example, the
  confidence pills were 4 px too wide and now fit on one line).

### Accomplishments we’re proud of

- A **working, live, free prototype** with a real point of view: zero runtime AI, zero learner
  accounts, zero third-party requests — and a maker that reloads offline.
- **Substance behind the artifact:** 6 research findings translated into panel-level design moves,
  a 12-source evidence section with effect sizes and caveats, an annotated research note, and an
  evaluation plan.
- A genuinely useful **Lesson Checkup** that is plain JavaScript (not a model) and passes three
  original lessons cleanly at 11.5 pt: *Check Before You Share* (96 words, Grade 2.8, 48/48),
  *The Water Cycle* (92 words, Grade 4.3, 45/47), *Fixed or Growth Mindset* (83 words, Grade 6.2,
  34/49).
- A working **Lesson Clock** with six beats, pause/resume, next, reset, live beat states and a
  10:00 total — silent, local and offline.
- **32/32 end-to-end checks pass** locally and on the deployed URL, including **exactly one page**
  for A4 and Letter PDFs, print geometry, checkup warnings, clock state machine, offline reload,
  keyboard flow, and 360 px mobile.
- **axe-core: 0 violations** on the full desktop page, with the reading-order tab open, and at
  360 px after the visual redesign and the new deep-layer sections.
- A **2:11 captioned walkthrough** that shows the evidence, checkup, clock, print output and
  offline reload.

### What we learned

- **Simple is only good when it is load-bearing.** A print-first maker was a neat idea; the
  research, checkup and clock are what turn it into a coherent learning tool instead of a paper
  folder.
- **Read effect sizes, not headlines.** “Paper beats screens” is too crude: the 2026 network
  meta-analysis locates the advantage in scrolling and keeping your place. Designing for that
  specific condition — and saying so — made the product sharper.
- **Expectancy is a feature.** A single sentence on page 2 (“learn this well enough to teach it”)
  carries a meta-analytic difference between g = 0.48 and −0.02. Paper is a UI for psychology.
- **Auto-drafting is a first draft, not a teacher.** Simple rules + sticky manual edits + a
  checkup that explains itself beat a black box.
- **Timers are state machines.** Deterministic tests for pause, next, finish and reset caught
  subtle display inconsistencies before any human did.
- **Inclusive design is a stack of small choices:** contrast-checked bands, a readable typeface,
  keyboard-complete controls, a live region that only speaks when it matters, and a printed page
  that stays ink-light.

### What’s next for PaperBack

- Physically print, fold and cut a class set; run a small learner trial (immediate + one-week
  delayed recall, teach-back quality, confidence calibration) with teacher review before claiming
  any outcome.
- A one-page teacher prompt card and a library of example micro-lessons across subjects.
- Right-to-left layout support and a large-print export setting.
- More editable check formats (short answer, true/false) that still fit one sheet.
- A teacher-facing “lesson diff” that shows what changed between drafts.

### Built with

`html5`, `css3`, `javascript`, `css-grid`, `print-css`, `service-worker`, `web-app-manifest`,
`localstorage`, `atkinson-hyperlegible-next`, `instrument-serif`, `dm-mono`, `playwright`,
`axe-core`, `github-pages`

### Try it out

- **Live demo:** https://thanamn.github.io/access-ed-hacks/ — three ready-made lessons are one
  click away; edit anything and the sheet and checkup update. Click **Print / Save PDF** to get one
  sheet (A4 or Letter), landscape, 100% / Actual size, margins **None**, background graphics on.
  Press **Start 10-minute run** on the Lesson Clock to see the lesson paced beat by beat.
- **Walkthrough video (2:11, silent, captions on screen):**
  https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4 — also on the repo page
  with an inline player:
  https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4
  (transcript: https://github.com/thanamn/access-ed-hacks/blob/main/demo/transcript.md).
- **Research notes:** https://github.com/thanamn/access-ed-hacks/blob/main/RESEARCH.md
- **Sample sheet PDF:** https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf
- **Source & setup:** https://github.com/thanamn/access-ed-hacks — `npm install`, `npm run serve`
  → http://127.0.0.1:4173/, `npm test`. No build step, no keys, no data.
- **No login or test account is required.**

### AI disclosure, credits, prior work & dual entry

- **AI assistance:** built with an AI coding agent (OpenCode) from the human submitter’s direction.
  The agent researched the event rules and papers, proposed and critiqued ideas, wrote the app
  (including the checkup heuristics and Lesson Clock), tests, copy, walkthrough and docs, and ran
  the local verification commands reported here. The submitter chose the direction, asked for the
  brighter redesign and the deeper research-backed build, and reviewed the work.
- **At runtime the app uses zero AI:** no model, no API calls, no API keys, no backend. The checkup
  is plain arithmetic and string matching.
- **Event-window contribution & dual entry:** all PaperBack code, copy, tests, and documentation
  were created on **20 December 2026 (UTC)** for this event. No pre-existing app code, template, or
  theme was used. Note: the event’s Rules/Overview text still shows an Oct 17–Nov 20 window, while
  the live Schedule tab gives 20 December 2026, 22:00 UTC; this entry follows the live schedule.
  The same original project is also entered in **Dev Winter of Creativity 2026** (submission
  window 2–20 December 2026, same 22:00 UTC deadline); neither event’s rules prohibit parallel
  entry, and both submissions disclose it.
- **Third-party work:** only bundled fonts (Atkinson Hyperlegible Next, Instrument Serif, DM Mono —
  all SIL OFL 1.1), dev tools (Playwright Apache-2.0, axe-core MPL-2.0), and the public-domain
  single-sheet zine folding method (see `CREDITS.md`). Research papers are cited, not reproduced.
  The three sample lessons are original, synthetic, and released CC BY 4.0. No student data was
  used.
- **License:** MIT for code and copy; fonts OFL; sample lessons CC BY 4.0.

### Limitations — what PaperBack does not do

- **Research-informed, not research-proven.** The cited findings shape the design; PaperBack itself
  has not been tested in a classroom, and we make no claims that it raises test scores.
- **The checkup is a copy editor, not a judge.** Word counts, Flesch–Kincaid, chunk balance and
  answer matching are heuristics (English-tuned) that can misread good lessons; they never block
  printing.
- **Micro-lessons only:** one sheet holds about 80–160 words comfortably, not a chapter or packet.
- **Draft checks are simple rules**, not comprehension coaching — edit them before printing.
- **No images** (keeps ink low and avoids alt-text gaps; learners can draw in the margins).
- **A printer/copier is still needed** at the school or site, and the teacher needs a browser once.
- **Drafts live in one browser’s `localStorage`** — no sync or sharing.
- **Not screen-reader-first for learners:** printed paper is inherently visual; the reading-order
  tab keeps the text accessible digitally, but a blind learner would need a person or a different
  format.
- **Not yet tested with a class or physically folded by the team.** PDF geometry and page count
  are verified; a human should print and fold one sheet before making a class set.

## 3. Learning story (short version for a custom form field)

> PaperBack removes the learner’s device barrier by turning a short lesson into an eight-page
> pocket zine printed on one sheet of paper — and backs the format with learning research. A
> teacher pastes 80–160 words or picks one of three ready-made lessons; PaperBack splits it into
> two chunks, drafts two checks, and lays out a mini-lesson where every panel has a job:
> teaching expectancy on page 2, retrieval plus confidence checks on pages 4 and 6, teach-back on
> page 7, upside-down answers and a one-week re-test on page 8. A live Lesson Checkup scores pace,
> readability, chunk balance and check coverage with plain rules (no model), and a silent Lesson
> Clock runs the lesson in six beats over 10 minutes. Learners need no device, account, battery or
> Wi-Fi; the maker reloads offline. 32/32 browser checks pass on the live URL, A4 and Letter PDFs
> are exactly one page, and axe-core reports 0 violations. The design is research-informed, not
> research-proven: not yet tested with a class.

## 4. Recorded walkthrough (2:11, silent, captioned)

- **File:** [`demo/paperback-walkthrough.mp4`](demo/paperback-walkthrough.mp4) — 1280 × 720, H.264,
  2 min 11 s, no audio track; every word of narration is burned in as an on-screen caption.
- **Links:** <https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4> (direct
  MP4) and <https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4>
  (repo page with inline player).
- **Transcript + shot list:** [`demo/transcript.md`](demo/transcript.md).
- **What it shows:** 0:00 hero hook → 0:07 the online-vs-paper swap → 0:15 the evidence lead
  (“Paper isn’t magic…”) → 0:22 maker overview → 0:29 *Start blank*, typing “The Water Cycle”, the
  checks auto-drafting and the checkup showing live tune-ups → 0:47 a ready-made lesson loading
  with a clean checkup → 0:56 all eight pages in reading order → 1:12 the app’s actual one-page A4
  print output → 1:20 the Lesson Clock running and stepping to Beat 2 → 1:28 the fold guide → 1:40
  the learning spine strip → 1:48 offline readiness → 1:53 a real offline reload with live editing
  and then the honest limits → 2:05 end card with the live URL.
- **How it was produced:** Playwright recorded the real local build of the deployed app
  (`tests/record-demo.mjs`); the caption strip, cursor highlight, printed-sheet frame and end
  card are overlays injected only for recording; ffmpeg trimmed the lead-in and encoded H.264.
  Nothing on screen is mocked or composited from other footage.
- **Attaching it on Devpost:** if the dedicated video field only accepts YouTube/Vimeo URLs, put
  the MP4 link under “Try it out” and leave the field empty (the video is optional), or upload the
  MP4 to YouTube as unlisted and use that URL.

## 5. Artifact checklist

| Artifact | Status | Where |
|---|---|---|
| Public source repository | **Done** | https://github.com/thanamn/access-ed-hacks |
| README: description, setup, run/test, evidence, limits, AI disclosure | **Done** | `README.md` in repo |
| Live working demo (no login) | **Done — verified logged out** | https://thanamn.github.io/access-ed-hacks/ |
| Printable sample output, 1 page | **Done — 1 page verified** | https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf |
| Research notes + on-site evidence with citations | **Done — citations checked 20 Dec 2026** | `RESEARCH.md`, `#why` on the site, Sources panel |
| Automated tests | **Done — 32/32 pass locally and on live URL** | `npm test` → `tests/smoke.mjs` |
| Accessibility scan | **Done — 0 axe violations (desktop, reader tab, 360 px)** | inside `tests/smoke.mjs` |
| Offline reload check | **Done** | inside `tests/smoke.mjs` |
| Screenshots for Devpost gallery | **Done** | `screenshots/01`–`10` (recommended order below) |
| Credits & licenses | **Done** | `CREDITS.md`, `LICENSE`, `assets/fonts/OFL-*.txt` |
| Walkthrough video (optional, encouraged) | **Done — 2:11, silent, captioned** | `demo/paperback-walkthrough.mp4`, `demo/transcript.md`; links in §4 |
| AI-assistance & dual-entry disclosure | **Done** | README, this pack, `DEVWINTER-SUBMISSION.md` |
| Join AccessED Hacks on Devpost | **Human step** | https://accessed-hacks.devpost.com/ |
| Eligibility confirmation (student at recognized institution + above legal age of majority) | **Human step** | Rules page |
| Devpost project created + fields pasted + submitted | **Human step** | Must be done by the account holder before the deadline |

**Suggested gallery order:** `01-hero-1440.png`, `02-maker.png`, `03-checkup.png`,
`04-read-pages-1-8.png`, `05-print-sheet-a4.png`, `06-lesson-clock.png`, `08-evidence.png`.
(Devpost galleries often cap at 5–8 images; keep 01–08 at minimum.)

## 6. Rubric self-audit (honest, not a judge prediction)

Rubric: each criterion 1–5, equal weight; tie-break goes to Barrier Removed, then Learning Value.

| Criterion | Self-check | Evidence | Risk |
|---|---|---|---|
| **Barrier Removed** | Strong: specific obstacle (learner device/data/account/power) and a credible swap; one concrete before/after; real classroom constraints (A4/Letter, B&W safe, 80–160 words, one copy per learner). | Contrast band, before/after in §2, PDF 1-page tests, limitations. | Judge may ask how a learner with no printer gets the zine — answer: the teacher/site prints a class set on an existing school copier. |
| **Learning Value** | Strong: every panel has a named learning job backed by cited research (teaching expectancy, retrieval + confidence, hypercorrection, spacing), plus a lesson checkup and a 10-minute run script. No unsupported learning-gain claims. | Pages 2–8, `RESEARCH.md`, evidence section, checkup, Lesson Clock, sample PDF. | Not yet trialed with learners; checkup is heuristic; we say both plainly. |
| **Inclusive Experience** | Good: keyboard/axe-clean maker, tabs, checkup and clock; ARIA live regions that don’t spam; skip link; visible focus; low-bandwidth/offline; Atkinson Hyperlegible Next; 360 px/zoom checks; honest that paper is not screen-reader-first. | axe-core 0 violations (desktop, reader tab, 360 px), keyboard/mobile/offline tests, reading-order tab. | Tested with automated tools and browser emulation, not with disabled users or a low-vision reviewer. |
| **Working Prototype & Explanation** | Strong: live working app, one-step demo, 2:11 captioned walkthrough with transcript, verified one-page PDFs for A4 + Letter, 32/32 repeatable tests, research notes, clear setup, credits, AI disclosure, limitations. | Live URL, walkthrough video, repo, 32/32 tests, screenshots. | The walkthrough is silent (captions only) and hosted in the repo/Pages rather than YouTube; the MP4 link lives under “Try it out”. |

**Top three things that would most improve the entry if time allows**
1. Print and fold one physical sheet, then add a photo of the folded zine to the gallery and
   README. This closes the main “verified on screen, not on paper” gap.
2. Ask one teacher or tutor for 10 minutes of feedback on the sample zine and add one sentence to
   “What we learned”.
3. Run the small 7-day re-test evaluation sketched in `RESEARCH.md` §5 (a handful of learners is
   enough to learn something real) — and report it honestly, whatever it shows.

## 7. Handoff: what only the submitter can do

The workspace rules, Devpost, and this pack’s own audit rules require the account holder to
perform account actions. Do these in order (estimated 20–30 minutes for both hackathons):

1. **Confirm eligibility** on the [rules page](https://accessed-hacks.devpost.com/rules): you must
   be a student at a recognised educational institution and above the legal age of majority in
   your country, and not in an excluded jurisdiction.
2. **Join both hackathons** on Devpost. Two registration tabs are open in Chrome:
   - AccessED Hacks: “Join hackathon” at https://accessed-hacks.devpost.com/register?flow%5Bdata%5D%5Bchallenge_id%5D=31795&flow%5Bname%5D=register_for_challenge
   - Dev Winter of Creativity: https://devwoc.devpost.com/register?flow%5Bdata%5D%5Bchallenge_id%5D=32134&flow%5Bname%5D=register_for_challenge
   (Both registration pages ask “Who told you about …?” — answer honestly.)
3. **Create the Devpost project once and submit it to both hackathons.** Title **PaperBack**, the
   pitch from §1, the story from §2 (or the Dev Winter version), the `Built with` tags, and the
   links in §1. Upload screenshots from `screenshots/` (order in §5). Add the walkthrough link under
   “Try it out”; if the dedicated video field accepts a URL, use
   `https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4`, otherwise leave it
   blank or upload the MP4 to YouTube as unlisted.
4. **Team:** solo (`thanamn`); add teammates only if they genuinely contributed.
5. **Submit to both hackathons** from the project’s manage page, preview, and save the
   confirmation (screenshot/email). Do not submit after **2026-12-20 22:00 UTC / 2026-12-21 05:00
   ICT**.
6. **Dev Winter certificate:** the Participation Certificate is issued to every eligible
   participant who registers *and* completes a submission to Dev Winter of Creativity — steps 2
   and 5 are what qualify. Keep the confirmation; certificates are sent after organizer
   verification (results Dec 30).

### Verified commands and results (20 Dec 2026, ICT)

```
npm test                 → 32 passed, 0 failed  (local, auto-starts static server)
BASE_URL=https://thanamn.github.io/access-ed-hacks/ node tests/smoke.mjs → 32 passed, 0 failed
npm run assets           → assets/paperback-sample.pdf (pypdf: 1 page, 841.92 × 594.96 pt) + PWA icons
npm run capture          → screenshots/01…10
npm run record + ffmpeg  → demo/paperback-walkthrough.mp4 (2:11, 1280×720, H.264, no audio)
git push origin main     → GitHub Pages deployed; https://thanamn.github.io/access-ed-hacks/ returns 200
```
