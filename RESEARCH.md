# PaperBack — research notes, design rationale, and evaluation plan

*Checked 20 December 2026. PaperBack is a design informed by this research; it is **not** a
validated intervention. We cite findings narrowly and make no claims about learning gains from
using PaperBack itself.*

## The idea in one sentence

> **Paper isn’t magic. It wins where the page holds still.**

A 2026 network meta-analysis ranked paper first for reading comprehension among paper, tablets,
e-readers, computers and phones — but the paper advantage was **large only when readers had to
scroll to follow the text** (Hedges’ g = 0.35–0.48); without scrolling, differences were small
(g = 0.03–0.12). So PaperBack does not assume “print is better.” It deliberately builds the
condition where paper has an edge — **one fixed sheet, eight fixed panels, no scroll, no tabs,
no notifications** — and then spends the rest of its design budget on the learning moves that
research supports: retrieval, teaching expectancy, confidence before feedback, spacing, and a
short bounded lesson.

## 1. What the evidence supports — and how PaperBack translates it

| # | Finding | What the research actually says | What PaperBack does with it | What it does **not** justify |
|---|---|---|---|---|
| 1 | **Fixed pages beat scroll** | Clinton-Lisell & Litzinger (2026): network meta-analysis, 56 studies, 79 effect sizes. Paper ranked first for comprehension. When scrolling was required, paper beat digital devices by g = 0.35–0.48; when no scrolling was needed, differences were small (g = 0.03–0.12). | A single landscape sheet that folds into 8 fixed portrait pages. Lesson text is split into two short chunks on separate panels; no page requires scrolling or tab-switching; the whole lesson fits in one field of view. | “Paper always beats screens.” The 2026 analysis found little difference when no scrolling was needed, and older meta-analyses vary (Delgado et al., 2018, g = −0.21). |
| 2 | **Retrieval practice beats rereading** | Agarwal, Nunes & Blunt (2021): systematic review of 50 classroom experiments (49 effect sizes, n = 5,374); 57% showed medium or large benefits. Adesope et al. (2017): practice testing outperformed restudying and other comparison conditions. Dunlosky et al. (2013) rate practice testing and distributed practice as high-utility; Karpicke et al. (2009) find learners’ self-chosen strategies lean on rereading. | Two write-in retrieval checks (p. 4 and p. 6) sit **before** the answers, so retrieval is the default path, not an optional extra. Answers live upside down on the back cover (p. 8) so checking is a deliberate turn. | That two questions are a complete assessment, or that any question is a good question. That is why checks are editable and the checkup flags missing answers. |
| 3 | **Teaching expectancy boosts learning-by-teaching** | Kobayashi (2024): meta-analysis of 39 studies. Teaching after studying vs. studying alone: g = 0.27 [0.15, 0.39]. With **teaching expectancy**: g = 0.48 [0.34, 0.63]; without expectancy: g = −0.02 [−0.14, 0.11]. Teaching vs. merely studying *with* expectancy: g = 0.38 [0.17, 0.60]. | Page 2 tells the learner up front: “Your job: learn this well enough to teach it to someone on page 7.” Page 7 is a three-step teach-back prompt, not a generic “discuss” box. | That one 90-second explanation to a peer produces large gains regardless of quality or audience. |
| 4 | **Confidence + feedback → hypercorrection** | Butterfield & Metcalfe (2006): errors made with high confidence are more likely to be corrected after feedback than low-confidence errors (the hypercorrection effect); the surprise draws attention to the correction. | Each check asks “How sure?” (Not yet / Almost / Got it) **before** the answers are revealed. The back-cover answers include a one-line nudge: missed one you were sure about? That surprise is a cue — explain why the right answer fits. | That adding confidence dots by itself raises scores. The evidence is about feedback following high-confidence errors; we use it to shape feedback timing. |
| 5 | **Attention needs resets** | Bunce, Flens & Neiles (2010): students’ self-reported attention lapses occurred in cycles and became more frequent; lapses were lower in segments immediately after a clicker question or demonstration. | A 10-minute lesson scripted as six short beats (90 s, 2 min, 90 s, 2.5 min, 1 min, 90 s), with a checkpoint or page turn every couple of minutes. The **Lesson Clock** on the site runs the teacher through those beats. | A fixed “attention span of 10 minutes.” Human attention in classrooms is variable; the clock is a pacing aid, not a law. |
| 6 | **Spacing matters** | Cepeda et al. (2006): distributed practice improves retention versus massed practice. Dunlosky et al. (2013) rate distributed practice as high-utility. | The back cover invites a one-week re-test: cover the answers and retry Checks 1 and 2. | That a single reminder guarantees spacing. The re-test only happens if a teacher or learner returns to it. |
| 7 | **Zines are a real participatory medium** | Zine-making has a decades-long tradition in critical and multimodal pedagogy; Levy (2020) documents teachers using zines for authorship, art and activism; Scheper (2023) describes critical zine-making in classrooms. | The lesson is designed as an authored, keepable, pass-on object: cover, “name” line, fold, write, keep. Low ink and one sheet make a class set realistic. | Any quantitative learning claim from zines. The evidence base here is mostly qualitative and small-scale. |

