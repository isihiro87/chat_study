(async () => {
  const $ = (s) => document.querySelector(s);
  const menu = $('.menu');
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  const setup = $('#setup');
  const stage = $('#stage');
  const mix = window.studyMix;
  function updateCards() {
    const cards = document.querySelectorAll(
      '[data-prerequisites]:not(#unlock)'
    );
    if (!cards.length) return;
    const done = mix?.mastered() ?? new Set();
    for (const card of cards) {
      const groups = JSON.parse(card.dataset.prerequisites);
      const n = groups.filter(([, , ids]) =>
        ids.every((id) => done.has(id))
      ).length;
      const status = card.matches('section')
        ? card.querySelector('h3 small')
        : card.parentElement.querySelector('small');
      status.dataset.label ??= status.textContent;
      status.textContent =
        n === groups.length
          ? status.dataset.label
          : '🔒 ' + n + ' / ' + groups.length + ' 単元';
    }
  }
  if (!stage) {
    updateCards();
    window.addEventListener('pageshow', updateCards);
    window.addEventListener('storage', updateCards);
    return;
  }
  const bank = $('#bank');
  if (mix?.wanted) {
    try {
      await mix.quizBank(bank);
    } catch {
      stage.hidden = false;
      stage.textContent =
        '選択した単元を読み込めませんでした。単元を選び直してください。';
      return;
    }
  }
  const reigns = $('#reigns');
  const range = reigns || $('#range');
  const levels = [...document.querySelectorAll('input[name=level]')];
  const selectedLevels = () =>
    levels.filter((el) => el.checked).map((el) => el.value);
  // Preserve plain text for saved results and statistics, and reuse the
  // pre-rendered MathML for the question, feedback and review screens.
  const formulas = new Map();
  if (location.pathname.startsWith('/practice/qa/algebra/') && !mix?.wanted) {
    for (const el of bank.querySelectorAll(
      'article h2, article li, article details > span'
    )) {
      const plain = el.cloneNode(true);
      plain
        .querySelectorAll('[data-formula]')
        .forEach((m) => m.replaceWith(m.dataset.formula));
      formulas.set(plain.textContent, el.innerHTML);
      el.dataset.plain = plain.textContent;
    }
  }
  const readText = (el) => el.dataset.plain ?? el.textContent;
  const rows = Array.from(bank.querySelectorAll('article'), (article) => {
    const fragment = article.cloneNode(true);
    const answers = [...fragment.querySelectorAll('li')].map(readText);
    const question = readText(fragment.querySelector('h2'));
    const detail = readText(fragment.querySelector('details > span'));
    fragment.querySelectorAll('h2,ol,details').forEach((el) => el.remove());
    return {
      id: article.dataset.item,
      question,
      answers,
      detail,
      part: article.dataset.part,
      level: article.dataset.level,
      reign: article.dataset.reign,
      correct: Number(article.dataset.index),
      media: fragment.innerHTML,
    };
  });
  const read = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  };
  const key = () =>
    'study-quiz:1:' +
    location.pathname +
    (mix?.wanted ? '?mix=' + mix.wanted : '') +
    ':' +
    (levels.length
      ? 'levels-' + selectedLevels().join('')
      : range?.value || 'all');
  const scope = () => {
    const [from, to] = (reigns?.value || '').split('-').map(Number);
    const active = selectedLevels();
    return rows.flatMap((r, i) => {
      if (levels.length && !active.includes(r.level)) return [];
      if (!range?.value) return [i];
      return (
        reigns
          ? Number(r.reign) >= from && Number(r.reign) <= to
          : r.part === range.value
      )
        ? [i]
        : [];
    });
  };
  const formatted = (s) => formulas.get(s) ?? esc(s);
  function formatQuestion(question) {
    const mark = 'に合うように空欄を埋めよう。';
    const split = question.indexOf(mark) + mark.length;
    if (split < mark.length || !question.includes('（　　　）'))
      return formatted(question);
    return (
      esc(question.slice(0, split)) +
      '<span class="gap-sentence" lang="en">' +
      esc(question.slice(split)).replace(
        '（　　　）',
        '<span class="gap-space">（　　　）</span>'
      ) +
      '</span>'
    );
  }
  const esc = (s) =>
    s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  let session, signature;
  function save() {
    try {
      localStorage.setItem(key(), JSON.stringify({ signature, session }));
    } catch {}
  }
  function shuffle(values) {
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    return values;
  }
  // Only an uninterrupted first attempt can submit. Saved progress still earns points.
  let run, opened;
  function startRank(count) {
    run = null;
    if (session.review || mix?.wanted || typeof TypingSession === 'undefined')
      return;
    const area = location.pathname.split('/qa/')[1].replace(/\//g, '-');
    const group = levels.length
      ? selectedLevels().join('')
      : range?.value || 'all';
    const id =
      'quiz-' +
      area +
      group +
      '-' +
      ($('input[name=order]:checked')?.value === 'random' ? 'r' : 's');
    run = new TypingSession();
    run.begin(id, 'quiz-v1', count);
  }
  function renderPoints(good, count) {
    if (session.millis == null || typeof quizPoints !== 'function') return;
    const ms = session.millis;
    const score = quizPoints(good, count, ms);
    const block = document.createElement('div');
    block.className = 'quiz-points';
    $('.result p').after(block);
    block.innerHTML =
      '<b>' +
      score +
      ' 点</b><br>正解 ' +
      good * 100 +
      ' 点 ＋ スピード ' +
      (score - good * 100) +
      ' 点<br>平均 ' +
      (ms / count / 1000).toFixed(2) +
      ' 秒／問<details><summary>得点のしくみ</summary>正解１問100点。正答率が高く、平均解答時間が短いほど加点。誤答・わからないは加点の計算時だけ１問につき10秒を加えます。解説を読む時間は含みません。</details>';
    if (session.review || mix?.wanted) return;
    const round = run;
    if (!round || round.excluded || ms < Math.max(1000, count * 250)) {
      block.insertAdjacentHTML(
        'beforeend',
        '<small>途中再開や自動入力など、記録を確認できない回は登録できません。</small>'
      );
      return;
    }
    const entry = {
      ...round.scope,
      era: round.scope.subjectId,
      score,
      acc: Math.round((good * 100) / count),
      kpm: 0,
      rank: '',
    };
    round.finish(entry, good, count - good, 0, count, ms / 1000);
    const form = document.createElement('form');
    form.className = 'quiz-register';
    form.innerHTML =
      '<small>公開用のニックネーム（本名は使わないでね）</small><input required maxlength="12" aria-label="ニックネーム" placeholder="ニックネーム"><button type="submit" class="primary">' +
      (onlineReady ? '' : '端末内') +
      'ランキングに登録</button><small role="status"></small>';
    block.after(form);
    const input = form.querySelector('input'),
      button = form.querySelector('button'),
      status = form.querySelector('[role=status]');
    input.value = LS.get('quiz_nickname', getProfile()?.name || '');
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      button.disabled = true;
      const name = cleanName(input.value);
      input.disabled = true;
      status.textContent = '登録中…';
      const result = await submitScore({ ...entry, name }, round);
      if (!result.ok) {
        input.disabled = button.disabled = false;
        status.textContent = result.error;
        return;
      }
      LS.set('quiz_nickname', name);
      const board = await fetchBoard({
        era: entry.era,
        mode: entry.mode,
        param: count,
      });
      const local = localBoard().find((x) =>
        matchCat(x, { era: entry.era, mode: entry.mode, param: count })
      );
      const online = board.online && !result.error;
      const players = online
        ? board.rows.map((x) => ({ ...x, me: x.docId === rankDocId(entry) }))
        : [];
      const best = result.best ?? local?.score ?? score;
      if (!players.some((x) => x.me))
        players.push({ name: local?.name || name, score: best, me: true });
      const practice = practiceRivals(
        entry.era,
        entry.mode,
        count,
        null,
        document.title
      );
      const list = players.concat(practice).sort((a, b) => b.score - a.score);
      const pos = list.findIndex((x) => x.me);
      const place =
        online && players.length > 100
          ? '100位圏外'
          : placeAt(list, pos) + '位';
      form.innerHTML =
        '<b>' +
        (online ? '' : '端末内') +
        'ランキング　' +
        place +
        '</b><small>同じ範囲・出題順・問題数の自己ベストを比較<br>練習用の記録を含みます</small><div class="quiz-board"></div>';
      const table = form.querySelector('.quiz-board');
      list.forEach((x, i) => {
        const row = document.createElement('div');
        if (x.me) row.className = 'me';
        row.innerHTML =
          '<span>' +
          placeAt(list, i) +
          '位</span><span>' +
          esc(x.name) +
          (x.name === CREATOR_NAME ? '（管理人）' : '') +
          (x.me ? '（自分）' : '') +
          '</span><span>' +
          x.score +
          '点</span>';
        table.append(row);
      });
      if (pos > 4) table.scrollTop = table.querySelector('.me').offsetTop - 80;
    };
  }

  function start(
    ids = scope(),
    review = false,
    continuous = session.continuous
  ) {
    session = {
      ids,
      review,
      continuous,
      millis: 0,
      answers: [],
      screen: 'question',
    };
    startRank(ids.length);
    show();
  }
  const unlock = $('#unlock');
  function updateAccess() {
    if (!unlock || mix?.wanted) return true;
    let groups = JSON.parse(unlock.dataset.prerequisites || '[]');
    if (!groups.length && range) {
      groups = [...range.options]
        .filter(
          (o) =>
            o.value &&
            (!reigns || o.parentElement === reigns.querySelector('optgroup'))
        )
        .map((o) => {
          const [from, to] = o.value.split('-').map(Number);
          return [
            o.label,
            null,
            rows
              .filter((r) =>
                reigns
                  ? Number(r.reign) >= from && Number(r.reign) <= to
                  : r.part === o.value
              )
              .map((r) => r.id),
          ];
        });
    }
    if (!groups.length) return true;
    const done = mix?.mastered() ?? new Set();
    const remaining = groups.filter(([, , ids]) =>
      ids.some((id) => !done.has(id))
    );
    const locked = remaining.length > 0;
    if (range) {
      const all = range.querySelector('option[value=""]');
      all.disabled = locked;
      all.dataset.label ??= all.textContent;
      all.textContent = (locked ? '🔒 ' : '') + all.dataset.label;
      if (locked && !range.value)
        range.value = range.querySelector('option:not([value=""])').value;
    }
    unlock.hidden = !locked;
    unlock.replaceChildren();
    if (locked) {
      const info = document.createElement('p');
      info.textContent =
        '🔒 各単元の全問に正解すると、範囲全体に挑戦できます。';
      const count = document.createElement('strong');
      count.textContent =
        'クリア ' +
        (groups.length - remaining.length) +
        ' / ' +
        groups.length +
        ' 単元';
      unlock.append(count, info);
      if (!range) {
        const link = document.createElement('a');
        link.href = remaining[0][1];
        link.textContent = remaining[0][0] + ' に進む ›';
        unlock.append(link);
        setup.hidden = true;
        return false;
      }
    }
    return true;
  }
  function load() {
    if (!updateAccess()) return;
    run = null;
    const ids = scope();
    signature = JSON.stringify(ids.map((i) => rows[i]))
      .split('')
      .reduce((n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) | 0, 0);
    const old = read(key());
    if (
      old?.signature === signature &&
      old.session?.ids?.length &&
      old.session.ids.every((i) => ids.includes(i))
    ) {
      session = old.session;
      session.answers.forEach((a, j) => {
        const row = rows[session.ids[j]];
        if (row?.correct === a) mix?.mark(row.id);
      });
      prepare();
      return;
    }
    // Import completed answers from the original practice pages when question and option order still match.
    const previous = read('practice:v1:' + location.pathname);
    const answered = [],
      pending = [],
      answers = [];
    for (const i of ids) {
      const rec = previous?.[i],
        r = rows[i];
      const opts = r.answers.map((a, j) => '①②③④'[j] + ' ' + a).join('');
      if (
        Number.isInteger(rec?.choice) &&
        rec.choice >= 0 &&
        rec.choice < 4 &&
        rec.options === opts &&
        rec.question.endsWith(r.question)
      ) {
        answered.push(i);
        answers.push(rec.choice);
      } else pending.push(i);
    }
    session = {
      ids: answered.concat(pending),
      review: false,
      answers,
      screen: pending.length ? 'question' : 'result',
    };
    prepare();
  }
  let advanceTimer;
  function prepare() {
    clearTimeout(advanceTimer);
    advanceTimer = undefined;
    if ($('.mix-open')) $('.mix-open').hidden = false;
    stage.hidden = true;
    stage.replaceChildren();
    if (!updateAccess()) return;
    setup.hidden = false;
    $('#restart').hidden = true;
    if (range) range.parentElement.hidden = false;
    bank.open = false;
    bank.hidden = false;
    const included = new Set(scope());
    const size = included.size;
    if (!reigns) {
      const world =
        !mix?.wanted &&
        location.pathname.replace(/\/index\.html$|\/$/, '') ===
          '/practice/qa/kokki/all';
      const presets = world ? [5, 10, 30, 50] : [5, 10, 20, 30, 50];
      const sizes = presets.filter((n) => n < size).concat(size);
      $('#counts').innerHTML = sizes
        .map(
          (n) =>
            `<label><input type="radio" name="count" value="${n}" ${n === Math.min(10, size) ? 'checked' : ''}><span>${n === size ? '全' : ''}${n}問</span></label>`
        )
        .join('');
    }
    const resume = $('#resume');
    resume.hidden = !session.answers.length;
    resume.textContent =
      session.screen === 'result'
        ? '前回の結果を見る'
        : '続きから（' +
          session.answers.length +
          ' / ' +
          session.ids.length +
          '問）';
    for (const [i, article] of [...bank.querySelectorAll('article')].entries())
      article.hidden = !included.has(i);
    bank.querySelector('summary').textContent =
      '問題と答えの一覧（全' + size + '問）';
    window.scrollTo(0, 0);
  }
  $('#begin').onclick = () => {
    if (setup.hidden || !updateAccess()) return;
    const ids = scope();
    if ($('input[name=order]:checked')?.value === 'random') shuffle(ids);
    start(
      reigns ? ids : ids.slice(0, Number($('input[name=count]:checked').value)),
      false,
      $('input[name=pace]:checked').value === 'continuous'
    );
  };
  $('#resume').onclick = () => show();
  const score = () =>
    session.answers.reduce(
      (n, a, j) => n + Number(a === rows[session.ids[j]].correct),
      0
    );
  const misses = () =>
    session.ids.filter((i, j) => session.answers[j] !== rows[i].correct);
  function choose(index, event) {
    if (session.screen !== 'question' || advanceTimer !== undefined) return;
    if (session.millis != null)
      session.millis += Math.max(1, Math.round(performance.now() - opened));
    run?.observe(event);
    const item = rows[session.ids[session.answers.length]];
    if (index === item.correct) mix?.mark(item.id);
    const metrics = window.itemStats;
    if (metrics) {
      const attempts = (session.attempts ??= []);
      attempts.push({
        id: item.id,
        question: item.question,
        term: item.answers[item.correct],
        mode: 'quiz',
        ms: metrics.tick(),
        correct: index === item.correct,
        wrong:
          index !== item.correct && index !== -1 ? item.answers[index] : null,
        reason: index === -1 ? 'unknown' : '',
      });
      if (session.answers.length + 1 === session.ids.length) {
        metrics.save(
          mix?.wanted
            ? 'review/mix'
            : location.pathname.slice('/practice/qa/'.length, -1),
          session.review,
          attempts
        );
        delete session.attempts;
      }
    }
    session.answers.push(index);
    delete session.choiceOrder;
    session.screen = !session.continuous
      ? 'feedback'
      : session.answers.length === session.ids.length
        ? 'result'
        : 'question';
    if (!session.continuous) return show();

    // Save the next screen immediately so reloading during the verdict keeps the answer.
    save();
    const correct = rows[session.ids[session.answers.length - 1]].correct;
    const ok = index === correct;
    const verdict = stage.querySelector('[role=status]');
    verdict.textContent = ok ? '○ 正解' : '× 不正解';
    verdict.className = ok ? 'right' : 'wrong';
    stage.querySelector('progress').value = session.answers.length;
    for (const button of stage.querySelectorAll('[data-choice]')) {
      button.disabled = true;
      const choice = Number(button.dataset.choice);
      if (choice !== correct && choice !== index) continue;
      const right = choice === correct;
      button.classList.add(right ? 'choice-right' : 'choice-wrong');
      if (choice === -1) button.textContent = '× わからない';
      else button.querySelector('i').textContent = right ? '○' : '×';
    }
    advanceTimer = setTimeout(
      () => {
        advanceTimer = undefined;
        show();
      },
      ok ? 850 : 1200
    );
  }
  function show() {
    // Keep the bank indices for scoring and review. Only shuffle the visible buttons.
    if (session.screen === 'question')
      session.choiceOrder ??= shuffle([0, 1, 2, 3]);
    save();
    const { screen, ids, answers, review } = session;
    const end = screen === 'result',
      judged = screen === 'feedback';
    const count = ids.length,
      number = answers.length + (judged ? 0 : 1);
    const good = score();
    const bar = `<div class="status"><span>${review ? '解き直し　' : ''}第 <b>${number}</b> 問 / ${count}問</span><span role="status">${session.continuous ? '解答済み　' + answers.length : '正解　' + good}問</span></div><progress aria-label="解答済み" value="${answers.length}" max="${count}"></progress>`;
    if ($('.mix-open')) $('.mix-open').hidden = true;
    if (unlock) unlock.hidden = true;
    setup.hidden = true;
    if (range) range.parentElement.hidden = true;
    stage.hidden = false;
    bank.open = false;
    bank.hidden = !end;
    const canChooseCount =
      end && (reigns || levels.length || scope().length > 5);
    $('#restart').hidden = canChooseCount;
    if (end) {
      const wrong = misses();
      stage.innerHTML = `<div class="result"><img src="/typing/art/${wrong.length ? 'noa-guide' : 'noa-joy'}.webp" alt=""><h2 tabindex="-1">${wrong.length ? 'おつかれさま！' : '全問正解！'}</h2><p><strong>${good}</strong> / ${count} 問正解</p>${wrong.length ? `<button class="primary" data-action="retry">間違えた ${wrong.length} 問だけ解き直す</button>` : ''}
        <button class="${wrong.length ? 'secondary' : 'primary'}" data-action="all">全${scope().length}問を最初からやり直す</button>
        ${canChooseCount ? `<button class="secondary" data-action="count">${reigns ? '出題範囲を選ぶ' : levels.length ? '難易度・問題数を選ぶ' : '問題数を選ぶ'}</button>` : ''}</div>
        <details class="review"><summary>今回の問題を復習（全${count}問）</summary><label><input type="checkbox" id="onlyWrong">間違えた問題だけ表示（${wrong.length}問）</label><p id="perfect" hidden>間違えた問題はありません。</p>${ids
          .map((i, j) => {
            const item = rows[i],
              ok = answers[j] === item.correct;
            return `<div data-correct="${ok}"><b class="${ok ? 'right' : 'wrong'}">${ok ? '○' : '×'} 第${j + 1}問</b> ${formatQuestion(item.question)}${item.media}
            ${ok ? '' : '<p class="wrong">自分の答え　' + formatted(item.answers[answers[j]] ?? 'わからない') + '</p>'}
            <p class="right">${ok ? '自分の答え（正解）' : '正解'}　${formatted(item.answers[item.correct])}</p>${item.detail ? '<small>' + formatted(item.detail) + '</small>' : ''}</div>`;
          })
          .join('')}</details>`;
      renderPoints(good, count);
      const filter = $('#onlyWrong');
      filter.onchange = () => {
        stage
          .querySelectorAll('[data-correct="true"]')
          .forEach((el) => (el.hidden = filter.checked));
        $('#perfect').hidden = !filter.checked || wrong.length > 0;
      };
    } else {
      const row = rows[ids[number - 1]];
      const chosen = answers.at(-1),
        ok = chosen === row.correct;
      const prompt = `<h2 tabindex="-1">${formatQuestion(row.question)}</h2>${row.media}`;
      if (judged) {
        const verdict = ok
          ? '正解！'
          : chosen === -1
            ? '答えを確認しよう'
            : '不正解';
        stage.innerHTML =
          bar +
          '<div class="question-card">' +
          `<div class="feedback ${ok ? 'yes' : 'no'}"><div class="verdict"><img src="/typing/art/${ok ? 'noa-joy' : 'noa-point'}.webp" alt=""><h2 tabindex="-1">${verdict}</h2></div>
          <div class="recap">${prompt}</div>
          ${ok ? '' : '<div class="answer wrong"><small>自分の答え</small>' + formatted(row.answers[chosen] ?? 'わからない') + '</div>'}
          <div class="answer right"><small>正しい答え</small>${formatted(row.answers[row.correct])}</div>
          ${row.detail ? '<p class="detail">' + formatted(row.detail) + '</p>' : ''}
          <div class="dock"><button class="primary" data-action="next">${number === count ? '結果を見る' : '次の問題へ'}　→</button></div></div></div>`;
      } else {
        stage.innerHTML =
          bar +
          '<div class="question-card">' +
          `<div class="prompt">${prompt}</div><div class="options">${session.choiceOrder.map((i, position) => `<button data-choice="${i}"><i>${'ABCD'[position]}</i>${formatted(row.answers[i])}</button>`).join('')}</div><button class="unknown" data-choice="-1" aria-keyshortcuts="Space">わからない<span class="shortcut">（スペース）</span></button></div>`;
      }
    }
    if (screen === 'question') {
      opened = performance.now();
      window.itemStats?.start();
    }
    stage.querySelector('h2').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  stage.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || !stage.contains(b) || e.detail > 1) return;
    if (b.hasAttribute('data-choice')) choose(Number(b.dataset.choice), e);
    if (b.dataset.action === 'next' && session.screen === 'feedback') {
      session.screen =
        session.answers.length === session.ids.length ? 'result' : 'question';
      show();
    }
    if (b.dataset.action === 'count') {
      const previous = $('input[name=count]:checked')?.value;
      prepare();
      if (reigns) return reigns.focus({ preventScroll: true });
      const selected = [...document.querySelectorAll('input[name=count]')].find(
        (input) => input.value === previous
      );
      if (selected) selected.checked = true;
      $('input[name=count]:checked').focus({ preventScroll: true });
    }
    if (b.dataset.action === 'retry') start(misses(), true);
    if (b.dataset.action === 'all') start();
  });
  $('#restart').onclick = prepare;
  document.addEventListener('keydown', (e) => {
    if (
      advanceTimer !== undefined ||
      e.repeat ||
      menu.open ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.target.closest('select,button,a,summary,form input')
    )
      return;
    if (!setup.hidden) {
      if (e.key === 'Enter') $('#begin').click();
      return;
    }
    if (!session) return;
    if (session.screen === 'question' && e.key === ' ') {
      e.preventDefault();
      choose(-1, e);
      return;
    }
    if (session.screen === 'question' && /^[1-4]$/.test(e.key))
      choose(session.choiceOrder[Number(e.key) - 1], e);
    else if (session.screen === 'feedback' && e.key === 'Enter')
      stage.querySelector('[data-action=next]').click();
  });
  function route() {
    if (range && !reigns)
      range.value = location.hash.match(/^#part-(\d+)$/)?.[1] || '';
    load();
  }
  if (levels.length) {
    const refresh = () => {
      $('#allLevels').textContent =
        selectedLevels().length === levels.length ? 'リセット' : 'すべて選択';
      load();
    };
    for (const el of levels)
      el.onchange = () => {
        if (!selectedLevels().length) el.checked = true;
        refresh();
      };
    $('#allLevels').onclick = () => {
      const reset = selectedLevels().length === levels.length;
      for (const el of levels) el.checked = !reset || el.defaultChecked;
      refresh();
    };
  }
  if (reigns) reigns.onchange = load;
  else if (range) {
    range.onchange = () => {
      history.replaceState(
        null,
        '',
        location.pathname + (range.value ? '#part-' + range.value : '')
      );
      load();
    };
    window.addEventListener('hashchange', route);
  }
  route();
  const reloadGate = () => {
    if (
      stage.hidden &&
      unlock &&
      !mix?.wanted &&
      (range || unlock.dataset.prerequisites)
    )
      load();
  };
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) reloadGate();
  });
  window.addEventListener('storage', (e) => {
    if (e.key?.startsWith('study-mastery:')) reloadGate();
  });
})();
