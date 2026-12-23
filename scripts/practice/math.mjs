export const chapters = [
  [
    '正負の数',
    '文字式',
    '一次方程式',
    '比例・反比例',
    '平面図形',
    '空間図形',
    'データの活用',
  ],
  [
    '式の計算',
    '連立方程式',
    '一次関数',
    '平行線と合同',
    '三角形と四角形',
    '確率',
    'データの比較',
  ],
  [
    '展開と因数分解',
    '平方根',
    '二次方程式',
    '関数 y = ax²',
    '相似',
    '円周角',
    '三平方の定理',
    '標本調査',
  ],
];
export function chapter(t) {
  const [grade, unit] = t.chapter.split('/');
  return chapters[Number(grade.at(-1)) - 1][parseInt(unit) - 1];
}
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
function fmt(n, d) {
  if (d === 10 || d === 100) return String(n / d);
  const g = gcd(n, d);
  return g === d
    ? String(n / d)
    : `<math display="inline"><mstyle displaystyle="true"><mfrac><mn>${n / g}</mn><mn>${d / g}</mn></mfrac></mstyle></math>`;
}
const types = [
  [
    'add',
    '加法',
    '同じ符号なら絶対値を足し、異なる符号なら絶対値の差に大きいほうの符号をつけます。',
  ],
  [
    'subtract',
    '減法',
    '引く数だけ符号を反対にして足します。負の数を引くと、元の数より大きくなります。',
  ],
  [
    'mixed',
    '3数の加減',
    '引き算を足し算に直してから、正の数どうしと負の数どうしをそれぞれまとめます。',
  ],
  [
    'multiply',
    '乗法',
    '負の数が奇数個なら答えは負、偶数個なら正。符号を先に決め、絶対値をかけます。',
  ],
  [
    'divide',
    '除法',
    '割る数の逆数をかけます。逆数にしても符号は変わりません。',
  ],
];
export function drills() {
  const result = [];
  for (const [k, [op, name, rule]] of types.entries()) {
    for (const [j, [unit, kind, d, tip]] of [
      ['int', '整数', 1, '数直線で答えの向きも確かめましょう。'],
      ['decimal', '小数', 10, '小数点の位置に注意しましょう。'],
      [
        'fraction',
        '分数',
        12,
        k < 3
          ? '分母をそろえてから、分子を計算します。'
          : '分子と分母の共通の因数を約分します。',
      ],
    ].entries()) {
      const qs = [];
      for (let i = 0; i < 12; i++) {
        const a = (i + 2 + (k === 1 ? 2 : 0)) * (i % 3 === 0 ? 1 : -1);
        const b = ((i % 5) + 2) * (i % 2 ? 1 : -1);
        const c = ((i % 4) + 1) * (i % 3 === 2 ? -1 : 1);
        const args = k === 2 ? [a, b, c] : [a, b];
        const val = [a + b, a - b, a - b + c, a * b, a * Math.sign(b)][k];
        const den = [d, d, d, d * d, Math.abs(b)][k];
        const question = args
          .map(
            (v, l) =>
              (l
                ? [' ＋ ', ' − ', l === 1 ? ' − ' : ' ＋ ', ' × ', ' ÷ '][k]
                : '') +
              '(' +
              fmt(v, d) +
              ')'
          )
          .join('');
        const options = [val, val + 1, val - 1, val === 0 ? 2 : -val].map((n) =>
          fmt(n, den)
        );
        const offset = (i * 3 + k + j + Math.floor(i / 4)) % 4;
        options.unshift(...options.splice(4 - offset));
        const step =
          k < 3
            ? `${a} ＋ (${k === 0 ? b : -b})${k === 2 ? ' ＋ (' + c + ')' : ''} = ${val}`
            : k === 3
              ? `${a} × (${b}) = ${val}`
              : `${a} ÷ (${b}) = ${fmt(val, den)}`;
        const method =
          k === 4 && d > 1
            ? '両方の数を' + d + '倍してから割ります。'
            : d === 10
              ? '小数を10倍して整数に直して計算し、結果を' +
                (k === 3 ? 100 : 10) +
                'で割ります。'
              : d === 12
                ? 'それぞれ分母を12に直して分子を計算します。約分する前の分母は' +
                  den +
                  'です。'
                : '';
        qs.push([
          question,
          options,
          offset,
          `${rule}${method} ${step}。答えは ${fmt(val, den)} です。`,
          '',
        ]);
      }
      result.push({
        subject: 'math',
        group: '中1',
        chapter: 'grade1/1-positive-negative',
        order: 50 + k * 3 + j,
        slug: `signed-${op}-${unit}`,
        title: `正負の数の${name}（${kind}）`,
        sub: rule + tip,
        cards: [],
        qs,
        generated: true,
      });
    }
  }
  return result;
}
