const lesson = document.querySelector('#lesson');
if (lesson) start(JSON.parse(lesson.textContent));
function start({ mode, slug, data }) {
  const work = document.querySelector('#work'),
    $ = (s) => work.querySelector(s);
  const mix = (list) => {
    let a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const choice = (a) => a[Math.floor(Math.random() * a.length)];
  const num = (v) => {
    const s = v.normalize('NFKC').trim().replaceAll('−', '-');
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/[+-]?\d+)?$/.test(s)) return NaN;
    const [a, b = 1] = s.split('/');
    return a / b;
  };
  const close = (a, b) => Number.isFinite(a) && Math.abs(a - b) < 1e-7;
  const fmt = (n) => String(+n.toFixed(6)),
    signed = (n) => (n < 0 ? ' − ' + fmt(-n) : ' ＋ ' + fmt(n));
  function plot(el, w, h) {
    el.width = w * 2;
    el.height = h * 2;
    el.style.maxWidth = w + 'px';
    const c = el.getContext('2d');
    c.scale(2, 2);
    c.lineJoin = 'round';
    c.lineCap = 'round';
    return c;
  }
  function line(c, x, y, u, v, color, width = 2) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  }
  function text(c, s, x, y, color = '#203956', size = 14) {
    c.font = 'bold ' + size + 'px sans-serif';
    c.fillStyle = color;
    c.textAlign = 'center';
    c.fillText(s, x, y);
  }
  function circle(c, x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  function climate(el, row) {
    const c = plot(el, 360, 245),
      a = row[2];
    for (let i = 0; i <= 5; i++) {
      let y = 26 + i * 36;
      line(c, 34, y, 326, y, '#dae5ec', 1);
      text(c, 40 - i * 10, 17, y + 4, '#b33832', 12);
      text(c, 500 - i * 100, 343, y + 4, '#17549b', 12);
    }
    text(c, '℃', 16, 13, '#b33832');
    text(c, 'mm', 341, 13, '#17549b');
    a.forEach(([rain, temp], i) => {
      const x = 47 + 24 * i;
      c.fillStyle = '#6bb2ea';
      c.fillRect(x - 8, 206 - rain * 0.36, 16, rain * 0.36);
      text(c, i + 1, x, 227, '#34495e', 12);
    });
    a.forEach(([, temp], i) => {
      const x = 47 + i * 24,
        y = 170 - temp * 3.6;
      if (i) line(c, x - 24, 170 - a[i - 1][1] * 3.6, x, y, '#c74035', 2.6);
      circle(c, x, y, 3, '#c74035');
    });
    el.setAttribute(
      'aria-label',
      '1月から12月の月降水量mmと月平均気温℃。' +
        a.map((r) => r.join('、')).join('。')
    );
  }
  function phase(el, d, orbit = false) {
    const a = (d / 29.53) * 2 * Math.PI,
      c = plot(el, orbit ? 560 : 300, orbit ? 260 : 180);
    c.fillStyle = '#10263e';
    c.fillRect(0, 0, 560, 260);
    const x = orbit ? 435 : 150,
      y = orbit ? 125 : 90,
      r = 70;
    if (orbit) {
      c.strokeStyle = '#6382a0';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(151, 124, 86, 0, 7);
      c.stroke();
      circle(c, 151, 124, 23, '#408dcd');
      text(c, '地球', 151, 129, 'white');
      let u = 151 + 86 * Math.cos(a),
        v = 124 - 86 * Math.sin(a);
      circle(c, u, v, 15, '#61758d');
      c.fillStyle = '#ffe499';
      c.beginPath();
      c.arc(u, v, 15, -Math.PI / 2, Math.PI / 2);
      c.fill();
      for (let i of [62, 124, 186]) {
        line(c, 306, i, 268, i, '#ffdc82');
        line(c, 268, i, 275, i - 5, '#ffdc82');
        line(c, 268, i, 275, i + 5, '#ffdc82');
      }
      text(c, '太陽光', 285, 36, '#ffdc82');
      text(c, '北極側から見た位置', 150, 246, '#fff');
      text(c, '地球から見た月', 435, 246, '#fff');
    }
    circle(c, x, y, r, '#3d536c');
    c.fillStyle = '#ffe7a2';
    for (let j = -r; j < r; j += 0.5) {
      const dx = Math.sqrt(r * r - j * j),
        dir = Math.sin(a) >= 0 ? 1 : -1;
      c.fillRect(
        x + dir * dx * Math.cos(a),
        y + j,
        dir * dx * (1 - Math.cos(a)),
        0.8
      );
    }
  }
  function graph(el, a, b) {
    const c = plot(el, 360, 340),
      x = (i) => 180 + 20 * i,
      y = (i) => 170 - 20 * i;
    for (let i = -8; i <= 8; i++) {
      const col = i ? '#dce5ee' : '#4c627a',
        width = i ? 1 : 1.8;
      line(c, x(i), 10, x(i), 330, col, width);
      line(c, 20, y(i), 340, y(i), col, width);
      if (i % 2 === 0 && i) {
        text(c, i, x(i), 184, '#526379', 11);
        text(c, i, 167, y(i) + 4, '#526379', 11);
      }
    }
    text(c, 'x', 350, 166);
    text(c, 'y', 194, 13);
    text(c, '0', 171, 184, '#526379', 11);
    c.save();
    c.beginPath();
    c.rect(20, 10, 320, 320);
    c.clip();
    line(c, x(-8), y(b - 8 * a), x(8), y(b + 8 * a), '#00776c', 3);
    for (const i of [0, 1]) circle(c, x(i), y(a * i + b), 5, '#eb7350');
    c.restore();
    el.setAttribute(
      'aria-label',
      '直線上の2点は (0, ' + b + ') と (1, ' + (a + b) + ')'
    );
  }
  if (mode === 'search') {
    work.innerHTML =
      '<input type="search" aria-label="年号・出来事を検索" placeholder="年号・出来事・語呂で検索"><p aria-live="polite"></p>';
    const input = $('input');
    input.oninput = () => {
      let count = 0;
      document.querySelectorAll('#events article').forEach((el) => {
        el.hidden = !el.textContent.includes(
          input.value.normalize('NFKC').trim()
        );
        if (!el.hidden) count++;
      });
      $('p').textContent = count + '件';
    };
    input.oninput();
    return;
  }
  if (mode === 'compare') {
    work.innerHTML =
      '<div class="compare">' +
      [3, 1]
        .map(
          (id) =>
            '<div><select aria-label="比較する都市">' +
            data
              .map(
                ([n], i) =>
                  '<option ' +
                  (i === id ? 'selected' : '') +
                  ' value="' +
                  i +
                  '">' +
                  n +
                  '</option>'
              )
              .join('') +
            '</select><canvas></canvas><p></p></div>'
        )
        .join('') +
      '</div>';
    work.querySelectorAll('select').forEach((s) => {
      s.onchange = () => {
        const r = data[s.value],
          t = r[2].map((v) => v[1]);
        climate(s.nextElementSibling, r);
        s.parentNode.querySelector('p').textContent =
          '年較差 ' +
          fmt(Math.max(...t) - Math.min(...t)) +
          '℃ ／ 降水量合計 ' +
          fmt(r[2].reduce((a, v) => a + v[0], 0)) +
          'mm';
      };
      s.onchange();
    });
    return;
  }
  const phases = [
    '新月',
    '満ちていく三日月形',
    '上弦の月',
    '満月に近づく月',
    '満月',
    '欠け始めた月',
    '下弦の月',
    '細く欠けた月',
  ];
  if (mode === 'moon') {
    work.innerHTML =
      '<canvas aria-label="月の位置と満ち欠けの模式図"></canvas><h2></h2><label>月齢 <input type="range" min="0" max="29.53" step="0.01" value="7.38"></label><div class="buttons">' +
      [0, 2, 4, 6]
        .map((i) => '<button data-p="' + i + '">' + phases[i] + '</button>')
        .join('') +
      '</div><p>軌道と大きさは模式図です。月の傾きは省略しています。</p>';
    const s = $('input');
    s.oninput = () => {
      let d = +s.value;
      phase($('canvas'), d, true);
      $('h2').textContent =
        phases[Math.round((d / 29.53) * 8) % 8] +
        '　月齢 ' +
        fmt(d) +
        ' ／ 輝く面 ' +
        Math.round(50 - 50 * Math.cos((2 * Math.PI * d) / 29.53)) +
        '％';
    };
    work.querySelectorAll('button').forEach(
      (b) =>
        (b.onclick = () => {
          s.value = (b.dataset.p * 29.53) / 8;
          s.oninput();
        })
    );
    s.oninput();
    return;
  }
  if (mode === 'linear') {
    work.innerHTML =
      '<h2></h2><canvas></canvas><div class="compare">' +
      ['傾き a', '切片 b']
        .map(
          (t, i) =>
            '<label>' +
            t +
            ' <output></output><input type="range" min="-' +
            (i ? 6 : 4) +
            '" max="' +
            (i ? 6 : 4) +
            '" step="0.5" value="' +
            (i ? 1 : 2) +
            '"></label>'
        )
        .join('') +
      '</div><table></table><button>初期値に戻す</button>';
    const inputs = [...work.querySelectorAll('input')];
    function update() {
      let [a, b] = inputs.map((e) => +e.value);
      inputs.forEach((e) => (e.previousElementSibling.textContent = e.value));
      graph($('canvas'), a, b);
      $('h2').textContent =
        'y = ' +
        (a === 0
          ? b
          : (a === 1 ? '' : a === -1 ? '−' : a) + 'x' + (b ? signed(b) : ''));
      $('table').innerHTML = ['x', 'y']
        .map(
          (v, j) =>
            '<tr><th>' +
            v +
            '</th>' +
            [-2, -1, 0, 1, 2]
              .map((i) => '<td>' + (j ? a * i + b : i) + '</td>')
              .join('') +
            '</tr>'
        )
        .join('');
    }
    inputs.forEach((e) => (e.oninput = update));
    $('button').onclick = () => {
      inputs.forEach((e) => (e.value = e.defaultValue));
      update();
    };
    update();
    return;
  }
  if (mode === 'equations') {
    const boxes = (labels, vals = []) =>
      labels
        .map(
          (s, i) =>
            '<label><input aria-label="' +
            s +
            '" value="' +
            (vals[i] ?? '') +
            '">' +
            s +
            '</label>'
        )
        .join(' ');
    work.innerHTML =
      '<h3>① と ② の係数を入力</h3>' +
      [
        [2, 1, 7],
        [1, -1, 2],
      ]
        .map(
          (v, i) =>
            '<div class="eq">' +
            (i ? '② ' : '① ') +
            boxes(['x ＋', 'y ＝', ''], v) +
            '</div>'
        )
        .join('') +
      '<h3>加減後の式（片方の係数は0）</h3><div class="eq">' +
      boxes(['x ＋', 'y ＝', '']) +
      '</div><p>負の係数は −1 のように入力。分数は 1/2 の形式です。</p><div class="eq">' +
      boxes([' が x', ' が y']) +
      '</div><div class="buttons"><button class="primary">途中式を確認</button><button id="solve">解き方を見る</button></div><p role="status"></p>';
    function check(solve) {
      const fields = [...work.querySelectorAll('input')],
        v = fields.map((e) => num(e.value)),
        [a, b, c, d, e, f, g, h, i, x, y] = v,
        o = $('[role=status]');
      if (!v.slice(0, 6).every(Number.isFinite))
        return (o.textContent = '最初の2式に数を入力してください。');
      const det = a * e - b * d;
      if (close(det, 0))
        return (o.textContent =
          '解が1組に定まりません。2式を確認してください。');
      let X = (c * e - b * f) / det,
        Y = (a * f - c * d) / det;
      if (solve)
        return (o.textContent =
          '①×(' +
          e +
          ') − ②×(' +
          b +
          ') で y を消すと ' +
          fmt(det) +
          'x ＝ ' +
          fmt(c * e - b * f) +
          '。①×(' +
          d +
          ') − ②×(' +
          a +
          ') で x を消すと ' +
          fmt(-det) +
          'y ＝ ' +
          fmt(c * d - a * f) +
          '。よって x ＝ ' +
          fmt(X) +
          '、y ＝ ' +
          fmt(Y) +
          '（小数は概算）。');
      let lines = [];
      if (![g, h, i].every(Number.isFinite))
        lines.push('途中式に係数と右辺を入力しましょう。');
      else if ((g === 0) === (h === 0))
        lines.push('x と y のどちらか一方だけを消しましょう。');
      else
        lines.push(
          close(g * X + h * Y, i)
            ? '途中式は正解です。'
            : '途中式の係数と右辺の符号を確認しましょう。'
        );
      if (fields.slice(-2).some((el) => el.value))
        lines.push(
          close(x, X) && close(y, Y)
            ? '解も正解です。'
            : '解を2式に代入して確認しましょう。'
        );
      o.textContent = lines.join(' ');
    }
    $('.primary').onclick = () => check(false);
    $('#solve').onclick = () => check(true);
    work.oninput = () => ($('[role=status]').textContent = '');
    return;
  }

  const ids = () =>
    Array.from(
      {
        length:
          mode === 'history'
            ? 8
            : mode === 'isobars'
              ? 6
              : mode === 'phase'
                ? 12
                : data?.length || 10,
      },
      (_, i) => i
    );
  let deck = mix(ids()),
    score = 0,
    index = 0,
    miss = [];
  function quiz() {
    if (index === deck.length) {
      work.innerHTML =
        '<h2>結果　' +
        score +
        ' / ' +
        deck.length +
        ' 問正解</h2><div class="buttons"><button class="primary">もう一度</button>' +
        (miss.length && data && mode !== 'history'
          ? '<button id="retry">まちがえた問題だけ</button>'
          : '') +
        '</div>';
      const reset = (arr) => {
        deck = mix(arr);
        score = index = 0;
        miss = [];
        quiz();
      };
      $('.primary').onclick = () => reset(ids());
      if ($('#retry')) $('#retry').onclick = () => reset(miss);
      return;
    }
    const k = deck[index],
      row = data?.[k];
    work.innerHTML =
      '<div class="counter">第 ' +
      (index + 1) +
      ' 問 ／ 全 ' +
      deck.length +
      ' 問　 正解 ' +
      score +
      '</div><progress max="' +
      deck.length +
      '" value="' +
      index +
      '"></progress><h2></h2><div id="task"></div><div role="status"></div><button class="primary" id="next" hidden></button>';
    const task = $('#task'),
      title = $('h2'),
      next = $('#next'),
      feedback = $('[role=status]');
    let done = false;
    function finish(ok, ex) {
      if (done) return;
      done = true;
      if (ok) score++;
      else miss.push(k);
      for (const e of task.querySelectorAll('input,button')) e.disabled = true;
      $('progress').value = index + 1;
      feedback.className = ok ? 'good' : 'bad';
      feedback.textContent = (ok ? '正解！　' : '解説　') + ex;
      next.hidden = false;
      next.textContent =
        index === deck.length - 1 ? '結果を見る' : '次の問題へ →';
      next.onclick = () => {
        index++;
        quiz();
      };
      next.focus({ preventScroll: true });
    }
    function options(ans, choices, msg = '') {
      const box = document.createElement('div');
      box.className = 'choices';
      task.append(box);
      for (const s of mix(choices)) {
        const b = document.createElement('button');
        b.textContent = s;
        box.append(b);
        b.onclick = () => {
          for (const el of box.children)
            if (el.textContent === ans) el.className = 'correct';
          finish(s === ans, ans + '　' + msg);
        };
      }
    }
    function fields(html, judge, msg) {
      const f = document.createElement('form');
      f.innerHTML =
        html +
        '<div class="buttons"><button class="primary">答え合わせ</button><button type="button">解き方を見る</button></div>';
      task.append(f);
      const inputs = [...f.querySelectorAll('input')];
      inputs.forEach((el, i) => {
        el.required = true;
        el.autocomplete = 'off';
        el.setAttribute(
          'aria-label',
          el.getAttribute('aria-label') || '解答 ' + (i + 1)
        );
      });
      f.onsubmit = (e) => {
        e.preventDefault();
        if (inputs.every((el) => el.value.trim()))
          finish(judge(inputs.map((el) => el.value)), msg);
      };
      f.querySelector('[type=button]').onclick = () => finish(false, msg);
    }
    const input = '<input inputmode="decimal">';
    function draw() {
      const el = document.createElement('canvas');
      task.append(el);
      return el;
    }
    if (mode === 'calc') {
      const v = choice([10, 20, 30, 40, 50, 60, 80]),
        d = choice([0.8, 1.2, 1.5, 2.7, 3, 4, 7.8]),
        mass = fmt(v * d),
        p = choice([5, 10, 15, 20, 25, 30]),
        total = choice([100, 200, 300, 400]),
        salt = (total * p) / 100,
        water = total - salt,
        h = choice([30, 40, 50, 60, 70, 80, 90]),
        sat = choice([9.4, 12.8, 17.3, 23, 30.4]),
        actual = fmt((sat * h) / 100);
      const [ask, ans, unit, expr] = {
        density: [
          [
            '質量' + mass + 'g、体積' + v + 'cm³の物質の密度は？',
            d,
            'g/cm³',
            mass + ' ÷ ' + v,
          ],
          [
            '密度' + d + 'g/cm³、体積' + v + 'cm³の物質の質量は？',
            +mass,
            'g',
            d + ' × ' + v,
          ],
          [
            '質量' + mass + 'g、密度' + d + 'g/cm³の物質の体積は？',
            v,
            'cm³',
            mass + ' ÷ ' + d,
          ],
        ],
        concentration: [
          [
            '水' + water + 'gに食塩' + salt + 'gを溶かすと何％？',
            p,
            '％',
            salt + ' ÷ (' + water + ' ＋ ' + salt + ') × 100',
          ],
          [
            p + '％の食塩水' + total + 'gに含まれる食塩は？',
            salt,
            'g',
            total + ' × ' + p + ' ÷ 100',
          ],
          [
            p + '％の食塩水' + total + 'gに含まれる水は？',
            water,
            'g',
            total + ' − ' + total + ' × ' + p + ' ÷ 100',
          ],
        ],
        humidity: [
          [
            '飽和水蒸気量が' +
              sat +
              'g/m³、水蒸気量が' +
              actual +
              'g/m³のときの湿度は？',
            h,
            '％',
            actual + ' ÷ ' + sat + ' × 100',
          ],
          [
            '湿度' + h + '％、飽和水蒸気量' + sat + 'g/m³の空気の水蒸気量は？',
            +actual,
            'g/m³',
            sat + ' × ' + h + ' ÷ 100',
          ],
          [
            '水蒸気量' +
              actual +
              'g/m³、湿度' +
              h +
              '％のときの飽和水蒸気量は？',
            sat,
            'g/m³',
            actual + ' ÷ ' + h + ' × 100',
          ],
        ],
      }[slug][k % 3];
      title.textContent = ask;
      fields(
        input + unit,
        ([s]) => close(num(s), ans),
        expr + ' ＝ ' + ans + unit
      );
    } else if (mode === 'balance') {
      const [name, formula, coefs] = row;
      title.textContent = name;
      let n = 0;
      const eq = formula
        .split(' = ')
        .map((side) =>
          side
            .split(' ')
            .map(
              (m) =>
                '<label>' +
                input +
                m.replace(/(\d+)/g, '<sub>$1</sub>') +
                '</label>'
            )
            .join(' ＋ ')
        )
        .join(' → ');
      fields(
        '<div class="formula">' + eq + '</div>',
        (a) => a.every((v, i) => num(v) === +coefs[i]),
        formula
          .replace(
            /[A-Za-z0-9]+/g,
            (m) =>
              (coefs[n++] === '1' ? '' : coefs[n - 1]) +
              m.replace(/\d/g, (i) => '₀₁₂₃₄₅₆₇₈₉'[i])
          )
          .replace(' = ', '→')
          .replaceAll(' ', ' + ')
          .replace('→', ' → ')
      );
    } else if (mode === 'choice') {
      title.textContent = row[0];
      if (['microscope', 'apparatus'].includes(slug)) {
        const img = new Image();
        img.src = '../' + row[2] + '.webp';
        img.alt = '実験器具の図';
        task.append(img);
      }
      options(
        row[1],
        [
          row[1],
          ...mix(data.filter((r) => r !== row))
            .slice(0, 3)
            .map((r) => r[1]),
        ],
        slug === 'year-test' ? row[2] : ''
      );
    } else if (mode === 'verb') {
      const past = slug === 'past',
        ans = row[past ? 2 : 3];
      title.textContent =
        row[1] +
        '（' +
        row[0] +
        '）の' +
        (past ? '過去形' : '過去分詞') +
        'は？';
      fields(
        '<input autocapitalize="none" spellcheck="false" placeholder="英字で入力">',
        ([s]) => s.normalize('NFKC').trim().toLowerCase() === ans,
        row.slice(1).join(' → ')
      );
    } else if (mode === 'order' || mode === 'history') {
      const history = mode === 'history',
        events = history
          ? mix(data)
              .slice(0, 4)
              .sort((a, b) => a[0] - b[0])
          : null;
      const answer = history
        ? events.map((r) => r[1])
        : row[1].slice(0, -1).split(' ');
      title.textContent = history ? '古い順に4つ選ぼう' : row[0];
      task.innerHTML =
        '<div class="tray" aria-label="選んだ順"></div><div class="pool"></div><div class="buttons"><button class="primary" disabled>答え合わせ</button><button id="undo">一つ戻す</button><button id="show">答えを見る</button></div>';
      let pool = mix(answer);
      if (pool.join() === answer.join()) pool.reverse();
      const chosen = [],
        msg = history
          ? events.map((r) => r[0] + '年 ' + r[1]).join(' → ')
          : row[1];
      function refresh() {
        $('.tray').textContent = chosen.length
          ? chosen.map((b) => b.textContent).join(history ? ' → ' : ' ')
          : '下のボタンから順に選択';
        $('.primary').disabled = chosen.length !== answer.length;
        $('#undo').disabled = !chosen.length;
      }
      for (const v of pool) {
        const b = document.createElement('button');
        b.textContent = v;
        $('.pool').append(b);
        b.onclick = () => {
          chosen.push(b);
          b.disabled = true;
          refresh();
        };
      }
      $('#undo').onclick = () => {
        chosen.pop().disabled = false;
        refresh();
      };
      $('#show').onclick = () => finish(false, msg);
      $('.primary').onclick = () =>
        finish(
          chosen.every((el, i) => el.textContent === answer[i]),
          msg
        );
      refresh();
    } else if (mode === 'climate') {
      title.textContent = 'この雨温図の都市は？';
      climate(draw(), row);
      options(
        row[0],
        [
          row[0],
          ...mix(data.filter((v) => v !== row))
            .slice(0, 3)
            .map((r) => r[0]),
        ],
        '1月の平均気温は' + row[2][0][1] + '℃、8月は' + row[2][7][1] + '℃。'
      );
    } else if (mode === 'fronts') {
      title.textContent = row[0];
      const c = plot(draw(), 350, 110);
      const color = ['#255db2', '#cc403b', '#255db2', '#82429e'][k];
      line(c, 15, 55, 335, 55, color, 4);
      for (let i = 0; i < 6; i++) {
        let x = 46 + i * 52,
          tri = k === 0 || (k > 1 && i % 2 === 0);
        c.fillStyle = k === 2 && !tri ? '#cc403b' : color;
        c.beginPath();
        if (tri) {
          c.moveTo(x - 17, 55);
          c.lineTo(x, 25);
          c.lineTo(x + 17, 55);
        } else
          c.arc(
            x,
            55,
            17,
            k === 2 ? 0 : Math.PI,
            k === 2 ? Math.PI : Math.PI * 2
          );
        c.fill();
      }
      options(
        row[1],
        data.map((r) => r[1]),
        row[2]
      );
    } else if (mode === 'isobars') {
      const high = k % 2 === 0,
        kind = Math.floor(k / 2) % 3;
      title.textContent = [
        '中心は高気圧？低気圧？',
        '日本付近での地表の風向きは？',
        '中心付近の気流は？',
      ][kind];
      const c = plot(draw(), 350, 190);
      for (let i = 0; i < 4; i++) {
        c.strokeStyle = '#3e6a91';
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(175, 95, 42 + i * 37, 24 + i * 20, 0, 0, 7);
        c.stroke();
        c.fillStyle = 'white';
        c.fillRect(152, 63 - i * 20, 46, 16);
        text(c, 1012 + (high ? 1 : -1) * (4 - i) * 4, 175, 76 - i * 20);
      }
      text(c, 'hPa', 322, 180);
      const a = [
        ['高気圧', '低気圧'],
        ['時計回りに吹き出す', '反時計回りに吹き込む'],
        ['下降気流', '上昇気流'],
      ][kind];
      options(
        a[+!high],
        a,
        high
          ? '中心ほど気圧が高くなっています。'
          : '中心ほど気圧が低くなっています。'
      );
    } else if (mode === 'phase') {
      const j = k % 4,
        opts = ['正午ごろ', '18時ごろ', '真夜中ごろ', '朝6時ごろ'],
        labels = [0, 2, 4, 6].map((i) => phases[i]);
      title.textContent =
        k < 4
          ? 'この月が南中するのは？'
          : k < 8
            ? 'この月の名前は？'
            : 'この月が昇るのは？';
      phase(draw(), (29.53 * j) / 4);
      const a = k < 4 ? opts : k < 8 ? labels : opts;
      options(
        a[k < 8 ? j : (j + 3) % 4],
        a,
        labels[j] + 'の南中は' + opts[j] + '。'
      );
    } else if (mode === 'slope') {
      const a = choice([-3, -2, -1, 1, 2, 3]),
        b = choice([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
      title.textContent = '直線 y = ax + b の a と b は？';
      graph(draw(), a, b);
      fields(
        '傾き a ' + input + ' 切片 b ' + input,
        ([u, v]) => +num(u) === a && num(v) === b,
        '切片は ' + b + '。傾きは ' + (a + b) + ' − (' + b + ') ＝ ' + a + '。'
      );
    } else if (mode === 'elimination') {
      const x = k - 4,
        y = choice([-3, -2, -1, 1, 2, 3]),
        a = (k % 4) + 1,
        b = (k % 3) + 1,
        c = a * x + b * y,
        f = x - y;
      title.textContent =
        '① ' + a + 'x + ' + b + 'y = ' + c + '　 ② x − y = ' + f;
      fields(
        'x ＝ ' + input + ' y ＝ ' + input,
        ([u, v]) => num(u) === x && num(v) === y,
        '①＋②×' +
          b +
          ' で ' +
          (a + b) +
          'x ＝ ' +
          (c + b * f) +
          '。x ＝ ' +
          x +
          '、②より y ＝ ' +
          y
      );
    }
  }
  quiz();
}
