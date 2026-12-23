(() => {
  const range = $('#range'),
    level = $('#level'),
    size = $('#size'),
    status = $('#status');
  const groups = [...document.querySelectorAll('[data-range]')];
  const from = new URLSearchParams(location.search).get('unit');
  const initial =
    groups.find((g) =>
      [...g.querySelectorAll('a')].some((a) => a.pathname === from)
    ) || groups.find((g) => g.dataset.range.startsWith('math'));
  range.value = initial.dataset.range;
  const choices = () =>
    [...document.querySelectorAll('#checks input:checked')].map((x) =>
      Number(x.value)
    );
  function count() {
    const n = choices().length;
    $('#units span').textContent = `（${n}単元）`;
    $('#toggle').textContent = n ? 'すべて外す' : 'すべて選ぶ';
    $('#make').disabled = !n;
    status.textContent = n ? '' : '単元を1つ以上選んでください';
  }
  function update(unit) {
    const group = groups.find((g) => g.dataset.range === range.value);
    const labels = [...group.querySelectorAll('a')].map((a, i) => {
      const l = document.createElement('label'),
        c = document.createElement('input');
      c.type = 'checkbox';
      c.value = i;
      c.checked = !unit || unit === a.pathname;
      l.append(c, a.textContent);
      return l;
    });
    $('#checks').replaceChildren(...labels);
    count();
  }
  range.onchange = () => update();
  $('#toggle').onclick = () => {
    const check = !choices().length;
    for (const c of document.querySelectorAll('#checks input'))
      c.checked = check;
    count();
  };
  $('#checks').onchange = count;
  update(
    initial.querySelectorAll('a').length &&
      [...initial.querySelectorAll('a')].some((a) => a.pathname === from)
      ? from
      : null
  );
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  $('#change').onclick = () => {
    $('#config').scrollIntoView();
    range.focus({ preventScroll: true });
  };
  $('#make').onclick = async () => {
    const key = range.value,
      selected = choices(),
      difficulty = level.value,
      n = +size.value;
    const title =
      range.selectedOptions[0].textContent +
      '　' +
      level.selectedOptions[0].textContent;
    const config = $('#config');
    config.inert = true;
    status.textContent = '準備中…';
    try {
      const response = await fetch('/practice/test/' + key + '.json');
      if (!response.ok) throw Error('bank');
      const bank = await response.json();
      const pools = shuffle(
        selected.map((i) =>
          shuffle(
            bank[i].questions.filter(
              (q) => !difficulty || q.level === difficulty
            )
          )
        )
      );
      const run = [];
      while (run.length < n && pools.some((p) => p.length)) {
        for (const p of pools)
          if (p.length && run.length < n) run.push(p.pop());
      }
      if (!run.length) {
        status.textContent =
          'この範囲に該当する問題がありません。難易度を変えてください。';
        return;
      }
      $('#items').innerHTML = run
        .map((q, i) =>
          q.html
            .replace('問 1　', '問 ' + (i + 1) + '　')
            .replace('alt="問1の図"', 'alt="問' + (i + 1) + 'の図"')
        )
        .join('');
      $('#test-title').textContent = title + '　' + run.length + '問';
      $('#paper').hidden = false;
      initQuiz(true);
      status.textContent =
        run.length < n ? '該当する全' + run.length + '問を出題しました。' : '';
      $('#units').open = false;
      $('#paper').scrollIntoView();
    } catch (e) {
      console.error(e);
      status.textContent = '読み込みに失敗しました。もう一度お試しください。';
    } finally {
      config.inert = false;
    }
  };
})();
