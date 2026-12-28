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
  let current;
  function begin(kind, unit, mode = 'standard') {
    current?.stop();
    const params = { study_format: kind, study_mode: mode };
    if (typeof unit === 'string' && /^[a-z0-9_/-]{1,90}$/i.test(unit))
      params.study_unit = unit;
    if (line) params.study_copy = copy;
    const event = (suffix, extra) =>
      send('study_' + kind + '_' + suffix, { ...params, ...extra });
    let last = performance.now(),
      active = 0,
      idleAt = last + 60000,
      paused = false;
    function tick(flush = false) {
      if (current !== run) return;
      const now = performance.now();
      if (!paused) active += Math.max(0, Math.min(now, idleAt) - last);
      last = now;
      if ((flush || active >= 60000) && active >= 1) {
        event('active', { value: Math.round(active) / 1000 });
        active = 0;
      }
    }
    function touch() {
      tick();
      if (!paused) idleAt = last + 60000;
    }
    let manual = false,
      away = false;
    function sync() {
      tick(true);
      paused = manual || away || document.hidden;
      if (!paused) idleAt = last + 60000;
    }
    const run = {
      touch,
      pause(flag) {
        manual = flag;
        sync();
      },
      visibility(hidden) {
        away = hidden;
        sync();
      },
      stop(completed = false) {
        if (current !== run) return;
        tick(true);
        current = undefined;
        if (completed) event('complete');
      },
    };
    current = run;
    paused = document.hidden;
    event('start');
    retention(kind, event);
    return run;
  }
  for (const name of ['keydown', 'pointerdown', 'scroll']) {
    document.addEventListener(name, () => current?.touch(), {
      passive: true,
      capture: true,
    });
  }
  document.addEventListener('visibilitychange', () =>
    current?.visibility(document.hidden)
  );
  window.addEventListener('pagehide', () => current?.visibility(true));
  window.addEventListener('pageshow', () => current?.visibility(false));
  window.studyMetrics = { begin };
})();
