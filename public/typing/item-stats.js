// One document per completed round (split long sets). No player identifier or raw keystrokes.
window.itemStats = (() => {
  const RC = window.RANKING_CONFIG || {};
  const production = ['www.chatstudy.jp', 'chatstudy.jp'].includes(
    location.hostname
  );
  /* ---------- App Check（不正書き込み・コスト悪用の抑止） ----------
   ranking-config.js の recaptchaSiteKey と appId を設定すると有効化。
   未設定なら完全に無効＝従来どおり書き込めます。
   Firestore で App Check を「適用（Enforce）」する前に、このコードを本番反映し、
   App Check の指標が緑（成功）になったのを確認してから適用してください。 */
  let _acReady = false;
  function _loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = res;
      s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  const appCheckInit = (async () => {
    try {
      if (
        !production ||
        RC.provider !== 'firebase' ||
        !RC.recaptchaSiteKey ||
        !RC.appId ||
        !RC.firebaseApiKey
      )
        return;
      await _loadScript(
        'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js'
      );
      await _loadScript(
        'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check-compat.js'
      );
      if (!window.firebase) return;
      firebase.initializeApp({
        apiKey: RC.firebaseApiKey,
        projectId: RC.firebaseProjectId,
        appId: RC.appId,
      });
      firebase.appCheck().activate(RC.recaptchaSiteKey, true); // true=トークン自動更新
      _acReady = true;
    } catch (e) {
      /* 読み込み失敗時は素通り（適用OFFなら従来どおり動く） */
    }
  })();
  // Firestore REST 各呼び出しに付ける App Check ヘッダ（無効時は空オブジェクト）
  async function appCheckHeader() {
    try {
      await appCheckInit;
      if (!_acReady || !window.firebase || !firebase.appCheck) return {};
      const t = await firebase.appCheck().getToken(false);
      return t && t.token ? { 'X-Firebase-AppCheck': t.token } : {};
    } catch (e) {
      return {};
    }
  }

  let elapsed = 0,
    since = null,
    paused = false;
  function tick() {
    const now = performance.now();
    if (since !== null) elapsed += now - since;
    since = paused || document.hidden ? null : now;
    return Math.round(elapsed);
  }
  document.addEventListener('visibilitychange', tick);
  function pause(value) {
    paused = value;
    tick();
  }
  function start() {
    paused = false;
    elapsed = 0;
    since = null;
    tick();
  }
  function typing() {
    const rows = [];
    let current;
    return {
      begin(id, question, term, hidden) {
        start();
        current = {
          id,
          question,
          term,
          mode: hidden ? 'recall' : 'copy',
          misses: 0,
          firstMiss: null,
          reason: '',
        };
      },
      miss(index, unit) {
        if (!current) return;
        current.misses++;
        current.firstMiss ??= { position: index + 1, unit };
      },
      reveal(reason) {
        if (!current || current.reason) return;
        current.reason = reason;
        current.revealMs = tick();
      },
      complete() {
        if (!current) return;
        rows.push({
          ...current,
          ms: tick(),
          correct: current.mode === 'copy' ? null : !current.reason,
        });
        current = null;
      },
      finish(unit, review, excluded) {
        if (!excluded) save(unit, review, rows.splice(0));
      },
    };
  }
  async function save(unit, review, rows) {
    if (!rows.length) return;
    // Keep a small preview in local builds for verification without sending test data.
    if (!production) {
      try {
        sessionStorage.setItem(
          'itemStats:last',
          JSON.stringify({ unit, review, rows })
        );
      } catch {}
      return;
    }
    if (navigator.webdriver || RC.provider !== 'firebase') return;
    try {
      const headers = {
        'Content-Type': 'application/json',
        ...(await appCheckHeader()),
      };
      for (let i = 0; i < rows.length; i += 40) {
        const fields = {
          unit: { stringValue: unit },
          review: { booleanValue: !!review },
          date: { timestampValue: new Date().toISOString() },
          items: { stringValue: JSON.stringify(rows.slice(i, i + 40)) },
        };
        const url =
          'https://firestore.googleapis.com/v1/projects/' +
          RC.firebaseProjectId +
          '/databases/(default)/documents/itemStats?key=' +
          RC.firebaseApiKey;
        const response = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify({ fields }),
          referrerPolicy: 'no-referrer',
          keepalive: true,
        });
        if (!response.ok)
          console.warn('Item statistics unavailable', response.status);
      }
    } catch {
      /* Analytics must not interrupt a round. */
    }
  }
  return { typing, start, pause, tick, save, appCheckHeader };
})();
