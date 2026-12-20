/* PaperBack — maker logic. No dependencies, no network, no runtime AI. */
(() => {
  'use strict';

  const STORAGE_KEY = 'paperback-zine-v1';

  const SAMPLES = Object.freeze({
    share: Object.freeze({
      title: 'Check Before You Share',
      promise: 'test a surprising claim in three quick steps',
      hook: 'A message says: “School is closed on Friday!” What would you check before you share it?',
      text: 'A surprising headline is built to make you feel something before you think. So first, slow down. Ask who made it: a real report has a name, a date, and a source you can find. If you cannot tell who made it, that is a clue to stop.\n\nNext, look for the same fact in two other places. If a story is true, other people can report it too. If a claim appears in one anonymous post only, do not share it yet. Tell the person who sent it what you found. Check before you share.',
      q1: 'What three clues help you check who made a post?',
      a1: 'A name, a date, and a source you can find.',
      q2: 'You find a claim in one anonymous post only. What should you do next?',
      a2: 'Wait. Look for two other trusted sources before sharing.',
      maker: ''
    }),
    water: Object.freeze({
      title: 'The Water Cycle',
      promise: 'trace one drop of water from the sea to the sky and back',
      hook: 'Where does rain come from? Take a guess before you read.',
      text: 'Water on Earth is always moving, and it never runs out. The sun heats oceans, lakes and even puddles. Some of that water turns into vapor and rises into the air. Warm air lifts the invisible gas high into the sky, where it spreads out.\n\nHigh in the sky, the air is cold, so the vapor cools and gathers into tiny droplets. Together, they make clouds. When the droplets grow too heavy, they fall as rain or snow. The water runs back to rivers and the sea, and the cycle starts again.',
      q1: 'The sun heats oceans, lakes and puddles, and some water turns into _____.',
      a1: 'vapor',
      q2: 'What makes the vapor cool and gather into tiny droplets high in the sky?',
      a2: 'Cold air high in the sky.',
      maker: ''
    }),
    growth: Object.freeze({
      title: 'Fixed or Growth Mindset',
      promise: 'spot a fixed mindset and turn it into a growth mindset',
      hook: 'When a subject feels hard, which voice do you hear: “I can’t do this,” or “I can’t do this yet”?',
      text: 'Psychologist Carol Dweck described two ways people think about ability. A fixed mindset treats talent as a fixed amount: if a task feels hard, you might say, “I’m not good at this,” and stop.\n\nA growth mindset treats ability as something that grows with practice, feedback and better strategies. When work feels hard, you ask what you haven’t learned yet and what to try next. The effort is the path, not a sign you can’t do it. Mistakes become information, not a verdict.',
      q1: 'A fixed mindset treats talent as a fixed _____.',
      a1: 'amount',
      q2: 'In a growth mindset, what do you ask when work feels hard?',
      a2: 'What haven’t I learned yet, and what can I try next?',
      maker: ''
    })
  });
  const SAMPLE_KEYS = Object.keys(SAMPLES);
  const DEFAULT_SAMPLE = 'share';

  const EMPTY = Object.freeze({
    title: '', promise: '', hook: '', text: '',
    q1: '', a1: '', q2: '', a2: '', maker: ''
  });

  const FIELDS = ['title', 'promise', 'text', 'q1', 'a1', 'q2', 'a2', 'hook', 'maker'];
  const FIELD_IDS = {
    title: 'in-title',
    promise: 'in-promise',
    text: 'in-text',
    q1: 'in-q1',
    a1: 'in-a1',
    q2: 'in-q2',
    a2: 'in-a2',
    hook: 'in-hook',
    maker: 'in-maker'
  };

  const SHEET_ORDER = [5, 4, 3, 2, 6, 7, 8, 1];
  const MAX_FIT_PT = 11.5;
  const MIN_FIT_PT = 8.0;
  const SWEET_MIN = 80;
  const SWEET_MAX = 160;

  const STOPWORDS = new Set((
    'about above across after again against almost along already also although always among another answer around because before being below between could doing during each every first from further have having here herself himself into itself just know learn maybe might more most much must never next only other others ought over same should some still such than that their theirs them themselves then there these they thing things this those through under until very want were what when where which while with within without would your yours yourself actually really right something someone people little called makes make using used need needs find looks look says said tells tell'
  ).split(' '));

  const $ = (id) => document.getElementById(id);

  const els = {
    form: $('lesson-form'),
    inputs: Object.fromEntries(FIELDS.map((f) => [f, $(FIELD_IDS[f])])),
    wordCount: $('word-count'),
    fitStatus: $('fit-status'),
    sheet: $('sheet'),
    sheetHolder: $('sheet-holder'),
    sheetViewport: $('sheet-viewport'),
    printSheet: $('print-sheet'),
    printRoot: $('print-root'),
    reader: $('reader'),
    panelSheet: $('panel-sheet'),
    panelReader: $('panel-reader'),
    tabSheet: $('tab-sheet'),
    tabReader: $('tab-reader'),
    tabList: document.querySelector('.tab-list'),
    btnSample: $('btn-sample'),
    btnBlank: $('btn-blank'),
    btnRedraft: $('btn-redraft'),
    btnPrint: $('btn-print'),
    sizeA4: $('size-a4'),
    sizeLetter: $('size-letter'),
    toggleGuides: $('toggle-guides'),
    pageRule: $('page-rule'),
    sampleChips: Array.from(document.querySelectorAll('.sample-chip'))
  };

  let state = { ...SAMPLES[DEFAULT_SAMPLE], size: 'a4', guides: true };
  let autoQ = false;
  let renderTimer = 0;
  let saveTimer = 0;

  /* ---------- storage ---------- */

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data || typeof data.text !== 'string') return;
      for (const f of FIELDS) {
        if (typeof data[f] === 'string') state[f] = data[f];
      }
      state.size = data.size === 'letter' ? 'letter' : 'a4';
      state.guides = data.guides !== false;
      autoQ = Boolean(data.autoQ);
    } catch (_) { /* private mode or broken storage: keep sample */ }
  }

  function saveNow() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, autoQ }));
    } catch (_) { /* ignore */ }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 300);
  }

  /* ---------- text helpers ---------- */

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  function paragraphs(text) {
    return String(text).split(/\n+/).map((s) => s.trim()).filter(Boolean)
      .map((p) => `<p>${esc(p)}</p>`).join('');
  }

  function placeholder(text) {
    return `<span class="placeholder">${esc(text)}</span>`;
  }

  function countWords(text) {
    const clean = String(text || '').trim();
    return clean ? clean.split(/\s+/).length : 0;
  }

  function updateWordCount() {
    const n = countWords(state.text);
    const sweet = n >= SWEET_MIN && n <= SWEET_MAX;
    els.wordCount.textContent = n === 0
      ? '0 words'
      : `${n} word${n === 1 ? '' : 's'}${sweet ? ' · sweet spot' : n > SWEET_MAX ? ' · trim to fit' : ''}`;
    els.wordCount.classList.toggle('is-good', sweet);
    els.wordCount.classList.toggle('is-over', n > SWEET_MAX);
  }

  function autosizeOne(el, min, max) {
    if (!el) return;
    el.style.height = 'auto';
    const next = Math.min(Math.max(el.scrollHeight + 2, min), max);
    el.style.height = `${next}px`;
  }

  function autosizeTextarea() {
    autosizeOne(els.inputs.text, 190, 460);
    for (const f of ['q1', 'a1', 'q2', 'a2']) autosizeOne(els.inputs[f], 42, 120);
  }

  /* ---------- lesson checkup: plain rules, not a model ---------- */

  const ck = {
    verdict: $('checkup-verdict'),
    words: $('check-words'),
    paceUnit: $('check-pace-unit'),
    paceBar: $('check-pace-bar'),
    paceNote: $('check-pace-note'),
    grade: $('check-grade'),
    gradeLabel: $('check-grade-label'),
    gradeBar: $('check-grade-bar'),
    gradeNote: $('check-grade-note'),
    balanceValue: $('check-balance-value'),
    balanceA: $('check-balance-a'),
    balanceB: $('check-balance-b'),
    balanceNote: $('check-balance-note'),
    coverageValue: $('check-coverage-value'),
    coverageBar: $('check-coverage-bar'),
    coverageNote: $('check-coverage-note'),
    tips: $('check-tips'),
    cards: {
      pace: $('check-pace'),
      readability: $('check-readability'),
      balance: $('check-balance'),
      coverage: $('check-coverage')
    }
  };

  function countSyllables(word) {
    let w = String(word).toLowerCase().replace(/[^a-z]/g, '');
    if (!w) return 0;
    if (w.length <= 3) return 1;
    w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
    const groups = w.match(/[aeiouy]{1,2}/g);
    return groups ? groups.length : 1;
  }

  function sentenceList(text) {
    return (String(text).match(/[^.!?]+[.!?]+(?:["')\]]+)?|[^.!?]+$/g) || [])
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((s) => /[A-Za-z]/.test(s));
  }

  function normForMatch(text) {
    return String(text).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function answerInChunk(answer, chunk) {
    const a = normForMatch(answer);
    const c = normForMatch(chunk);
    if (!a || !c) return false;
    const chunkWords = new Set(c.split(' '));
    const all = a.split(' ').filter((t) => t.length > 1 || /\d/.test(t));
    const content = all.filter((t) => !STOPWORDS.has(t));
    const tokens = content.length ? content : all;
    return tokens.length > 0 && tokens.every((t) => chunkWords.has(t));
  }

  function setCardState(card, stateName) {
    if (!card) return;
    card.classList.remove('is-good', 'is-tip', 'is-warn', 'is-off');
    card.classList.add(stateName);
  }

  function updateCheckup() {
    if (!ck.verdict) return;
    const text = String(state.text || '');
    const n = countWords(text);
    const checksInput = [state.q1, state.a1, state.q2, state.a2].map((v) => String(v || '').trim());
    const anyChecks = checksInput.some(Boolean);

    // Completely empty: a calm placeholder rather than a wall of warnings.
    if (!n && !anyChecks) {
      ck.words.textContent = '—';
      ck.paceUnit.textContent = 'words';
      ck.paceBar.style.width = '0%';
      ck.paceNote.textContent = 'Paste a lesson to see its pace.';
      setCardState(ck.cards.pace, 'is-off');
      ck.grade.textContent = '—';
      ck.gradeLabel.textContent = 'plain-language check';
      ck.gradeNote.textContent = 'Flesch–Kincaid estimate for English prose.';
      ck.gradeBar.style.width = '0%';
      setCardState(ck.cards.readability, 'is-off');
      ck.balanceValue.textContent = '— / —';
      ck.balanceA.style.flexGrow = '1';
      ck.balanceB.style.flexGrow = '1';
      ck.balanceNote.textContent = 'Read and Read more will split here.';
      setCardState(ck.cards.balance, 'is-off');
      ck.coverageValue.textContent = '0 / 2';
      ck.coverageBar.style.width = '0%';
      ck.coverageNote.textContent = 'Draft two checks — or paste a lesson and let PaperBack draft them.';
      setCardState(ck.cards.coverage, 'is-off');
      ck.verdict.textContent = 'Paste a lesson to see its checkup.';
      ck.verdict.classList.remove('is-good', 'is-tip', 'is-warn');
      ck.verdict.classList.add('is-off');
      ck.tips.innerHTML = '<li class="tip-item tip-off"><span class="tip-label">Waiting</span>The checkup looks at pace, readability, chunk balance and check coverage.</li>';
      return;
    }

    const tips = [];
    let warnCount = 0;
    let tuneCount = 0;
    const addTip = (type, msg) => {
      tips.push({ type, msg });
      if (type === 'warn') warnCount++;
      else if (type === 'tip') tuneCount++;
    };

    /* Pace */
    const sec = Math.max(5, Math.round((n / 150 * 60) / 5) * 5);
    ck.words.textContent = n ? String(n) : '—';
    ck.paceUnit.textContent = n ? `words · ≈ ${sec} sec read` : 'words';
    ck.paceBar.style.width = `${n ? Math.min(100, (n / 200) * 100) : 0}%`;
    if (!n) {
      ck.paceNote.textContent = 'Paste a lesson to see its pace.';
      setCardState(ck.cards.pace, 'is-off');
    } else if (n < SWEET_MIN) {
      ck.paceNote.textContent = 'Short and light — room for one more example or detail.';
      setCardState(ck.cards.pace, 'is-tip');
      addTip('tip', `Room to say more: ${n} words. Aim for 80–160 so the zine feels complete.`);
    } else if (n <= SWEET_MAX) {
      ck.paceNote.textContent = 'In the sweet spot (80–160 words) for one sheet.';
      setCardState(ck.cards.pace, 'is-good');
    } else {
      ck.paceNote.textContent = 'Over the 160-word sweet spot — trim, or the sheet shrinks the type.';
      setCardState(ck.cards.pace, 'is-warn');
      addTip('warn', `Long for one sheet: ${n} words. Trim toward 160 or the sheet will shrink to fit.`);
    }

    /* Readability (Flesch–Kincaid, English only) */
    const letters = text.match(/\p{L}/gu) || [];
    const latin = text.match(/[A-Za-z]/g) || [];
    const latinShare = letters.length ? latin.length / letters.length : 0;
    const sentences = sentenceList(text);
    let grade = null;
    if (n >= 12 && sentences.length && latinShare >= 0.6) {
      const words = text.match(/[A-Za-z][A-Za-z'’-]*/g) || [];
      const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
      if (words.length) {
        grade = Math.max(0, 0.39 * (words.length / sentences.length) + 11.8 * (syllables / words.length) - 15.59);
      }
    }
    if (grade === null) {
      ck.grade.textContent = '—';
      ck.gradeBar.style.width = '0%';
      setCardState(ck.cards.readability, 'is-off');
      if (n >= 12 && latinShare < 0.6) {
        ck.gradeLabel.textContent = 'not scored';
        ck.gradeNote.textContent = 'English-tuned check — not scored for this script.';
      } else {
        ck.gradeLabel.textContent = 'needs more text';
        ck.gradeNote.textContent = 'Add a full lesson to estimate reading level.';
      }
    } else {
      ck.grade.textContent = grade > 16 ? 'Grade 16+' : `Grade ${grade.toFixed(1)}`;
      ck.gradeBar.style.width = `${Math.min(100, Math.max(6, (grade / 14) * 100))}%`;
      if (grade <= 8) {
        ck.gradeLabel.textContent = 'plain language';
        ck.gradeNote.textContent = 'Flesch–Kincaid estimate — at or below the grade-8 plain-language target.';
        setCardState(ck.cards.readability, 'is-good');
      } else {
        ck.gradeLabel.textContent = grade <= 10 ? 'a little dense' : 'dense — simplify';
        ck.gradeNote.textContent = 'Flesch–Kincaid estimate — shorter sentences and plainer words bring it down.';
        setCardState(ck.cards.readability, 'is-tip');
        const level = grade > 16 ? 'above Grade 16' : `about Grade ${grade.toFixed(1)}`;
        addTip('tip', `Reading level is ${level}. Shorter sentences and plainer words bring it down.`);
      }
    }

    if (sentences.length) {
      const longest = sentences
        .map((s) => ({ text: s, count: (s.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length }))
        .sort((a, b) => b.count - a.count)[0];
      if (longest && longest.count > 24) {
        const quote = `${longest.text.split(/\s+/).slice(0, 7).join(' ')}…`;
        addTip('tip', `The longest sentence has ${longest.count} words — try splitting it: “${quote}”`);
      }
    }

    /* Chunk balance */
    const { learn1, learn2 } = splitLesson(text);
    const w1 = countWords(learn1);
    const w2 = countWords(learn2);
    ck.balanceValue.textContent = n ? `${w1} / ${w2}` : '— / —';
    ck.balanceA.style.flexGrow = String(n ? Math.max(0.35, w1) : 1);
    ck.balanceB.style.flexGrow = String(n ? Math.max(0.35, w2) : 1);
    if (!n) {
      ck.balanceNote.textContent = 'Read and Read more will split here.';
      setCardState(ck.cards.balance, 'is-off');
    } else if (!w1 || !w2) {
      ck.balanceNote.textContent = 'One read is empty — add a second sentence or paragraph.';
      setCardState(ck.cards.balance, 'is-tip');
      addTip('tip', 'Only one reading chunk so far. Add a second sentence or paragraph for “Read more”.');
    } else if (Math.max(w1, w2) / Math.min(w1, w2) > 1.6) {
      ck.balanceNote.textContent = 'Uneven — move a sentence from the longer read.';
      setCardState(ck.cards.balance, 'is-tip');
      addTip('tip', `Chunks are uneven (${w1} vs ${w2} words). Move a sentence to even them out.`);
    } else {
      ck.balanceNote.textContent = 'Read and Read more are about even.';
      setCardState(ck.cards.balance, 'is-good');
    }

    /* Checks: both drafted, and cloze answers found in the text */
    const checks = [
      { q: checksInput[0], a: checksInput[1], chunk: learn1, read: 'Read', n: 1 },
      { q: checksInput[2], a: checksInput[3], chunk: learn2, read: 'Read more', n: 2 }
    ];
    let ready = 0;
    let clozeTotal = 0;
    let clozeOk = 0;
    const missing = [];
    const badCloze = [];
    for (const c of checks) {
      const complete = Boolean(c.q && c.a);
      if (complete) ready++;
      if (!complete) {
        const what = !c.q && !c.a ? 'a question and an answer' : !c.q ? 'a question' : 'an answer';
        missing.push(`Check ${c.n} needs ${what}.`);
      } else if (/_{3,}/.test(c.q)) {
        clozeTotal++;
        if (answerInChunk(c.a, c.chunk)) clozeOk++;
        else badCloze.push(`The answer to Check ${c.n} (“${c.a}”) isn’t in ${c.read} word-for-word — fix the blank or the answer.`);
      }
    }
    ck.coverageValue.textContent = `${ready} / 2`;
    ck.coverageBar.style.width = `${(ready / 2) * 100}%`;
    if (ready < 2) {
      ck.coverageNote.textContent = `${ready} of 2 checks ready — finish the other.`;
      setCardState(ck.cards.coverage, 'is-warn');
      missing.forEach((m) => addTip('warn', m));
    } else if (!clozeTotal) {
      ck.coverageNote.textContent = 'Both checks are written. Custom questions aren’t auto-checked.';
      setCardState(ck.cards.coverage, 'is-good');
    } else if (!badCloze.length) {
      ck.coverageNote.textContent = clozeOk === 2
        ? 'Cloze answers were found word-for-word in their reading.'
        : 'The cloze answer was found in its reading.';
      setCardState(ck.cards.coverage, 'is-good');
    } else {
      ck.coverageNote.textContent = 'A cloze answer isn’t in the text — see the note below.';
      setCardState(ck.cards.coverage, 'is-warn');
      badCloze.forEach((m) => addTip('warn', m));
    }

    tips.sort((a, b) => (a.type === 'warn' ? 0 : 1) - (b.type === 'warn' ? 0 : 1));
    if (!tips.length) {
      ck.tips.innerHTML = '<li class="tip-item tip-good"><span class="tip-label">Clear</span>No notes — this lesson is ready to print.</li>';
    } else {
      ck.tips.innerHTML = tips.slice(0, 5).map((t) => (
        `<li class="tip-item tip-${t.type}"><span class="tip-label">${t.type === 'warn' ? 'Fix' : 'Tune'}</span>${esc(t.msg)}</li>`
      )).join('');
    }

    ck.verdict.classList.remove('is-good', 'is-tip', 'is-warn', 'is-off');
    if (warnCount) {
      ck.verdict.textContent = `${warnCount} fix${warnCount === 1 ? '' : 'es'} before you print.`;
      ck.verdict.classList.add('is-warn');
    } else if (tuneCount) {
      ck.verdict.textContent = `Ready to print — ${tuneCount} optional tune-up${tuneCount === 1 ? '' : 's'}.`;
      ck.verdict.classList.add('is-tip');
    } else {
      ck.verdict.textContent = 'Looks ready to print.';
      ck.verdict.classList.add('is-good');
    }
  }

  function splitLesson(raw) {
    const clean = String(raw || '').replace(/\r\n?/g, '\n').trim();
    if (!clean) return { learn1: '', learn2: '' };

    let paras = clean.split(/\n\s*\n+/).map((p) => p.trim()).filter(Boolean);
    if (paras.length === 1) {
      const lines = clean.split(/\n+/).map((s) => s.trim()).filter(Boolean);
      if (lines.length > 1) paras = lines;
    }

    if (paras.length >= 2) {
      const total = paras.reduce((n, p) => n + p.length, 0);
      let acc = 0;
      let bestIdx = 1;
      let bestDiff = Infinity;
      for (let i = 1; i < paras.length; i++) {
        acc += paras[i - 1].length;
        const diff = Math.abs(acc - (total - acc));
        if (diff < bestDiff) { bestDiff = diff; bestIdx = i; }
      }
      return {
        learn1: paras.slice(0, bestIdx).join('\n\n'),
        learn2: paras.slice(bestIdx).join('\n\n')
      };
    }

    const sentences = clean.match(/[^.!?]+[.!?]+(?:["')\]]+)?|[^.!?]+$/g)
      ?.map((s) => s.trim()).filter(Boolean) || [clean];
    if (sentences.length === 1) return { learn1: clean, learn2: '' };

    const total = sentences.reduce((n, s) => n + s.length, 0);
    let acc = 0;
    let bestIdx = 1;
    let bestDiff = Infinity;
    for (let i = 1; i < sentences.length; i++) {
      acc += sentences[i - 1].length + 1;
      const diff = Math.abs(acc - (total - acc));
      if (diff < bestDiff) { bestDiff = diff; bestIdx = i; }
    }
    return {
      learn1: sentences.slice(0, bestIdx).join(' '),
      learn2: sentences.slice(bestIdx).join(' ')
    };
  }

  function chooseCloze(chunk) {
    const clean = String(chunk || '').replace(/\s+/g, ' ').trim();
    if (!clean) return null;
    const sentences = clean.match(/[^.!?]+[.!?]+(?:["')\]]+)?|[^.!?]+$/g)
      ?.map((s) => s.trim()).filter(Boolean) || [];
    if (!sentences.length) return null;

    const freq = Object.create(null);
    for (const m of clean.matchAll(/[A-Za-z][A-Za-z'’-]*/g)) {
      const w = m[0].toLowerCase();
      freq[w] = (freq[w] || 0) + 1;
    }

    let best = null;
    for (const sentence of sentences) {
      if (sentence.length < 26 || sentence.length > 155) continue;
      const definitional = /\b(is|are|was|were|means|because|helps|when|called|happens|can)\b/i.test(sentence);
      const words = [...sentence.matchAll(/[A-Za-z][A-Za-z'’-]*/g)];
      for (let i = 0; i < words.length; i++) {
        const m = words[i];
        const word = m[0];
        const lower = word.toLowerCase();
        if (word.length < 5 || STOPWORDS.has(lower) || !/^[A-Za-z][A-Za-z'’-]+$/.test(word)) continue;
        let score = word.length + (freq[lower] > 1 ? 2 : 0) + (definitional ? 1 : 0);
        if (i > 0 && /^[A-Z]/.test(word)) score += 4;
        if (i === 0 && /^[A-Z]/.test(word) && !sentence.includes('. ')) score -= 1;
        if (!best || score > best.score) {
          best = { sentence, word, index: m.index, score };
        }
      }
    }
    if (!best) return null;
    return {
      q: best.sentence.slice(0, best.index) + '_____' + best.sentence.slice(best.index + best.word.length),
      a: best.word
    };
  }

  function draftQuestions() {
    const { learn1, learn2 } = splitLesson(state.text);
    if (!state.text.trim()) {
      state.q1 = state.a1 = state.q2 = state.a2 = '';
    } else {
      const c1 = chooseCloze(learn1);
      const c2 = chooseCloze(learn2);
      state.q1 = c1 ? c1.q : '';
      state.a1 = c1 ? c1.a : '';
      state.q2 = c2 ? c2.q : '';
      state.a2 = c2 ? c2.a : '';
    }
    els.inputs.q1.value = state.q1;
    els.inputs.a1.value = state.a1;
    els.inputs.q2.value = state.q2;
    els.inputs.a2.value = state.a2;
    for (const f of ['q1', 'a1', 'q2', 'a2']) autosizeOne(els.inputs[f], 42, 120);
  }

  /* ---------- page content ---------- */

  function getHook() {
    const custom = state.hook.trim();
    if (custom) return custom;
    const title = state.title.trim();
    return title
      ? `Before you read: what do you already know about “${title}”?`
      : 'Before you read: what do you already know about this idea?';
  }

  function getPages() {
    const title = state.title.trim();
    const promise = state.promise.trim();
    const maker = state.maker.trim();
    const hook = getHook();
    const { learn1, learn2 } = splitLesson(state.text);
    const q1 = state.q1.trim();
    const a1 = state.a1.trim();
    const q2 = state.q2.trim();
    const a2 = state.a2.trim();

    const titleHTML = title ? esc(title) : placeholder('Your lesson title');
    const promiseHTML = promise
      ? `<span class="promise-strong">${esc(promise)}</span>`
      : placeholder('explain one big idea in your own words.');
    const body = (text, emptyText) => text
      ? paragraphs(text)
      : `<p>${placeholder(emptyText)}</p>`;
    const qHTML = (q, emptyText) => q ? esc(q) : placeholder(emptyText);
    const aHTML = (a, emptyText) => a ? esc(a) : placeholder(emptyText);

    return [
      {
        n: 1, label: 'Front cover', cls: 'page-cover',
        html: `
          <div class="zfit">
            <p class="p-kicker">A pocket lesson · 1</p>
            <h4 class="cover-title">${titleHTML}</h4>
            <p class="cover-promise">By the end, you can ${promiseHTML}.</p>
            <div class="cover-spacer"></div>
            <span class="cover-badge">No Wi-Fi needed</span>
            <p class="cover-name"><span>Name</span><span class="line"></span></p>
            <p class="cover-credit">${maker ? `Made by ${esc(maker)} · ` : ''}Fold · read · pass it on</p>
            <div class="p-foot"><span>PaperBack</span><span>1 / 8</span></div>
          </div>`
      },
      {
        n: 2, label: 'Think first', cls: 'page-hook',
        html: `
          <div class="zfit">
            <p class="p-kicker">2 · Think first</p>
            <h4 class="p-title">Before you read</h4>
            <p class="p-lead">${esc(hook)}</p>
            <p class="p-mission"><span class="p-mission-label">Your job</span>Learn this well enough to teach it to someone on page 7.</p>
            <div class="write-lines" aria-hidden="true"><span></span><span></span><span></span></div>
            <p class="p-note">Guess first, or talk it over with someone. You can change your mind later.</p>
            <div class="p-foot"><span>Think first</span><span>2 / 8</span></div>
          </div>`
      },
      {
        n: 3, label: 'Read', cls: 'page-read',
        html: `
          <div class="zfit">
            <p class="p-kicker">3 · Read</p>
            <h4 class="p-title">Learn it</h4>
            <div class="p-text">${body(learn1, 'Paste a short lesson in the maker and its first half will appear here.')}</div>
            <p class="p-tip">Tip: underline one clue you can use on the next page.</p>
            <div class="p-foot"><span>Read</span><span>3 / 8</span></div>
          </div>`
      },
      {
        n: 4, label: 'Check 1', cls: 'page-check',
        html: `
          <div class="zfit">
            <p class="p-kicker">4 · Check 1</p>
            <h4 class="p-title">Try it</h4>
            <p class="p-q">${qHTML(q1, 'Your first check question will appear here.')}</p>
            <div class="write-lines" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="p-sure"><span class="p-sure-label">How sure?</span><span class="p-pill">Not yet</span><span class="p-pill">Almost</span><span class="p-pill">Got it</span></div>
            <p class="p-note">Answer from memory — no peeking. Turn the zine around after Check 2 to check both.</p>
            <div class="p-foot"><span>Check 1</span><span>4 / 8</span></div>
          </div>`
      },
      {
        n: 5, label: 'Read more', cls: 'page-read',
        html: `
          <div class="zfit">
            <p class="p-kicker">5 · Read more</p>
            <h4 class="p-title">Add to it</h4>
            <div class="p-text">${body(learn2, 'The second half of your lesson will appear here.')}</div>
            <p class="p-tip">Tip: try saying this part in your own words.</p>
            <div class="p-foot"><span>Read more</span><span>5 / 8</span></div>
          </div>`
      },
      {
        n: 6, label: 'Check 2', cls: 'page-check',
        html: `
          <div class="zfit">
            <p class="p-kicker">6 · Check 2</p>
            <h4 class="p-title">Try it again</h4>
            <p class="p-q">${qHTML(q2, 'Your second check question will appear here.')}</p>
            <div class="write-lines" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="p-sure"><span class="p-sure-label">How sure?</span><span class="p-pill">Not yet</span><span class="p-pill">Almost</span><span class="p-pill">Got it</span></div>
            <p class="p-note">Turn the zine around to check both answers. Notice anything that surprised you.</p>
            <div class="p-foot"><span>Check 2</span><span>6 / 8</span></div>
          </div>`
      },
      {
        n: 7, label: 'Teach it back', cls: 'page-teach',
        html: `
          <div class="zfit">
            <p class="p-kicker">7 · Teach it back</p>
            <h4 class="p-title">Now teach someone</h4>
            <p class="p-lead">Help someone else ${promise ? esc(promise) : placeholder('explain one big idea in your own words')}.</p>
            <ol class="teach-steps">
              <li>Say it in your own words.</li>
              <li>Ask them one question.</li>
              <li>Write what they still wonder about.</li>
            </ol>
            <div class="write-lines" aria-hidden="true"><span></span><span></span><span></span></div>
            <p class="p-note">If you can explain it simply, you own it.</p>
            <div class="p-foot"><span>Teach it back</span><span>7 / 8</span></div>
          </div>`
      },
      {
        n: 8, label: 'Back cover · answers', cls: 'page-back',
        html: `
          <div class="zfit">
            <p class="p-kicker">8 · Back cover</p>
            <p class="p-note">Turn the zine around to read the answers.</p>
            <div class="answers-rot">
              <h4 class="p-title">Answers</h4>
              <p class="answer-label">Check 1</p>
              <p class="answer-text">${aHTML(a1, 'Answer 1 will appear here.')}</p>
              <p class="answer-label">Check 2</p>
              <p class="answer-text">${aHTML(a2, 'Answer 2 will appear here.')}</p>
              <p class="back-line back-line-cue"><strong>Missed one you felt sure about?</strong> That surprise is a cue — ask why the right answer fits.</p>
              <p class="back-line"><strong>One week from now:</strong> cover the answers and try Checks 1 &amp; 2 again.</p>
            </div>
            <p class="p-foot"><span>PaperBack · 1 sheet</span><span>8 / 8</span></div>
          </div>`
      }
    ];
  }

  const GUIDES = `
    <div class="guides" aria-hidden="true">
      <span class="gv gv-1"></span><span class="gv gv-2"></span><span class="gv gv-3"></span>
      <span class="gh"></span>
      <span class="gcut"></span>
      <span class="gcut-label">cut along this line</span>
    </div>`;

  function buildSheetHTML(pages) {
    const byNum = new Map(pages.map((p) => [p.n, p]));
    return SHEET_ORDER.map((n, i) => {
      const p = byNum.get(n);
      return `<div class="zpage ${p.cls}${i < 4 ? ' flip' : ''}" data-page="${n}"><div class="zpage-inner">${p.html}</div></div>`;
    }).join('') + GUIDES;
  }

  function buildReaderHTML(pages) {
    return pages.map((p) => `
      <li class="reader-card">
        <div class="zpage ${p.cls}" data-page="${p.n}"><div class="zpage-inner">${p.html}</div></div>
        <p class="reader-caption"><b>Page ${p.n}</b><span>${esc(p.label)}</span></p>
      </li>`).join('');
  }

  /* ---------- rendering, fitting, scaling ---------- */

  function fitPrintSheet() {
    const fullPages = [];
    const fitted = {};
    for (let n = 1; n <= 8; n++) {
      const zpage = els.printSheet.querySelector(`.zpage[data-page="${n}"]`);
      if (!zpage) continue;
      const zfit = zpage.querySelector('.zfit');
      let size = MAX_FIT_PT;
      let ok = false;
      for (; size >= MIN_FIT_PT - 0.001; size -= 0.25) {
        zpage.style.setProperty('--fit', `${size.toFixed(2)}pt`);
        if (zfit.scrollHeight <= zfit.clientHeight + 1 && zfit.scrollWidth <= zfit.clientWidth + 1) {
          ok = true;
          break;
        }
      }
      if (!ok) {
        fullPages.push(n);
        size = MIN_FIT_PT;
        zpage.style.setProperty('--fit', `${MIN_FIT_PT.toFixed(2)}pt`);
      }
      fitted[n] = size;
    }

    for (let n = 1; n <= 8; n++) {
      const size = fitted[n];
      const pv = els.sheet.querySelector(`.zpage[data-page="${n}"]`);
      const rd = els.reader.querySelector(`.zpage[data-page="${n}"]`);
      if (pv) pv.style.setProperty('--fit', `${size.toFixed(2)}pt`);
      if (rd) rd.style.setProperty('--fit', `${size.toFixed(2)}pt`);
    }
    return fullPages;
  }

  function renderNow() {
    const pages = getPages();
    const sheetHTML = buildSheetHTML(pages);

    els.printSheet.innerHTML = sheetHTML;
    els.sheet.innerHTML = sheetHTML;
    els.reader.innerHTML = buildReaderHTML(pages);

    const isLetter = state.size === 'letter';
    els.printSheet.classList.toggle('size-letter', isLetter);
    els.sheet.classList.toggle('size-letter', isLetter);
    els.reader.style.setProperty('--panel-ratio', isLetter ? '0.6468' : '0.7071');
    els.pageRule.textContent = `@page { size: ${isLetter ? 'Letter' : 'A4'} landscape; margin: 0; }`;

    const noGuides = !state.guides;
    els.printSheet.classList.toggle('no-guides', noGuides);
    els.sheet.classList.toggle('no-guides', noGuides);

    let overflow = fitPrintSheet();
    const status = els.fitStatus;
    status.classList.toggle('is-warn', overflow.length > 0);
    if (overflow.length) {
      // If reading order matters, name the first overloaded page; 1 can only overflow if the title/credit is huge.
      const page = overflow.includes(1) ? 1 : overflow[0];
      const also = overflow.length > 1 ? ' +' + (overflow.length - 1) : '';
      status.textContent = `Page ${page}${also} too full — trim a little`;
    } else {
      status.textContent = 'Fits on one sheet';
    }

    updateWordCount();
    updateCheckup();
    syncSampleChips();
    layoutSheet();
  }

  function getActiveSampleKey() {
    return SAMPLE_KEYS.find((key) => FIELDS.every((f) => String(state[f] || '') === String(SAMPLES[key][f] || ''))) || null;
  }

  function syncSampleChips() {
    const active = getActiveSampleKey();
    for (const chip of els.sampleChips) {
      const on = chip.dataset.sample === active;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', String(on));
    }
  }

  function scheduleRender() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(renderNow, 90);
  }

  function layoutSheet() {
    if (!els.sheet || els.panelSheet.hidden) return;
    const vp = els.sheetViewport;
    const naturalW = els.sheet.offsetWidth;
    const naturalH = els.sheet.offsetHeight;
    if (!naturalW || !naturalH) return;
    const available = Math.max(120, vp.clientWidth - 24 - 10);
    const scale = Math.min(1, available / naturalW);
    els.sheet.style.transform = `scale(${scale})`;
    els.sheetHolder.style.width = `${naturalW * scale}px`;
    els.sheetHolder.style.height = `${naturalH * scale}px`;
  }

  /* ---------- controls ---------- */

  function syncInputs() {
    for (const f of FIELDS) els.inputs[f].value = state[f];
    els.toggleGuides.checked = state.guides;
    els.sizeA4.classList.toggle('is-active', state.size === 'a4');
    els.sizeLetter.classList.toggle('is-active', state.size === 'letter');
    els.sizeA4.setAttribute('aria-pressed', String(state.size === 'a4'));
    els.sizeLetter.setAttribute('aria-pressed', String(state.size === 'letter'));
    updateWordCount();
    autosizeTextarea();
  }

  function loadSample(key) {
    const which = key && SAMPLES[key] ? key : (getActiveSampleKey() || DEFAULT_SAMPLE);
    for (const f of FIELDS) state[f] = SAMPLES[which][f];
    autoQ = false;
    syncInputs();
    renderNow();
    saveNow();
  }

  function startBlank() {
    for (const f of FIELDS) state[f] = EMPTY[f];
    autoQ = true;
    syncInputs();
    renderNow();
    saveNow();
    els.inputs.title.focus();
  }

  function setSize(size) {
    state.size = size === 'letter' ? 'letter' : 'a4';
    els.sizeA4.classList.toggle('is-active', state.size === 'a4');
    els.sizeLetter.classList.toggle('is-active', state.size === 'letter');
    els.sizeA4.setAttribute('aria-pressed', String(state.size === 'a4'));
    els.sizeLetter.setAttribute('aria-pressed', String(state.size === 'letter'));
    renderNow();
    saveNow();
  }

  function selectTab(which) {
    const showReader = which === 'reader';
    els.tabSheet.setAttribute('aria-selected', String(!showReader));
    els.tabReader.setAttribute('aria-selected', String(showReader));
    els.tabSheet.tabIndex = showReader ? -1 : 0;
    els.tabReader.tabIndex = showReader ? 0 : -1;
    els.panelSheet.hidden = showReader;
    els.panelReader.hidden = !showReader;
    if (!showReader) layoutSheet();
  }

  function bindEvents() {
    els.form.addEventListener('submit', (e) => e.preventDefault());

    for (const f of FIELDS) {
      els.inputs[f].addEventListener('input', () => {
        state[f] = els.inputs[f].value;
        if (['q1', 'a1', 'q2', 'a2'].includes(f)) autoQ = false;
        if ((f === 'title' || f === 'text') && autoQ) draftQuestions();
        if (els.inputs[f].tagName === 'TEXTAREA') autosizeTextarea();
        updateWordCount();
        scheduleRender();
        scheduleSave();
      });
    }

    // Checks are single-line in spirit: Enter should not add stray line breaks.
    els.form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target instanceof HTMLTextAreaElement && e.target.classList.contains('auto-field')) {
        e.preventDefault();
      }
    });

    els.btnSample.addEventListener('click', () => loadSample());
    els.btnBlank.addEventListener('click', startBlank);
    for (const chip of els.sampleChips) {
      chip.addEventListener('click', () => loadSample(chip.dataset.sample));
    }
    els.btnRedraft.addEventListener('click', () => {
      autoQ = true;
      draftQuestions();
      renderNow();
      saveNow();
    });

    els.btnPrint.addEventListener('click', () => {
      renderNow();
      window.print();
    });

    els.sizeA4.addEventListener('click', () => setSize('a4'));
    els.sizeLetter.addEventListener('click', () => setSize('letter'));

    els.toggleGuides.addEventListener('change', () => {
      state.guides = els.toggleGuides.checked;
      els.printSheet.classList.toggle('no-guides', !state.guides);
      els.sheet.classList.toggle('no-guides', !state.guides);
      saveNow();
    });

    els.tabSheet.addEventListener('click', () => selectTab('sheet'));
    els.tabReader.addEventListener('click', () => selectTab('reader'));
    els.tabList.addEventListener('keydown', (e) => {
      const tabs = [els.tabSheet, els.tabReader];
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      tabs[next].focus();
      selectTab(next === 0 ? 'sheet' : 'reader');
    });

    if ('ResizeObserver' in window) {
      new ResizeObserver(layoutSheet).observe(els.sheetViewport);
    }
    window.addEventListener('resize', layoutSheet);

    window.addEventListener('beforeprint', () => {
      // The print sheet is always kept in sync during renderNow; ensure latest edits are in.
      renderNow();
    });
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline-after-load is a bonus */ });
    });
  }

  function init() {
    loadSaved();
    syncInputs();
    selectTab('sheet');
    renderNow();
    bindEvents();
    registerSW();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => { autosizeTextarea(); renderNow(); }).catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
