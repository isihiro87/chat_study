/*
 * タイプでスタディ — 歴史以外のタイピング（県庁所在地・英単語・国旗・地図）共通のゲーム
 * ページの <script type="application/json" id="drillData"> を読んで動く。
 * ローマ字の判定は romaji.js（study.js から生成）を使う。歴史の study.js とは独立。
 */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const data = JSON.parse($('drillData').textContent);
  const R = window.TDS_ROMAJI;
  const REVEAL_SEC = 7.5;
  const REVEAL_MISSES = 3;   // かくしているとき、3回続けてまちがえたら答えを出す
  const STORE_KEY = 'tds-drill-v1';

  /* ---------- 記録（この端末だけ） ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  const store = load();
  store.s = store.s || {};
  store.p = store.p || {};
  function initialCourse(courses) {
    const last = courses.find(c => c.grade === store.lastPlayedGrade);
    if (last) return last;
    // 以前は学年別ページと入口で別々に記録していた。
    let recent = courses[0], latest = 0;
    for (const course of courses) {
      for (const {id} of course.items) {
        const t = Math.max(store.s[course.subject]?.[id]?.t || 0, store.s.eitango?.[id]?.t || 0);
        if (t > latest) { latest = t; recent = course; }
      }
    }
    return recent;
  }
  let D = data.courses ? initialCourse(data.courses) : data;
  const EN = D.mode === 'en';
  const records = () => (store.s[D.subject] ||= {});
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* 容量不足などは無視 */ } };
  const TITLE = D.title || '県庁所在地';   // ランキングや見出しに出す教科名
  const isCleared = (id) => records()[id]?.c > 0 || (EN && store.s.eitango?.[id]?.c > 0);

  const prefs = Object.assign({ count: 10, flow: 'auto', speak: true }, store.p);
  const remaining = s => s.items.filter(i => !isCleared(D.items[i].id));
  const recommended = () => D.sets.find(s => s.id !== 'all' && remaining(s).length) || D.sets[0];
  const needed = () => Math.max(0, Math.ceil(D.items.length * 0.75) - D.items.filter(it => isCleared(it.id)).length);
  let setId = null;
  if (EN) {
    for (const tab of document.querySelectorAll('[data-grade]')) {
      if (!data.courses) continue;
      tab.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        D = data.courses.find(c => c.grade === tab.dataset.grade);
        setId = null;
        renderSets();
      });
    }
  }

  const ga = (name, params) => { try { if (window.gtag) window.gtag('event', name, params); } catch (e) { /* noop */ } };

  /* ---------- ホーム画面 ---------- */
  function setById(id) { return D.sets.find((s) => s.id === id) || D.sets[0]; }

  function renderPreview() {
    const list = $('termList');
    const selected = setById(setId);
    const index = D.sets.indexOf(selected);
    // 学年別ページでは生成済みの表を利用。入口とまとめ復習では選択範囲から作る。
    const tables = list.querySelectorAll('table:not(.dynamic)');
    list.querySelector('.dynamic')?.remove();
    tables.forEach((t, i) => { t.hidden = i !== index; });
    if (!tables[index]) {
      const t = document.createElement('table');
      t.className = 'terms dynamic';
      t.innerHTML = '<caption></caption><thead><tr><th scope="col">意味</th><th scope="col">英語</th></tr></thead><tbody></tbody>';
      t.caption.textContent = selected.name;
      for (const i of selected.items) {
        const it = D.items[i];
        const row = t.tBodies[0].insertRow();
        row.insertCell().textContent = it.ask + (it.note ? '（' + it.note + '）' : '');
        const answer = row.insertCell();
        answer.className = 'a';
        answer.textContent = it.ans;
      }
      list.appendChild(t);
    }
    list.scrollTop = 0;
  }

  function renderSets() {
    const box = $('setGrid');
    box.innerHTML = '';
    if (EN) {
      for (const tab of document.querySelectorAll('[data-grade]')) {
        const course = data.courses?.find(c => c.grade === tab.dataset.grade);
        if (course) {
          const words = store.s[course.subject];
          const count = course.items.filter(it => words?.[it.id]?.c > 0 || store.s.eitango?.[it.id]?.c > 0).length;
          tab.querySelector('small').textContent = count + ' / ' + course.items.length + '語';
        }
        if (tab.dataset.grade === D.grade) tab.setAttribute('aria-current', 'true');
        else tab.removeAttribute('aria-current');
      }
      const left = needed();
      const done = D.items.filter(it => isCleared(it.id)).length;
      $('gradeProgress').textContent = D.label + ' ・ 見ずに打てた ' + done + ' / ' + D.items.length + '語';
      const review = $('gradeReview');
      review.replaceChildren();
      if (left) review.textContent = '🔒 あと' + left + '語で「' + D.label + 'ぜんぶ」に挑戦！（75％で解放）';
      updateStartLabel();
    }
    const suggested = EN && recommended();
    for (const [index, s] of D.sets.entries()) {
      const review = EN && s.id === 'all';
      if (review && needed()) continue;
      const done = s.items.filter((i) => isCleared(D.items[i].id)).length;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'set' + (s.id === setId ? ' on' : '') + (done === s.items.length ? ' full' : '');
      b.setAttribute('aria-pressed', s.id === setId ? 'true' : 'false');
      b.innerHTML = `<span class="set-name"></span><span class="set-meta">${done}/${s.items.length}</span>`;
      b.querySelector('.set-name').textContent = s.name;
      if (EN && !review) {
        const badge = document.createElement('span');
        badge.className = 'lesson-number';
        badge.textContent = String(index + 1).padStart(2, '0');
        b.prepend(badge);
        if (s === suggested && done < s.items.length) {
          b.classList.add('suggested');
          const flag = document.createElement('span');
          flag.className = 'suggestion';
          flag.textContent = '★ おすすめ';
          badge.after(flag);
          if (done) b.querySelector('.set-meta').prepend('つづきから ・ ');
        }
      }
      b.addEventListener('click', () => {
        setId = s.id;
        for (const button of document.querySelectorAll('.set')) {
          button.classList.toggle('on', button === b);
          button.setAttribute('aria-pressed', String(button === b));
        }
        if (window.typingStudyOnly) return prepare();
        updateStartLabel();
        const bar = $('prepareBtn');
        if (b.getBoundingClientRect().bottom > bar.getBoundingClientRect().top - 12) {
          b.scrollIntoView({block:'center'});
        }
        if (b.matches(':focus-visible')) bar.focus({preventScroll:true});
      });
      (review ? $('gradeReview') : box).appendChild(b);
    }

  }

  // 都道府県コードを地図状に配置。0 は海。
  const mapRows = [
    [0,0,0,0,0,0,0,0,0,0,0,1],
    [0,0,0,0,0,0,0,0,0,0,0,2],
    [0,0,0,0,0,0,0,0,0,0,5,3],
    [0,0,0,0,0,0,0,0,0,0,6,4],
    [0,0,0,0,0,0,0,17,16,15,0,7],
    [0,0,0,0,0,0,0,18,21,20,10,9,8],
    [0,0,0,32,31,28,26,25,23,19,11,13,12],
    [0,0,35,34,33,0,27,29,24,22,14],
    [42,41,40,0,38,37,30],
    [0,43,44,0,39,36],
    [0,46,45],
    [47],
  ];
  // 国旗は国ごとに縦横比がちがう（日本 3:2・スイス 1:1・カタール 28:11）。高さ h・幅 w の枠に、比率を保って収める
  function flagSize(img, it, h, w) {
    const ratio = it.ratio || 1.5;
    const height = Math.min(h, w / ratio);
    img.width = Math.round(height * ratio); img.height = Math.round(height);
  }

  // 国旗ずかん: 全部の国旗を並べ、見ずに打てた回数でわくを濃くする
  function renderBook() {
    const box = $('flagBook');
    box.replaceChildren();
    for (const it of D.items) {
      const count = records()[it.id]?.c || 0;
      const card = document.createElement('span');
      card.className = 'book-flag';
      card.dataset.level = count >= 5 ? 4 : Math.min(count, 3);
      const img = document.createElement('img');
      img.src = '/typing/flags/' + it.flag + '.svg'; img.alt = ''; img.loading = 'lazy'; flagSize(img, it, 34, 50);
      card.append(img);
      card.title = count ? it.term + ' ・ 見ずに打てた ' + count + '回' : '？？？';
      card.setAttribute('aria-label', card.title);
      box.appendChild(card);
    }
    const scores = $('regionScores');
    scores.replaceChildren();
    for (const g of D.groups) {
      const n = g.items.filter(i => isCleared(D.items[i].id)).length;
      const label = document.createElement('span');
      label.textContent = g.name + (n === g.items.length ? ' ★コンプリート！' : ' ' + n + '/' + g.items.length);
      scores.appendChild(label);
    }
    $('tileCount').textContent = D.items.filter(it => isCleared(it.id)).length + '/' + D.items.length;
  }

  /* ---------- 地図（地図タイピング） ---------- */
  // 地図は public/typing/maps/{view}.svg。場所は <path data-id="…">。一度読んだら使い回す
  const mapCache = {};
  const mapSvg = (view) => (mapCache[view] ||= fetch('/typing/maps/' + view + '.svg?v=' + (D.mapVersion || '')).then((res) => (res.ok ? res.text() : Promise.reject(new Error(res.status)))));
  const levelOf = (id) => { const c = records()[id]?.c || 0; return c >= 5 ? 4 : Math.min(c, 3); };
  let mapToken = 0;
  function showAskMap(it) {
    const box = $('askMap');
    if (!box) return;
    const token = ++mapToken;
    mapSvg(it.view).then((text) => {
      if (token !== mapToken) return;   // 次の問題に進んでいたら描かない
      if (box.dataset.view !== it.view) { box.innerHTML = text; box.dataset.view = it.view; }
      const svg = box.querySelector('svg');
      svg.querySelector('.on')?.classList.remove('on');
      svg.querySelector('.mark')?.remove();
      const path = svg.querySelector('[data-id="' + it.map + '"]');
      path.classList.add('on');
      path.parentNode.appendChild(path);   // となりの国の線に隠れないよう、いちばん上に描く
      const view = D.views[it.view], [cx, cy, r] = view.marks[it.map];
      svg.querySelector('.inset')?.remove();
      svg.querySelector('.zoom-box')?.remove();
      const NS = 'http://www.w3.org/2000/svg';
      const el = (name, attrs, parent) => { const e = document.createElementNS(NS, name); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
      if (view.zoom) {   // 日本地図は、答えのまわりを大きく見せる
        const [zw, zh] = view.zoom;
        const x = Math.max(0, Math.min(view.w - zw, cx - zw / 2)), y = Math.max(0, Math.min(view.h - zh, cy - zh / 2));
        svg.setAttribute('viewBox', x + ' ' + y + ' ' + zw + ' ' + zh);
        return;
      }
      svg.setAttribute('viewBox', '0 0 ' + view.w + ' ' + view.h);
      if (!r) return;
      // 小さい国: 地図全体はそのまま（どのあたりかがわかるように）、すみに教科書のような「拡大図」を出す。
      // 地図には、拡大した範囲を四角で示す。拡大図は答えと反対側のすみに置いて、答えを隠さない
      const AREA = 0.1, INSET = 0.4;   // 拡大する範囲（地図の幅に対する割合）と、拡大図の大きさ
      const zw = view.w * AREA, zh = view.h * AREA;
      const zx = Math.max(0, Math.min(view.w - zw, cx - zw / 2)), zy = Math.max(0, Math.min(view.h - zh, cy - zh / 2));
      el('rect', { class: 'zoom-box', x: zx, y: zy, width: zw, height: zh }, svg);
      const iw = view.w * INSET, ih = view.h * INSET, pad = view.w * 0.015;
      const ix = cx > view.w / 2 ? pad : view.w - iw - pad, iy = cy > view.h / 2 ? pad : view.h - ih - pad;
      const inset = el('g', { class: 'inset' }, svg);
      el('rect', { class: 'inset-frame', x: ix, y: iy, width: iw, height: ih }, inset);
      const inner = el('svg', { x: ix, y: iy, width: iw, height: ih, viewBox: zx + ' ' + zy + ' ' + zw + ' ' + zh }, inset);
      el('rect', { class: 'sea', x: zx, y: zy, width: zw, height: zh }, inner);
      inner.appendChild(svg.querySelector('.land').cloneNode(true));
      el('circle', { class: 'mark', cx, cy, r: Math.max(zw * 0.08, 4) }, inner);
      el('text', { class: 'inset-label', x: ix + iw * 0.04, y: iy + ih * 0.12 }, inset).textContent = '拡大図';
    }).catch(() => { if (token === mapToken) box.textContent = '地図を読みこめませんでした。ページを開きなおしてください。'; });
  }

  // 白地図: 見ずに打てた場所を、打てた回数で濃くぬる
  function renderMapBook() {
    const box = $('mapBook');
    const paint = () => {
      for (const it of D.items) {
        const path = box.querySelector('.book-map[data-view="' + it.view + '"] [data-id="' + it.map + '"]');
        if (path) path.dataset.level = levelOf(it.id);
      }
    };
    if (!box.children.length) {
      for (const view of Object.keys(D.views)) {
        const fig = document.createElement('div');
        fig.className = 'book-map'; fig.dataset.view = view;
        box.appendChild(fig);
        mapSvg(view).then((text) => { fig.innerHTML = text; paint(); }).catch(() => { fig.textContent = '地図を読みこめませんでした'; });
      }
    }
    paint();
    const scores = $('regionScores');
    scores.replaceChildren();
    for (const g of D.groups) {
      const n = g.items.filter(i => isCleared(D.items[i].id)).length;
      const label = document.createElement('span');
      label.textContent = g.name + (n === g.items.length ? ' ★制覇！' : ' ' + n + '/' + g.items.length);
      scores.appendChild(label);
    }
    $('tileCount').textContent = D.items.filter(it => isCleared(it.id)).length + '/' + D.items.length;
  }

  function renderTiles() {
    if ($('mapBook')) return renderMapBook();
    if ($('flagBook')) return renderBook();
    const box = $('tiles');
    if (!box || !D.tiles) return;
    box.replaceChildren();
    const scores = $('regionScores');
    scores.replaceChildren();
    mapRows.forEach((row, y) => row.forEach((code, x) => {
      if (!code) return;
      const it = D.items[code - 1];
      const count = records()[it.id]?.c || 0;
      const tile = document.createElement('span');
      tile.className = 'tile';
      tile.dataset.level = count >= 5 ? 4 : Math.min(count, 3);
      tile.style.gridArea = (y + 1) + ' / ' + (x + 1);
      tile.textContent = it.short;
      tile.title = it.short + ' ・ 見ずに打てた ' + count + '回';
      tile.setAttribute('aria-label', tile.title);
      box.appendChild(tile);
    }));
    for (const g of D.tiles) {
      const n = g.items.filter(i => isCleared(D.items[i].id)).length;
      const label = document.createElement('span');
      label.textContent = g.name + (n === g.items.length ? ' ★制覇！' : ' ' + n + '/' + g.items.length);
      scores.appendChild(label);
    }
    $('tileCount').textContent = D.items.filter(it => isCleared(it.id)).length + '/47';
  }

  function syncChips() {
    for (const b of document.querySelectorAll('[data-count]')) {
      const selected = Number(b.dataset.count) === prefs.count;
      b.classList.toggle('on', selected);
      b.setAttribute('aria-pressed', String(selected));
    }
    for (const b of document.querySelectorAll('[data-flow]')) {
      b.classList.toggle('on', b.dataset.flow === prefs.flow);
      b.setAttribute('aria-pressed', String(b.dataset.flow === prefs.flow));
    }
    const sp = $('speakBtn');
    if (sp) { sp.setAttribute('aria-pressed', prefs.speak ? 'true' : 'false'); sp.textContent = prefs.speak ? '🔊 発音あり' : '🔈 発音なし'; }
  }

  function updateStartLabel() {
    const s = setById(setId);
    const n = Math.min(prefs.count, s.items.length);
    const lesson = EN && s.id !== 'all';
    $('prepareBtn').hidden = !setId || window.typingStudyOnly;
    if (!setId) return;
    $('chosenLesson').textContent = lesson ? D.label + ' ・ 単元' + (D.sets.indexOf(s) + 1) : EN ? '学年のまとめ' : TITLE;
    $('startSub').textContent = s.name + '・' + n + '問';
    $('readyLabel').textContent = window.typingStudyOnly ? '予習・復習' : lesson ? D.label + ' ・ 単元' + (D.sets.indexOf(s) + 1) : 'タイピング練習';
    $('readyName').textContent = s.name;
    $('readyFlow').textContent = n + '問';
  }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-count]');
    const f = e.target.closest('[data-flow]');
    if (c) { prefs.count = Number(c.dataset.count); }
    else if (f) { prefs.flow = f.dataset.flow; }
    else return;
    store.p = prefs; save(); syncChips(); updateStartLabel();
    if (e.detail) (f || c).blur();
  });
  if ($('speakBtn')) $('speakBtn').addEventListener('click', () => { prefs.speak = !prefs.speak; store.p = prefs; save(); syncChips(); });

  // 一覧の「答えをかくす」
  const toggle = $('toggleAnswers');
  if (toggle) toggle.addEventListener('click', () => {
    const on = toggle.getAttribute('aria-pressed') !== 'true';
    toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    toggle.textContent = on ? '答えを見せる' : '答えをかくす';
    $('termList').classList.toggle('masked', on);
    for (const row of $('termList').querySelectorAll('tr.shown')) row.classList.remove('shown');
  });

  $('termList').addEventListener('click', e => {
    if ($('termList').classList.contains('masked')) e.target.closest('tbody tr')?.classList.toggle('shown');
  });

  /* ---------- 画面切りかえ ---------- */
  const screens = { home: $('home'), play: $('play'), result: $('result') };
  function prepare() {
    if (!setId) return;
    updateStartLabel();
    const selected = setById(setId);
    if (EN) renderPreview();
    else {
      const names = new Set(selected.items.map(i => D.items[i].ask.split('の')[0]));
      const ids = new Set(selected.items.map(i => D.items[i].id));
      for (const table of document.querySelectorAll('#termList table')) {
        for (const row of table.tBodies[0].rows) row.hidden = row.dataset.id ? !ids.has(row.dataset.id) : !names.has(row.cells[0].textContent);
        table.hidden = !table.querySelector('tbody tr:not([hidden])');
      }
    }
    $('previewName').textContent = selected.name + (EN ? 'の英単語一覧' : D.listSuffix || 'の' + TITLE);
    if (toggle.getAttribute('aria-pressed') === 'true') toggle.click();
    $('previewCount').textContent = selected.items.length + '問';
    $('ready').hidden = false;
    document.body.dataset.screen = 'ready';
    window.scrollTo(0, 0);
    $(window.typingStudyOnly ? 'backToSets' : 'startBtn').focus({ preventScroll: true });
  }

  function show(name) {
    $('ready').hidden = true;
    for (const k in screens) screens[k].hidden = k !== name;
    document.body.dataset.screen = name;
    window.scrollTo(0, 0);
  }

  /* ---------- プレイ ---------- */
  const S = { running: false };

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // まだ見ずに打てていない問題を先に出す
  function pick(indices, n) {
    const fresh = shuffle(indices.filter((i) => !isCleared(D.items[i].id)));
    const old = shuffle(indices.filter((i) => isCleared(D.items[i].id)));
    return fresh.concat(old).slice(0, n);
  }

  function start(indices, hide = prefs.flow === "test") {
    if (window.typingStudyOnly || S.running || !setId) return;
    const s = setById(setId);
    if (EN && s.id === 'all' && needed()) return;
    const session = new TypingSession();
    const list = indices || pick(s.items, Math.min(prefs.count, s.items.length));
    Object.assign(S, {
      running: true, hide, k: 0, list, session, pending: [], committed: false,
      keys: 0, miss: 0, t0: performance.now(), recalled: new Set(),
    });
    show('play');
    $('plSet').textContent = s.name;
    $('plPhase').textContent = hide ? 'かくして打つ' : '見て打つ';
    $('plPhase').className = 'phase ' + (hide ? 'hide' : 'see');
    nextQuestion(true);
  }

  function current() { return D.items[S.list[S.k]]; }

  function nextQuestion(first) {
    if (!first && ++S.k >= S.list.length) return finish();
    const it = current();
    S.units = EN ? R.compileRaw(it.ans) : R.compileKana(it.ans);
    S.u = 0; S.buf = ''; S.revealed = !S.hide; S.lookedNow = false; S.missRun = 0;
    $('ask').textContent = it.ask;
    const flag = $('askFlag');
    if (it.view) showAskMap(it);
    if (flag) { flag.hidden = !it.flag; if (it.flag) { flag.src = '/typing/flags/' + it.flag + '.svg'; flagSize(flag, it, 170, 300); } }
    $('askNote').textContent = it.note || '';
    $('term').textContent = S.hide ? '' : it.term;
    $('term').hidden = !!S.hide || it.term === it.ans;
    const total = S.list.length;
    $('plPos').textContent = `${S.k + 1} / ${total}`;
    $('revealBtn').hidden = !S.hide;
    render();
    armReveal();
  }

  function armReveal() {
    clearTimeout(S.timer);
    const bar = $('timebar');
    bar.style.transition = 'none'; bar.style.width = '100%';
    if (S.revealed) { bar.style.width = '0'; return; }
    void bar.offsetWidth;
    bar.style.transition = `width ${REVEAL_SEC}s linear`; bar.style.width = '0';
    S.timer = setTimeout(reveal, REVEAL_SEC * 1000);
  }

  function reveal() {
    if (!S.running || S.revealed) return;
    clearTimeout(S.timer);
    S.revealed = true; S.lookedNow = true;
    const it = current();
    $('term').textContent = it.term; $('term').hidden = it.term === it.ans;
    $('revealBtn').hidden = true;
    const bar = $('timebar'); bar.style.transition = 'none'; bar.style.width = '0';
    render();
  }

  // 1文字ずつの判定。romans の候補を前方一致で絞る
  function handleChar(ch) {
    const unit = S.units[S.u];
    if (!unit) return;
    const next = S.buf + ch;
    if (unit.romans.some((r) => r.startsWith(next))) {
      S.buf = next; S.keys++;
      if (unit.romans.includes(next) && !unit.romans.some((r) => r.length > next.length && r.startsWith(next))) advance();
      ok();
      return;
    }
    // 「n」のように、いまの入力で単位が完成していて、次の単位の先頭なら進める
    if (S.buf && unit.romans.includes(S.buf)) {
      const nu = S.units[S.u + 1];
      if (nu && nu.romans.some((r) => r.startsWith(ch))) { advance(); handleChar(ch); return; }
    }
    S.miss++;
    if (++S.missRun >= REVEAL_MISSES) reveal();
    const box = $('answerBox');
    box.classList.remove('ng'); void box.offsetWidth; box.classList.add('ng');
  }

  function ok() {
    S.missRun = 0;
    if (S.u >= S.units.length) return complete();
    render();
    armReveal();
  }

  function advance() { S.units[S.u].done = S.buf; S.u++; S.buf = ''; }

  function complete() {
    clearTimeout(S.timer);
    const it = current();
    render();
    if (S.hide) {
      if (!S.lookedNow) S.recalled.add(it.id);
      S.pending.push({ id: it.id, looked: S.lookedNow, t: Date.now() });
    }
    if (EN && prefs.speak) speak(it.ans);
    $('term').textContent = it.term; $('term').hidden = it.term === it.ans;
    nextQuestion(false);
  }

  function speak(word) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word);
      u.lang = 'en-US'; u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch (e) { /* 読み上げ非対応 */ }
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

  // 答えの表示。かくすラウンドで答えを見ていないときは、打った分だけ見せる
  function render() {
    const hideRest = !S.revealed;
    if (EN) {
      let h = '';
      S.units.forEach((u, i) => {
        const ch = u.disp === ' ' ? '&nbsp;' : esc(u.disp);
        if (i < S.u) h += `<span class="typed">${ch}</span>`;
        else if (i === S.u) h += `<span class="cur">${hideRest ? (u.disp === ' ' ? '&nbsp;' : '_') : ch}</span>`;
        else h += hideRest ? `<span class="rest">${u.disp === ' ' ? '&nbsp;' : '_'}</span>` : `<span class="rest">${ch}</span>`;
      });
      $('kanaLine').innerHTML = '';
      $('romanLine').innerHTML = h;
      $('romanLine').className = 'roman-line en';
      return;
    }
    let kana = '', roman = '';
    S.units.forEach((u, i) => {
      if (i < S.u) {
        kana += `<span class="typed">${esc(u.kana)}</span>`;
        roman += `<span class="typed">${esc(u.done || u.disp)}</span>`;
      } else if (i === S.u) {
        const cand = u.romans.find((r) => r.startsWith(S.buf)) || u.disp;
        kana += `<span class="cur">${hideRest ? '・' : esc(u.kana)}</span>`;
        roman += `<span class="typed">${esc(S.buf)}</span>` + (hideRest ? '' : `<span class="rest">${esc(cand.slice(S.buf.length))}</span>`);
      } else {
        kana += hideRest ? '<span class="rest">・</span>' : `<span class="rest">${esc(u.kana)}</span>`;
        if (!hideRest) roman += `<span class="rest">${esc(u.disp)}</span>`;
      }
    });
    $('kanaLine').innerHTML = kana;
    $('romanLine').innerHTML = roman || '&nbsp;';
    $('romanLine').className = 'roman-line';
  }

  let rankingEntry = null;
  function setupRanking(outcome, scope, acc, kpm) {
    const index = D.sets.indexOf(scope);
    const era = EN ? (scope.id === 'all' ? '英単語 ' + scope.name : '英単語 ' + D.label + ' 単元' + (index + 1) + ' ' + scope.name) : TITLE + ' ' + scope.name;
    rankingEntry = { ...outcome, subjectId: D.subject + '-' + scope.id, era, param: S.list.length, acc, kpm };
    $('rankingTitle').textContent = (onlineReady ? '全国' : '端末内') + 'ランキング ・ ' + rankingLabel(outcome.mode, S.list.length);
    $('rankEntries').replaceChildren();
    $('registerRank').disabled = false;
    $('rankName').value = getProfile()?.name || '';
    $('rankNotice').textContent = onlineReady ? '公開用のニックネームを入力してね。本名は使わないでね。' : 'この端末にのみ記録します。';
  }

  $('rankForm').addEventListener('submit', async e => {
    e.preventDefault();
    const entry = rankingEntry;
    if (!entry || $('registerRank').disabled) return;
    const name = cleanName($('rankName').value);
    const note = $('rankNotice');
    if (!name || (isReservedName(name) && !isAdminUnlocked())) {
      note.textContent = '別のニックネームを入力してください。';
      return;
    }
    $('registerRank').disabled = true;
    const result = await submitScore({...entry, name});
    if (entry !== rankingEntry) return;
    if (!result.ok) {
      $('registerRank').disabled = false;
      note.textContent = result.error;
      return;
    }
    setProfile(name);
    const board = await fetchBoard(entry);
    if (entry !== rankingEntry) return;
    const place = 1 + board.rows.filter(r => r.score > entry.score).length;
    const where = board.online ? '全国' : '端末内';
    note.textContent = result.error ? '通信できなかったので端末に保存しました。' :
      result.skipped ? '登録済みの自己ベストは' + result.best + '点です。' :
      where + ' ・ ' + (place > 100 ? '上位100位圏外' : place + '位');
    board.rows.slice(0, 10).forEach((row,i) => {
      const li = document.createElement('li');
      li.value = placeAt(board.rows,i);
      li.textContent = row.name + ' ・ ' + row.score + '点';
      $('rankEntries').appendChild(li);
    });
  });

  // 途中から自動入力が混ざった場合も、先に解いた分を含めて除外する。
  function commitProgress() {
    if (S.session.excluded || S.committed) return;
    S.committed = true;
    ga('drill_start', { subject: D.subject, set: setId, count: S.list.length });
    if (EN) store.lastPlayedGrade = D.grade;
    if (!EN && !S.pending.length) return;
    for (const {id, looked, t} of S.pending) {
      const rec = (records()[id] ||= { c: 0, l: 0 });
      if (looked) rec.l++;
      else rec.c++;
      rec.t = t;
    }
    S.pending.length = 0;
    save();
  }

  // ページを離れる場合も通常プレイの解答済み分を残す。
  window.addEventListener('pagehide', () => {
    if (!S.running) return;
    commitProgress();
    S.running = false;
    clearTimeout(S.timer);
    show('home');
    renderSets();
    renderTiles();
  });

  function finish() {
    commitProgress();
    S.running = false;
    clearTimeout(S.timer);
    const sec = Math.max(1, (performance.now() - S.t0) / 1000);
    const hiddenRound = S.hide ? S.list : [];
    const recalled = hiddenRound.filter((i) => S.recalled.has(D.items[i].id)).length;
    const acc = S.miss ? Math.min(99, Math.round(100 * S.keys / (S.keys + S.miss))) : 100;
    const kpm = sec ? Math.round((S.keys / sec) * 60) : 0;
    $('resMain').textContent = `${recalled} / ${hiddenRound.length}`;
    $('resMsg').textContent = recalled === hiddenRound.length ? '全部、見ずに打てた！' : recalled >= hiddenRound.length * 0.7 ? 'あと少し！' : 'おぼえなおして、もう一回！';
    $('resStats').textContent = `${Math.round(sec)}秒 ・ 正確さ ${acc}% ・ ${kpm}打/分`;
    $('resLabel').textContent = S.hide ? '見ずに打てた' : '見て打てた';
    $('tryHidden').hidden = S.hide;
    if (!S.hide) {
      $('resMain').textContent = S.list.length + '問';
      $('resMsg').textContent = '次は同じ問題で、答えを思い出そう！';
    }
    const outcome = typingResult(S.hide, recalled, S.list.length, acc, kpm);
    $('resScore').textContent = outcome.rank + '  ・  ' + outcome.score + '点';
    const scope = setById(setId);
    const eligible = !S.session.excluded && (S.list.length === scope.items.length || S.list.length === 10);
    if (S.session.excluded) $('resMsg').textContent = uncountedMessage;
    $('drillRanking').hidden = !eligible;
    rankingEntry = null;
    if (eligible) setupRanking(outcome, scope, acc, kpm);
    const miss = hiddenRound.filter((i) => !S.recalled.has(D.items[i].id));
    const list = $('reviewList');
    list.innerHTML = '';
    for (const i of miss) {
      const it = D.items[i];
      const li = document.createElement('li');
      li.innerHTML = '<span class="rv-ask"></span><b class="rv-term"></b>';
      li.querySelector('.rv-ask').textContent = it.ask;
      if (it.flag) {
        const img = document.createElement('img');
        img.className = 'flag'; img.src = '/typing/flags/' + it.flag + '.svg'; img.alt = it.term + 'の国旗'; flagSize(img, it, 28, 64);
        li.querySelector('.rv-ask').replaceChildren(img);
      }
      li.querySelector('.rv-term').textContent = it.term === it.ans ? it.ans : `${it.term}（${it.ans}）`;
      list.appendChild(li);
    }
    $('reviewBox').hidden = !miss.length;
    $('retryMissBtn').hidden = !miss.length;
    $('retryMissBtn').onclick = () => start(miss, true);
    if (!S.session.excluded) ga('drill_finish', { subject: D.subject, set: setId, count: S.list.length, mode: S.hide ? "test" : "practice", recalled, acc, kpm });
    renderSets(); renderTiles();
    show('result');
    if (!S.hide) {
      if (EN) $('nextLesson').hidden = true;
      $('tryHidden').focus();
      return;
    }
    if (!S.session.excluded && EN && setId !== 'all') {
      const currentSet = setById(setId);
      const rest = remaining(currentSet);
      const next = rest.length ? currentSet : recommended();
      const button = $('nextLesson');
      button.hidden = !remaining(next).length;
      button.textContent = rest.length ? '残り' + rest.length + '語を練習' : '単元' + (D.sets.indexOf(next) + 1) + 'へ進む';
      button.onclick = () => {
        setId = next.id;
        start(pick(remaining(next), prefs.count));
      };
      if (!button.hidden) { button.focus(); return; }
    } else if (EN) $('nextLesson').hidden = true;
    $('againBtn').focus();
  }

  function quit() { if (S.running) commitProgress(); S.running = false; clearTimeout(S.timer); setId = null; renderSets(); updateStartLabel(); renderTiles(); show('home'); }

  /* ---------- キー入力 ---------- */
  const CODE_CHAR = { Minus: '-', Period: '.', Quote: "'", Space: ' ' };
  for (let c = 65; c <= 90; c++) CODE_CHAR['Key' + String.fromCharCode(c)] = String.fromCharCode(c + 32);
  for (let d = 0; d <= 9; d++) CODE_CHAR['Digit' + d] = String(d);

  function keyChar(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return '';
    // 英語は e.key（JIS配列の ' など）を優先。日本語入力中は物理キーで判定
    if (EN && e.key && e.key.length === 1 && /[ -~]/.test(e.key)) return e.key.toLowerCase();
    if (e.code === 'Digit7' && e.shiftKey && EN) return "'";
    return CODE_CHAR[e.code] || '';
  }

  window.addEventListener('keydown', (e) => {
    if (window.typingStudyOnly || e.target.closest?.('form')) return;
    if (S.running) {
      if (e.key === 'Escape') { e.preventDefault(); if (!e.repeat) restartUnit(); return; }
      if (e.target.closest && e.target.closest('button') && e.key === 'Enter') return;
      const unit = S.units && S.units[S.u];
      const spaceIsChar = EN && unit && unit.romans.includes(' ');
      if ((e.code === 'Space' || e.key === ' ') && !spaceIsChar) {
        e.preventDefault();
        if (!e.repeat && !S.revealed) reveal();
        return;
      }
      const ch = keyChar(e);
      if (!ch) return;
      e.preventDefault();
      if (!e.repeat) { S.session.observe(e); handleChar(ch); }
      return;
    }
    if (e.key === 'Escape' && !e.repeat && !$('ready').hidden) { show('home'); return; }
    const onControl = e.target.closest && e.target.closest('button,a,summary,input,textarea,select');
    if ((e.key === 'Enter') && !onControl && !e.repeat) {
      e.preventDefault();
      if (!$('ready').hidden) start();
      else if (!screens.home.hidden) prepare();
      else if (!screens.result.hidden) start(S.list, S.hide);
    }
  });

  $('prepareBtn').addEventListener('click', prepare);
  $('backToSets').addEventListener('click', () => {
    show('home');
    document.querySelector('.set.on')?.focus();
  });
  $('startBtn').addEventListener('click', () => start());
  function restartUnit() {
    if (!S.running) return;
    commitProgress();
    S.running = false;
    clearTimeout(S.timer);
    if (EN && prefs.speak) window.speechSynthesis?.cancel();
    prefs.flow = S.hide ? 'test' : 'auto';
    syncChips();
    show('home');
    prepare();
  }
  $('restartBtn').addEventListener('click', restartUnit);
  $('quitBtn').addEventListener('click', quit);
  $('revealBtn').addEventListener('click', (e) => { e.currentTarget.blur(); reveal(); });
  $('tryHidden').addEventListener('click', () => start(shuffle(S.list.slice()), true));
  $('againBtn').addEventListener('click', () => start(S.list, S.hide));
  $('homeBtn').addEventListener('click', quit);

  renderSets(); renderTiles(); syncChips(); updateStartLabel(); show('home');
})();
