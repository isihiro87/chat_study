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
  // かくして打つときの制限時間（1問ごと）。考える時間4秒＋1キーあたり0.9秒（1分に約67キー）。
  // 中学生の平均は1分に約23字（文部科学省 情報活用能力調査 R4・漢字かなまじりの視写）なので、
  // それよりゆとりを持たせ、ふつうの中学生が思い出して打ち切れる長さにしている。最低8秒、0.5秒きざみ
  const revealSecOf = (units) => Math.max(8, Math.ceil((4 + 0.9 * units.reduce((n, u) => n + u.disp.length, 0)) * 2) / 2);
  const REVEAL_MISSES = 3;   // かくしているとき、3回続けてまちがえたら答えを出す
  const STORE_KEY = 'tds-drill-v1';

  /* ---------- 記録（この端末だけ） ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  const store = load();
  store.s = store.s || {};
  store.p = store.p || {};
  function atlasPicture(it) {
    const box = document.createElement('div');
    box.className = 'atlas-assets';
    for (const [id, kind, alt] of [[it.mapFile,'map','赤い点の位置を答える地図'],[it.art,'art','名前を答えるイラスト']]) {
      if (!id) continue;
      const img = new Image();
      img.alt = alt;
      img.className = 'atlas-' + kind;
      img.src = '/typing/atlas/' + id + '.webp';
      box.appendChild(img);
    }
    return box;
  }
  const sentences = !!data.sentences;
  const counter = sentences ? '文' : '語';
  const gradeKey = sentences ? 'lastGrammarGrade' : 'lastPlayedGrade';
  const rules = store.englishRules ||= {};
  const spaceKey = sentences ? 'grammarSpace' : 'space';
  if (sentences) rules.grammarSpace ??= true;
  function optionalChar(ch) {
    return EN && ((ch === ' ' && !rules[spaceKey]) || (ch === ',' && !rules.comma) ||
      (ch === '.' && !rules.period) || ch === '?' || ch === '!');
  }
  function syncEnglishRules() {
    const enabled = [...document.querySelectorAll('[data-rule]')].filter(box=>box.checked);
    const labels = enabled.map(box => box.parentNode.textContent);
    $('inputSummary').textContent = labels.join('・') || '小文字でOK・空白や句読点は省略可';
  }
  function initialCourse(courses) {
    const linked = sentences && courses.find(c => '#' + c.grade === location.hash);
    if (linked) return linked;
    const last = courses.find(c => c.grade === store[gradeKey]);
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
  const raw = EN || D.mode === 'symbol' || D.mode === 'number' || D.mode === 'code';
  const records = () => (store.s[D.subject] ||= {});
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* 容量不足などは無視 */ } };
  const TITLE = D.title || '県庁所在地';   // ランキングや見出しに出す教科名
  const isCleared = (id) => records()[id]?.c > 0 || (EN && store.s.eitango?.[id]?.c > 0);

  const railway = D.mania === 'loop' || D.mania === 'rail';
  const prefs = Object.assign({ count: D.ordered ? 99999 : 10, flow: 'auto' }, D.ordered ? store.orderPrefs : store.p);
  const remaining = s => s.items.filter(i => !isCleared(D.items[i].id));
  if (D.mania && D.ordered) prefs.count = 99999;
  const recommended = () => D.sets.find(s => s.id !== 'all' && remaining(s).length) || D.sets[0];
  const needed = () => Math.max(0, Math.ceil(D.items.length * 0.75) - D.items.filter(it => isCleared(it.id)).length);
  let setId = null;
  if (EN) {
    for (const box of document.querySelectorAll('[data-rule]')) {
      const key = box.dataset.rule === 'space' ? spaceKey : box.dataset.rule;
      box.checked = !!rules[key];
      box.addEventListener('change', () => {
        rules[key] = box.checked;
        save();
        syncEnglishRules();
      });
    }
    syncEnglishRules();
    for (const tab of document.querySelectorAll('[data-grade]')) {
      if (data.lessonId && sentences) tab.href = '/typing/grammar/#' + tab.dataset.grade;
      if (!data.courses) continue;
      tab.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        D = data.courses.find(c => c.grade === tab.dataset.grade);
        if (sentences) history.replaceState(null, '', '#' + D.grade);
        setId = null;
        renderSets();
      });
    }
  }

  const ga = (name, params) => { try { if (window.gtag) window.gtag('event', name, params); } catch (e) { /* noop */ } };

  /* ---------- ホーム画面 ---------- */
  let composite;
  function setById(id) { if(composite&&id===composite.id)return composite;return D.sets.find((s) => s.id === id) || D.sets[0]; }

  function renderPreview() {
    const list = $('termList');
    const selected = setById(setId);
    const index = composite ? -1 : data.lessonId ? 0 : D.sets.indexOf(selected);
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
        row.dataset.id = it.id;
        row.insertCell().textContent = it.ask + (it.note ? '（' + it.note + '）' : '');
        const answer = row.insertCell();
        answer.className = 'a';
        answer.textContent = it.ans;
      }
      list.appendChild(t);
    }
    list.scrollTop = 0;
  }

  const science = D.subject === 'rika';
  let year = 1, field = '生物';
  const reviewGoal = 30;
  // 見て打つ・かくして打つのどちらでも、単元で入力し終えた問題を一度だけ数える。
  function reviewRemaining(set) {
    if (!science || !set.review) return 0;
    const stats = records();
    const mixes = D.sets.filter(s => s.review && s.grade && (!set.grade || s.grade === set.grade));
    return mixes.reduce((left, mix) => {
      const played = mix.items.filter(i => {
        const rec = stats[D.items[i].id];
        return rec && (rec.typed || rec.c || rec.l);
      }).length;
      return left + Math.max(0, Math.min(reviewGoal,mix.items.length) - played);
    }, 0);
  }
  if (science) {
    document.querySelector('.science-filter').addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      year = Number(btn.dataset.year || year);
      field = btn.dataset.field || field;
      if (field === '環境' && year !== 3) field = '生物';
      setId = null;
      updateStartLabel();
      renderSets();
    });
  }
  function scienceGroup(s) {
    if (s.field === '総復習') return field === '総復習';
    if (s.grade !== year) return false;
    return field === '総復習' ? s.review : s.field === field;
  }

  function timingFor(set) {
    const saved = store.timing?.[D.subject]?.[set.id];
    if (saved) return saved;
    // 旧記録には範囲の解答率がないので、最後に練習した日のみを使う。
    if (D.ordered || set.id === 'all' || set.id.endsWith('-mix')) return;
    const seen = set.items.map(i => {
      const id = D.items[i].id;
      const rec = records()[id] || (EN && store.s.eitango?.[id]);
      return rec && !rec.range && rec.t;
    }).filter(Boolean);
    if (seen.length) return reviewTiming.record(null, 0, 0, Math.max(...seen));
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
          tab.querySelector('small').textContent = count + ' / ' + course.items.length + counter;
        }
        if (tab.dataset.grade === D.grade) tab.setAttribute('aria-current', 'true');
        else tab.removeAttribute('aria-current');
      }
      const left = needed();
      const done = D.items.filter(it => isCleared(it.id)).length;
      $('gradeProgress').textContent = D.label + ' ・ 見ずに打てた ' + done + ' / ' + D.items.length + counter;
      const review = $('gradeReview');
      review.replaceChildren();
      if (left) review.textContent = '🔒 あと' + left + counter + 'で「' + D.label + 'ぜんぶ」に挑戦！（75％で解放）';
      updateStartLabel();
    }
    if (science) {
      for (const b of document.querySelectorAll('#scienceGrades button')) b.setAttribute('aria-pressed', String(+b.dataset.year === year));
      for (const b of document.querySelectorAll('#scienceFields button')) {
        b.hidden = b.dataset.field === '環境' && year !== 3;
        b.setAttribute('aria-pressed', String(b.dataset.field === field));
      }
    }
    if (science && field === '総復習') {
      const help = document.createElement('p');
      help.className = 'review-help';
      help.textContent = '各学年で異なる' + reviewGoal + '問を打ち終えると、その学年の総復習ができます。3学年すべてで達成すると全学年ミックスも開きます。「見て打つ」「かくして打つ」のどちらでもOK！';
      box.appendChild(help);
    }
    const suggested = EN && recommended();
    for (const [index, s] of D.sets.entries()) {
      if (science && !scienceGroup(s)) continue;
      if (s.heading) {
        const heading = document.createElement('h3');
        heading.className = 'set-heading';
        heading.textContent = s.heading;
        box.appendChild(heading);
      }
      const timing = timingFor(s);
      const review = EN && s.id === 'all';
      if (review && needed()) continue;
      const done = s.items.filter((i) => isCleared(D.items[i].id)).length;
      const b = document.createElement(s.path ? 'a' : 'button');
      if (s.path) b.href = s.path;
      else b.type = 'button';
      b.className = 'set' + (s.id === setId ? ' on' : '') + (done === s.items.length ? ' full' : '');
      b.setAttribute('aria-pressed', s.id === setId ? 'true' : 'false');
      b.innerHTML = `<span class="set-name"></span><span class="set-meta">${done}/${s.items.length}</span>`;
      b.querySelector('.set-name').textContent = s.name;
      if (s.meta) b.querySelector('.set-meta').textContent = s.meta;
      else if (D.ordered) b.querySelector('.set-meta').textContent = '第' + (s.items[0]+1) + '代 → 第' + (s.items.at(-1)+1) + '代';
      if (science) {
        const tag = document.createElement('span');
        tag.className = 'science-tag';
        const left = reviewRemaining(s);
        b.disabled = left > 0;
        tag.textContent = left ? '🔒 あと' + left + '問' : s.field;
        b.prepend(tag);
        b.dataset.field = s.field;
        b.querySelector('.set-name').textContent = field === '総復習' ? s.name : s.name.split('・').slice(1).join('・');
        const meta = b.querySelector('.set-meta');
        meta.textContent = '見ずに正解 ' + done + ' / ' + s.items.length + '問';
        if (left) {
          const grades = s.grade ? [s.grade] : [1,2,3];
          meta.textContent = grades.map(g => '中' + g + ' ' + (reviewGoal - reviewRemaining(setById(g+'-mix'))) + '/' + reviewGoal).join('　');
        }
      }
      if (EN && !review) {
        const badge = document.createElement('span');
        badge.className = 'lesson-number';
        badge.textContent = String(index + 1).padStart(2, '0');
        b.prepend(badge);
        if (s === suggested && done < s.items.length && !timing) {
          b.classList.add('suggested');
          const flag = document.createElement('span');
          flag.className = 'suggestion';
          flag.textContent = '★ おすすめ';
          badge.after(flag);
          if (done) b.querySelector('.set-meta').prepend('つづきから ・ ');
        }
      }
      if (!s.path) b.addEventListener('click', () => {
        // もう選んである範囲をもう一度押したら、スタートボタンを押したのと同じ（スタート画面へ）
        if (setId === s.id && !window.typingStudyOnly) return prepare();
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
      reviewTiming.mark(b, timing);
      (review ? $('gradeReview') : box).appendChild(b);
    }
    reviewTiming.guide(box);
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
      card.title = count ? (it.country ? it.country + '：' : '') + it.term + ' ・ 見ずに打てた ' + count + '回' : '？？？';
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
  // 場所の中心がぜんぶ入る範囲（まわりに少し余白）。形の外わくではなく中心で測る
  // （東京都は小笠原諸島まで入っていて、外わくだと南に長くなりすぎる）
  // 沖縄県は日本地図の左下に枠で載せているので、沖縄が入る回は枠ごと入れる
  function cropAround(items, V, svg) {
    const pts = items.map((it) => V.marks[it.map]).filter(Boolean);
    // ほとんど全部が出る回（全国など）は地図全体をそのまま見せる
    if (pts.length >= Object.keys(V.marks).length * 0.9) return '0 0 ' + V.w + ' ' + V.h;
    // 沖縄県（右下の枠の中）は範囲の計算に入れない。入れると九州・沖縄で九州が小さくなる。
    // 枠が切り取りからはみ出すときは、あとで okinawaInset が切り取りの右下に小さく載せなおす
    if (svg?.querySelector('.inset-line') && items.some((it) => it.map !== 'jp-47')) {
      const i = pts.indexOf(V.marks['jp-47']);
      if (i >= 0) pts.splice(i, 1);
    }
    const x0 = Math.min(...pts.map((q) => q[0])), y0 = Math.min(...pts.map((q) => q[1]));
    const x1 = Math.max(...pts.map((q) => q[0])), y1 = Math.max(...pts.map((q) => q[1]));
    const pad = 60 + Math.max(x1 - x0, y1 - y0) * 0.15;
    const w = Math.min(V.w, x1 - x0 + pad * 2), h = Math.min(V.h, y1 - y0 + pad * 2);
    const x = Math.max(0, Math.min(V.w - w, (x0 + x1 - w) / 2)), y = Math.max(0, Math.min(V.h - h, (y0 + y1 - h) / 2));
    return [x, y, w, h].map((v) => Math.round(v)).join(' ');
  }
  // 日本地図の切り取りに沖縄の枠が入りきらないとき、枠の中身を切り取りの右下へ縮めて写す
  function okinawaInset(svg, crop, wanted) {
    svg.querySelector('.oki-inset')?.remove();
    const frame = svg.querySelector('.inset-line');
    if (!frame || !wanted) return;
    const [x, y, w, h] = crop.split(' ').map(Number);
    const [fx, fy, fw, fh] = ['x', 'y', 'width', 'height'].map((k) => +frame.getAttribute(k));
    if (fx >= x && fy >= y && fx + fw <= x + w && fy + fh <= y + h) return;   // 入っている
    const k = Math.min(1, (w * 0.34) / fw, (h * 0.34) / fh), m = Math.min(w, h) * 0.02;
    const tx = x + w - fw * k - m, ty = y + h - fh * k - m;
    const NS = 'http://www.w3.org/2000/svg';
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'oki-inset');
    g.setAttribute('transform', 'translate(' + tx + ' ' + ty + ') scale(' + k + ') translate(' + -fx + ' ' + -fy + ')');
    const bg = frame.cloneNode(); bg.setAttribute('class', 'inset-line oki-bg'); g.appendChild(bg);
    const oki = svg.querySelector('.land [data-id="jp-47"]');
    if (oki) g.appendChild(oki.cloneNode(true));
    svg.appendChild(g);
  }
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
      if (view.zoom) {   // 日本地図: この回に出る都道府県がぜんぶ入る範囲で固定する（問題ごとに地図が動くと見づらい）
        if (S.mapCropFor !== S.list) { S.mapCropFor = S.list; S.mapCrop = cropAround(S.list.map((i) => D.items[i]).filter((x) => x.view === it.view), view, svg); }
        svg.setAttribute('viewBox', S.mapCrop);
        okinawaInset(svg, S.mapCrop, S.list.some((i) => D.items[i].map === 'jp-47'));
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

  // 地図ページの一覧: 練習する範囲の場所を地図にぬる。押すと名前が出る
  // （地図は押すまで名前が出ないので、このページには「答えをかくす」が無い）
  let previewPick = null;
  function renderMapPreview(selected) {
    const box = $('mapPreview');
    const items = selected.items.map((i) => D.items[i]);
    const views = [...new Set(items.map((it) => it.view))];
    box.replaceChildren();
    previewPick = null;
    // 地図が何枚もあるとき（「ぜんぶ」など）は、名前を押した地図のすぐ下に出す（下にまとめると地図から遠くなる）
    const many = views.length > 1;
    $('mapCaption').hidden = many;
    $('mapCaption').textContent = '地図の色のついた場所を押すと、名前が出ます';
    for (const view of views) {
      const fig = document.createElement('div');
      fig.className = 'preview-map'; fig.dataset.view = view;
      const cell = document.createElement('div');
      cell.className = 'preview-cell';
      cell.appendChild(fig);
      if (many) { const cap = document.createElement('p'); cap.className = 'map-caption small'; cap.setAttribute('aria-live', 'polite'); cell.appendChild(cap); }
      box.appendChild(cell);
      mapSvg(view).then((text) => {
        fig.innerHTML = text;
        const svg = fig.querySelector('svg');
        const mine = items.filter((it) => it.view === view);
        for (const it of mine) {
          const path = svg.querySelector('[data-id="' + it.map + '"]');
          if (path) { path.classList.add('in'); path.dataset.item = it.id; }
        }
        if (D.views[view].zoom) {   // 日本地図は、えらんだ地方のまわりだけを大きく
          const crop = cropAround(mine, D.views[view], svg);
          svg.setAttribute('viewBox', crop);
          okinawaInset(svg, crop, mine.some((it) => it.map === 'jp-47'));
        }
        // 小さい国は、押しやすいように丸をつける（丸を押しても選べる）
        for (const it of mine) {
          const [cx, cy, r] = D.views[view].marks[it.map] || [];
          if (!r) continue;
          const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          c.setAttribute('class', 'spot'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r * 0.7);
          c.dataset.item = it.id;
          svg.appendChild(c);
        }
      }).catch(() => { fig.textContent = '地図を読みこめませんでした'; });
    }
  }
  function pickPreview(id) {
    const it = D.items.find((x) => x.id === id);
    if (!it) return;
    for (const el of document.querySelectorAll('#mapPreview .on, #termList .chip-group .on')) el.classList.remove('on');
    const path = document.querySelector('#mapPreview .preview-map[data-view="' + it.view + '"] [data-id="' + it.map + '"]');
    if (path) { path.classList.add('on'); path.parentNode.appendChild(path); }
    document.querySelector('#mapPreview .preview-map[data-view="' + it.view + '"] .oki-inset [data-id="' + it.map + '"]')?.classList.add('on');
    document.querySelector('#mapPreview .spot[data-item="' + id + '"]')?.classList.add('on');
    document.querySelector('#termList .chip-group li[data-id="' + id + '"]')?.classList.add('on');
    const fig = document.querySelector('#mapPreview .preview-map[data-view="' + it.view + '"]');
    const cap = fig?.parentNode.querySelector('.map-caption') || $('mapCaption');
    for (const other of document.querySelectorAll('#mapPreview .map-caption')) if (other !== cap) other.textContent = '';
    cap.replaceChildren(document.createTextNode(it.term + ' '), Object.assign(document.createElement('small'), { textContent: it.ans }));
    previewPick = id;
  }
  if ($('mapPreview')) {
    $('mapPreview').addEventListener('click', (e) => { const id = e.target.closest('[data-item]')?.dataset.item; if (id) pickPreview(id); });
    $('termList').addEventListener('click', (e) => {
      const id = e.target.closest('.chip-group li[data-id]')?.dataset.id;
      if (id) { pickPreview(id); const it = D.items.find((x) => x.id === id); (document.querySelector('#mapPreview .preview-map[data-view="' + it.view + '"]') || $('mapPreview')).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    });
  }

  // おぼえなおす: 地図の問題は、文字の問題文のかわりに答えのまわりの小さい地図を出す。
  // 地図は大きいので、画面に入ってからかく
  const thumbObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { thumbObserver.unobserve(e.target); drawThumb(e.target); }
  }, { rootMargin: '200px' }) : null;
  function mapThumb(it) {
    const fig = document.createElement('div');
    fig.className = 'rv-map'; fig.dataset.item = it.id;
    fig.setAttribute('role', 'img'); fig.setAttribute('aria-label', it.term + 'の場所');
    if (thumbObserver) thumbObserver.observe(fig); else drawThumb(fig);
    return fig;
  }
  function drawThumb(fig) {
    const it = D.items.find((x) => x.id === fig.dataset.item);
    mapSvg(it.view).then((text) => {
      fig.innerHTML = text;
      const svg = fig.querySelector('svg'), view = D.views[it.view];
      const path = svg.querySelector('[data-id="' + it.map + '"]');
      path.classList.add('on'); path.parentNode.appendChild(path);
      // 答えの形の2.5倍（小さすぎるときは地図の3割・大きくても5割5分）を、地図からはみ出さないように切りとる
      const b = path.getBBox(), [cx, cy, r] = view.marks[it.map];
      // 大きすぎる形（東京都は小笠原諸島まで入る・ロシアなど）は地図の55％まで
      const w = Math.min(view.w * 0.55, Math.max(b.width * 2.5, b.height * 2.5 * 10 / 7, view.w * 0.3)), h = w * 0.7;
      const x = Math.max(0, Math.min(view.w - w, cx - w / 2)), y = Math.max(0, Math.min(view.h - h, cy - h / 2));
      svg.setAttribute('viewBox', [x, y, w, h].join(' '));
      svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      if (r) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('class', 'mark'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', w * 0.09);
        svg.appendChild(c);
      }
    }).catch(() => { fig.textContent = it.ask; });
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

  const chooseCount = addCountShortcut($('homeBtn'));
  const syncCounts = setupTypingCounts($('countRow'));
  function syncChips() {
    for (const b of document.querySelectorAll('[data-flow]')) {
      b.classList.toggle('on', b.dataset.flow === prefs.flow);
      b.setAttribute('aria-pressed', String(b.dataset.flow === prefs.flow));
    }
  }

  // 単元の習得率は全例文で計算し、出題とプレビューだけを絞り込む。
  const filters = [...document.querySelectorAll('#sentenceFilters [data-filter]')];
  function matchingItems(set) {
    if (!sentences) return set.items;
    return set.items.filter(i => filters.some(box => box.checked && D.items[i].level === Number(box.value)));
  }
  function filterPreview() {
    const ids = new Set(matchingItems(setById(setId)).map(i => D.items[i].id));
    for (const row of knownRows()) row.hidden = !ids.has(row.dataset.id);
    $('previewCount').textContent = ids.size + '文';
    updateKnownCount();
  }
  if (sentences) {
    const refresh = () => {
      $('resetFilters').textContent = filters.every(box => box.checked) ? 'リセット' : 'すべて選択';
      updateStartLabel();
      filterPreview();
    };
    $('sentenceFilters').addEventListener('change', refresh);
    $('resetFilters').addEventListener('click', () => {
      const all = filters.every(box => box.checked);
      for (const box of filters) box.checked = !all || box.defaultChecked;
      refresh();
    });
  }

  function updateStartLabel() {
    const s = setById(setId);
    const pool = matchingItems(s);
    const n = Math.min(prefs.count, pool.length);
    const lesson = EN && !composite && s.id !== 'all';
    $('prepareBtn').hidden = !setId || window.typingStudyOnly;
    if (!setId) return;
    $('chosenLesson').textContent = lesson ? D.label + ' ・ 単元' + (D.sets.indexOf(s) + 1) : EN ? '学年のまとめ' : TITLE;
    syncCounts(pool.length, prefs.count);
    $('startSub').textContent = s.name + '・' + n + '問';
    $('readyLabel').textContent = window.typingStudyOnly ? '予習・復習' : lesson ? D.label + ' ・ 単元' + (D.sets.indexOf(s) + 1) : 'タイピング練習';
    $('readyName').textContent = s.name;
    $('readyFlow').textContent = railway ? s.meta.replace(/・[0-9]+駅$/, '')+'・'+n+'駅' : n + '問';
    if (sentences) {
      $('startBtn').disabled = !n;
      $('readyFlow').textContent = n
        ? '該当 ' + pool.length + '文 ／ 出題 ' + n + '問'
        : '該当する例文がありません。条件を変えてください。';
    }
  }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-count]');
    const f = e.target.closest('[data-flow]');
    if (c) { prefs.count = Number(c.dataset.count); }
    else if (f) { prefs.flow = f.dataset.flow; }
    else return;
    if (!(D.ordered && D.mania)) store[D.ordered ? 'orderPrefs' : 'p'] = prefs;
    save(); syncChips(); updateStartLabel();
    if (e.detail) (f || c).blur();
  });

  // 一覧の「答えをかくす」
  const toggle = $('toggleAnswers');
  // 複数の地域を含むときは見出しを一時的にまとめ、選択範囲全体で混ぜる。
  let restoreList = null;
  const mix = document.createElement('button');
  mix.type = 'button';
  mix.id = 'shuffleTerms';
  mix.className = 'btn';
  mix.textContent = '順番シャッフル';
  mix.setAttribute('aria-controls', 'termList');
  if (!D.ordered) document.querySelector('.list-tools')?.insertBefore(mix, toggle?.nextSibling || null);
  mix.addEventListener('click', () => {
    const list = $('termList');
    // 国旗の tbody は display:contents なので、表示中の行で判定する。
    const groups = [...list.querySelectorAll('tbody, .chip-group ul')].filter(g => [...g.children].some(row => row.offsetParent !== null));
    const rows = groups.flatMap(g => [...g.children]).filter(row => row.offsetParent !== null);
    if (rows.length < 2) return;
    if (!restoreList) {
      const originals = groups.map(g => [g, [...g.children]]);
      const labels = groups.map(g => g.parentElement.querySelector('caption, h3')).filter(Boolean);
      const titles = labels.map(el => el.textContent);
      if (groups.length > 1) {
        labels.forEach(el => { el.textContent = $('previewName').textContent; });
        for (const g of groups.slice(1)) groups[0].append(...g.children);
      }
      restoreList = () => {
        originals.forEach(([g,items]) => g.replaceChildren(...items));
        labels.forEach((el,i) => { el.textContent = titles[i]; });
        restoreList = null;
      };
    }
    const first = rows[0];
    shuffle(rows);
    if (rows[0] === first) rows.push(rows.shift());
    groups[0].append(...rows);
    list.scrollTop = 0;
  });
  function setAnswersHidden(on) {
    toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    toggle.textContent = on ? '答えを見せる' : '答えをかくす';
    $('termList').classList.toggle('masked', on);
    for (const row of $('termList').querySelectorAll('tr.shown')) row.classList.remove('shown');
  }
  if (toggle) toggle.addEventListener('click', () => setAnswersHidden(toggle.getAttribute('aria-pressed') !== 'true'));
  function syncAnswers() {
    if (!toggle || !$('termList').classList.contains('masked')) return;
    const rows = [...$('termList').querySelectorAll('tbody tr')].filter(row => row.offsetParent !== null);
    if (rows.length && rows.every(row => row.classList.contains('shown'))) setAnswersHidden(false);
  }

  $('termList').addEventListener('click', e => {
    if (e.target.closest('.known-btn')) return;
    if (!$('termList').classList.contains('masked')) return;
    e.target.closest('tbody tr')?.classList.toggle('shown');
    syncAnswers();
  });

  // 一覧の「覚えた」チェック。この端末に保存し、「覚えていないものだけ表示」で覚えたものをかくせる。
  // 行に問題のIDを付ける: 国旗は生成時に付いている。県庁所在地は都道府県名、英単語は単元の表の順番から
  {
    const byName = new Map(D.items.map((it) => [it.ask.split('の')[0], it.id]));
    $('termList').querySelectorAll('table:not(.dynamic)').forEach((t, ti) => {
      [...t.tBodies[0].rows].forEach((row, j) => {
        if (row.dataset.id) return;
        const id = EN ? D.items[(data.lessonId ? setById(data.lessonId) : D.sets[ti])?.items[j]]?.id : byName.get(row.cells[0].textContent);
        if (id) row.dataset.id = id;
        if (D.mode === 'symbol') row.dataset.atomicNumber = String(j + 1);
      });
    });
  }
  if (D.atlas) {
    const zoom = document.createElement('dialog');
    zoom.className = 'atlas-zoom';
    zoom.setAttribute('aria-label', '問題の画像を拡大');
    zoom.innerHTML = '<button type="button" class="btn" autofocus>閉じる</button><img alt="">';
    document.body.append(zoom);
    zoom.addEventListener('click', () => zoom.close());
    const enlarge = (img) => {
      const picture = zoom.querySelector('img');
      picture.src = img.src;
      picture.alt = img.alt;
      zoom.showModal();
    };
    for (const img of $('termList').querySelectorAll('.atlas-assets img')) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', img.alt + 'を拡大');
      img.title = '拡大する';
      img.addEventListener('click', e => {
        e.stopPropagation();
        enlarge(img);
      });
      img.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        e.stopPropagation();
        enlarge(img);
      });
    }
  }
  const known = () => (store.known ||= {});
  const knownRows = () => [...$('termList').querySelectorAll('tbody tr[data-id]')];
  function addKnownButton(row) {
    if (row.querySelector('.known-btn')) return;
    const td = document.createElement('td');
    td.className = 'known-cell';
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'known-btn'; b.title = '覚えた'; b.setAttribute('aria-label', '覚えた');
    const on = !!known()[row.dataset.id];
    b.setAttribute('aria-pressed', String(on));
    row.classList.toggle('known', on);
    td.appendChild(b); row.appendChild(td);
  }
  function updateKnownCount() {
    syncAnswers();
    if (!$('knownCount')) return;
    const rows = knownRows();
    rows.forEach(addKnownButton);
    const shown = rows.filter((row) => !row.hidden && !row.closest('table').hidden);
    $('knownCount').textContent = '覚えた ' + shown.filter((row) => known()[row.dataset.id]).length + ' / ' + shown.length;
    const remaining = shown.filter(row => !row.classList.contains('known')).length;
    $('printUnknown').disabled = !remaining;
    $('printUnknown').style.opacity = remaining ? '1' : '.5';
    $('printUnknown').textContent = remaining ? '未暗記の' + remaining + '件を印刷' : '未暗記の項目はありません';
    const only = $('termList').classList.contains('only-unknown');
    for (const table of $('termList').querySelectorAll('table')) {
      table.classList.toggle('all-known', only && ![...table.tBodies[0].rows].some((row) => !row.hidden && !row.classList.contains('known')));
    }
  }
  if (knownRows().length || EN) {
    knownRows().forEach(addKnownButton);
    const box = document.createElement('div');
    box.className = 'known-tools';
    box.innerHTML = '<label><input type="checkbox" id="onlyUnknown"> 覚えていないものだけ表示</label><span id="knownCount"></span><button type="button" class="known-reset" id="knownReset">リセット</button>';
    document.querySelector('.list-tools').after(box);
    box.style.flexWrap='wrap';
    const printButton = document.createElement('button');
    printButton.type = 'button';
    printButton.id = 'printUnknown';
    printButton.className = 'btn';
    printButton.setAttribute('aria-haspopup', 'dialog');
    printButton.style.cssText = 'display:block;margin:16px auto 0;max-width:100%;padding:11px 20px;background:#eaf3ff;color:#175ab4;border-color:#aacdfb';
    $('termList').after(printButton);
    printButton.onclick=async()=>{
      const rows=knownRows().filter(row=>!row.hidden && !row.closest('table').hidden).filter(row=>!row.classList.contains('known'));
      if(!rows.length)return;
      try{
        const {preview}=await import('/typing/worksheet.js');
        await preview($('previewName').textContent.trim(), rows);
      }catch(error){
        console.error(error);
        alert('印刷プレビューを開けませんでした。通信環境を確認してから、もう一度お試しください。');
      }
    };
    $('onlyUnknown').addEventListener('change', (e) => { $('termList').classList.toggle('only-unknown', e.target.checked); updateKnownCount(); });
    // 「リセット」: いま一覧に出ている範囲の「覚えた」をぜんぶ外す
  {
    $('knownReset').addEventListener('click', () => {
      for (const row of knownRows().filter((r) => !r.hidden && !r.closest('table').hidden)) {
        delete known()[row.dataset.id];
        row.classList.remove('known');
        row.querySelector('.known-btn')?.setAttribute('aria-pressed', 'false');
      }
      save();
      updateKnownCount();
    });
  }
    $('termList').addEventListener('click', (e) => {
      const b = e.target.closest('.known-btn');
      if (!b) return;
      const row = b.closest('tr'), on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      row.classList.toggle('known', on);
      if (on) known()[row.dataset.id] = 1; else delete known()[row.dataset.id];
      save();
      updateKnownCount();
    });
  }

  /* ---------- 画面切りかえ ---------- */
  const screens = { home: $('home'), play: $('play'), result: $('result') };
  function prepare() {
    if (!setId) return;
    restoreList?.();
    updateStartLabel();
    const selected = setById(setId);
    if (reviewRemaining(selected)) return;
    if (D.ordered) {
      const body = $('termList').querySelector('tbody');
      const rows = new Map([...body.rows].map(row => [row.dataset.id, row]));
      body.append(...selected.items.map(i => rows.get(D.items[i].id)));
      if (railway) selected.items.forEach((id,n)=>{
        rows.get(D.items[id].id).cells[0].textContent=(n+1)+'駅目';
      });
    }
    if (EN) { renderPreview(); updateKnownCount(); }
    else {
      const names = new Set(selected.items.map(i => D.items[i].ask.split('の')[0]));
      const ids = new Set(selected.items.map(i => D.items[i].id));
      for (const table of document.querySelectorAll('#termList table')) {
        for (const row of table.tBodies[0].rows) row.hidden = row.dataset.id ? !ids.has(row.dataset.id) : !names.has(row.cells[0].textContent);
        table.hidden = !table.querySelector('tbody tr:not([hidden])');
      }
      for (const group of document.querySelectorAll('#termList .chip-group')) {
        for (const li of group.querySelectorAll('li[data-id]')) li.hidden = !ids.has(li.dataset.id);
        group.hidden = !group.querySelector('li:not([hidden])');
      }
      if (D.views) renderMapPreview(selected);
      updateKnownCount();
    }
    $('previewName').textContent = selected.name + (sentences ? 'の例文一覧' : EN ? 'の英単語一覧' : D.listSuffix || 'の' + TITLE);
    if (D.recallOnly) setAnswersHidden(true);
    else if (toggle?.getAttribute('aria-pressed') === 'true') toggle.click();
    if (sentences) filterPreview();
    else $('previewCount').textContent = selected.items.length + '問';
    $('ready').hidden = false;
    document.body.dataset.screen = 'ready';
    window.qaSet = data.lessonId ? '' : (data.courses ? D.grade + '/' : '') + selected.id;
    window.updateQuizLink?.();
    window.scrollTo(0, 0);
    $(window.typingStudyOnly ? 'backToSets' : 'startBtn').focus({ preventScroll: true });
  }

  function show(name) {
    if (name === 'home') S.activity?.stop();
    $('ready').hidden = true;
    for (const k in screens) screens[k].hidden = k !== name;
    document.body.dataset.screen = name;
    window.qaSet = '';
    window.updateQuizLink?.();
    window.scrollTo(0, 0);
  }

  /* ---------- プレイ ---------- */
  const S = { running: false };

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // まだ見ずに打てていない問題を先に出す
  function pick(indices, n) {
    if (D.ordered) return indices.slice(0, n);
    const fresh = shuffle(indices.filter((i) => !isCleared(D.items[i].id)));
    const old = shuffle(indices.filter((i) => isCleared(D.items[i].id)));
    const order = fresh.concat(old);
    if (!science || n === indices.length) return order.slice(0, n);
    // 同じ答えの出題を避ける。
    const seen = new Set(), unique = [], rest = [];
    for (const i of order) {
      const ans = D.items[i].ans;
      (seen.has(ans) ? rest : unique).push(i);
      seen.add(ans);
      if (unique.length === n) return unique;
    }
    return unique.concat(rest).slice(0, n);
  }

  function start(indices, hide = prefs.flow === "test", original = null) {
    if (window.typingStudyOnly || S.running || !setId) return;
    if (D.recallOnly) hide = true;
    const s = setById(setId);
    if (reviewRemaining(s) || (EN && s.id === 'all' && needed())) return;
    const pool = indices || matchingItems(s);
    if (!pool.length) return;
    const session = new TypingSession();
    const list = indices || pick(pool, Math.min(prefs.count, pool.length));
    Object.assign(S, {
      running: true, hide, k: 0, list, original, session, metrics:window.itemStats?.typing(), pending: [], committed: false,
      keys: 0, miss: 0, t0: performance.now(), recalled: new Set(),
    });
    if(!composite && (list.length === s.items.length || typingCounts.includes(list.length)))
      session.begin(D.subject+'-'+s.id,hide?'recall-v2':'copy-v2',list.length);
    show('play');
    $('plSet').textContent = D.subject === 'kokki' ? '国旗' : s.name;
    $('plPhase').textContent = hide ? 'かくして打つ' : '見て打つ';
    $('plPhase').className = 'phase ' + (hide ? 'hide' : 'see');
    runCountdown(() => {
      S.activity = window.studyMetrics?.begin('typing', [D.subject,D.grade,setId].filter(Boolean).join('/'), original ? 'review' : composite ? 'mix' : 'standard');
      S.t0 = performance.now();
      nextQuestion(true);
    });
  }

  // スタートの前に 3・2・1（歴史タイピングと同じ間隔）。数えている間はキーを受けつけない
  function runCountdown(done) {
    const box = $('countdown'), num = $('countNum');
    let n = 3;
    S.counting = true;
    box.hidden = false;
    const show1 = () => { num.textContent = n; num.style.animation = 'none'; void num.offsetWidth; num.style.animation = ''; };
    show1();
    const tick = () => {
      if (--n > 0) { show1(); S.cdTimer = setTimeout(tick, 650); return; }
      stopCountdown();
      done();
    };
    S.cdTimer = setTimeout(tick, 650);
  }
  function stopCountdown() {
    if (!S.counting) return;
    clearTimeout(S.cdTimer);
    S.counting = false;
    $('countdown').hidden = true;
  }

  function current() { return D.items[S.list[S.k]]; }

  function graphCopy(it) {
    return document.querySelector('#termList [data-id="' + it.id + '"] .geo-chart').cloneNode(true);
  }

  function nextQuestion(first) {
    if (!first && ++S.k >= S.list.length) return finish();
    const it = current();
    S.units = raw ? R.compileRaw(it.ans) : R.compileKana(it.ans);
    if (EN && rules.case) for (const unit of S.units) unit.romans = [unit.disp];
    S.activity?.step(S.k+1,S.list.length);
    S.metrics?.begin(it.id,it.ask,it.term||it.ans,S.hide);
    S.u = 0; S.buf = ''; S.revealed = !S.hide; S.lookedNow = false; S.missRun = 0;
    $('ask').textContent = EN && it.note ? it.ask + '（' + it.note + '）' : it.ask;
    if (railway) {
      const order = setById(setId).items;
      const pos = order.indexOf(S.list[S.k]);
      $('ask').textContent = !S.hide ? it.ask : pos===0 ? '出発駅　'+it.ask : D.items[order[pos-1]].ask+' の次は？';
    }
    if (D.atlas) $('ask').prepend(atlasPicture(it));
    if (D.subject === 'graph') $('ask').prepend(graphCopy(it));
    const flag = $('askFlag');
    if (it.view) showAskMap(it);
    if (flag) { flag.hidden = !it.flag; if (it.flag) { flag.src = '/typing/flags/' + it.flag + '.svg'; flagSize(flag, it, 170, 300); } }
    if (D.mode === 'symbol' && S.k) {
      const prev = D.items[S.list[S.k-1]];
      $('plSet').textContent = '✓ ' + prev.ask + ' → ' + prev.ans;
    }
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
    if (S.revealed || D.recallOnly) { bar.style.width = '0'; return; }
    void bar.offsetWidth;
    const sec = revealSecOf(S.units);
    bar.style.transition = `width ${sec}s linear`; bar.style.width = '0';
    S.timer = setTimeout(()=>reveal('timeout'), sec * 1000);
  }

  function reveal(reason='manual') {
    if (!S.running || S.revealed) return;
    clearTimeout(S.timer);
    S.activity?.action('reveal');
    S.metrics?.reveal(reason);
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
    S.metrics?.miss(S.u,unit.disp);
    S.miss++;
    if (!D.recallOnly && ++S.missRun >= REVEAL_MISSES) reveal('misses');
    const box = $('answerBox');
    box.classList.remove('ng'); void box.offsetWidth; box.classList.add('ng');
  }

  function ok() {
    S.missRun = 0;
    while (S.u < S.units.length && optionalChar(S.units[S.u].disp)) advance();
    if (S.u >= S.units.length) return complete();
    render();
  }

  function advance() { S.units[S.u].done = S.buf; S.u++; S.buf = ''; }

  function complete() {
    S.metrics?.complete();
    clearTimeout(S.timer);
    const it = current();
    render();
    if (S.hide) {
      if (!S.lookedNow) S.recalled.add(it.id);
      S.pending.push({ id: it.id, looked: S.lookedNow, t: Date.now() });
    } else if (science) {
      S.pending.push({ id: it.id, t: Date.now() });
    }
    $('term').textContent = it.term; $('term').hidden = it.term === it.ans;
    nextQuestion(false);
  }


  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

  // 答えの表示。かくすラウンドで答えを見ていないときは、打った分だけ見せる
  function render() {
    const hideRest = !S.revealed;
    if (raw) {
      let h = '';
      S.units.forEach((u, i) => {
        if (EN && u.disp === ' ') {
          h += '<span class="' + (i === S.u ? 'cur' : 'rest') + '">' + (i === S.u ? '␣' : '&nbsp;') + '</span><wbr>';
          return;
        }
        if (EN && /[,.!?]/.test(u.disp)) {
          h += '<span class="' + (i === S.u ? 'cur' : i < S.u ? 'typed' : 'rest') + '">' + u.disp + '</span>';
          return;
        }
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
      // 「うぇ」「きゃ」も、伏せ字はローマ字の入力単位ではなく、かな1文字につき1つ。
      const label = hideRest && i >= S.u ? '・'.repeat(u.kana.length) : esc(u.kana);
      if (i < S.u) {
        kana += `<span class="typed">${label}</span>`;
        roman += `<span class="typed">${esc(u.done || u.disp)}</span>`;
      } else if (i === S.u) {
        const cand = u.romans.find((r) => r.startsWith(S.buf)) || u.disp;
        kana += `<span class="cur">${label}</span>`;
        roman += `<span class="typed">${esc(S.buf)}</span>` + (hideRest ? '' : `<span class="rest">${esc(cand.slice(S.buf.length))}</span>`);
      } else {
        kana += `<span class="rest">${label}</span>`;
        if (!hideRest) roman += `<span class="rest">${esc(u.disp)}</span>`;
      }
    });
    $('kanaLine').innerHTML = D.recallOnly && hideRest ? '' : kana;
    $('romanLine').innerHTML = roman || '&nbsp;';
    $('romanLine').className = 'roman-line';
  }

  let rankingEntry = null;
  function makeEntry(outcome, scope, acc, kpm) {
    const index = D.sets.indexOf(scope);
    const era = EN ? (sentences ? '英文法 ' : '英単語 ') + (scope.id === 'all' ? scope.name : D.label + ' 単元' + (index + 1) + ' ' + scope.name) : TITLE + ' ' + scope.name;
    return { ...outcome, subjectId: D.subject + '-' + scope.id, era, param: S.list.length, acc, kpm };
  }
  function setupRanking(outcome, scope, acc, kpm) {
    rankingEntry=makeEntry(outcome,scope,acc,kpm);
    $('rankingTitle').textContent = (onlineReady ? '全国' : '端末内') + 'ランキング ・ ' + rankingLabel(outcome.mode, S.list.length);
    $('registerRank').disabled = false;
    $('rankName').readOnly = false;
    $('rankName').value = getProfile()?.name || '';
    $('rankNotice').textContent = onlineReady ? '公開用のニックネームを入力してね。本名は使わないでね。' : 'この端末にのみ記録します。';
  }

  $('rankForm').addEventListener('submit', async e => {
    e.preventDefault();
    const entry = rankingEntry;
    if (!entry || $('registerRank').disabled) return;
    const name = cleanName($('rankName').value);
    const note = $('rankNotice');
    if (!name || !canRegisterName(name)) {
      note.textContent = '別のニックネームを入力してください。';
      return;
    }
    $('registerRank').disabled = true;
    const result = await submitScore({...entry, name},S.session);
    if (entry !== rankingEntry) return;
    if (!result.ok) {
      $('registerRank').disabled = false;
      note.textContent = result.error;
      return;
    }
    setProfile(name);
    $('rankName').readOnly = true;
    note.textContent = '登録ずみ ✓　順位を確認中…';
    showPracticeBoard($('reviewBox'), entry.subjectId, entry.mode, entry.param, entry.score);
    const board = await fetchBoard(entry);
    if (entry !== rankingEntry) return;
    const place = 1 + board.rows.filter(r => r.score > entry.score).length;
    const where = board.online ? '全国' : '端末内';
    note.textContent = result.error ? '通信できなかったので端末に保存しました。' :
      result.skipped ? '登録済みの自己ベストは' + result.best + '点です。' :
      where + ' ・ ' + (place > 100 ? '上位100位圏外' : place + '位');
    showTop(board);
  });

  function showTop(board) {
    const list = $('rankEntries');
    list.replaceChildren();
    board.rows.slice(0, 10).forEach((row,i) => {
      const li = document.createElement('li');
      li.value = placeAt(board.rows,i);
      if (isAdminName(row.name)) li.innerHTML = CREATOR_NAME + CREATOR_BADGE;
      else li.textContent = row.name;
      li.append(' ・ ' + row.score + '点');
      list.appendChild(li);
    });
  }
  // 途中から自動入力が混ざった場合も、先に解いた分を含めて除外する。
  function commitProgress() {
    if (composite || S.session.excluded || S.committed) return;
    S.committed = true;
    ga('drill_start', { subject: D.subject, set: setId, count: S.list.length });
    if (EN) store[gradeKey] = D.grade;
    if (S.k >= S.list.length && !S.original) {
      const ranges = ((store.timing ||= {})[D.subject] ||= {});
      ranges[setId] = reviewTiming.record(ranges[setId], S.recalled.size, S.list.length);
    } else if (!EN && !S.pending.length) return;
    for (const {id, looked, t} of S.pending) {
      const rec = (records()[id] ||= { c: 0, l: 0 });
      if (looked === undefined) rec.typed = true;
      else if (looked) rec.l++;
      else rec.c++;
      rec.t = t;
      rec.range = setId;
    }
    S.pending.length = 0;
    save();
  }

  // ページを離れる場合も通常プレイの解答済み分を残す。
  window.addEventListener('pagehide', () => {
    if (!S.running) return;
    if (S.counting) { stopCountdown(); S.committed = true; }
    commitProgress();
    S.running = false;
    clearTimeout(S.timer);
    show('home');
    renderSets();
    renderTiles();
  });

  function finish() {
    S.activity?.stop(true);
    S.running = false;
    clearTimeout(S.timer);
    const sec = Math.max(1, Math.round(performance.now() - S.t0) / 1000);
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
    if (D.mode === 'symbol') {
      const last = D.items[S.list[S.list.length-1]];
      $('resStats').textContent += ' ・ 最後の問題　' + last.ask + ' → ' + last.ans;
    }
    const outcome = typingResult(S.hide, recalled, S.list.length, acc, kpm);
    $('resScore').textContent = outcome.rank + '  ・  ' + outcome.score + '点';
    const scope = setById(setId);
    S.session.finish(makeEntry(outcome,scope,acc,kpm),S.keys,S.miss,recalled,S.list.length,sec);
    S.metrics?.finish([D.subject,D.grade,setId].filter(Boolean).join('/'),!!(S.original||composite),S.session.excluded);
    commitProgress();
    $('reviewBox-practice')?.remove();
    $('rankEntries').replaceChildren();
    const eligible = !composite && !S.session.excluded && (S.list.length === scope.items.length || typingCounts.includes(S.list.length));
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
      if (D.atlas) li.querySelector('.rv-ask').prepend(atlasPicture(it));
      if (D.subject === 'graph') li.querySelector('.rv-ask').prepend(graphCopy(it));
      if (it.flag) {
        const img = document.createElement('img');
        img.className = 'flag'; img.src = '/typing/flags/' + it.flag + '.svg'; img.alt = (it.country || it.term) + 'の国旗'; flagSize(img, it, 28, 64);
        if (it.country) li.querySelector('.rv-ask').prepend(img);
        else li.querySelector('.rv-ask').replaceChildren(img);
      }
      if (it.view) li.querySelector('.rv-ask').replaceChildren(mapThumb(it));
      li.querySelector('.rv-term').textContent = it.term === it.ans ? it.ans : `${it.term}（${it.ans}）`;
      list.appendChild(li);
    }
    $('reviewBox').hidden = !miss.length;
    $('retryMissBtn').hidden = !miss.length;
    $('retryMissBtn').onclick = () => start(miss, true, S.original || S.list);
    chooseCount.hidden = $('countRow').hidden;
    $('retryAllBtn').hidden = !S.original;
    if (S.original) $('retryAllBtn').textContent = '全' + S.original.length + '問をはじめから';
    $('againBtn').textContent = S.original ? '復習した' + S.list.length + '問をもう一回' : 'もう一回';
    $('againBtn').classList.toggle('primary', !EN && !S.original);
    if (!S.session.excluded) ga('drill_finish', { subject: D.subject, set: setId, count: S.list.length, mode: S.hide ? "test" : "practice", recalled, acc, kpm });
    renderSets(); renderTiles();
    show('result');
    if (!S.hide) {
      if (EN) $('nextLesson').hidden = true;
      $('tryHidden').focus();
      return;
    }
    if (!composite && !S.session.excluded && EN && setId !== 'all') {
      const currentSet = setById(setId);
      const rest = matchingItems(currentSet).filter(i => !isCleared(D.items[i].id));
      const next = rest.length ? currentSet : recommended();
      const button = $('nextLesson');
      button.hidden = !remaining(next).length || (sentences && !rest.length && next === currentSet);
      button.textContent = rest.length ? '残り' + rest.length + counter + 'を練習' : '単元' + (D.sets.indexOf(next) + 1) + 'へ進む';
      button.onclick = () => {
        if (next.path && next.id !== setId) { location.assign(next.path); return; }
        setId = next.id;
        start(pick(rest.length ? rest : remaining(next), prefs.count));
      };
      if (!button.hidden) { button.focus(); return; }
    } else if (EN) $('nextLesson').hidden = true;
    $('againBtn').focus();
  }

  function quit() { if (S.counting) { stopCountdown(); S.committed = true; } if (S.running) commitProgress(); S.running = false; clearTimeout(S.timer); renderSets(); updateStartLabel(); renderTiles(); show('home'); if (setId) prepare(); } // やめたら、えらんでいた範囲のスタート画面へ

  /* ---------- キー入力 ---------- */
  const CODE_CHAR = { Minus: '-', Period: '.', Quote: "'", Space: ' ' };
  for (let c = 65; c <= 90; c++) CODE_CHAR['Key' + String.fromCharCode(c)] = String.fromCharCode(c + 32);
  for (let d = 0; d <= 9; d++) CODE_CHAR['Digit' + d] = String(d);

  function keyChar(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return '';
    // 英語は e.key（JIS配列の ' など）を優先。日本語入力中は物理キーで判定
    if (EN && e.code === 'Space') return ' ';
    if (raw && e.key && e.key.length === 1 && /[ -~]/.test(e.key)) return EN && rules.case ? e.key : e.key.toLowerCase();
    if (e.code === 'Digit7' && e.shiftKey && EN) return "'";
    if (EN && e.code === 'Comma') return ',';
    const key = CODE_CHAR[e.code] || '';
    return EN && rules.case && e.shiftKey ? key.toUpperCase() : key;
  }

  window.addEventListener('keydown', (e) => {
    if (window.typingStudyOnly || e.target.closest?.('form, .atlas-zoom') || $('gameMenu')?.getClientRects().length) return;
    if (e.target.closest?.('#siteHeader') && (e.key === 'Enter' || e.code === 'Space')) return;
    if (S.running) {
      if (e.key === 'Escape') { e.preventDefault(); if (!e.repeat) restartUnit(); return; }
      if (S.counting) { if (e.key.length === 1 || e.code === 'Space') e.preventDefault(); return; }
      if (e.target.closest && e.target.closest('button') && e.key === 'Enter') return;
      if (EN && e.key === 'Enter') {
        e.preventDefault();
        if (!e.repeat && !S.revealed) reveal();
        return;
      }
      if (!EN && (e.code === 'Space' || e.key === ' ')) {
        e.preventDefault();
        if (!e.repeat && !S.revealed) reveal();
        return;
      }
      const ch = keyChar(e);
      if (!ch) return;
      e.preventDefault();
      if (!e.repeat && !optionalChar(ch)) { S.session.observe(e); handleChar(ch); }
      return;
    }
    if (e.key === 'Escape' && !e.repeat && !$('ready').hidden) { returnToSets(); return; }
    const onControl = e.target.closest && e.target.closest('button,a,summary,input,textarea,select');
    if ((e.key === 'Enter') && !onControl && !e.repeat) {
      e.preventDefault();
      if (!$('ready').hidden) start();
      else if (!screens.home.hidden) prepare();
      else if (!screens.result.hidden) $('againBtn').click();
    }
  });

  $('prepareBtn').addEventListener('click', prepare);
  function returnToSets() {
    if(composite){location.assign(location.pathname);return}
    if (data.lessonId) { location.assign(data.back); return; }
    show('home');
    document.querySelector('.set.on')?.focus({ preventScroll: true });
  }
  $('backToSets').addEventListener('click', returnToSets);
  $('startBtn').addEventListener('click', () => start());
  function restartUnit() {
    if (!S.running) return;
    if (S.counting) { stopCountdown(); S.committed = true; }   // まだ1問も出ていない
    commitProgress();
    S.running = false;
    clearTimeout(S.timer);
    prefs.flow = S.hide ? 'test' : 'auto';
    syncChips();
    show('home');
    prepare();
  }
  $('restartBtn').addEventListener('click', restartUnit);
  $('quitBtn').addEventListener('click', quit);
  $('revealBtn').addEventListener('click', (e) => { e.currentTarget.blur(); reveal(); });
  $('tryHidden').addEventListener('click', () => start(D.ordered ? S.list.slice() : shuffle(S.list.slice()), true));
  $('retryAllBtn').addEventListener('click', () => start(S.original, true));
  $('againBtn').addEventListener('click', () => start(S.list, S.hide, S.original));
  $('homeBtn').addEventListener('click', returnToSets);
  $('backToSettings').addEventListener('click', () => {
    prefs.flow = S.hide ? 'test' : 'auto';
    syncChips();
    show('home');
    prepare();
  });

  window.startTypingMix=selected=>{
    const ids=new Set(selected.flatMap(s=>s.ids));
    if(data.courses)D={...D,items:data.courses.flatMap(c=>c.items)};
    const items=D.items.flatMap((it,i)=>ids.delete(it.id)?[i]:[]);
    if(ids.size||!items.length)throw Error('単元データ不一致');
    setId='custom-mix';
    composite={id:setId,items,name:'まとめて復習（'+selected.length+'単元）'};
    const labels=document.createElement('div');
    labels.className='mix-label';
    labels.textContent=selected.map(s=>s.name).join(' ／ ');
    $('readyName').after(labels);
    prepare();
  };
  renderSets(); renderTiles(); syncChips(); updateStartLabel(); show('home');
  const requestedSet = new URLSearchParams(location.search).get('set');
  const linkedSet = requestedSet && (data.atlas || data.mania || ['rika','chizu-nihon','chizu-sekai'].includes(data.subject)) && data.sets.find(s=>s.id===requestedSet && !s.review && !s.id.endsWith('-mix'));
  if (data.lessonId || linkedSet) {
    setId = data.lessonId || linkedSet.id;
    prepare();
  }
})();
