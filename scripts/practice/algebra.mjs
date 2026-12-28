// Each lesson reserves one worked example outside the quiz bank.
import { createHash } from 'node:crypto';
const term = (n, v = 'x') => (n === 1 ? '' : n === -1 ? '-' : n) + v;
const plus = (n, v = '') =>
  n === 0
    ? ''
    : (n < 0 ? ' − ' : ' + ') + (v ? term(Math.abs(n), v) : Math.abs(n));
const signed = (n) => (n < 0 ? '(' + n + ')' : String(n));
const pair = (x, y) => `(x, y) = (${x}, ${y})`;
const roots = (a, b) => [a, b].sort((x, y) => x - y).join(' と ');
const fmt = (x) => String(x).replaceAll('-', '−');
const followUp = {
  add: '3 と −5 なら、どちらの符号を使いますか？',
  subtract: '引く記号と負の符号が続いていますね。',
  multiply: '今回は負の数が1つだけですね。',
  divide: '15 と 5 を先に割っていいですか？',
  power: '最初のマイナスは、2乗の外に残すんですね？',
  order: 'この式では、どの2つを先にかけますか？',
  value: '2x に −2 を入れるとどう書けますか？',
  like: '真ん中の 1 はどうしますか？',
  distribute: '後ろの −1 にも −2 をかけるんですね？',
  transpose: '左辺の −2 を消したいです。',
  linear: 'まず +1 を消せばいいですか？',
  both: '右辺の 2x を消してみたいです。',
  fraction: '左辺の +1 も2倍しますか？',
  proportion: '今回は −4 を 2 で割るんですね？',
  inverse: '反比例だから、2 と −4 をかけるんですね？',
  'subtract-polynomials': '後ろの −1 は +1 に変わりますか？',
  product: 'x は2つ、y は1つですね。',
  quotient: 'x は全部消えますか？',
  isolate: '2 で割るのは y だけですか？',
  elimination: 'y の符号が逆だから、式を足せそうです。',
  substitution: '2つ目の式の y に何を入れますか？',
  tickets: '全部鉛筆なら、いくらですか？',
  slope: 'y が 2 から −2 まで減っていますね。',
  intercept: '点の座標はどこに入れたらいいですか？',
  line: 'x が 2 増える間に、y は 4 減っています。',
  expand: '−2 が2つあるから、定数項は正ですね。',
  square: '真ん中の項はどう計算しますか？',
  common: '4x を 2x で割っても文字が残りますか？',
  factor: '積が負だから、符号は逆ですね。',
  simplify: '8 の中に平方数はありますか？',
  'radical-add': '√3 がいくつあるか数えるんですね。',
  rationalize: '分母と分子に √2 をかけるんですね？',
  'square-root': 'かっこの中は 2 と −2 の両方ですか？',
  quadratic: 'まず、積が −15 になる組を探せばいいですね。',
  formula: '公式のルートの中はどうなりますか？',
  parabola: '−2 を2乗すると正になりますね。',
  rate: 'まず両端の y を調べるんですね。',
};
export function algebra(esc) {
  const path = '/practice/qa/algebra/',
    units = [];
  let grade, field;
  function group(g, f) {
    grade = 'chu' + g;
    field = f;
  }
  function lesson(slug, name, ask, tip, make) {
    const id = grade + '/' + slug,
      title = '中' + grade.at(-1) + '数学・' + name;
    const rows = new Map();
    // Cycle through small integers deterministically so question IDs survive rebuilds.
    for (let i = 0; i < 5000 && rows.size < 41; i++) {
      const a = 2 + ((i + Math.floor(i / 360)) % 8),
        b = 2 + ((Math.floor(i / 8) + 3 * i) % 9),
        c = 1 + ((Math.floor(i / 72) + i * 5) % 7);
      const x = i % 3 === 0 ? -a : a,
        y = i % 5 < 2 ? -b : b;
      const data = make(a, b, c, x, y, i);
      if (!data) continue;
      const [q, answer, why, ...wrong] = data;
      const options = [...new Set([answer, ...wrong].map(fmt))].slice(0, 4);
      if (options.length !== 4) continue;
      const key = createHash('sha256')
        .update(id + q)
        .digest('hex')
        .slice(0, 16);
      const index = parseInt(key[0], 16) % 4;
      options.splice(index, 0, options.shift());
      rows.set(q, {
        key,
        q: fmt(q).replace(/^([0-9²√+−×÷() ]+) は？$/, '$1 ='),
        answer: fmt(answer),
        why: fmt(why),
        options,
        index,
      });
    }
    if (rows.size !== 41) throw Error(slug + ' only ' + rows.size);
    const [example, ...bank] = rows.values();
    const questions = bank.map(
      ({ key, q, answer, why, options, index }) =>
        `<article data-item="alg-${key}" data-index="${index}"><h2>${esc(q)}</h2><ol>${options.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><details><summary>答え</summary><strong>${esc(answer)}</strong><span>${esc(why)}</span></details></article>`
    );
    units.push({
      id,
      grade,
      name,
      title,
      field,
      path: path + id + '/',
      desc: title + 'の四択問題。' + tip,
      items: bank.map((r) => 'alg-' + r.key),
      questions,
      chatId: 'math-algebra-' + slug,
      bank,
      dialog: [
        ask,
        tip,
        '例題　' + example.q,
        followUp[slug],
        example.why,
        '答えは ' +
          example.answer +
          (slug === 'tickets' ? '本' : '') +
          ' ですね！',
      ],
    });
  }
  group(1, '正負の数');
  lesson(
    'add',
    '異符号の数の加法',
    'マイナスの数を足すと、必ず負になるの？',
    '符号が違うときは絶対値の差を求め、大きい方の符号をつけよう。',
    (a, b, c, x, y) =>
      x * y < 0 &&
      a !== b && [
        `${x} + ${signed(y)} は？`,
        x + y,
        `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(x + y)}。絶対値が大きいのは ${a > b ? x : y} だね。`,
        -x - y,
        a + b,
        -a - b,
      ]
  );
  lesson(
    'subtract',
    '負の数の引き算',
    '引く数が負のとき、符号はどうするの？',
    '引く数の符号を逆にして、足し算に直すよ。',
    (a, b, c, x) => [
      `${x} − (-${b}) は？`,
      x + b,
      `− (-${b}) は + ${b}。だから ${x} + ${b} を計算しよう。`,
      x - b,
      -x - b,
      b - x,
      x + b + 1,
    ]
  );
  lesson(
    'multiply',
    '正負の数の乗法',
    '負の数どうしをかけても負になる？',
    '同符号なら正、異符号なら負。符号を決めてから絶対値をかけよう。',
    (a, b, c, x) => [
      `${x} × (-${b}) は？`,
      -x * b,
      `${x < 0 ? '負と負なので正' : '正と負なので負'}。大きさは ${a} × ${b} = ${a * b} だよ。`,
      x * b,
      a + b,
      -a - b,
      a * b + 1,
    ]
  );
  lesson(
    'divide',
    '正負の数の除法',
    '割り算の符号もかけ算と同じ？',
    '同じだよ。負の数が片方だけなら、答えは負になるよ。',
    (a, b, c, x) => [
      `${x * b} ÷ (-${b}) は？`,
      -x,
      `${a * b} ÷ ${b} = ${a}。符号は${x < 0 ? '同じだから正' : '違うから負'}だよ。`,
      x,
      x * b + b,
      x * b - b,
      b,
      -b,
    ]
  );
  lesson(
    'power',
    '累乗とかっこ',
    '−3² と (−3)² は同じ？',
    'かっこがなければ、2乗するのは数字だけ。負の符号は最後につけよう。',
    (a, b, c, x) => [
      `−${a}² + ${b} は？`,
      b - a * a,
      `−${a}² は −(${a} × ${a})。−${a * a} に ${b} を足すよ。`,
      b + a * a,
      -a * a - b,
      b - 2 * a,
      a * a - b,
    ]
  );
  lesson(
    'order',
    '四則混合',
    '左から順番に計算したら違ったよ。',
    '足し算と引き算より先に、かけ算と割り算を済ませよう。',
    (a, b, c, x, y) => [
      `${x} + ${signed(y)} × ${c + 1} は？`,
      x + y * (c + 1),
      `先に ${y} × ${c + 1} = ${y * (c + 1)}。これを ${x} に足そう。`,
      (x + y) * (c + 1),
      x - y * (c + 1),
      x + y + c + 1,
      -x + y * (c + 1),
    ]
  );
  group(1, '文字式');
  lesson(
    'value',
    '式の値',
    '負の数を代入するときのコツは？',
    '文字をかっこで囲んだ数に置きかえよう。文字の前の数はかけ算だよ。',
    (a, b, c) => [
      `x = -${b} のとき、${a}x + ${c} の値は？`,
      c - a * b,
      `${a} × (-${b}) + ${c} と書けるね。先にかけると -${a * b} になるよ。`,
      c + a * b,
      -a * b - c,
      a - b + c,
      a * b - c,
    ]
  );
  lesson(
    'like',
    '同類項をまとめる',
    '文字のついた項と数だけの項は足せる？',
    '同じ文字の項どうしだけをまとめるよ。数だけの項は別に計算しよう。',
    (a, b, c) => [
      `${a}x + ${c} + ${b}x を簡単にすると？`,
      `${a + b}x + ${c}`,
      `x が ${a} 個と ${b} 個で、合わせて ${a + b} 個。定数の ${c} は残すよ。`,
      `${a + b + c}x`,
      `${a + b}x² + ${c}`,
      `${a * b}x + ${c}`,
      `${a + b}x − ${c}`,
    ]
  );
  lesson(
    'distribute',
    '分配法則',
    'かっこの前に負の数があるよ。',
    '外の数を中のすべての項にかけよう。後ろの項の符号にも注意してね。',
    (a, b, c) => [
      `-${a}(${b}x − ${c}) を展開すると？`,
      `-${a * b}x + ${a * c}`,
      `-${a} × ${b}x = -${a * b}x。次は -${a} × (-${c}) = ${a * c} だね。`,
      `-${a * b}x − ${a * c}`,
      `-${a * b}x − ${c}`,
      `${a * b}x + ${a * c}`,
    ]
  );
  group(1, '一次方程式');
  lesson(
    'transpose',
    '移項',
    '移項すると符号が変わるのはなぜ？',
    '両辺に同じ数を足したり、両辺から同じ数を引いたりしているからだよ。',
    (a, b, c, x, y) => [
      `x${plus(y)} = ${x + y} の解は？`,
      x,
      `両辺に ${-y} を足すと左辺は x だけ。右辺は ${x + y}${plus(-y)} だよ。`,
      x + 2 * y,
      -x,
      x + y,
      x - y,
    ]
  );
  lesson(
    'linear',
    '係数で割る方程式',
    'x の前の数はどうやって消すの？',
    'まず数だけの項を移項してから、両辺を x の係数で割ろう。',
    (a, b, c, x, y) => [
      `${a}x + ${c} = ${a * y + c} の解は？`,
      y,
      `両辺から ${c} を引くと ${a}x = ${a * y}。両辺を ${a} で割ろう。`,
      -y,
      a * y,
      y + c,
      y - c,
    ]
  );
  lesson(
    'both',
    '両辺に文字がある方程式',
    '右にも左にも x があるよ。',
    '両辺から同じ文字の項を引いて、左に x を集めよう。',
    (a, b, c, x, y) => [
      `${a + c}x = ${a}x${plus(c * y)} の解は？`,
      y,
      `両辺から ${a}x を引くと ${term(c)} = ${c * y}。係数は ${c} だね。`,
      -y,
      y + c,
      c * y,
      y - c,
    ]
  );
  lesson(
    'fraction',
    '分母をはらう方程式',
    '分数のない形に直したいな。',
    '両辺のすべての項に分母をかけよう。整数の項にも忘れずにね。',
    (a, b, c, x, y) => [
      `x/${a} + ${c} = ${y + c} の解は？`,
      a * y,
      `両辺を ${a} 倍すると x + ${a * c} = ${a * (y + c)}。両辺から ${a * c} を引こう。`,
      y,
      a * (y + c) - c,
      -a * y,
      a * (y + 2 * c),
    ]
  );
  group(1, '比例・反比例');
  for (const inverse of [false, true])
    lesson(
      inverse ? 'inverse' : 'proportion',
      inverse ? '反比例の式' : '比例の式',
      '表の値から比例定数を出すには？',
      inverse
        ? '反比例では x と y の積がいつも同じだよ。'
        : '比例では y を x で割った値が一定だよ。',
      (a, b, c, x, y) => [
        `y は x に${inverse ? '反' : ''}比例し、x = ${a} のとき y = ${y * a}。比例定数は？`,
        inverse ? a * a * y : y,
        inverse
          ? `y = k/x だから k = xy。${a} × ${signed(a * y)} を計算しよう。`
          : `y = kx だから k = y ÷ x。${a * y} ÷ ${a} だよ。`,
        inverse ? y : a * a * y,
        -y,
        -a * a * y,
      ]
    );
  group(2, '式の計算');
  lesson(
    'subtract-polynomials',
    '多項式の引き算',
    '後ろのかっこを外すとき、何が変わるの？',
    '引く式のすべての項の符号が逆になるよ。',
    (a, b, c) => [
      `(${a + c}x + ${b}) − (${a}x − ${c}) を簡単にすると？`,
      term(c) + plus(b + c),
      `後ろは − ${a}x + ${c}。x の係数は ${a + c} − ${a}、定数は ${b} + ${c} だね。`,
      term(c) + plus(b - c),
      term(2 * a + c) + plus(b + c),
      term(2 * a + c) + plus(b - c),
    ]
  );
  lesson(
    'product',
    '単項式の乗法',
    'x と x をかけたら 2x かな？',
    '2x は x を2つ足したもの。x を2つかけると x² だよ。',
    (a, b, c, x, y) => [
      `${x}x × (${y}xy) を簡単にすると？`,
      term(x * y, 'x²y'),
      `係数は ${x} × ${signed(y)}。文字は x × x × y だから x²y になるよ。`,
      term(-x * y, 'x²y'),
      term(x * y, 'xy'),
      term(x * y, 'xy²'),
    ]
  );
  lesson(
    'quotient',
    '単項式の除法',
    '割る式に文字もあるときは？',
    '分数の形にして、分子と分母に共通する文字を約分しよう。',
    (a, b, c, x, y) => [
      `${x * y}x²y ÷ (${y}x) を簡単にすると？（x ≠ 0）`,
      term(x, 'xy'),
      `${x * y} ÷ ${signed(y)} = ${x}。x が1つ消えて、x と y が残るよ。`,
      term(-x, 'xy'),
      term(x, 'y'),
      term(x, 'x²y'),
    ]
  );
  lesson(
    'isolate',
    '等式の変形',
    '文字が2つある式でも x だけにできる？',
    'ほかの文字を数と同じように扱って、x だけを左に残そう。',
    (a, b) => [
      `y = ${a}x + ${b} を x について解くと？`,
      `x = (y − ${b})/${a}`,
      `両辺から ${b} を引くと ${a}x = y − ${b}。右辺全体を ${a} で割ろう。`,
      `x = (y + ${b})/${a}`,
      `x = y/${a} − ${b}`,
      `x = ${a}(y − ${b})`,
    ]
  );
  group(2, '連立方程式');
  for (const sub of [false, true])
    lesson(
      sub ? 'substitution' : 'elimination',
      sub ? '代入法' : '加減法',
      sub ? 'y = … の式をどう使うの？' : 'どちらの文字から消せばいいの？',
      sub
        ? 'もう一方の式の y を、右辺の式で置きかえよう。'
        : '係数の絶対値がそろった文字に注目。符号が逆なら式を足そう。',
      (a, b, c, x, y) =>
        x !== y &&
        x !== -y && [
          (sub ? `y = x${plus(y - x)}` : `x − y = ${x - y}`) +
            `、x + y = ${x + y} を同時に満たす (x, y) は？`,
          pair(x, y),
          (sub
            ? `x + (x${plus(y - x)}) = ${x + y}。整理すると`
            : '2式を足すと y が消えて、') +
            `2x = ${2 * x}。x = ${x} を x + y = ${x + y} に戻そう。`,
          pair(y, x),
          pair(-x, y),
          pair(x, -y),
        ]
    );
  lesson(
    'tickets',
    '個数と代金の文章題',
    '個数と代金から、ペンの本数だけを求めるには？',
    '全部を安い方で買ったと仮定して、実際との差額に注目しよう。',
    (a, b, c) =>
      c > 1 && [
        `1本${a * 10 + 60}円のペンと1本60円の鉛筆を計${b + c}本買い、合計${60 * (b + c) + 10 * a * b}円。ペンは何本？`,
        b,
        `全部鉛筆なら ${60 * (b + c)} 円。差額 ${10 * a * b} 円を1本分の差 ${10 * a} 円で割ろう。`,
        c,
        b - 1,
        b + 1,
        ...(c > 2 ? [b + 2] : []),
        ...(b > 2 ? [b - 2] : []),
      ]
  );
  group(2, '一次関数');
  lesson(
    'slope',
    '変化の割合',
    '変化の割合は、どっちをどっちで割るの？',
    'y の増加量を x の増加量で割るよ。減ったときは増加量が負になるね。',
    (a, b, c, x, y) => [
      `一次関数で x が ${c} から ${c + a}、y が ${b} から ${b + a * y} に変わった。変化の割合は？`,
      y,
      `x の増加量は ${a}、y の増加量は ${a * y}。${a * y} ÷ ${a} を求めよう。`,
      -y,
      a * y,
      -a * y,
    ]
  );
  lesson(
    'intercept',
    '切片を求める',
    '原点を通らない直線の式は？',
    'y = ax + b の b が切片だよ。傾きと通る点を代入して求めよう。',
    (a, b, c, x, y) => [
      `傾き ${x} で点 (${c}, ${x * c + y}) を通る直線の切片は？`,
      y,
      `${x * c + y} = ${x * c} + b。両辺から ${x * c} を引いて b を残そう。`,
      -y,
      x * c + y,
      2 * x * c + y,
      y - x * c,
    ]
  );
  lesson(
    'line',
    '2点を通る直線',
    '2点の座標から式を作る順番は？',
    'まず変化の割合を計算し、次に片方の点を使って切片を求めよう。',
    (a, b, c, x, y) => [
      `(1, ${x + y}) と (3, ${3 * x + y}) を通る直線の式は？`,
      'y = ' + term(x) + plus(y),
      `傾きは ${2 * x} ÷ 2 = ${x}。x = 1 のときの y から傾きを引くと切片は ${y} だよ。`,
      'y = ' + term(-x) + plus(y),
      'y = ' + term(x) + plus(-y),
      'y = ' + term(2 * x) + plus(y),
    ]
  );
  group(3, '展開と因数分解');
  const poly = (p, q) => 'x²' + plus(p, 'x') + plus(q);
  const factor = (n) => '(x' + plus(n) + ')';
  lesson(
    'expand',
    '2つのかっこの展開',
    '真ん中の x の係数はどう決まるの？',
    'x にかかる2つの数を足そう。定数項はその2つの積になるよ。',
    (a, b, c, x, y) =>
      x + y !== 0 && [
        `${factor(x)}${factor(y)} を展開すると？`,
        poly(x + y, x * y),
        `x の係数は ${x}${plus(y)} = ${x + y}。定数項は ${x} × ${signed(y)} = ${x * y} だね。`,
        poly(-x - y, x * y),
        poly(x + y, -x * y),
        poly(-x - y, -x * y),
      ]
  );
  lesson(
    'square',
    '差の平方',
    'かっこを2乗したら真ん中の項も必要？',
    '同じ式どうしをかけると、外側と内側から同じ項が2つできるよ。',
    (a, b) => [
      `(${a}x − ${b})² を展開すると？`,
      `${a * a}x² − ${2 * a * b}x + ${b * b}`,
      `真ん中は 2 × ${a}x × (-${b})。最後の (-${b})² は正だよ。`,
      `${a * a}x² + ${b * b}`,
      `${a * a}x² − ${a * b}x + ${b * b}`,
      `${a * a}x² − ${2 * a * b}x − ${b * b}`,
    ]
  );
  lesson(
    'common',
    '共通因数でくくる',
    'どの文字を外に出せばいい？',
    'どちらの項にもある数や文字を探して、各項をそれで割ろう。',
    (a, b) => [
      `${a}x² + ${a * b}x を ${a}x でくくると？`,
      `${a}x(x + ${b})`,
      `${a}x² を ${a}x で割ると x、${a * b}x を ${a}x で割ると ${b} だよ。`,
      `${a}x(x + ${a * b})`,
      `${a}x(x + ${b}x)`,
      `${a}x(x² + ${b})`,
    ]
  );
  lesson(
    'factor',
    '和と積で因数分解',
    'かっこに入る数をどう探せばいい？',
    '積が定数項になる組を探し、足すと x の係数になるか確かめよう。',
    (a, b, c, x, y) =>
      a !== b && [
        `${poly(x + y, x * y)} を因数分解すると？`,
        factor(x) + factor(y),
        `かけて ${x * y}、足して ${x + y} になるのは ${x} と ${y}。展開して確認できるよ。`,
        factor(-x) + factor(-y),
        factor(x) + factor(-y),
        factor(-x) + factor(y),
      ]
  );
  group(3, '平方根');
  const rad = [2, 3, 5, 6, 7, 10, 11, 13, 14];
  const root = (k, d) => term(k, '√' + d);
  lesson(
    'simplify',
    '根号の中を簡単にする',
    'ルートの外に出せる数は？',
    '根号の中から平方数を見つけよう。平方数の正の平方根を外に出せるよ。',
    (a, b) => {
      const d = rad[b - 2];
      return [
        `√${a * a * d} を簡単にすると？`,
        root(a, d),
        `${a * a * d} = ${a * a} × ${d}。√${a * a} は ${a} だから、√${d} が残るよ。`,
        root(a * a, d),
        root(a + 1, d),
        root(a - 1, d),
      ];
    }
  );
  lesson(
    'radical-add',
    '平方根の加法',
    'ルートの中も足していいの？',
    '根号の中が同じなら、文字式の同類項と同じように係数だけを足そう。',
    (a, b, c) => {
      const d = rad[c];
      return [
        `${root(a, d)} + ${root(b, d)} は？`,
        root(a + b, d),
        `√${d} をひとまとまりと見れば、${a} 個と ${b} 個を合わせる計算だよ。`,
        root(a + b, 2 * d),
        root(a * b, d),
        root(a + b + 1, d),
        root(a + b - 1, d),
      ];
    }
  );
  lesson(
    'rationalize',
    '分母の有理化',
    '分母のルートを消すには？',
    '分母と分子に同じ平方根をかければ、分数の値は変わらないよ。',
    (a, b) => {
      const d = rad[b - 2];
      return [
        `${a * d}/√${d} の分母を有理化すると？`,
        root(a, d),
        `分母は √${d} × √${d} = ${d}。分子は ${root(a * d, d)} だから約分しよう。`,
        root(a * d, d),
        root(a + 1, d),
        root(a - 1, d),
      ];
    }
  );
  group(3, '二次方程式');
  lesson(
    'square-root',
    '平方根を使う解き方',
    '2乗を外すときは正の答えだけ？',
    '正の数の平方根は正負の2つ。かっこの中がどちらになる場合も考えよう。',
    (a, b, c, x, y) => [
      `${factor(x)}² = ${b * b} の解は？`,
      roots(-x - b, -x + b),
      `x${plus(x)} = ±${b}。両方の場合で ${x} を右辺に移項するよ。`,
      roots(x - b, x + b),
      roots(-b, b),
      roots(-x - b * b, -x + b * b),
    ]
  );
  lesson(
    'quadratic',
    '因数分解で解く二次方程式',
    '積が0になったら、どうするの？',
    '少なくとも一方の因数が0になるよ。それぞれを0とおいて解こう。',
    (a, b, c, x, y) =>
      a !== b && [
        `${poly(x + y, x * y)} = 0 の解は？`,
        roots(-x, -y),
        `${factor(x)}${factor(y)} = 0。x${plus(x)} = 0 または x${plus(y)} = 0 だね。`,
        roots(x, y),
        roots(x, -y),
        roots(-x, y),
      ]
  );
  lesson(
    'formula',
    '解の公式',
    '整数で因数分解できなかったら？',
    '解の公式 x = (−b ± √(b² − 4ac))/(2a) に係数を符号ごと入れよう。',
    (a, b, c, x) => {
      const d = rad[b - 2],
        k = x * x - d;
      return (
        k !== 0 && [
          `${poly(2 * x, k)} = 0 の解は？`,
          `${-x} ± √${d}`,
          `a = 1、b = ${2 * x}、c = ${k}。b² − 4ac = ${4 * d} なので、(${-2 * x} ± 2√${d}) を 2 で割ろう。`,
          `${x} ± √${d}`,
          `${-2 * x} ± √${d}`,
          `${-x} ± 2√${d}`,
        ]
      );
    }
  );
  group(3, '関数 y = ax²');
  lesson(
    'parabola',
    '放物線の係数',
    '点の座標から a を求めたい！',
    'y = ax² に代入して、y を x の2乗で割ろう。',
    (a, b, c, x, y) => [
      `y = ax² が点 (${x}, ${y * x * x}) を通るとき、a は？`,
      y,
      `${signed(x)}² = ${x * x} なので ${y * x * x} = ${x * x}a。両辺を ${x * x} で割ろう。`,
      -y,
      x * y,
      -x * y,
    ]
  );
  lesson(
    'rate',
    '放物線の変化の割合',
    '放物線でも変化の割合は一定？',
    '区間で変わるよ。両端の y の差を、対応する x の差で割ろう。',
    (a, b, c, x) => [
      `y = ${x}x² で x が ${b} から ${b + c} まで増えるときの変化の割合は？`,
      x * (2 * b + c),
      `y は ${x * b * b} から ${x * (b + c) ** 2} に変化するよ。y の増加量 ${x * c * (2 * b + c)} を、x の増加量 ${c} で割ろう。`,
      x,
      -x * (2 * b + c),
      2 * x * b,
    ]
  );
  const fieldSlugs = [
    'signed',
    'expressions',
    'equations',
    'variation',
    'polynomials',
    'simultaneous',
    'functions',
    'factoring',
    'radicals',
    'quadratics',
    'parabolas',
  ];
  const bundles = mathBundles(units, path, fieldSlugs);
  return {
    bundles,
    slug: 'algebra',
    subject: 'math',
    label: '数学・代数',
    path,
    units,
  };
}

export function mathBundles(units, path, fieldSlugs) {
  return [...new Set(units.map((u) => u.field))].map((field, i) => {
    const members = units.filter((u) => u.field === field);
    const grade = members[0].grade,
      id = grade + '/' + fieldSlugs[i];
    if (!fieldSlugs[i] || members.some((u) => u.grade !== grade))
      throw Error(field);
    const name = field + '全体',
      title = '中' + grade.at(-1) + '数学・' + name;
    return {
      field,
      grade,
      id,
      path: path + id + '/',
      name,
      title,
      members,
      desc:
        title +
        'の四択クイズ。' +
        members.map((u) => u.name).join('、') +
        'をまとめて復習できます。',
      parts: members.map((u) => u.name),
      items: members.flatMap((u, i) =>
        u.items.map((key) => ({ key, part: i + 1 }))
      ),
      questions: members.flatMap((u, i) =>
        u.questions.map((q) =>
          q.replace('<article ', '<article data-part="' + (i + 1) + '" ')
        )
      ),
    };
  });
}
