/* AI Frontend Interview Simulator — portfolio demo.
   Question bank + scoring run locally; no network calls, no API key. */
(function () {
  'use strict';

  var STORE_KEY = 'zyd.interviewsim.v1';

  var LEVELS = {
    junior: { label: 'Junior', blurb: 'Fundamentals: React basics, JS core, layout.' },
    mid: { label: 'Mid-level', blurb: 'Trade-offs, hooks, performance, debugging.' },
    senior: { label: 'Senior', blurb: 'Architecture, accessibility, rendering, scale.' }
  };

  var BANK = [
    /* ---------------- junior ---------------- */
    { id: 'j1', level: 'junior', topic: 'React',
      q: 'What is the difference between props and state in React?',
      keys: [
        { label: 'props are passed in from the parent', words: ['prop'] },
        { label: 'props are read-only inside the component', words: ['read-only', 'readonly', 'cannot change', 'immutable', 'not change'] },
        { label: 'state belongs to the component and can change', words: ['state'] },
        { label: 'changing state triggers a re-render', words: ['re-render', 'rerender', 'render again', 'updates the ui', 're render'] }
      ],
      model: 'Props are inputs passed from a parent and must not be changed by the child. State is data a component owns; updating it with setState (or a setter from useState) schedules a re-render of that component and its children.' },

    { id: 'j2', level: 'junior', topic: 'JavaScript',
      q: 'Explain the difference between let, const and var.',
      keys: [
        { label: 'var is function-scoped', words: ['function scope', 'function-scoped', 'function scoped'] },
        { label: 'let and const are block-scoped', words: ['block scope', 'block-scoped', 'block scoped'] },
        { label: 'const cannot be reassigned', words: ['reassign', 'cannot be changed', 'constant', 're-assign'] },
        { label: 'hoisting / temporal dead zone', words: ['hoist', 'temporal dead zone', 'tdz'] }
      ],
      model: 'var is function-scoped and hoisted with an initial value of undefined. let and const are block-scoped and sit in a temporal dead zone until their declaration runs. const prevents reassignment of the binding, but objects it points to can still be mutated.' },

    { id: 'j3', level: 'junior', topic: 'CSS',
      q: 'How do you center an element horizontally and vertically?',
      keys: [
        { label: 'flexbox with justify-content and align-items', words: ['flex', 'justify-content', 'align-items'] },
        { label: 'grid with place-items', words: ['grid', 'place-items', 'place-items: center'] },
        { label: 'margin auto for the horizontal case', words: ['margin: auto', 'margin auto', 'auto margins'] },
        { label: 'mention the parent container', words: ['parent', 'container', 'wrapper'] }
      ],
      model: 'With flexbox on the parent: display:flex; justify-content:center; align-items:center. With grid: display:grid; place-items:center. For horizontal-only centering on a block element, margin-inline:auto works when it has a width.' },

    { id: 'j4', level: 'junior', topic: 'React',
      q: 'What does useEffect do, and what is the dependency array for?',
      keys: [
        { label: 'runs side effects after render', words: ['side effect', 'after render', 'after the render', 'effect'] },
        { label: 'the array controls when it re-runs', words: ['dependency', 'dependencies', 'array'] },
        { label: 'empty array means run once on mount', words: ['once', 'mount', 'empty array', '[]'] },
        { label: 'cleanup function runs before the next run or unmount', words: ['cleanup', 'unmount', 'clean up'] }
      ],
      model: 'useEffect runs side effects after the component renders: fetching data, subscriptions, timers. The dependency array decides when it runs again: no array means every render, [] means once on mount, and [a, b] means whenever a or b changes. Returning a function gives cleanup before the next run and on unmount.' },

    { id: 'j5', level: 'junior', topic: 'JavaScript',
      q: 'What is the difference between == and === in JavaScript?',
      keys: [
        { label: '== compares after type coercion', words: ['coerc', 'type conversion', 'loose'] },
        { label: '=== compares value and type', words: ['strict', 'type', 'same type'] },
        { label: 'recommend === in normal code', words: ['always use', 'prefer', 'recommend', 'best practice'] }
      ],
      model: '== performs type coercion before comparing, so "1" == 1 is true. === is strict: it compares value and type, so "1" === 1 is false. Use === unless you have a specific reason not to.' },

    { id: 'j6', level: 'junior', topic: 'CSS',
      q: 'What is the CSS box model, and what does box-sizing: border-box change?',
      keys: [
        { label: 'content, padding, border, margin', words: ['padding', 'border', 'margin', 'content'] },
        { label: 'border-box includes padding and border in the width', words: ['border-box', 'includes padding', 'inside the width', 'include padding'] },
        { label: 'default is content-box', words: ['content-box', 'default'] }
      ],
      model: 'Every element is a box made of content, padding, border and margin. By default (content-box) width applies to the content only, so padding and border add to the total size. With box-sizing:border-box the declared width includes padding and border, which makes layout math predictable.' },

    /* ---------------- mid ---------------- */
    { id: 'm1', level: 'mid', topic: 'React',
      q: 'When would you reach for useMemo or useCallback, and when is it a mistake?',
      keys: [
        { label: 'expensive calculation or stable reference', words: ['expensive', 'heavy', 'reference', 'identity', 'stable'] },
        { label: 'useful when the value is a dependency of another hook or memo child', words: ['dependency', 'dependencies', 'memoized child', 'react.memo', 'memo'] },
        { label: 'premature memoization adds cost and noise', words: ['premature', 'not needed', 'overhead', 'adds cost', 'unnecessary'] },
        { label: 'the dependency list must be correct', words: ['dependencies', 'dependency array', 'stale'] }
      ],
      model: 'Use useMemo for genuinely expensive derived values and useCallback when a stable function identity matters, for example a dependency of useEffect or a memoized child. Wrapping everything is a mistake: it adds memory and comparison cost and makes code harder to read, and a wrong dependency list creates stale-value bugs.' },

    { id: 'm2', level: 'mid', topic: 'JavaScript',
      q: 'Explain closures with a practical example.',
      keys: [
        { label: 'a function that keeps access to its outer scope', words: ['outer', 'lexical', 'scope', 'enclosing'] },
        { label: 'the variables survive after the outer function returns', words: ['after', 'returns', 'remember', 'persist', 'keep'] },
        { label: 'used for private state or factories', words: ['private', 'factory', 'counter', 'encapsulat', 'module'] }
      ],
      model: 'A closure is a function plus the variables it captured from the scope where it was created. Even after the outer function returns, the inner function keeps those variables alive, which is how you build a counter with private state or a factory that pre-configures a function.' },

    { id: 'm3', level: 'mid', topic: 'React',
      q: 'Why do list keys matter in React, and what goes wrong with array index keys?',
      keys: [
        { label: 'keys give elements a stable identity across renders', words: ['identity', 'stable', 'identify', 'same element'] },
        { label: 'React uses them to match old and new children', words: ['diff', 'reconcil', 'match', 'compare'] },
        { label: 'index keys break on reorder, insert or delete', words: ['reorder', 'insert', 'delet', 'sort', 'index'] },
        { label: 'broken keys cause wrong state or lost focus', words: ['state', 'focus', 'wrong', 'bug'] }
      ],
      model: 'Keys tell React which rendered element is which between renders so it can reuse the right DOM and state. Array indexes are not stable: inserting, deleting or sorting shifts them, so React reuses the wrong component, which shows up as lost input state, wrong checkboxes or focus jumping.' },

    { id: 'm4', level: 'mid', topic: 'CSS',
      q: 'How does CSS specificity work, and how would you resolve a rule that will not apply?',
      keys: [
        { label: 'inline, id, class/attribute, element', words: ['inline', 'id', 'class', 'element', 'tag'] },
        { label: 'later rule wins when specificity ties', words: ['later', 'order', 'source order', 'last'] },
        { label: 'check the cascade, inheritance and layers', words: ['cascade', 'inherit', 'layer', '!important'] },
        { label: 'debug in dev tools rather than adding !important', words: ['devtools', 'dev tools', 'inspect', 'avoid', 'not use'] }
      ],
      model: 'Specificity ranks inline styles above ids, ids above classes and attributes, classes above element selectors; with equal specificity the later rule wins. When a rule seems ignored, inspect it in dev tools to see what actually applied, and check the cascade, inheritance and layers before reaching for !important.' },

    { id: 'm5', level: 'mid', topic: 'JavaScript',
      q: 'Walk me through the event loop: how do microtasks and macrotasks differ?',
      keys: [
        { label: 'call stack runs synchronous code', words: ['call stack', 'stack', 'synchronous', 'sync'] },
        { label: 'promises queue microtasks, timers queue macrotasks', words: ['promise', 'microtask', 'settimeout', 'timer', 'macrotask'] },
        { label: 'microtasks drain before the next macrotask', words: ['before', 'drain', 'first', 'priority'] }
      ],
      model: 'Synchronous code runs on the call stack. When it empties, the loop drains the microtask queue (promise callbacks, queueMicrotask) completely, then takes one macrotask (a timer, an I/O callback, an event), and repeats. That is why a resolved promise callback runs before a setTimeout with zero delay.' },

    { id: 'm6', level: 'mid', topic: 'Performance',
      q: 'A React page feels slow. How do you find out why?',
      keys: [
        { label: 'measure first with the profiler or performance panel', words: ['profil', 'performance', 'measure', 'devtools', 'flame'] },
        { label: 'look for unnecessary re-renders', words: ['re-render', 'rerender', 'render again', 'wasted'] },
        { label: 'check network and bundle size', words: ['network', 'bundle', 'payload', 'size', 'lazy'] },
        { label: 'fix the biggest cost, then re-measure', words: ['measure again', 're-measure', 'verify', 'compare'] }
      ],
      model: 'Start by measuring: React DevTools Profiler for render cost, the browser performance panel for main-thread work, and the network panel for payload and request waterfalls. Then fix the dominant cost — often unnecessary re-renders, oversized bundles or slow API calls — and measure again to confirm the gain.' },

    /* ---------------- senior ---------------- */
    { id: 's1', level: 'senior', topic: 'Architecture',
      q: 'How would you structure state in a large React app?',
      keys: [
        { label: 'separate server state from client state', words: ['server state', 'client state', 'cache', 'query'] },
        { label: 'keep state close to where it is used', words: ['colocat', 'local', 'close', 'as low as'] },
        { label: 'limited, well-named global stores', words: ['global', 'context', 'store', 'boundar'] },
        { label: 'avoid one giant store', words: ['avoid', 'giant', 'single store', 'not one'] }
      ],
      model: 'Split server state (caching, refetching, invalidation — a query library) from UI state, keep state as local as possible, and use a small number of clearly named global stores or context boundaries for genuinely shared concerns like session and theme. The failure mode to avoid is one giant store every component subscribes to.' },

    { id: 's2', level: 'senior', topic: 'React',
      q: 'What rendering problems does React context create at scale, and how do you prevent them?',
      keys: [
        { label: 'every consumer re-renders when the value changes', words: ['consumer', 're-render', 'rerender', 'all'] },
        { label: 'split providers by concern', words: ['split', 'separate', 'provider', 'boundar'] },
        { label: 'memoize the value and children', words: ['memo', 'usememo', 'stable', 'children'] },
        { label: 'selectors or an external store for fine-grained updates', words: ['selector', 'external store', 'subscription', 'zustand', 'fine-grain'] }
      ],
      model: 'A context value change re-renders every consumer, even ones that only read an unrelated field. Prevent it by splitting context per concern, memoizing the provider value, passing children through so they do not re-render, and moving high-frequency data into an external store with selectors.' },

    { id: 's3', level: 'senior', topic: 'JavaScript',
      q: 'How do you handle race conditions in client-side data fetching?',
      keys: [
        { label: 'cancel the previous request', words: ['abort', 'cancel', 'abortcontroller'] },
        { label: 'ignore stale responses', words: ['ignore', 'stale', 'outdated', 'discard'] },
        { label: 'tie results to the current request or key', words: ['request id', 'key', 'latest', 'current request'] },
        { label: 'clean up on unmount', words: ['unmount', 'cleanup', 'clean up'] }
      ],
      model: 'Tag each request and only apply the result if it is still the latest: use AbortController to cancel the previous fetch, or keep a request id or key and discard stale responses. Clean up in the effect return so nothing sets state after unmount.' },

    { id: 's4', level: 'senior', topic: 'Design systems',
      q: 'How do you keep a component library consistent across several product teams?',
      keys: [
        { label: 'shared design tokens', words: ['token', 'variable', 'theme'] },
        { label: 'versioning and a changelog', words: ['version', 'semver', 'changelog', 'release'] },
        { label: 'documentation and examples', words: ['docs', 'document', 'storybook', 'example'] },
        { label: 'tests including accessibility', words: ['test', 'accessib', 'a11y', 'contrast', 'axe'] },
        { label: 'a contribution path for product teams', words: ['contribut', 'request', 'process', 'governance'] }
      ],
      model: 'Treat it as a product: tokens for the visual language, semantic versioning with a changelog, documentation with live examples, tests including accessibility checks, and a clear contribution path so product teams can request or propose components instead of forking them.' },

    { id: 's5', level: 'senior', topic: 'Accessibility',
      q: 'How would you build an accessible custom dropdown?',
      keys: [
        { label: 'correct roles and aria state', words: ['role', 'aria-expanded', 'aria-', 'combobox', 'listbox'] },
        { label: 'keyboard support for arrows, enter, escape', words: ['keyboard', 'arrow', 'enter', 'escape', 'tab'] },
        { label: 'focus management and returning focus', words: ['focus', 'return focus', 'trap'] },
        { label: 'announce changes to screen readers', words: ['screen reader', 'announce', 'live region', 'aria-live'] }
      ],
      model: 'Use a button with aria-expanded and aria-controls plus a listbox with proper roles and aria-activedescendant or roving focus. Support arrows, Home/End, Enter, Escape and Tab, move focus into the list and return it to the trigger on close, and make sure the selected value is announced.' },

    { id: 's6', level: 'senior', topic: 'Performance',
      q: 'How would you improve Core Web Vitals on a production app?',
      keys: [
        { label: 'measure field data per route and device', words: ['measure', 'field', 'crux', 'real user', 'rum', 'lab'] },
        { label: 'LCP: images, fonts, server response', words: ['lcp', 'image', 'font', 'server', 'preload'] },
        { label: 'CLS: reserve space, avoid layout shifts', words: ['cls', 'layout shift', 'reserve', 'size attribute', 'aspect'] },
        { label: 'INP: cut long tasks and JS work', words: ['inp', 'long task', 'main thread', 'javascript', 'interaction'] },
        { label: 'ship less code: splitting, caching', words: ['split', 'lazy', 'cache', 'bundle', 'defer'] }
      ],
      model: 'Start from field data per route and device, then target each metric: LCP by optimising the hero image, fonts and server response; CLS by reserving space and setting dimensions; INP by cutting long tasks, deferring non-critical JavaScript and breaking up heavy handlers. Ship less code overall with splitting and caching, and re-measure.' }
  ];

  /* ---------- storage ---------- */
  function loadHistory() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var data = raw ? JSON.parse(raw) : null;
      return { sessions: data && Array.isArray(data.sessions) ? data.sessions : [] };
    } catch (e) { return { sessions: [] }; }
  }
  var history = loadHistory();
  function saveHistory() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(history)); } catch (e) { /* ignore */ }
  }

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toast(msg) {
    var box = document.getElementById('toasts');
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2400);
  }
  function pick(list, n) {
    var copy = list.slice();
    var out = [];
    while (copy.length && out.length < n) {
      out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    }
    return out;
  }
  function band(score) {
    if (score >= 8) return { cls: 'good', text: 'Strong answer' };
    if (score >= 5) return { cls: 'mid', text: 'Partly there' };
    return { cls: 'low', text: 'Needs work' };
  }

  /* ---------- scoring ---------- */
  var TECH_WORDS = ['usestate', 'useeffect', 'usememo', 'usecallback', 'hook', 'component', 'props', 'state',
    'render', 'api', 'async', 'await', 'promise', 'function', 'array', 'object', 'dom', 'css', 'flex',
    'grid', 'query', 'fetch', 'event', 'callback', 'memo', 'context', 'bundle', 'cache', 'key', 'aria'];

  function evaluate(question, answer) {
    var text = String(answer || '').toLowerCase();
    var words = text.split(/\s+/).filter(Boolean);
    var matched = [];
    var missed = [];
    question.keys.forEach(function (key) {
      var hit = key.words.some(function (w) { return text.indexOf(w) !== -1; });
      if (hit) matched.push(key.label); else missed.push(key.label);
    });

    var coverage = question.keys.length ? matched.length / question.keys.length : 0;

    var depth = 0.15;
    if (words.length >= 12) depth = 0.5;
    if (words.length >= 28) depth = 0.8;
    if (words.length >= 60) depth = 1;

    var techHits = 0;
    TECH_WORDS.forEach(function (w) { if (text.indexOf(w) !== -1) techHits++; });
    var specificity = techHits >= 4 ? 1 : techHits >= 2 ? 0.7 : techHits === 1 ? 0.45 : 0.15;

    var raw = 10 * (0.62 * coverage + 0.18 * depth + 0.2 * specificity);
    if (words.length < 4) raw = Math.min(raw, 1.5);
    var score = Math.max(0, Math.min(10, Math.round(raw * 2) / 2));

    return { score: score, matched: matched, missed: missed, words: words.length };
  }

  function summaryLine(result) {
    if (result.words < 4) return 'That answer is too short to score properly. Say what you know out loud, even roughly — an interviewer is listening for your reasoning, not a perfect definition.';
    if (result.score >= 8) return 'That would land well in a real interview: you covered the key ideas and used the right vocabulary.';
    if (result.score >= 5) return 'The shape of the answer is right. Tighten it by naming the missing points explicitly.';
    return 'You are missing most of what the interviewer is listening for here. Read the model answer, then try explaining it in your own words.';
  }

  /* ---------- views ---------- */
  var main = document.getElementById('main');
  var session = null;

  function renderHome() {
    return '' +
      '<section class="hero">' +
        '<span class="eyebrow">Practice interview · frontend</span>' +
        '<h1>Get grilled on <span>frontend</span> before the real thing</h1>' +
        '<p>Pick a level, answer five questions in your own words, and get scored feedback on every one — what you covered, what you missed, and what a strong answer sounds like.</p>' +
      '</section>' +
      '<section class="setup">' +
        '<h2>1. Choose a level</h2>' +
        '<div class="levels" role="group" aria-label="Interview level">' +
          levelButton('junior') + levelButton('mid') + levelButton('senior') +
        '</div>' +
        '<div class="row-2">' +
          '<div class="field"><label for="focus">2. Focus</label>' +
            '<select id="focus">' +
              '<option value="mixed">Mixed (recommended)</option>' +
              '<option value="React">React</option>' +
              '<option value="JavaScript">JavaScript</option>' +
              '<option value="CSS">CSS</option>' +
            '</select></div>' +
          '<div class="field"><label for="count">3. Questions</label>' +
            '<select id="count">' +
              '<option value="3">3 — quick round</option>' +
              '<option value="5" selected>5 — full round</option>' +
              '<option value="7">7 — deep round</option>' +
            '</select></div>' +
        '</div>' +
        '<div class="setup-foot">' +
          '<button class="btn btn-primary" type="button" id="startBtn">Start interview' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
          '</button>' +
          '<span class="hint">No sign-in. Scoring runs in your browser.</span>' +
        '</div>' +
      '</section>' +
      '<div class="facts">' +
        '<div class="fact"><b>' + BANK.length + ' questions</b><span>Junior, mid and senior banks</span></div>' +
        '<div class="fact"><b>Scored feedback</b><span>Coverage, depth and vocabulary</span></div>' +
        '<div class="fact"><b>Saved locally</b><span>Past sessions stay in this browser</span></div>' +
      '</div>';
  }
  function levelButton(id) {
    var l = LEVELS[id];
    var active = setup.level === id;
    return '<button class="level" type="button" data-level="' + id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
      '<strong>' + esc(l.label) + '</strong><span>' + esc(l.blurb) + '</span></button>';
  }

  var setup = { level: 'junior' };

  function startSession() {
    var focus = document.getElementById('focus').value;
    var count = parseInt(document.getElementById('count').value, 10);
    var pool = BANK.filter(function (q) {
      return q.level === setup.level && (focus === 'mixed' || q.topic === focus);
    });
    if (!pool.length) pool = BANK.filter(function (q) { return q.level === setup.level; });
    var chosen = pick(pool, Math.min(count, pool.length));
    session = {
      id: 's' + Date.now(),
      level: setup.level,
      focus: focus,
      startedAt: new Date().toISOString(),
      questions: chosen.map(function (q) { return q.id; }),
      index: 0,
      answers: [],
      phase: 'asking'
    };
    location.hash = '#/session';
  }

  function renderSession() {
    if (!session) { location.replace('#/'); return ''; }
    var q = questionById(session.questions[session.index]);
    var answered = session.answers[session.index];
    var total = session.questions.length;
    var done = session.answers.filter(Boolean).length;
    var pct = Math.round((done / total) * 100);
    var bandInfo = answered ? band(answered.score) : null;

    var messages = '';
    for (var i = 0; i <= session.index; i++) {
      var qq = questionById(session.questions[i]);
      var aa = session.answers[i];
      messages += '<div class="msg bot"><div class="who"><span class="avatar-dot">AI</span> Interviewer · ' + esc(qq.topic) + '</div>' +
        '<div class="bubble">' + esc(qq.q) + '</div></div>';
      if (aa) {
        messages += '<div class="msg user"><div class="who">You</div><div class="bubble">' + esc(aa.text) + '</div></div>' +
          feedbackCard(qq, aa);
      }
    }
    if (!answered) {
      messages += '<div class="msg bot"><div class="who"><span class="avatar-dot">AI</span> Interviewer</div>' +
        '<div class="bubble typing" aria-label="Interviewer is listening"><i></i><i></i><i></i></div></div>';
    }

    var answerUi = answered
      ? '<div class="setup-foot" style="margin-top:16px">' +
          (session.index + 1 < total
            ? '<button class="btn btn-primary" type="button" id="nextBtn">Next question' +
              '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>'
            : '<button class="btn btn-primary" type="button" id="finishBtn">See my results</button>') +
          '<button class="btn btn-ghost" type="button" id="quitBtn">End session</button>' +
        '</div>'
      : '<div class="answer-box">' +
          '<label for="answer" style="position:absolute;left:-9999px">Your answer</label>' +
          '<textarea id="answer" placeholder="Answer the way you would out loud. Rough is fine — I score what you cover."></textarea>' +
          '<div class="answer-foot">' +
            '<span class="count" id="wordCount">0 words</span>' +
            '<button class="btn btn-ghost" type="button" id="skipBtn">Skip question</button>' +
            '<button class="btn btn-primary" type="button" id="sendBtn">Send answer</button>' +
          '</div>' +
        '</div>';

    return '' +
      '<div class="session-head">' +
        '<h1>' + esc(LEVELS[session.level].label) + ' interview</h1>' +
        '<span class="pill">' + esc(session.focus === 'mixed' ? 'Mixed topics' : session.focus) + '</span>' +
        '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
        '<span class="progress-label">Question ' + (session.index + 1) + ' of ' + total + '</span>' +
      '</div>' +
      '<div class="chat">' + messages + '</div>' +
      answerUi;
  }

  function feedbackCard(question, answer) {
    var b = band(answer.score);
    var matched = answer.matched.length
      ? answer.matched.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('')
      : '<li>Nothing from the expected answer showed up.</li>';
    var missed = answer.missed.length
      ? answer.missed.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('')
      : '<li>Nothing important was missing.</li>';
    return '<div class="feedback">' +
        '<div class="fb-head">' +
          '<span class="score">' + answer.score.toFixed(1) + '<small>/10</small></span>' +
          '<span class="fb-tag ' + b.cls + '">' + esc(b.text) + '</span>' +
          '<span style="font-size:13px;color:var(--muted)">' + answer.words + ' words · ' + esc(question.topic) + '</span>' +
        '</div>' +
        '<p style="font-size:14px;color:var(--ink-2)">' + esc(summaryLine(answer)) + '</p>' +
        '<div class="fb-cols">' +
          '<div><h4>What you covered</h4><ul>' + matched + '</ul></div>' +
          '<div><h4>What was missing</h4><ul>' + missed + '</ul></div>' +
        '</div>' +
        '<div class="model"><h4>A strong answer includes</h4><p>' + esc(question.model) + '</p></div>' +
      '</div>';
  }

  function questionById(id) {
    for (var i = 0; i < BANK.length; i++) if (BANK[i].id === id) return BANK[i];
    return null;
  }

  function sendAnswer(text, skipped) {
    var q = questionById(session.questions[session.index]);
    var result = evaluate(q, text);
    if (skipped) { result.score = 0; result.matched = []; result.missed = q.keys.map(function (k) { return k.label; }); result.words = 0; }
    session.answers[session.index] = {
      text: skipped ? '(skipped)' : text,
      score: result.score,
      matched: result.matched,
      missed: result.missed,
      words: result.words,
      at: new Date().toISOString()
    };
    render();
  }

  /* ---------- summary ---------- */
  function finishSession() {
    var scored = session.answers.filter(Boolean);
    var avg = scored.length ? scored.reduce(function (s, a) { return s + a.score; }, 0) / scored.length : 0;
    var record = {
      id: session.id,
      level: session.level,
      focus: session.focus,
      startedAt: session.startedAt,
      finishedAt: new Date().toISOString(),
      average: Math.round(avg * 10) / 10,
      questions: session.questions.map(function (qid, i) {
        var a = session.answers[i];
        return { id: qid, score: a ? a.score : 0 };
      })
    };
    history.sessions.unshift(record);
    history.sessions = history.sessions.slice(0, 20);
    saveHistory();
    session = null;
    location.hash = '#/summary/' + record.id;
  }

  function renderSummary(id) {
    var rec = null;
    for (var i = 0; i < history.sessions.length; i++) if (history.sessions[i].id === id) rec = history.sessions[i];
    if (!rec) return '<div class="empty"><h3>Session not found</h3><p>It may have been cleared from this browser.</p>' +
      '<p style="margin-top:14px"><a class="btn" href="#/">Start a new interview</a></p></div>';

    var rows = rec.questions.map(function (item, i) {
      var q = questionById(item.id);
      var b = band(item.score);
      return '<div class="qa-row"><span class="n">' + (i + 1) + '</span>' +
        '<span class="q"><b>' + esc(q ? q.topic : 'Question') + '</b>' + esc(q ? q.q : '') + '</span>' +
        '<span class="s fb-tag ' + b.cls + '">' + item.score.toFixed(1) + '/10</span></div>';
    }).join('');

    var topics = {};
    rec.questions.forEach(function (item) {
      var q = questionById(item.id);
      if (!q) return;
      if (!topics[q.topic]) topics[q.topic] = [];
      topics[q.topic].push(item.score);
    });
    var ordered = Object.keys(topics).map(function (t) {
      var arr = topics[t];
      return { topic: t, avg: arr.reduce(function (a, b) { return a + b; }, 0) / arr.length };
    }).sort(function (a, b) { return b.avg - a.avg; });
    var strong = ordered.filter(function (t) { return t.avg >= 6.5; }).slice(0, 3);
    var weak = ordered.slice().reverse().filter(function (t) { return t.avg < 6.5; }).slice(0, 3);

    var deg = Math.round((rec.average / 10) * 360);
    var verdict = rec.average >= 8 ? 'Interview-ready for this level.'
      : rec.average >= 6 ? 'Close. Tighten the gaps below and you are there.'
      : rec.average >= 4 ? 'The basics are there; the explanations need work.'
      : 'Start with the fundamentals and run this round again.';

    return '' +
      '<div class="summary-top">' +
        '<div class="ring" style="background:conic-gradient(#8b7cff ' + deg + 'deg, #25304f 0)">' +
          '<b>' + rec.average.toFixed(1) + '<small>/10</small></b>' +
        '</div>' +
        '<div>' +
          '<h1>' + esc(LEVELS[rec.level].label) + ' round complete</h1>' +
          '<p>' + esc(verdict) + '</p>' +
          '<p style="font-size:13px;color:var(--muted);margin-top:8px">' + rec.questions.length + ' questions · ' +
            esc(rec.focus === 'mixed' ? 'mixed topics' : rec.focus) + ' · saved ' + esc(new Date(rec.finishedAt).toLocaleString()) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="breakdown">' + rows + '</div>' +
      '<div class="row-2" style="margin-top:14px">' +
        '<div class="fact"><b>Strongest</b><span>' + (strong.length ? strong.map(function (t) { return esc(t.topic) + ' (' + t.avg.toFixed(1) + ')'; }).join(' · ') : 'Keep practising to build a strong area.') + '</span></div>' +
        '<div class="fact"><b>Focus next</b><span>' + (weak.length ? weak.map(function (t) { return esc(t.topic) + ' (' + t.avg.toFixed(1) + ')'; }).join(' · ') : 'No weak topic in this round.') + '</span></div>' +
      '</div>' +
      '<div class="summary-actions">' +
        '<button class="btn btn-primary" type="button" id="againBtn">Practice this level again</button>' +
        '<a class="btn" href="#/">Change level</a>' +
        '<a class="btn btn-ghost" href="#/history">See history</a>' +
      '</div>';
  }

  /* ---------- history ---------- */
  function renderHistory() {
    if (!history.sessions.length) {
      return '<div class="page-head" style="margin-bottom:16px"><h1 style="font-size:22px">History</h1></div>' +
        '<div class="empty"><h3>No sessions yet</h3><p>Finish a round and it will show up here.</p>' +
        '<p style="margin-top:14px"><a class="btn btn-primary" href="#/">Start an interview</a></p></div>';
    }
    var rows = history.sessions.map(function (s) {
      return '<div class="hist-row">' +
          '<div><b>' + esc(LEVELS[s.level].label) + ' · ' + esc(s.focus === 'mixed' ? 'Mixed' : s.focus) + '</b>' +
          '<div class="meta">' + esc(new Date(s.finishedAt).toLocaleString()) + ' · ' + s.questions.length + ' questions</div></div>' +
          '<span class="badge">' + s.average.toFixed(1) + '/10</span>' +
          '<a class="btn btn-sm" href="#/summary/' + esc(s.id) + '">Open</a>' +
        '</div>';
    }).join('');
    return '<div class="page-head" style="display:flex;align-items:center;gap:12px;margin-bottom:8px">' +
        '<h1 style="font-size:22px">History</h1>' +
        '<button class="btn btn-ghost btn-sm" type="button" id="clearHist">Clear</button></div>' +
      '<p style="color:var(--muted);font-size:13.5px">Your last ' + history.sessions.length + ' sessions, stored in this browser.</p>' +
      '<div class="hist">' + rows + '</div>';
  }

  /* ---------- router ---------- */
  function route() {
    var hash = location.hash.replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var view = 'home';
    var html = '';
    if (parts[0] === 'session') { view = 'home'; html = renderSession(); }
    else if (parts[0] === 'summary' && parts[1]) { view = 'home'; html = renderSummary(parts[1]); }
    else if (parts[0] === 'history') { view = 'history'; html = renderHistory(); }
    else { html = renderHome(); }
    main.innerHTML = html;
    var links = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-nav') === view) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
    var ta = document.getElementById('answer');
    if (ta) {
      try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); }
      window.scrollTo(0, document.body.scrollHeight);
    } else {
      var cards = document.querySelectorAll('.feedback');
      if (cards.length && parts[0] === 'session') {
        cards[cards.length - 1].scrollIntoView({ block: 'center' });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }
  function render() { route(); }

  /* ---------- events ---------- */
  document.addEventListener('click', function (event) {
    var t = event.target.closest ? event.target.closest('[data-level],#startBtn,#sendBtn,#skipBtn,#nextBtn,#finishBtn,#quitBtn,#againBtn,#clearHist') : null;
    if (!t) return;

    if (t.hasAttribute('data-level')) {
      setup.level = t.getAttribute('data-level');
      var buttons = document.querySelectorAll('[data-level]');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-level') === setup.level ? 'true' : 'false');
      }
      return;
    }
    if (t.id === 'startBtn') { startSession(); return; }
    if (t.id === 'sendBtn') {
      var ta = document.getElementById('answer');
      var text = ta ? ta.value.trim() : '';
      if (!text) { toast('Write an answer first, or skip the question.'); if (ta) ta.focus(); return; }
      sendAnswer(text, false);
      return;
    }
    if (t.id === 'skipBtn') { sendAnswer('', true); return; }
    if (t.id === 'nextBtn') {
      if (session.index + 1 < session.questions.length) { session.index++; render(); }
      return;
    }
    if (t.id === 'finishBtn') { finishSession(); return; }
    if (t.id === 'quitBtn') {
      var answered = session ? session.answers.filter(Boolean).length : 0;
      if (answered) finishSession(); else { session = null; location.hash = '#/'; }
      return;
    }
    if (t.id === 'againBtn') {
      var last = history.sessions[0];
      if (last) { setup.level = last.level; }
      location.hash = '#/';
      setTimeout(function () { startSession(); }, 60);
      return;
    }
    if (t.id === 'clearHist') {
      history.sessions = [];
      saveHistory();
      render();
      toast('History cleared');
      return;
    }
  });

  document.addEventListener('input', function (event) {
    if (event.target && event.target.id === 'answer') {
      var count = document.getElementById('wordCount');
      if (count) {
        var n = event.target.value.trim().split(/\s+/).filter(Boolean).length;
        count.textContent = n + (n === 1 ? ' word' : ' words');
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && document.activeElement && document.activeElement.id === 'answer') {
      event.preventDefault();
      var btn = document.getElementById('sendBtn');
      if (btn) btn.click();
    }
  });

  window.addEventListener('hashchange', route);
  if (!location.hash) location.replace('#/');
  route();
})();
