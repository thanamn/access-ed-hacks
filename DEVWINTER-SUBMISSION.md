# Dev Winter of Creativity 2026 — PaperBack submission pack

Everything needed to enter **PaperBack** in Dev Winter of Creativity (Hackspire AI) on Devpost.
The human submitter performs the account actions; everything else is ready to paste. The same
Devpost project can be submitted to both this event and AccessED Hacks — both packs disclose the
dual entry. For the AccessED Hacks version see [`SUBMISSION.md`](SUBMISSION.md).

## 0. Rules Card (checked 2026-12-20 ~23:50 ICT)

- **Event:** [Dev Winter of Creativity](https://devwoc.devpost.com/) — “A Global Multidisciplinary
  Innovation Hackathon” by Hackspire AI; any of 12 domains.
- **Deadline:** **2026-12-20 17:00 EST = 22:00 UTC = 2026-12-21 05:00 ICT** (same moment as AccessED
  Hacks). Submission window opened **2026-12-02 09:45 EST**.
- **Results:** judging Dec 27 09:00 EST → Dec 28 17:00 EST; winners announced **Dec 30, 09:00 EST
  = 14:00 UTC = 21:00 ICT**.
- **Eligibility:** free; **students only** per Devpost sidebar; above legal age of majority in
  country of residence; companies/professional organizations excluded; standard Devpost country
  exclusions; solo or team.
- **Domains:** primary **Education & Learning Innovation**; secondary **Software Development &
  Technology**, **Social Impact & Public Innovation**.
- **Judging:** overview lists **Presentation · Problem Solving · Creativity**; rules list
  *Innovation and Originality, Technical Implementation, Creativity and Design, Practical
  Relevance, Impact and Potential, Overall Presentation*.
- **AI / tools:** AI-assisted coding, generative AI, design and research tools **permitted**;
  must disclose significant third-party contributions, respect licenses, ensure work accurately
  reflects the participant’s contribution, and not misrepresent AI-generated material as
  independent work.
- **Originality & prior work:** original work; pre-existing projects allowed only with clear
  disclosure and meaningful new contributions. PaperBack is new work created **20 Dec 2026**,
  inside the event window.
- **IP:** submitter keeps ownership; grants organizers permission to display title, description,
  screenshots and public demo materials. Third-party content is licensed (fonts OFL; sample
  lessons original CC BY 4.0; code MIT; research cited, not reproduced).
- **Submission requirements:** Devpost project via the hackathon page with enough detail on
  objectives, implementation, features and intended impact; working links (repo, demo, video,
  screenshots).
- **Prizes (non-cash, 7 categories):** Overall Top 3 (winner certificate + swag + LinkedIn badge +
  jury mentorship); Top 10 Theme-Based Excellence Awards; Top 25 Outstanding Projects / Runner-Up
  Recognition; Top 25 Referral Champions; **Participation Recognition (500 winners): “Every
  participant who successfully registers and completes the required participation and submission
  process … will receive an official Participation Certificate”**, issued after verification,
  plus a digital achievement record.
- **Manager contact:** `teamhackspire@gmail.com`.
- **Unknowns:** custom fields on the Devpost submission form appear after joining; certificate
  delivery date is not stated (“after the organizers complete the participation verification
  process”).

## 1. Snapshot

| Field | Value |
|---|---|
| Project name | **PaperBack** |
| One-liner | One sheet. Eight pages. Zero Wi-Fi. |
| Elevator pitch (256 chars) | PaperBack turns an 80–160 word lesson into an 8-page pocket zine printed on one sheet of paper. One fold, one cut, zero glue — and zero Wi-Fi, accounts, or batteries for learners. Teachers paste, print, fold; learners read, check themselves, teach it back. |
| Primary domain | **Education & Learning Innovation** (secondary: Software Development & Technology, Social Impact & Public Innovation) |
| Live demo | https://thanamn.github.io/access-ed-hacks/ |
| Walkthrough (2:11, silent, captioned) | https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4 · inline player: https://github.com/thanamn/access-ed-hacks/blob/main/demo/paperback-walkthrough.mp4 |
| Transcript | https://github.com/thanamn/access-ed-hacks/blob/main/demo/transcript.md |
| Research notes | https://github.com/thanamn/access-ed-hacks/blob/main/RESEARCH.md |
| Sample printed sheet (A4, 1 page) | https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf |
| Source code (public) | https://github.com/thanamn/access-ed-hacks |
| Team | Solo — Devpost account `thanamn` (use your Devpost display name on the form) |
| AI use | Built with AI help (OpenCode coding agent); **zero AI at runtime** — fully disclosed below |
| Dual entry | Also entered in AccessED Hacks 2026 (same deadline) — disclosed in the story |

## 2. Copy-paste: “About the project” (Dev Winter version)

### Inspiration

AI hackathons fill up with tutors, chatbots, and translation apps that all start from the same
assumption: the learner has a charged device, a working connection, and an account. For millions
of learners, all three fail before the lesson begins. We wanted to see what happens when a team
does the opposite of what is expected: **zero runtime AI, zero learner login, zero learner
device** — and then puts real research and craft behind the “simple” idea.

Our answer is paper. A single sheet folded into an eight-page pocket zine can hold a real
mini-lesson, and paper is the most compatible learning device on earth. So instead of asking
learners to bring more technology, PaperBack asks the teacher to press print.

But a printout is not a lesson. We spent our design budget on the things that make a short lesson
learnable: a **fixed page with no scroll**, two **retrieval** moments before the answers, a
**teaching-expectancy** cue before reading, a **confidence** check before the answer reveal, a
**one-week re-test**, and a bounded **10-minute** run. We built PaperBack from scratch on
**20 December 2026** in the **Education & Learning Innovation** domain — a deliberate mix of
learning science, print engineering, editorial design, and plain web technology.

### What it does

A teacher, tutor, or study-group host pastes a short lesson (80–160 words) — or starts from one of
three ready-made mini-lessons: *Check Before You Share* (media literacy), *The Water Cycle*
(science), or *Fixed or Growth Mindset* (study skills). PaperBack:

- splits it into **two short reading chunks**;
- drafts **two fill-in-the-blank checks** with simple word-scoring rules (not a model) — and makes
  manual edits stick;
- lays out **eight portrait pages on one landscape sheet** (A4 or Letter), with the top row printed
  upside down so the sheet folds into the right reading order;
- reads the lesson back in a **Lesson Checkup** — pace, Flesch–Kincaid readability, chunk balance,
  check coverage, and concrete editor notes like “the longest sentence has 26 words — try splitting
  it” — all plain rules, no model;
- runs the classroom moment with a silent **Lesson Clock**: six beats summing to 10 minutes, with
  teacher moves and page references for each beat.

Every panel does a specific job:

| Page | What the learner gets | Why it is there |
|---|---|---|
| 1 | Cover: title, “By the end, you can…”, name line, “No Wi-Fi needed” badge | Sets the goal; makes a keepable object |
| 2 | **Think first** — hook question, lines, and **“Your job: learn this well enough to teach it to someone on page 7.”** | Activates prior knowledge and installs **teaching expectancy** before reading |
| 3 | **Read** — first short chunk + “underline one clue” tip | First encoding on a fixed page with no scrolling |
| 4 | **Check 1** — retrieval question, lines, **“How sure?”** pills (Not yet / Almost / Got it) | Retrieval + a confidence judgment before any feedback |
| 5 | **Read more** — second short chunk | A second short segment after a reset |
| 6 | **Check 2** — second retrieval question and confidence pills | A second retrieval attempt across the whole idea |
| 7 | **Teach it back** — three-step explain-it-to-someone-else prompt | Generative explanation; page 2’s expectancy pays off |
| 8 | Back cover: **answers printed upside down**, a “missed one you felt sure about?” cue, and a **one-week re-test** prompt | Deliberate answer reveal, surprise as a cue, spacing |

The teacher prints one side, folds it long-way, short-way, and in half again, cuts once along the
orange dashed line through the two centre panels, opens it, and pushes the ends together. No glue,
staples, or tape. A live sheet preview and **Read pages 1–8** view show the result, text auto-fits
from 11.5 pt down to 8 pt, and a live badge names any page that still overflows. Drafts live in
the teacher’s browser only; after one visit a service worker lets the entire site (including the
clock) reload offline.

**Learners never touch the app.** They receive paper they can write on, keep, and pass on.

### Problem, users and a concrete before/after

**Who it is for:** teachers, tutors, and community-learning facilitators working with learners
who share limited devices or have little or no home internet — low-connectivity or
low-affordability settings, multigrade classrooms, after-school and community programs.

**Barrier removed for the learner:** device, data/connectivity, account, and battery/power. One
sheet of paper replaces all four, and the only per-learner cost is one photocopy.

**Before:** A teacher has a 96-word lesson on checking a claim before sharing it. Seven of her 30
Grade 6 learners have no mobile data at home, and the school Wi-Fi ends at 3 p.m. Her options are
a flat text worksheet or an online lesson link that assumes a phone, a login, and a signal.

**After:** She pastes the 96 words into PaperBack on the classroom laptop during break. The checkup
reads back “96 words, Grade 2.8, 48/48 balanced, 2/2 checks — Looks ready to print.” She clicks
**Print** once on A4 at 100%, and presses start on the 10-minute Lesson Clock. One sheet per
learner; fold once, cut once, fold again. Every learner leaves with an eight-page zine — think-first
question, two short reads, two self-checks with confidence pills, a teach-it-back prompt, and an
upside-down answer key with a one-week re-test — and it still works at home with no internet. No
learner logs in, and no learner device is needed.

### How we built it

PaperBack is plain static HTML, CSS and vanilla JavaScript with **no framework, no build step, no
backend and no runtime dependencies**. All three font families and the sample PDF are bundled
locally; after load, the site makes zero third-party requests.

- **Research → design moves:** we started from recent research rather than a feature list — a
  January 2026 network meta-analysis of 56 studies on reading across devices, a 2024 meta-analysis
  of learning-by-teaching and teaching expectancy, a 2021 systematic review of classroom retrieval
  practice, and work on hypercorrection, attention cycles and spacing. Each panel maps to a cited
  finding, with a “what this does *not* justify” column in our notes. The design thesis:
  *paper isn’t magic; it wins where the page holds still.*
- **The evidence, briefly:** paper ranked first for comprehension, with a clear edge when readers
  had to scroll on screens (Hedges’ g = 0.35–0.48) and only tiny differences when no scrolling
  was needed (g = 0.03–0.12). Retrieval practice showed medium or large benefits in 57% of 49
  effect sizes across 50 classroom experiments (n = 5,374). Learning-by-teaching helped most with
  **teaching expectancy** (g = 0.48 vs. −0.02 without). High-confidence errors are more likely to
  be corrected after feedback (hypercorrection). Self-reported attention lapses are cyclic and
  drop after questions or activity shifts. Each finding became a panel or a feature; the site and
  [`RESEARCH.md`](RESEARCH.md) state the limits too.
- **Zine cues:** page 2 installs teaching expectancy before reading; pages 4 and 6 add “How sure?”
  pills before the answer reveal; page 8 adds the hypercorrection cue and the one-week re-test —
  and all eight pages still fit at 11.5 pt.
- **Lesson Checkup (plain rules, no model):** word count + reading time at 150 wpm; Flesch–Kincaid
  grade with an English-only guard; chunk balance from the same split used for print; check
  coverage including word-for-word cloze answer matching; editor notes that quote the longest
  sentence (over 24 words), flag uneven chunks, and name missing answers. It never blocks printing.
- **Lesson Clock:** a dependency-free six-beat timer (90 s, 120 s, 90 s, 150 s, 60 s, 90 s = 10:00)
  with start/pause/resume, next beat, reset, total time left, active and “up next” cards, and
  polite live-region announcements only on beat changes. Timestamp-based ticks stay accurate in
  throttled tabs and clamp after sleeps.
- **Imposition:** a 4 × 2 CSS grid in real `mm`/`in` units lays out pages in fold order
  `5 4 3 2` (top row rotated 180°) over `6 7 8 1`. A hidden duplicate is the print source driven
  by `@page` + `@media print`.
- **Fit engine:** each panel starts at 11.5 pt and steps down in 0.25 pt increments until it fits;
  if a page still overflows at 8 pt, a live status names it instead of clipping.
- **Design:** a sunny “zine club” identity — butter cream, navy ink, marigold, tangerine, lagoon
  teal, mint and peach bands — with hard offset shadows, a highlighter swipe, a spinning paper
  sun, sticker badges, a marigold fold-poster, an ink evidence card, a teal learning-spine strip
  and a peach Lesson Clock band. Printed pages stay ink-light.
- **Accessibility:** ARIA tabs with arrow-key support, skip link, visible focus rings, labelled
  fields, live status regions, semantic headings, reduced-motion support, and a **Read pages 1–8**
  view exposing the zine content to screen readers.
- **Testing:** Playwright 1.66.1 on installed Chrome; axe-core 4.14.1; `pypdf` for PDF spot checks.
  **32/32 checks pass locally and on the live URL.**
- **Walkthrough:** a 2 min 11 s silent, captioned recording of the real app (Playwright
  `recordVideo` + ffmpeg), with a full transcript.
- **Hosting:** GitHub Pages.

### Challenges we ran into

- **Giving the project depth without feature bloat.** The first version was a working maker but
  felt thin — “simple with nothing behind it.” We spent the second build on substance: real
  research translated into specific zine cues, a checkup that is useful without pretending to be
  AI, and a classroom clock that fits the 10-minute lesson. Every addition had to earn its place
  and still fit one sheet.
- **Keeping the research honest.** The 2026 reading meta-analysis does *not* say paper always
  beats screens (differences shrink to g = 0.03–0.12 without scrolling), and the teaching
  meta-analysis finds near-zero benefit without expectancy. We state those limits on the site and
  in `RESEARCH.md` rather than overselling.
- **Exact print imposition.** A4 and Letter have different aspect ratios and both had to print to
  exactly one page. A Playwright quirk first produced a 9-page Letter PDF; isolating print-to-PDF
  in a clean page context showed both sizes are truly one page and gave us a permanent regression
  test.
- **A checkup that helps without scolding.** Letting every sample pass while dense or lopsided text
  produces specific, fixable notes took tuning and test coverage. Flesch–Kincaid is guarded so it
  does not pretend to score non-Latin scripts.
- **A timer that is testable and calm.** Pause must hold, *Next* must be deterministic while
  paused, finishing must disable *Next* and mark all beats done, and ticking must not spam screen
  readers — so the live region announces only beat changes.
- **Making room on the paper.** Adding the teaching-expectancy box, confidence pills and
  back-cover cues without shrinking the sample below 11.5 pt took measuring (the confidence pills
  were 4 px too wide at first and now sit on one line).

### Accomplishments we’re proud of

- A **working, live, free prototype** with a real point of view: zero runtime AI, zero learner
  accounts, zero third-party requests — and a maker that reloads offline.
- **Substance behind the artifact:** six research findings translated into panel-level design
  moves, a 12-source evidence section with effect sizes and caveats, an annotated research note,
  and an evaluation plan.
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
- **Interdisciplinary work is mostly translation.** The hardest part was not coding a grid; it was
  turning findings from reading, memory and classroom research into physical constraints a teacher
  can print, fold and run in ten minutes.
- **Auto-drafting is a first draft, not a teacher.** Simple rules + sticky manual edits + a checkup
  that explains itself beat a black box.
- **Inclusive design is a stack of small choices:** contrast-checked bands, a readable typeface,
  keyboard-complete controls, a live region that speaks only when it matters, and a printed page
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
  click away; edit anything and the sheet and checkup update. **Print / Save PDF** gives one sheet
  (A4 or Letter), landscape, 100% / Actual size, margins **None**, background graphics on. Press
  **Start 10-minute run** on the Lesson Clock to see the lesson paced beat by beat.
- **Walkthrough (2:11, silent, captions on screen):**
  https://thanamn.github.io/access-ed-hacks/demo/paperback-walkthrough.mp4 · transcript:
  https://github.com/thanamn/access-ed-hacks/blob/main/demo/transcript.md
- **Research notes:** https://github.com/thanamn/access-ed-hacks/blob/main/RESEARCH.md
- **Sample sheet PDF:** https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf
- **Source & setup:** https://github.com/thanamn/access-ed-hacks — `npm install`, `npm run serve`
  → http://127.0.0.1:4173/, `npm test`. No build step, no keys, no data.
- **No login or test account is required.**

### AI disclosure, credits, prior work & dual entry

- **AI assistance:** built with an AI coding agent (OpenCode) from the human submitter’s
  direction. The agent helped research papers and rules, draft and critique ideas, write the app
  (including the checkup heuristics and Lesson Clock), tests, copy, walkthrough and docs, and ran
  the verification commands. The submitter chose the direction, asked for the brighter redesign
  and the deeper research-backed build, and reviewed the result.
- **Zero AI at runtime:** the app has no model, no API calls, no API keys and no backend. The
  checkup is arithmetic and string matching.
- **Created during the event window:** all code, copy, tests and docs were created on
  **20 December 2026**, inside Dev Winter of Creativity’s submission window (2–20 December 2026).
  No pre-existing app code, template or theme was used.
- **Dual entry:** the same original project is also entered in **AccessED Hacks 2026**, whose
  deadline is the same day. Dev Winter’s rules do not prohibit parallel entries; we disclose it
  here and in the other submission for full transparency.
- **Third-party work:** bundled fonts (Atkinson Hyperlegible Next, Instrument Serif, DM Mono — all
  SIL OFL 1.1), dev tools (Playwright Apache-2.0, axe-core MPL-2.0), and the public-domain
  single-sheet zine folding method. Research papers are cited, not reproduced. The three sample
  lessons are original, synthetic, and CC BY 4.0. No student data was used. Full credits:
  `CREDITS.md`; license: MIT for code, OFL for fonts, CC BY 4.0 for the sample lessons.

### Limitations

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

## 3. Short project description (if the form asks for a brief summary)

> PaperBack is a print-first “pocket lesson” maker built for Education & Learning Innovation. A
> teacher pastes an 80–160 word lesson or picks one of three ready-made mini-lessons; PaperBack
> lays out a complete eight-page zine on one sheet of paper with a research-backed learning spine:
> teaching expectancy on page 2, two retrieval checks with confidence ratings, a teach-back page,
> upside-down answers and a one-week re-test. A plain-rule Lesson Checkup scores pace, readability,
> chunk balance and check coverage, and a silent Lesson Clock runs the lesson in six beats over
> 10 minutes. Print one page, fold, cut once, push the ends in. Learners need no device, account,
> battery or Wi-Fi. Built on 20 Dec 2026 with HTML/CSS/JS; verified by 32/32 Playwright checks,
> 0 axe-core violations, and one-page A4/Letter PDF tests.

## 4. Likely Devpost form answers

- **Project title:** PaperBack — One sheet. Eight pages. Zero Wi-Fi.
- **Short pitch / tagline:** One sheet. Eight pages. Zero Wi-Fi. (or the 256-character pitch from §1)
- **Selected domain:** Education & Learning Innovation (secondary: Software Development & Technology, Social Impact & Public Innovation)
- **“How did you hear about Dev Winter of Creativity?”** (registration page): the submitter chooses honestly — e.g. “Devpost hackathon search.”
- **Team:** solo (`thanamn`); no teammates to add.
- **Video field:** if it only accepts YouTube/Vimeo URLs, leave it blank and put the MP4 link under
  “Try it out”; or upload `demo/paperback-walkthrough.mp4` to YouTube as unlisted and paste that
  URL.
- **Repository / demo URL fields:** `https://github.com/thanamn/access-ed-hacks` and
  `https://thanamn.github.io/access-ed-hacks/`.

## 5. Participation Certificate — how to qualify

Dev Winter of Creativity lists **Participation Recognition** under Prizes:

> “Every participant who successfully registers and completes the required participation and
> submission process for Dev Winter of Creativity will receive an official Participation
> Certificate in recognition of their involvement in the hackathon.”

To actually receive it:

1. **Join (register for) Dev Winter of Creativity** on Devpost with the `thanamn` account — being
   logged in is not enough; the hackathon page must show you as registered. A registration tab is
   already open in Chrome (`devwoc.devpost.com/register?...challenge_id=32134`).
2. **Complete and submit a project to Dev Winter of Creativity** — a submitted Devpost project page
   with working links, description, images/video and repo. (The same PaperBack project used for
   AccessED Hacks can be submitted to both from its project page.)
3. **Make sure the submission is confirmed** (project shows as submitted to the hackathon, not a
   draft) before **22:00 UTC / 05:00 ICT tonight**.
4. **Keep confirmation** (screenshot + Devpost email). Certificates are issued after the organizers
   verify participation; results are announced Dec 30, 09:00 EST (21:00 ICT).
5. If nothing arrives after results, follow up with the manager: `teamhackspire@gmail.com`.

Eligibility reminder: Devpost lists **Students only** and above legal age of majority — confirm you
meet those before relying on the certificate.

## 6. Artifact checklist

| Artifact | Status | Where |
|---|---|---|
| Public repo with README, setup, tests, research, credits, license | **Done** | https://github.com/thanamn/access-ed-hacks |
| Live working demo, no login | **Done — verified logged out** | https://thanamn.github.io/access-ed-hacks/ |
| 1-page A4 sample PDF | **Done — 1 page verified** | https://thanamn.github.io/access-ed-hacks/assets/paperback-sample.pdf |
| Walkthrough video (2:11, silent, captioned) + transcript | **Done** | `demo/paperback-walkthrough.mp4`, `demo/transcript.md` |
| Research notes + on-site evidence with citations | **Done — checked 20 Dec 2026** | `RESEARCH.md`, `#why`, Sources panel |
| Screenshots (gallery) | **Done** | `screenshots/01`–`10` |
| Automated tests + axe-core scan + offline check | **Done — 32/32 pass local + live** | `npm test` |
| AI, third-party & dual-entry disclosure | **Done** | §2 above, README, `CREDITS.md` |
| Register for Dev Winter of Creativity | **Human step** | Dev Winter registration tab open in Chrome |
| Create/complete Devpost project + submit to Dev Winter | **Human step** | https://devpost.com/submit-to/32134-dev-winter-of-creativity/manage/submissions |
| Confirm submission before deadline | **Human step** | Save confirmation screenshot/email |

**Suggested gallery order:** `01-hero-1440.png`, `02-maker.png`, `03-checkup.png`,
`04-read-pages-1-8.png`, `05-print-sheet-a4.png`, `06-lesson-clock.png`, `08-evidence.png`.

## 7. Dev Winter criteria self-audit (honest)

| Criterion (rules) | How PaperBack scores | Risk |
|---|---|---|
| **Innovation & Originality** | High: a deliberate inversion of the expected AI hackathon entry — AI at build time, paper for the learner — with an unusual and coherent stack: reading-media research → physical zine cues → plain-rule checkup → classroom clock. | A reviewer may see “a printout” at first glance; the evidence section, cues and checkup show it is a designed learning system. |
| **Technical Implementation** | Strong: micro-zine imposition in mm/in, auto-fit engine, print-isolated stylesheet, live heuristic checkup, timestamp-based timer, localStorage drafts, offline service worker; 32/32 automated checks incl. exact 1-page A4/Letter PDFs. | Static tech is intentionally simple; complexity earns nothing, reliability does. |
| **Creativity & Design** | Strong: sunny butter/marigold/tangerine/teal zine-club identity, custom illustration in CSS/SVG, editorial type pairing, research cues integrated into the printed artifact without breaking the ink budget. | None material; axe-core 0 violations after redesign. |
| **Practical Relevance** | Strong: addresses device/data/account/power barriers with a one-copy-per-learner artifact; named learner and before/after; checkup + Lesson Clock make it usable by a real teacher in a 10-minute window. | Printing requires a school/site printer or copier — stated plainly. |
| **Impact & Potential** | Promising: subject-agnostic, ~free per learner, three ready-made lessons, reusable across subjects/languages; an evaluation plan is written and ready. | No classroom trial yet; we make no learning-gain claims. |
| **Overall Presentation** | Strong: clear landing page, live maker, checkup, clock, evidence section with sources, 2:11 captioned walkthrough with transcript, README, sample PDF, screenshots, transparent disclosure. | Silent captioned video hosted in repo/Pages rather than YouTube; link sits under “Try it out” if the video field rejects MP4 URLs. |

## 8. Devpost project sharing between AccessED Hacks and Dev Winter

On Devpost, a project page is created once and can be submitted to more than one hackathon.

1. Register for **both** hackathons (two registration tabs are open in Chrome).
2. Create the Devpost project once (any “Submit project” entry point). Use the story in this file
   or `SUBMISSION.md` — both disclose the dual entry. Use `PaperBack` as the title, the pitch from
   §1, the links in §1, and the screenshots/video under `screenshots/` and `demo/`.
3. From **My projects → PaperBack → Submit to a hackathon**, submit it to Dev Winter of Creativity
   **and** AccessED Hacks. Devpost only offers submissions to hackathons you have joined, so
   register for both first.
4. If the two forms ask different questions (e.g., Dev Winter asks for “Domain”), use §4.
5. Verify after each submission that the hackathon page shows the project as submitted, and save
   the confirmation.
