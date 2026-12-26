const $ = (s) => document.querySelector(s);
const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
const recentKey = 'practice:last';
const form = $('form[role=search]');
if (form) {
  const recent = read(recentKey);
  if (
    typeof recent?.url === 'string' &&
    /^\/practice\/[a-z]+\/[a-z0-9-]+\/$/.test(recent.url)
  ) {
    const a = document.createElement('a');
    a.href = recent.url + '#quiz';
    a.textContent = recent.label;
    $('#recent').append(a);
    if (recent.wrong) {
      const retry = document.createElement('a');
      retry.href = recent.url + '#retry';
      retry.textContent = '間違えた ' + recent.wrong + ' 問だけ解く →';
      $('#recent').append(retry);
    }
    $('#recent').hidden = false;
  }
  let source;
  const normalize = (v) =>
    v
      .normalize('NFKC')
      .toLowerCase()
      .replace(/中学([123一二三])年?/g, '中$1')
      .replace(/中([一二三])/g, (_, n) => '中' + ('一二三'.indexOf(n) + 1))
      .replace(/中学(?=[数英理社地歴])/g, '')
      .replace(/正負の数/g, '正負');
  const input = form.querySelector('input');
  async function search() {
    const query = input.value.trim();
    const results = $('#results');
    results.hidden = !query;
    if (!query) return;
    const words = normalize(query)
      .replace(
        /(中[123]|歴史|数学|理科|英語|地理|社会|一問一答|練習問題)/g,
        ' $1 '
      )
      .split(/\s+/)
      .filter(Boolean);
    try {
      source ??= fetch('/practice/search.json').then((r) => r.json());
      const items = await source;
      if (query !== input.value.trim()) return;
      const found = items
        .filter(([text, , subject]) =>
          words.every((w) =>
            ['歴史', '地理', '数学', '英語', '理科'].includes(w)
              ? w === subject
              : normalize(text).replace(/\s/g, '').includes(w)
          )
        )
        .sort(
          (a, b) =>
            Number(b[1].includes(words.at(-1))) -
            Number(a[1].includes(words.at(-1)))
        );
      $('#results h2').textContent = found.length
        ? `検索結果 ${found.length}件`
        : '見つかりません。短い言葉で検索してみよう';
      $('#results .rows').innerHTML = found.map((x) => x[1]).join('');
    } catch {
      source = null;
      $('#results h2').textContent = '再度検索してください';
    }
  }
  form.oninput = () => {
    const u = new URL(location.href);
    if (input.value) u.searchParams.set('q', input.value);
    else u.searchParams.delete('q');
    history.replaceState(null, '', u);
    search();
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    await search();
    input.blur();
    if (input.value.trim()) $('#results').scrollIntoView();
  };
  input.value = new URLSearchParams(location.search).get('q') || '';
  if (input.value) search();
}
function initQuiz(custom = false) {
  const qs = [...document.querySelectorAll('.q')];
  if (qs.length) {
    const key = 'practice:v1:' + location.pathname;
    const record = custom ? null : read(key);
    const answers = qs.map((q, i) =>
      record?.[i]?.question === q.querySelector('h3').textContent &&
      (!record[i].options ||
        record[i].options === q.querySelector('.opts').textContent)
        ? record[i].choice
        : null
    );
    const range = $('#qaRange');
    const indices = qs.map((_, i) => i);
    const scope = () =>
      range?.value
        ? indices.filter((i) => qs[i].dataset.part === range.value)
        : indices;
    if (range) range.value = location.hash.match(/^#part-(\d+)$/)?.[1] || '';
    let active = scope(),
      one =
        read('practice:one') ??
        (location.pathname.startsWith('/practice/qa/') ||
          matchMedia('(max-width:680px)').matches),
      pos = 0;
    const unanswered = active.findIndex((i) => answers[i] == null);
    if (unanswered >= 0) pos = unanswered;
    if (location.hash === '#retry') {
      const wrong = active.filter(
        (i) => answers[i] != null && answers[i] !== Number(qs[i].dataset.index)
      );
      if (wrong.length) {
        active = wrong;
        pos = 0;
        wrong.forEach((i) => (answers[i] = null));
      }
    }
    function persist() {
      if (custom) return;
      save(
        key,
        qs.map((q, i) => ({
          question: q.querySelector('h3').textContent,
          options: q.querySelector('.opts').textContent,
          choice: answers[i],
        }))
      );
      const total = answers.filter((a) => a != null).length;
      const wrong = answers.filter(
        (a, i) => a != null && a !== Number(qs[i].dataset.index)
      ).length;
      save(recentKey, {
        url: location.pathname,
        wrong,
        label: `${total === qs.length ? '結果を確認' : '続きから'}　${$('h1').textContent}　${total}/${qs.length}問 →`,
      });
    }
    function show(scroll = false) {
      const bad = active.filter((i) => qs[i].dataset.state === 'bad').length;
      const good = active.filter((i) => qs[i].dataset.state === 'ok').length;
      qs.forEach(
        (q, i) => (q.hidden = one ? i !== active[pos] : !active.includes(i))
      );
      $('.score output').textContent =
        `${good + bad} / ${active.length}問　正解 ${good}問`;
      $('#retry').disabled = !bad;
      $('#mode').setAttribute('aria-pressed', one);
      $('#mode').textContent = one ? '一覧で解く' : '1問ずつ解く';
      $('#step').hidden = !one;
      $('#prev').disabled = pos === 0;
      $('#next').disabled =
        pos === active.length - 1 && active.every((i) => answers[i] != null);
      $('#next').textContent =
        pos === active.length - 1
          ? $('#next').disabled
            ? '最後の問題'
            : '未回答へ'
          : '次の問題';
      $('#step span').textContent = `${pos + 1} / ${active.length}`;
      $('#done').hidden = good + bad !== active.length;
      $('#done').textContent = bad
        ? `おつかれさま！ あと${bad}問を解き直そう。`
        : '全問正解！ よくできました。';
      if (scroll) {
        $('.studybar').scrollIntoView();
        if (one)
          qs[active[pos]].querySelector('h3').focus({ preventScroll: true });
      }
    }
    function render(i, open) {
      const q = qs[i],
        idx = Number(q.dataset.index),
        choice = answers[i];
      const state = choice == null ? '' : choice === idx ? 'ok' : 'bad';
      q.dataset.state = state;
      q.querySelectorAll('button').forEach((b, j) => {
        b.disabled = !!state;
        b.className = !state
          ? ''
          : j === idx
            ? 'ok'
            : j === choice
              ? 'bad'
              : '';
        b.setAttribute('aria-pressed', j === choice);
      });
      q.querySelector('summary').textContent = !state
        ? location.pathname.startsWith('/practice/qa/')
          ? '答え'
          : '答えと解説'
        : state === 'ok'
          ? '正解！'
          : '不正解　答えを確認しよう';
      q.querySelector('details').open = open;
    }
    qs.forEach((q, i) => {
      q.querySelector('h3').tabIndex = -1;
      q.querySelectorAll('button').forEach(
        (btn, j) =>
          (btn.onclick = () => {
            answers[i] = j;
            render(i, true);
            show();
            persist();
          })
      );
      render(i, false);
    });
    $('#mode').onclick = () => {
      one = !one;
      save('practice:one', one);
      const first = active.findIndex((i) => answers[i] == null);
      if (one) pos = Math.max(0, first);
      show(true);
    };
    if (range) {
      const applyRange = () => {
        active = scope();
        pos = Math.max(
          0,
          active.findIndex((i) => answers[i] == null)
        );
        show();
      };
      range.onchange = () => {
        history.replaceState(
          null,
          '',
          location.pathname + (range.value ? '#part-' + range.value : '')
        );
        applyRange();
      };
      window.addEventListener('hashchange', () => {
        range.value = location.hash.match(/^#part-(\d+)$/)?.[1] || '';
        applyRange();
      });
    }
    $('#prev').onclick = () => {
      pos--;
      show(true);
    };
    $('#next').onclick = () => {
      pos =
        pos === active.length - 1
          ? active.findIndex((i) => answers[i] == null)
          : pos + 1;
      show(true);
    };
    $('#retry').onclick = () => {
      active = active.filter((i) => qs[i].dataset.state === 'bad');
      pos = 0;
      active.forEach((i) => {
        answers[i] = null;
        render(i, false);
      });
      persist();
      show(true);
    };
    $('#reset').onclick = () => {
      if (
        scope().some((i) => answers[i] != null) &&
        !confirm('この単元の解答を消して、最初から解きますか？')
      )
        return;
      active = scope();
      pos = 0;
      active.forEach((i) => (answers[i] = null));
      active.forEach((i) => render(i, false));
      persist();
      show(true);
    };
    show(location.hash === '#retry');
    const all = qs.map((q) => q.querySelector('details'));
    let saved;
    window.onbeforeprint = () => {
      if (saved) return;
      saved = all.map((d) => d.open);
      all.forEach((d) => (d.open = document.body.className === 'key'));
    };
    window.onafterprint = () => {
      if (saved) all.forEach((d, i) => (d.open = saved[i]));
      saved = null;
      document.body.className = '';
    };
    document.querySelectorAll('[data-print]').forEach(
      (b) =>
        (b.onclick = () => {
          document.body.className = b.dataset.print;
          window.print();
        })
    );
  }
}
initQuiz();
if ($('aside')) {
  function calc() {
    const [w, s] = [...document.querySelectorAll('aside input')].map(
      (i) => i.valueAsNumber
    );
    $('aside output').textContent =
      w >= 0 && s >= 0 && w + s > 0
        ? `${s} ÷ (${w} ＋ ${s}) × 100 ≈ ${Number(((100 * s) / (w + s)).toFixed(2))} %`
        : '0以上の値を入力し、合計を0より大きくしてください';
  }
  $('aside').oninput = calc;
  calc();
}

if ($('#drill')) {
  const rand = () =>
    Math.floor(Math.random() * 9 + 1) * (Math.random() < 0.5 ? -1 : 1);
  const signed = (n) => (n < 0 ? ' − ' + Math.abs(n) : ' ＋ ' + n);
  const pair = (a, b) =>
    `(x${signed(Math.min(a, b))})(x${signed(Math.max(a, b))})`;
  function generate() {
    const a = rand(),
      b = rand(),
      sum = a + b,
      answer = pair(a, b);
    const choices = new Set([answer]);
    while (choices.size < 4) choices.add(pair(rand(), rand()));
    $('#expression').textContent =
      'x²' + (sum ? signed(sum).replace(/ 1$/, '') + 'x' : '') + signed(a * b);
    const output = $('#drill output');
    output.textContent = '';
    const options = $('#drill .opts');
    options.replaceChildren();
    const pool = [...choices];
    while (pool.length) {
      const [v] = pool.splice(Math.floor(Math.random() * pool.length), 1);
      const btn = document.createElement('button');
      btn.textContent = v;
      btn.onclick = () => {
        for (const item of options.children) {
          item.disabled = true;
          if (item.textContent === answer) item.className = 'ok';
        }
        if (v !== answer) btn.className = 'bad';
        output.textContent =
          (v === answer ? '正解！' : '答えは ' + answer + '。') +
          ` ${a} と ${b} は足すと ${sum}、かけると ${a * b} です。`;
      };
      options.append(btn);
    }
  }
  $('#another').onclick = generate;
  generate();
}

if ($('#cards')) {
  const cards = [...document.querySelectorAll('#cards details')];
  const toggleCards = $('#hideCards');
  const anyOpen = () => cards.some((card) => card.open);
  function updateToggle() {
    toggleCards.textContent = anyOpen()
      ? '答えをすべて隠す'
      : '答えをすべて表示';
  }
  function setOpen(open) {
    cards.forEach((card) => (card.open = open));
    updateToggle();
  }
  toggleCards.onclick = () => setOpen(!anyOpen());
  cards.forEach((card) => card.addEventListener('toggle', updateToggle));
  updateToggle();
  $('#shuffleCards').onclick = () => {
    setOpen(false);
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    $('#cards').append(...cards);
  };
}
