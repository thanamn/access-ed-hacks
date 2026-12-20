/* PaperBack — Lesson Clock: a local, silent 10-minute run sheet.
   No dependencies, no network, no storage; the zine works without it. */
(() => {
  'use strict';

  const phases = [
    { name: 'Think first', page: 'Page 2', seconds: 90, move: 'Read the hook aloud. Learners jot a guess — no peeking at page 3 yet.' },
    { name: 'Read', page: 'Page 3', seconds: 120, move: 'Silent reading. Underline one clue you could use on the next page.' },
    { name: 'Check 1', page: 'Page 4', seconds: 90, move: 'Answer from memory, then circle how sure you are. Still no flipping.' },
    { name: 'Read more + Check 2', page: 'Pages 5–6', seconds: 150, move: 'Read the second chunk, answer Check 2, and circle your confidence.' },
    { name: 'Turn & check', page: 'Page 8', seconds: 60, move: 'Turn the zine around. Check both answers and notice what surprised you.' },
    { name: 'Teach it back', page: 'Page 7', seconds: 90, move: 'Pairs: explain it in your own words, ask one question each, then swap.' }
  ];
  const TOTAL = phases.reduce((sum, p) => sum + p.seconds, 0);

  const $ = (id) => document.getElementById(id);
  const el = {
    card: $('clock-card'),
    total: $('clock-total'),
    phase: $('clock-phase'),
    time: $('clock-time'),
    progress: $('clock-progress'),
    remaining: $('clock-remaining'),
    page: $('clock-page'),
    move: $('clock-move'),
    toggle: $('clock-toggle'),
    next: $('clock-next'),
    reset: $('clock-reset'),
    upnext: $('clock-upnext'),
    live: $('clock-live'),
    steps: Array.from(document.querySelectorAll('#run-steps .run-step'))
  };
  if (!el.card || !el.toggle || !el.steps.length) return;

  let index = 0;
  let remaining = phases[0].seconds;
  let status = 'idle'; // idle | running | paused | done
  let lastTick = 0;

  function fmt(seconds) {
    const s = Math.max(0, Math.ceil(seconds - 1e-6));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function futureSum(fromIndex) {
    let sum = 0;
    for (let i = fromIndex + 1; i < phases.length; i++) sum += phases[i].seconds;
    return sum;
  }

  function totalLeft() {
    if (status === 'done') return 0;
    return Math.max(0, remaining) + futureSum(index);
  }

  function currentBeat() {
    return `Beat ${index + 1}: ${phases[index].name}, ${fmt(remaining)}.`;
  }

  function sync(announcement) {
    if (!el.time) return;
    const done = status === 'done';
    const left = totalLeft();
    const phase = phases[index];
    el.total.textContent = fmt(TOTAL);
    el.card.dataset.state = status;
    el.card.classList.toggle('is-running', status === 'running');
    el.card.classList.toggle('is-done', done);
    el.phase.textContent = done ? 'Lesson complete · 6 of 6' : `Beat ${index + 1} of ${phases.length} · ${phase.name}`;
    el.time.textContent = done ? '00:00' : fmt(remaining);
    el.remaining.textContent = `${fmt(left)} left in the lesson`;
    el.page.textContent = done ? 'Exit ticket' : phase.page;
    el.move.textContent = done
      ? 'Ask everyone to write one question they still have on the board or on a slip.'
      : phase.move;
    el.progress.style.width = `${Math.min(100, ((TOTAL - left) / TOTAL) * 100)}%`;
    if (done) {
      el.upnext.textContent = 'Lesson complete — collect the exit tickets.';
    } else if (index < phases.length - 1) {
      const up = phases[index + 1];
      el.upnext.textContent = `Up next: ${up.name} · ${fmt(up.seconds)} · ${up.page}`;
    } else {
      el.upnext.textContent = 'Last beat — finish with one question each learner still has.';
    }
    el.toggle.textContent = status === 'idle' ? 'Start 10-minute run'
      : status === 'running' ? 'Pause'
      : status === 'paused' ? 'Resume'
      : 'Run it again';
    el.next.disabled = done;

    el.steps.forEach((li, i) => {
      const isCurrent = !done && i === index;
      li.classList.toggle('is-current', isCurrent);
      li.classList.toggle('is-done', done || i < index);
      li.classList.toggle('is-upcoming', !done && i > index);
      if (isCurrent) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });

    if (announcement && el.live) el.live.textContent = announcement;
  }

  function resetState() {
    index = 0;
    remaining = phases[0].seconds;
    status = 'idle';
    lastTick = 0;
  }

  function start() {
    if (status === 'done') resetState();
    status = 'running';
    lastTick = performance.now();
    sync(`Timer running. ${currentBeat()}`);
  }

  function pause() {
    status = 'paused';
    sync('Timer paused.');
  }

  function toggle() {
    if (status === 'running') pause();
    else start();
  }

  function finish() {
    remaining = 0;
    status = 'done';
    sync('Lesson complete. Collect one question each learner still has.');
  }

  function nextBeat() {
    if (status === 'done') return;
    if (index >= phases.length - 1) { finish(); return; }
    index++;
    remaining = phases[index].seconds;
    if (status === 'running') lastTick = performance.now();
    sync(currentBeat());
  }

  function reset() {
    resetState();
    sync('Timer reset to the first beat.');
  }

  function tick(now) {
    if (status !== 'running') return;
    let delta = (now - lastTick) / 1000;
    lastTick = now;
    if (!(delta > 0)) return;
    if (delta > 30) delta = 30; // a sleeping laptop shouldn't skip the lesson
    let carry = delta;
    let phaseChanged = false;
    let finished = false;
    let guard = 0;
    while (carry > 0 && guard++ < 12) {
      if (carry < remaining) {
        remaining -= carry;
        carry = 0;
      } else {
        carry -= remaining;
        remaining = 0;
        if (index < phases.length - 1) {
          index++;
          remaining = phases[index].seconds;
          phaseChanged = true;
          if (carry <= 1e-9) { carry = 0; break; }
        } else {
          finished = true;
          break;
        }
      }
    }
    if (finished) {
      finish();
      return;
    }
    sync(phaseChanged ? currentBeat() : undefined);
  }

  el.toggle.addEventListener('click', toggle);
  el.next.addEventListener('click', nextBeat);
  el.reset.addEventListener('click', reset);
  el.card.addEventListener('keydown', (e) => {
    // Keep Space/Enter on the buttons native; nothing global to hijack.
    if (e.key === 'Escape' && status === 'running') {
      e.preventDefault();
      pause();
    }
  });
  window.setInterval(() => tick(performance.now()), 200);

  resetState();
  sync();
})();
