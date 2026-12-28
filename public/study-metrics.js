// Shared by the SPA and the static quiz and typing pages. No player identifiers.
(() => {
  const tag = 'G-5QPYB27572';
  if (
    window.studyMetrics ||
    !['www.chatstudy.jp', 'chatstudy.jp'].includes(location.hostname) ||
    navigator.webdriver ||
    navigator.globalPrivacyControl ||
    navigator.doNotTrack === '1' ||
    window['ga-disable-' + tag]
  )
    return;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', tag, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + tag;
    document.head.appendChild(script);
  }
  function send(name, params) {
    try {
      window.gtag('event', name, { send_to: tag, ...params });
    } catch {
      /* A blocked analytics provider must not affect play. */
    }
  }
  const query = new URLSearchParams(location.search);
  const copy = query.get('utm_content');
  const line =
    query.get('utm_source') === 'line' &&
    query.get('utm_campaign') === 'line_subject_copy' &&
    /^(history|english|science|geography)_[ABC]_quiz$/.test(copy) &&
    location.pathname.startsWith('/practice/qa/');
  if (line) send('study_line_open', { study_copy: copy });

  function retention(kind, event) {
    try {
      // Tokyo calendar days since the first measured start, per browser and format.
      const today = Math.floor((Date.now() + 9 * 3600000) / 86400000);
      const key = 'study:first:v1:' + kind;
      const record = JSON.parse(localStorage.getItem(key));
      if (!Number.isInteger(record?.first)) {
        localStorage.setItem(key, JSON.stringify({ first: today }));
        event('first');
        return;
      }
      const age = today - record.first;
      if ((age === 1 || age === 7) && !record['d' + age]) {
        record['d' + age] = true;
        localStorage.setItem(key, JSON.stringify(record));
        event('d' + age);
      }
    } catch {
      /* Storage is optional. */
    }
  }
  // Use the existing write-only stats transport. Only load it on the SPA once study begins.
  let transport;
  function stats() {
    if (window.itemStats) return Promise.resolve(window.itemStats);
    if (!window.crypto?.randomUUID) return Promise.resolve(null);
    const script = (src) =>
      new Promise((resolve, reject) => {
        const tag = document.createElement('script');
        tag.src = src;
        tag.onload = resolve;
        tag.onerror = reject;
        document.head.appendChild(tag);
      });
    return (transport ??= script('/typing/ranking-config.js')
      .then(() => script('/typing/item-stats.js?v=2'))
      .then(() => window.itemStats)
      .catch(() => null));
  }
  let current;
  const open = new Set();
  function begin(kind, unit, mode = 'standard') {
    if (current && !current.isPaused()) current.stop();
    const params = { study_format: kind, study_mode: mode };
    if (typeof unit === 'string' && /^[a-z0-9_/-]{1,120}$/i.test(unit))
      params.study_unit = unit;
    if (line) params.study_copy = copy;
    const event = (suffix, extra) =>
      send('study_' + kind + '_' + suffix, { ...params, ...extra });
    const runId = window.crypto?.randomUUID?.();
    const target = stats();
    const path = 'study-v1/' + kind + '/' + (params.study_unit || 'other');
    const surface = location.pathname.startsWith('/practice/qa/')
      ? 'practice'
      : location.pathname.startsWith('/typing/')
        ? 'game'
        : location.pathname.startsWith('/chat/')
          ? 'chat'
          : 'lesson';
    let last = performance.now(),
      active = 0,
      total = 0,
      idleAt = last + 60000,
      manual = false,
      away = false,
      paused = document.hidden;
    let seq = 0,
      step = 0,
      size = 0,
      startedAt = 0,
      question = '',
      pending = [],
      dirty = false;
    function save(state) {
      if (!runId || (state === 'progress' && !dirty)) return;
      const record = {
        mode: 'study',
        runId,
        seq: seq++,
        state,
        surface,
        format: kind,
        round: mode,
        step,
        size,
        ms: Math.round(total),
        events: pending,
        copy: line ? copy : undefined,
      };
      pending = [];
      dirty = false;
      target
        .then((api) => api?.save(path, mode === 'review', [record]))
        .catch(() => {});
    }
    function tick(flush = false) {
      if (!open.has(run)) return;
      const now = performance.now();
      if (!paused) {
        const delta = Math.max(0, Math.min(now, idleAt) - last);
        active += delta;
        total += delta;
        if (delta > 0) dirty = true;
      }
      last = now;
      if ((flush || active >= 60000) && active >= 1) {
        event('active', { value: Math.round(active) / 1000 });
        active = 0;
        save('progress');
      }
    }
    function touch() {
      tick();
      if (!paused) idleAt = last + 60000;
    }
    function sync() {
      tick(true);
      paused = manual || away || document.hidden;
      if (paused) save('progress');
      else {
        idleAt = last + 60000;
        current = run;
      }
    }
    function log(data) {
      pending.push(data);
      dirty = true;
      if (pending.length >= 12) save('progress');
    }
    const run = {
      touch,
      isPaused: () => manual,
      pause(flag) {
        if (open.has(run) && flag !== manual) {
          manual = flag;
          sync();
        }
      },
      visibility(hidden) {
        away = hidden;
        sync();
      },
      step(position, count, id) {
        if (!open.has(run)) return;
        if (step === position && size === count && question === (id || ''))
          return;
        touch();
        if (step)
          log({ type: 'view', step, ms: Math.round(total - startedAt) });
        step = position;
        size = count;
        startedAt = total;
        question = id || '';
        dirty = true;
      },
      answer(choice, correct) {
        if (!open.has(run) || !question) return;
        touch();
        log({
          type: 'answer',
          id: String(question).slice(0, 150),
          step,
          ms: Math.round(total - startedAt),
          choice,
          correct,
        });
        question = '';
      },
      action(name, value) {
        if (
          !open.has(run) ||
          !['back', 'audio', 'speed', 'auto', 'reveal', 'skip'].includes(name)
        )
          return;
        touch();
        log({
          type: name,
          step,
          value:
            typeof value === 'number' || typeof value === 'boolean'
              ? value
              : undefined,
        });
      },
      stop(completed = false) {
        if (!open.has(run)) return;
        tick();
        if (step)
          log({ type: 'view', step, ms: Math.round(total - startedAt) });
        if (active >= 1) event('active', { value: Math.round(active) / 1000 });
        save(completed ? 'complete' : 'exit');
        open.delete(run);
        if (current === run) current = undefined;
        if (completed) event('complete');
      },
    };
    current = run;
    open.add(run);
    event('start');
    retention(kind, event);
    save('start');
    return run;
  }
  for (const name of ['keydown', 'pointerdown', 'scroll'])
    document.addEventListener(name, () => current?.touch(), {
      passive: true,
      capture: true,
    });
  const visibility = (hidden) => open.forEach((run) => run.visibility(hidden));
  document.addEventListener('visibilitychange', () =>
    visibility(document.hidden)
  );
  window.addEventListener('pagehide', () => visibility(true));
  window.addEventListener('pageshow', () => visibility(false));
  window.studyMetrics = { begin };
})();