## 2. Mapping: each zine page to a learning job and a source

| Zine page | What is printed | Learning job | Informed by |
|---|---|---|---|
| 1 | Cover: title, “By the end, you can…”, name line, “No Wi-Fi needed” badge | Set the goal; make it a personal object | Goal setting / value; zine tradition |
| 2 | Hook question + lines + “Your job: learn this well enough to teach someone on page 7.” | Activate prior knowledge; install **teaching expectancy** before reading | Generation/prior knowledge; Kobayashi (2024) |
| 3 | Read: first short chunk + “underline one clue” tip | First encoding, fixed page, no scroll | Clinton-Lisell & Litzinger (2026); Mayer’s segmenting principle |
| 4 | Check 1 + lines + “How sure?” + **no answers yet** | First retrieval attempt + confidence judgment | Agarwal et al. (2021); Butterfield & Metcalfe (2006) |
| 5 | Read more: second short chunk | Second segment after a reset; completes the idea | Bunce et al. (2010) |
| 6 | Check 2 + lines + “How sure?” | Second retrieval across the whole idea | Adesope et al. (2017); Dunlosky et al. (2013) |
| 7 | Teach it back: say it in your own words, ask one question, write what they still wonder | Generative explanation; peer interaction | Kobayashi (2024); Fiorella & Mayer (2013) |
| 8 | Back cover: answers **upside down**, hypercorrection note, one-week re-test | Deliberate answer reveal; surprise as a cue; spacing | Butterfield & Metcalfe (2006); Cepeda et al. (2006) |
| Run script (web) | Six-beat, 10-minute Lesson Clock + teacher moves | Orchestrate pacing and checkpoints without a learner device | Bunce et al. (2010) |
| Lesson checkup (web) | Plain-language metrics and tips on the teacher’s text | Lower the chance of a confusing or lopsided lesson | Readability research; transparent heuristics (see §4) |

The **reading order** of the folded zine is pages 1 → 8. The **lesson order** used by the run
script is 2 → 3 → 4 → 5 → 6 → **8 → 7**: learners check their answers (and confidence) *before*
they teach, so no one rehearses a misconception on page 7. The Lesson Clock spells this out for
the teacher.

## 3. What we deliberately did not do

- **No “screen bad, paper good” story.** The 2026 meta-analysis itself finds little difference
  when scrolling isn’t needed; print is a deliberate fit to the use case, not a moral claim.
- **No AI in the learner’s moment.** The app has no runtime model. AI helped build PaperBack;
  learners meet paper. This keeps the learner’s working memory free of chat windows, logins, and
  data trails, and side-steps the unsolved question of how a tutor’s answers affect learner
  thinking.
- **No learning-styles framework.** No “visual learners” claims. Design follows materials that
  help all learners: plain language, high-contrast Atkinson Hyperlegible type, retrieval, spacing.
- **No gamification.** No streaks, points, or leaderboards. The zine’s reward is a finished
  object and someone to teach.
- **No unsupported outcome claims.** No “improves test scores by X.” The next step is an actual
  trial (§5).
- **No false accessibility claims.** Paper is not screen-reader-first. We keep a digital
  reading-order view and say so plainly.

## 4. The Lesson Checkup: exact heuristics

The checkup is a **copy editor for lesson design**, computed locally in plain JavaScript. It is
not a grade, not a model, and not a substitute for a teacher’s judgment. Numbers shown in the UI
come from these rules:

| Tile | Rule | Thresholds / labels |
|---|---|---|
| **Pace** | Word count of the lesson text; reading time at 150 words/min. | Sweet spot 80–160 words (the capacity of the sheet). Under 80: “room for one more example or detail.” Over 160: “trim, or expect the sheet to shrink the type.” |
| **Readability** | Flesch–Kincaid grade level: `0.39 × (words/sentences) + 11.8 × (syllables/words) − 15.59`, with a common syllable-counting heuristic (vowel groups, silent final *e*, etc.). Only computed when letters are ≥60% Latin A–Z so it doesn’t pretend to score other scripts. | Grade ≤ 8: “plain.” 8–10: “a little dense.” > 10: “dense — shorter sentences and plainer words help.” |
| **Balance** | Words in Read vs. words in Read more (using the same split as the print sheet). | Ratio ≤ 1.6: “even.” Ratio > 1.6: “uneven — move a sentence.” |
| **Checks** | Both question/answer pairs filled. If a question is an auto-style cloze (contains `_____`), the answer should appear in that chunk’s text. | “2 / 2 ready · answers found in the text” or a named missing/unsupported check. Custom questions are treated as “you’re the judge.” |
| **Notes** | Any sentence longer than 24 words (quotes the first words of the longest one); plus the rules above. | Shown as terse editor notes; positive state when there’s nothing to fix. |

