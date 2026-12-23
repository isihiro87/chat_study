(async () => {
  const $ = (q) => document.querySelector(q),
    $$ = (q) => Array.from(document.querySelectorAll(q));
  const game = $('#activity').dataset.mode === 'game',
    path = location.pathname,
    key = 'study:v1:' + path,
    recent = 'study:last:' + game;
  function read(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch {
      return null;
    }
  }
  function write(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      if ($('#message'))
        $('#message').textContent = 'このブラウザでは記録を保存できません。';
    }
  }
  function button(parent, label, fn, cls = '') {
    const b = document.createElement('button');
    b.textContent = label;
    b.onclick = fn;
    b.className = cls;
    parent.append(b);
    return b;
  }
  if ($('#resume')) {
    const last = read(recent);
    const link = $$('.subjects a,.topics a').find((a) => a.pathname === last);
    if (link) {
      $('#resume').hidden = false;
      button(
        $('#resume'),
        '前回の続きへ　' + link.querySelector('strong').textContent,
        () => location.assign(last),
        'launch'
      );
    }
    return;
  }
  const browse = $('#browse'),
    stage = $('#session'),
    actions = $('#review-actions');
  let units;
  try {
    let res = await fetch('./bank.json');
    if (!res.ok) throw Error();
    units = await res.json();
  } catch {
    $('#message').textContent =
      '教材を読み込めませんでした。再読み込みしてください。';
    return;
  }
  const db = read(key) || { records: {}, best: {} },
    records = db.records,
    items = new Map();
  for (const u of units)
    u.items.forEach((q, i) => {
      let h = 0;
      for (const c of JSON.stringify(q.slice(0, 3)))
        h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0;
      items.set(u.id + ':' + i + ':' + h, { q, u });
    });
  const all = [...items.keys()];
  let mode = game ? 'ten' : 'normal',
    state,
    timer;
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function list(unit, group) {
    return all.filter((id) => {
      const { u } = items.get(id);
      return (!unit || u.id === unit) && (!group || u.group === group);
    });
  }
  function select() {
    const u = units.find((u) => '#' + u.id === location.hash);
    $('#begin').textContent = u
      ? '▶　' + u.title + 'からスタート'
      : units.length === 1
        ? '▶　スタート'
        : '▶　全範囲からスタート';
    actions.replaceChildren();
    const ids = list(u?.id);
    const missed = ids.filter((id) => records[id]?.streak === 0);
    const due = ids.filter(
      (id) => records[id]?.streak > 0 && records[id].due <= Date.now()
    );
    const saved = db.saved;
    if (
      saved?.queue.length &&
      [...saved.queue, ...saved.missed, ...saved.rest].every((id) =>
        items.has(id)
      )
    )
      button(
        actions,
        '途中から再開（' + saved.name + '）',
        () => {
          state = saved;
          enter();
        },
        'resume'
      );
    if (missed.length)
      button(actions, '苦手だけ ' + missed.length + (game ? '問' : '枚'), () =>
        start(missed, '苦手の復習')
      );
    if (!game && due.length)
      button(actions, '今日の復習 ' + due.length + '枚', () =>
        start(due, '今日の復習')
      );
    if (!game)
      button(actions, 'カードを印刷', () => {
        const paper = $('#paper-cards');
        const goal = Number($('#goal').value);
        let printIds = mode === 'random' ? shuffle([...ids]) : ids;
        paper.innerHTML = printIds
          .slice(0, goal > 0 ? goal : ids.length)
          .map((id) => {
            const { q } = items.get(id);
            return (
              '<section><div>' +
              q[0] +
              '</div><div>' +
              q[1] +
              '</div></section>'
            );
          })
          .join('');
        document.body.classList.add('printing');
        window.print();
      });
    if (u)
      button(actions, '全範囲に戻す', () => {
        history.replaceState(null, '', path);
        select();
      });
    $('#begin').onclick = () => start(ids, u?.title || '全範囲');
    for (const row of $$('[data-unit]')) {
      const set = list(row.dataset.unit),
        n = set.filter((id) => records[id]?.streak).length;
      row.querySelector('small').textContent = n
        ? (game ? '正解 ' : '知ってた ') + n + '/' + set.length
        : '';
      row.onclick = () => start(set, row.querySelector('strong').textContent);
    }
  }
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
    $('#paper-cards').replaceChildren();
  });
  window.addEventListener('hashchange', select);
  for (const b of $$('[data-choice]'))
    b.onclick = () => {
      mode = b.dataset.choice;
      for (const x of $$('[data-choice]'))
        x.setAttribute('aria-pressed', x === b);
    };
  for (const b of $$('[data-group]'))
    b.onclick = () => start(list(null, b.dataset.group), b.dataset.group);
  select();
  if (units.some((u) => '#' + u.id === location.hash)) window.scrollTo(0, 0);
  function start(ids, name, ordered = false) {
    const queue = [...ids],
      goal = game ? (mode === 'speed' ? -1 : 10) : Number($('#goal').value);
    if (!ordered) {
      if (game || mode === 'random') shuffle(queue);
      else
        queue.sort((a, b) => (records[a]?.due || 0) - (records[b]?.due || 0));
    }
    const rest = goal > 0 ? queue.splice(goal) : [];
    state = {
      name,
      queue,
      rest,
      total: queue.length,
      missed: [],
      rated: [],
      known: 0,
      unknown: 0,
      until: goal < 0 ? Date.now() - goal * 60000 : 0,
      goal,
    };
    enter();
  }
  function enter() {
    browse.hidden = true;
    stage.hidden = false;
    write(recent, path);
    draw();
    clearInterval(timer);
    if (state.until) {
      timer = setInterval(clock, 250);
      clock();
    }
  }
  function clock() {
    let remaining = Math.ceil((state.until - Date.now()) / 1000);
    if (remaining <= 0) return finish();
    if ($('#clock'))
      $('#clock').textContent =
        Math.floor(remaining / 60) +
        ':' +
        String(remaining % 60).padStart(2, '0');
  }
  function save() {
    db.saved = state.until ? null : state;
    write(key, db);
  }
  function back() {
    clearInterval(timer);
    stage.replaceChildren();
    stage.hidden = true;
    browse.hidden = false;
    select();
    window.scrollTo(0, 0);
  }
  function draw() {
    if (!state.queue.length) return finish();
    save();
    const id = state.queue[0],
      { q, u } = items.get(id);
    stage.innerHTML = `<div class="status"><button id="leave">‹ 範囲選択</button><strong></strong><span id="clock"></span><b>${Math.min(state.rated.length + 1, state.total)} / ${state.total}${game ? '問' : '枚'}</b></div><progress max="${state.total}" value="${state.rated.length}"></progress>`;
    $('.status strong').textContent = u.title;
    $('#leave').onclick = back;
    if (game) {
      stage.insertAdjacentHTML(
        'beforeend',
        `<div class="face"><small>4択クイズ</small><div>${q[0]}</div>${q[4] ? '<img src="/graphs/' + q[4] + '" alt="問題の図">' : ''}</div><div id="choices"></div><div id="feedback" aria-live="polite"></div>`
      );
      for (const i of shuffle(q[1].map((_, i) => i))) {
        const b = button($('#choices'), '', () => {
          if (state.until && Date.now() >= state.until) return finish();
          const ok = i === q[2];
          for (const x of $$('#choices button')) {
            x.disabled = true;
            if (+x.dataset.index === q[2]) x.className = 'correct';
          }
          if (!ok) b.className = 'wrong';
          rate(ok);
          $('#feedback').innerHTML =
            `<b>${ok ? '正解！' : '正解は ' + q[1][q[2]]}</b><p>${q[3]}</p>`;
          button(
            $('#feedback'),
            state.queue.length ? '次の問題へ' : '結果を見る',
            draw,
            'launch'
          ).focus();
        });
        b.dataset.index = i;
        b.innerHTML = q[1][i];
      }
    } else {
      stage.insertAdjacentHTML(
        'beforeend',
        `<button class="face" id="card" aria-expanded="false"><small>${state.missed.includes(id) ? 'もう一度' : '問題'}</small><span>${q[0]}</span><span class="answer"><small>答え</small>${q[1]}</span></button><div id="dock"></div>`
      );
      const card = $('#card'),
        dock = $('#dock');
      function flip() {
        card.setAttribute(
          'aria-expanded',
          card.getAttribute('aria-expanded') !== 'true'
        );
        if ($('#flip')) {
          dock.replaceChildren();
          button(dock, '× 知らなかった', () => rate(false), 'unknown');
          button(dock, '○ 知ってた', () => rate(true), 'launch');
          card.focus({ preventScroll: true });
        }
        if (card.getAttribute('aria-expanded') === 'true') {
          const offset =
            card.getBoundingClientRect().bottom -
            dock.getBoundingClientRect().top;
          if (offset > 0) window.scrollBy(0, offset + 12);
        }
      }
      card.onclick = flip;
      button(dock, '答えを見る', flip, 'launch').id = 'flip';
    }
    if (state.until) clock();
    window.scrollTo(0, 0);
  }
  function rate(ok) {
    const id = state.queue.shift();
    const streak = ok ? (records[id]?.streak || 0) + 1 : 0;
    records[id] = {
      streak,
      due:
        Date.now() +
        (ok ? [1, 3, 7, 14][Math.min(streak - 1, 3)] * 86400000 : 0),
    };
    if (!state.rated.includes(id)) state.rated.push(id);
    if (ok) state.known++;
    else {
      state.unknown++;
      if (!state.missed.includes(id)) state.missed.push(id);
      if (!game) state.queue.splice(Math.min(3, state.queue.length), 0, id);
    }
    save();
    if (!game) draw();
  }
  function finish() {
    clearInterval(timer);
    const { known, unknown, rated, missed, rest, name, goal } = state;
    db.saved = null;
    let best = '';
    if (game) {
      let k = JSON.stringify([name, goal, state.total]);
      db.best[k] = Math.max(known, db.best[k] || 0);
      best = '自己ベスト ' + db.best[k] + '問';
    }
    write(key, db);
    stage.innerHTML = `<div class="face"><small>学習結果</small><h1>${game ? known + '問正解' : rated.length + '枚 学習しました'}</h1><p>${game ? '解答 ' + rated.length + '問　' + best : '○ 知ってた ' + known + '回　× 知らなかった ' + unknown + '回'}</p></div><div id="result-actions"></div>`;
    const controls = $('#result-actions');
    if (missed.length)
      button(
        controls,
        '苦手だけもう一度',
        () => start(missed, '苦手の復習'),
        'launch'
      );
    if (rest.length)
      button(controls, '続きをもっとやる', () => start(rest, name, true));
    button(controls, '範囲選択へ', back);
    for (const id of missed) {
      const { q } = items.get(id);
      stage.insertAdjacentHTML(
        'beforeend',
        `<div class="miss">${q[0]}<strong>${game ? q[1][q[2]] : q[1]}</strong></div>`
      );
    }
    window.scrollTo(0, 0);
  }
  document.addEventListener('keydown', (e) => {
    if (stage.hidden || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') return back();
    if (!game && $('#card')) {
      if (e.code === 'Space') {
        e.preventDefault();
        $('#card').click();
      }
      if (!$('#flip') && ['ArrowLeft', 'ArrowRight'].includes(e.key))
        $(e.key === 'ArrowLeft' ? '#dock .unknown' : '#dock .launch').click();
    }
  });
})();
