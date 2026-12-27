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
  if (!stage) return;
  const bank = $('#bank');
  const mix = window.studyMix;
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
  const rows = Array.from(bank.querySelectorAll('article'), (article) => {
    const fragment = article.cloneNode(true);
    const answers = [...fragment.querySelectorAll('li')].map(
      (li) => li.textContent
    );
    const question = fragment.querySelector('h2').textContent;
    const detail = fragment.querySelector('details span').textContent;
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
  function formatQuestion(question) {
    const mark = 'に合うように空欄を埋めよう。';
    const split = question.indexOf(mark) + mark.length;
    if (split < mark.length || !question.includes('（　　　）'))
      return esc(question);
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
  function start(
    ids = scope(),
    review = false,
    continuous = session.continuous
  ) {
    session = { ids, review, continuous, answers: [], screen: 'question' };
    show();
  }
  function load() {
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
      const presets = world ? [10, 30, 50] : [5, 10, 20, 30, 50];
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
  function choose(index) {
    if (session.screen !== 'question' || advanceTimer !== undefined) return;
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
            ${ok ? '' : '<p class="wrong">自分の答え　' + esc(item.answers[answers[j]] ?? 'わからない') + '</p>'}
            <p class="right">${ok ? '自分の答え（正解）' : '正解'}　${esc(item.answers[item.correct])}</p>${item.detail ? '<small>' + esc(item.detail) + '</small>' : ''}</div>`;
          })
          .join('')}</details>`;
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
          ${ok ? '' : '<div class="answer wrong"><small>自分の答え</small>' + esc(row.answers[chosen] ?? 'わからない') + '</div>'}
          <div class="answer right"><small>正しい答え</small>${esc(row.answers[row.correct])}</div>
          ${row.detail ? '<p class="detail">' + esc(row.detail) + '</p>' : ''}
          <div class="dock"><button class="primary" data-action="next">${number === count ? '結果を見る' : '次の問題へ'}　→</button></div></div></div>`;
      } else {
        stage.innerHTML =
          bar +
          '<div class="question-card">' +
          `<div class="prompt">${prompt}</div><div class="options">${session.choiceOrder.map((i, position) => `<button data-choice="${i}"><i>${'ABCD'[position]}</i>${esc(row.answers[i])}</button>`).join('')}</div><button class="unknown" data-choice="-1" aria-keyshortcuts="Space">わからない<span class="shortcut">（スペース）</span></button></div>`;
      }
    }
    if (screen === 'question') window.itemStats?.start();
    stage.querySelector('h2').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  stage.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || !stage.contains(b) || e.detail > 1) return;
    if (b.hasAttribute('data-choice')) choose(Number(b.dataset.choice));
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
      e.target.closest('select,button,a,summary')
    )
      return;
    if (!setup.hidden) {
      if (e.key === 'Enter') $('#begin').click();
      return;
    }
    if (session.screen === 'question' && e.key === ' ') {
      e.preventDefault();
      choose(-1);
      return;
    }
    if (session.screen === 'question' && /^[1-4]$/.test(e.key))
      choose(session.choiceOrder[Number(e.key) - 1]);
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
})();