Limits: these heuristics can misread nominalized text, non-English prose, proper nouns, and
dialogue. Syllable counting and readability formulas are only rough proxies. The checkup never
blocks printing.

## 5. What we would measure next

A small, honest, pre-registered classroom evaluation — three sessions in one class, not a
claim-ready trial:

1. **Immediate retrieval:** Check 1 and Check 2 after reading (out of 2), by condition
   (PaperBack zine vs. a plain single-paragraph worksheet with the same text).
2. **Delayed retrieval:** the same two questions plus one new transfer question after 7 days
   (the back-cover re-test gives PaperBack a built-in prompt).
3. **Teach-back quality:** a 3-point rubric on the learner’s written/spoken explanation (names the
   key idea, gives a reason, answers a partner’s question), double-coded on a sample.
4. **Confidence calibration:** compare “How sure?” ratings with correctness (hypercorrection
   analysis for high-confidence errors).
5. **Time and feasibility:** teacher time to print/fold a class set, lesson time, ink/page cost,
   and the Lesson Clock’s fidelity to the six beats.
6. **Equity check:** who had a device-free night at home before the lesson, and whether the
   PaperBack condition removes access failures.

What would make us question the design: no delayed-recall advantage over the worksheet, learners
skipping the confidence step, or teach-back time squeezing out the checks. What we will not do:
use a single small study to claim PaperBack “works.”

## 6. References

*Checked 20 December 2026.*

1. Clinton-Lisell, V., & Litzinger, C. (2026). Decoding digital reading: a network meta-analysis
   of comprehension across devices. *Education and Information Technologies, 31*, 1611–1643.
   <https://doi.org/10.1007/s10639-025-13843-8>
2. Agarwal, P. K., Nunes, L. D., & Blunt, J. R. (2021). Retrieval practice consistently benefits
   student learning: a systematic review of applied research in schools and classrooms.
   *Educational Psychology Review, 33*, 1409–1453. <https://doi.org/10.1007/s10648-021-09595-9>
3. Adesope, O. O., Trevisan, D. A., & Sundararajan, N. (2017). Rethinking the use of tests: a
   meta-analysis of practice testing. *Review of Educational Research, 87*(3), 659–701.
   <https://doi.org/10.3102/0034654316689306>
4. Kobayashi, K. (2024). Interactive learning effects of preparing to teach and teaching: a
   meta-analytic approach. *Educational Psychology Review, 36*, 26.
   <https://doi.org/10.1007/s10648-024-09871-4>
5. Fiorella, L., & Mayer, R. E. (2013). The relative benefits of learning by teaching and
   teaching expectancy. *Contemporary Educational Psychology, 38*(4), 281–288.
   <https://doi.org/10.1016/j.cedpsych.2013.06.001>
6. Butterfield, B., & Metcalfe, J. (2006). The correction of errors committed with high confidence.
   *Metacognition and Learning, 1*, 69–84. <https://doi.org/10.1007/s11409-006-6894-z>
7. Bunce, D. M., Flens, E. A., & Neiles, K. Y. (2010). How long can students pay attention in
   class? A study of student attention decline using clickers. *Journal of Chemical Education,
   87*(12), 1438–1443. <https://doi.org/10.1021/ed100409p>
8. Karpicke, J. D., Butler, A. C., & Roediger, H. L. (2009). Metacognitive strategies in student
   learning: do students practise retrieval when they study on their own? *Memory, 17*(4),
   471–479. <https://doi.org/10.1080/09658210802647009>
9. Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013).
   Improving students’ learning with effective learning techniques: promising directions from
   cognitive and educational psychology. *Psychological Science in the Public Interest, 14*(1),
   4–58. <https://doi.org/10.1177/1529100612453266>
10. Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice
    in verbal recall tasks: a review and quantitative synthesis. *Psychological Bulletin, 132*(3),
    354–380. <https://doi.org/10.1037/0033-2909.132.3.354>
11. Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don’t throw away your printed
    books: a meta-analysis on the effects of reading media on reading comprehension.
    *Educational Research Review, 25*, 23–38. <https://doi.org/10.1016/j.edurev.2018.09.003>
12. Slamecka, N. J., & Graf, P. (1978). The generation effect: delineation of a phenomenon.
    *Journal of Experimental Psychology: Human Learning and Memory, 4*(6), 592–604.
13. Levy, R. (2020). *Zines in the classroom: A phenomenographic study of teachers’ experiences*
    [Doctoral dissertation, Florida International University].
    <https://digitalcommons.fiu.edu/etd/4485>
14. Scheper, E. (2023). Critical zine-making in the classroom. *Radical Teacher, 126*.
    <https://radicalteacher.library.pitt.edu/ojs/radicalteacher/article/view/963>
