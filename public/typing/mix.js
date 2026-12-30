// Cross-mode review on this browser. Only units of this game may be combined.
window.studyMix = (() => {
  const qa = location.pathname.startsWith('/practice/qa/');
  const historyGame = !qa && !!document.getElementById('unitRoutes');
  const relative = location.pathname
    .slice((qa ? '/practice/qa/' : '/typing/').length)
    .split('/');
  const slug = historyGame
    ? 'history'
    : relative.slice(0, relative[0] === 'chizu' ? 2 : 1).join('/');
  const wanted = new URLSearchParams(location.search).get('mix');
  const storage = 'study-mastery:1:' + slug;
  const load = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || {};
    } catch {
      return {};
    }
  };
  const known = new Set(Object.keys(load(storage)));
  function mark(id) {
    if (!id || known.has(id)) return;
    known.add(id);
    try {
      localStorage.setItem(
        storage,
        JSON.stringify({ ...load(storage), [id]: 1 })
      );
    } catch {}
  }
  // Read the last saved quiz per range as well as future cumulative progress.
  function pastAnswers(sets, done) {
    const imported = load(storage);
    const paths = new Map();
    for (const s of sets) {
      if (!paths.has(s.path)) paths.set(s.path, []);
      paths.get(s.path).push(s);
    }
    for (const [path, group] of paths) {
      const keys = [
        'all',
        ...group
          .filter((s) => s.unit.includes(':'))
          .map((s) => s.unit.split(':')[1]),
      ];
      for (const scope of keys) {
        const old = load('study-quiz:1:' + path + ':' + scope).session;
        if (!Array.isArray(old?.answers) || !Array.isArray(old.ids)) continue;
        const items = group.flatMap((s) => s.ids);
        const correct = group.map((s) => s.correct).join('');
        old.answers.forEach((choice, index) => {
          const i = old.ids[index];
          if (
            Number.isInteger(i) &&
            items[i] &&
            Number(correct[i]) === choice
          ) {
            done.add(items[i]);
            imported[items[i]] = 1;
          }
        });
      }
    }
    try {
      localStorage.setItem(storage, JSON.stringify(imported));
    } catch {}
  }
  function mastered() {
    const done = new Set([...known, ...Object.keys(load(storage))]);
    if (slug === 'history') {
      for (const [k, v] of Object.entries(
        load('tq_stats_v1').clearedKeys || {}
      ))
        if (v) done.add(k.split('\u0001')[0]);
    } else {
      const subjects = load('tds-drill-v1').s || {};
      for (const k of [
        slug.replace('/', '-'),
        ...['chu1', 'chu2', 'chu3'].map((g) => slug + '-' + g),
      ])
        for (const [id, rec] of Object.entries(subjects[k] || {}))
          if (rec.c > 0) done.add(id);
    }
    return done;
  }
  const typingPath = slug === 'history' ? '/typing/' : '/typing/' + slug + '/';
  const qaPath = '/practice/qa/' + slug + '/';
  const query = (sets) =>
    '?mix=' + encodeURIComponent(sets.map((s) => s.unit).join(','));
  const typingLink = (sets) => typingPath + query(sets);
  const quizLink = (sets) => sets[0].path + query(sets);
  const atlas = !qa && document.body.matches('.atlas-game,.mania-reading');
  let data;
  async function choices() {
    if (atlas && !data) {
      const game = JSON.parse(document.getElementById('drillData').textContent);
      data = game.sets.filter(s => s.id !== 'all').map(s => ({
        unit: s.id, name: s.name, ids: s.items.map(i => game.items[i].id)
      }));
    }
    if (!data) {
      const r = await fetch(
        (qa && !['geometry','algebra'].includes(slug) ? '/practice/qa/mix-catalog/' : '/typing/mix-catalog/') + slug.replace('/', '-') + '.json'
      );
      if (!r.ok) throw Error('単元一覧を読み込めませんでした。');
      data = await r.json();
    }
    const done = mastered();
    if (!atlas) pastAnswers(data, done);
    return data.filter((s) => s.ids.every((id) => done.has(id)));
  }
  const error = () =>
    alert('単元を読み込めませんでした。ページを再読み込みしてください。');
  async function selection() {
    const keys = new Set(wanted.split(','));
    const sets = (await choices()).filter((s) => keys.has(s.unit));
    if (sets.length < 2 || sets.length !== keys.size)
      throw Error('未クリアの単元があります。');
    return sets;
  }
  async function picker() {
    let options;
    try {
      options = await choices();
    } catch {
      return error();
    }
    const dialog = document.createElement('dialog');
    dialog.className = 'unit-mix';
    dialog.setAttribute('aria-label', 'クリアした単元をまとめて復習');
    dialog.innerHTML =
      '<form method="dialog"><button aria-label="閉じる">×</button><strong>まとめて復習</strong></form><p>全問正解した単元から、2つ以上選ぼう。<br>正解はタイピングと一問一答で積み上がります。</p><div class="mix-items"></div><footer><b aria-live="polite"></b><div><button disabled></button></div></footer>';
    if(atlas || ['geometry','algebra'].includes(slug))dialog.querySelector('p').textContent='全問正解した単元から、2つ以上選ぼう。';
    const list = dialog.querySelector('.mix-items');
    if (options.length < 2)
      list.textContent =
        'あと' + (2 - options.length) + '単元クリアすると使えます。';
    const preset = new Set((wanted || '').split(','));
    const checks = options.map((s) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = preset.has(s.unit);
      const count = document.createElement('small');
      count.textContent = s.ids.length + '問';
      label.append(input, document.createTextNode(s.name), count);
      list.append(label);
      return input;
    });
    const start = dialog.querySelector('footer button');
    start.textContent = qa ? '一問一答で復習' : 'タイピングで復習';
    start.classList.toggle('quiz', qa);
    const destination = qa ? quizLink : typingLink;
    function update() {
      const selected = options.filter((_, i) => checks[i].checked);
      const count = new Set(selected.flatMap((s) => s.ids)).size;
      dialog.querySelector('footer b').textContent =
        selected.length + '単元を選択 ・ 全' + count + '問';
      start.disabled = selected.length < 2;
      start.onclick = () => location.assign(destination(selected));
    }
    dialog.addEventListener('change', update);
    update();
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  }
  function button(target, before = false) {
    if (!target) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mix-open';
    b.textContent = 'クリアした単元をまとめて復習';
    b.onclick = picker;
    if (before) target.before(b);
    else target.parentElement.append(b);
  }
  async function quizBank(bank) {
    const selected = await selection();
    const articles = new Map();
    const paths = [...new Set(selected.map((s) => s.path))];
    const docs = new Map();
    for (let n = 0; n < paths.length; n += 5) {
      await Promise.all(
        paths.slice(n, n + 5).map(async (path) => {
          if (path === location.pathname) {
            docs.set(path, bank);
            return;
          }
          const r = await fetch(path);
          if (!r.ok) throw Error(path);
          const doc = new DOMParser().parseFromString(
            await r.text(),
            'text/html'
          );
          docs.set(path, doc.getElementById('bank'));
        })
      );
    }
    for (const s of selected) {
      const ids = new Set(s.ids);
      for (const a of docs.get(s.path).querySelectorAll('article')) {
        const id = a.dataset.item;
        if (ids.has(id) && !articles.has(id)) articles.set(id, a);
      }
    }
    if (articles.size !== new Set(selected.flatMap((s) => s.ids)).size)
      throw Error('問題数が一致しません。');
    bank.replaceChildren(bank.querySelector('summary'), ...articles.values());
    document.querySelector('#range')?.parentElement.remove();
    document.querySelector('.explore')?.remove();
    document.querySelector('.learn-first')?.remove();
    document.querySelector('.below a[href^="/chat/"]')?.remove();
    document.querySelectorAll('.lookup-link').forEach((link) => link.remove());
    document.querySelector('.quiz-heading h1').textContent =
      'まとめて復習（' + selected.length + '単元）';
    const links = document.querySelectorAll('.below a');
    links[0].href = qaPath;
    document.querySelector('.below a[href^="/typing/"]')?.remove();
    const names = document.createElement('p');
    names.className = 'mix-label';
    names.textContent = selected.map((s) => s.name).join(' ／ ');
    document.querySelector('#setup').prepend(names);
  }
  const singleUnit = atlas && JSON.parse(document.getElementById('drillData').textContent).sets.length === 1;
  const enabled = slug && !singleUnit && !document.body.matches('.mania-game:not(.mania-reading)') && !['tenno', 'souri'].includes(slug);
  if (enabled) {
    if (qa && document.querySelector('#bank'))
      button(document.querySelector('#bank'), true);
    else if (qa)
      button(
        document.querySelector(
          '.caption + .grades,.caption + .lessons,.caption + h2,#setup'
        )
      );
    else if (historyGame) {
      button(document.querySelector('#helpPanel'), true);
      button(document.querySelector('#partPicker'));
    } else button(document.querySelector('#setGrid'));
  }
  async function launch() {
    if (!qa && wanted && enabled) {
      try {
        const selected = await selection();
        window.startTypingMix(selected, query(selected));
      } catch {
        error();
        location.replace(typingPath);
      }
    }
  }
  if (!qa && enabled && window.startTypingMix) queueMicrotask(launch);
  return { mark, mastered, quizBank, wanted, launch, picker };
})();
