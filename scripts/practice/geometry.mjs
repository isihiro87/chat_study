import {
  transversal,
  boxPlot,
  circleAngles,
  cuboid,
} from './geometry-figures.mjs';
import { createHash } from 'node:crypto';
import { mathBundles } from './algebra.mjs';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const ratio = (a, b) => {
  const g = gcd(a, b);
  return b === g ? String(a / g) : a / g + '/' + b / g;
};
const num = (q, why, right, ...wrong) => ({ q, why, right, wrong });
const list = (xs) => xs.join('、');
function shuffleValues(values) {
  const xs = [...values],
    bytes = createHash('sha256').update(xs.join(',')).digest();
  for (let i = xs.length - 1; i > 0; i--) {
    const j = bytes[i] % (i + 1);
    [xs[i], xs[j]] = [xs[j], xs[i]];
  }
  return xs;
}
const pi = (n) => (n === 1 ? '' : n) + 'π';
const unitLabels = { cm: 'cm', area: 'cm²', vol: 'cm³', angle: '°' };
// Use only authored errors. Vary how many plausible alternatives lie
// below the answer, independently of the button order used at play time.
function quantity(option) {
  if (option.includes('√')) {
    const [coefficient, base] = option.split('√');
    return Number(coefficient || 1) * Math.sqrt(Number(base));
  }
  if (option.endsWith('π')) return Number(option.slice(0, -1) || 1) * Math.PI;
  const [n, d = 1] = option.split('/').map(Number);
  return n / d;
}
function alternatives(right, wrong, key, ranks) {
  const answer = String(right),
    v = quantity(answer);
  const candidates = [...new Set(wrong.map(String))].filter(
    (o) => quantity(o) > 0 && quantity(o) !== v
  );
  const small = candidates.filter((o) => quantity(o) < v),
    large = candidates.filter((o) => quantity(o) > v);
  const possible = [0, 1, 2, 3].filter(
    (n) => small.length >= n && large.length >= 3 - n
  );
  if (!possible.length) return [];
  const min = Math.min(...possible.map((i) => ranks[i]));
  const best = possible.filter((i) => ranks[i] === min);
  const count = best[parseInt(key.slice(2, 4), 16) % best.length];
  ranks[count]++;
  const selected = [...small.slice(0, count), ...large.slice(0, 3 - count)];
  return [answer, ...candidates.filter((o) => selected.includes(o))];
}
export function geometry(esc) {
  const path = '/practice/qa/geometry/',
    units = [],
    fields = [];
  let grade, field;
  function group(g, code, name) {
    grade = 'chu' + g;
    field = name;
    fields.push(code);
  }
  function lesson(slug, name, unit, make) {
    const id = grade + '/' + slug,
      title = '中' + grade.at(-1) + '数学・' + name;
    const rows = new Map(),
      ranks = [0, 0, 0, 0];
    for (let i = 0; i < 1000 && rows.size < 41; i++) {
      const a = 2 + (i % 8),
        b = 3 + ((Math.floor(i / 8) + i * 3) % 9),
        c = 2 + ((i * 5 + Math.floor(i / 72)) % 7);
      const data = make(a, b, c, i);
      if (!data) continue;
      const { q, why, right, wrong, visual = '' } = data;
      if (rows.has(q)) continue;
      const key = createHash('sha256')
        .update('geometry/' + id + q)
        .digest('hex')
        .slice(0, 16);
      const options = alternatives(
        right,
        unit === 'angle' && !['polygon', 'central'].includes(slug)
          ? wrong.filter((n) => n < 180)
          : wrong,
        key,
        ranks
      );
      if (options.length !== 4) continue;
      const answer = options[0],
        index = parseInt(key[0], 16) % 4;
      options.splice(index, 0, options.shift());
      rows.set(q, { key, q, answer, index, options, why, visual });
    }
    if (rows.size !== 41) throw Error(slug + ': ' + rows.size);
    const [example, ...bank] = rows.values();
    const questions = bank.map(
      ({ key, q, index, options, answer, why, visual }) =>
        `<article data-item="geo-${key}" data-index="${index}"><h2>${esc(q)}</h2>${visual}<ol>${options.map((o) => `<li>${esc(o)}</li>`).join('')}</ol><details><summary>答え</summary><strong>${esc(answer)}</strong><span>${esc(why)}</span></details></article>`
    );
    units.push({
      id,
      grade,
      name,
      title,
      field,
      path: path + id + '/',
      desc: title + 'の四択問題。',
      items: bank.map((r) => 'geo-' + r.key),
      questions,
      bank,
      chatId: 'math-geometry-' + slug,
      example,
      unit: unitLabels[unit] ?? unit,
    });
  }

  group(1, 'plane', '平面図形');
  for (const area of [false, true])
    lesson(
      area ? 'sector' : 'arc',
      area ? 'おうぎ形の面積' : '弧の長さ',
      area ? 'area' : 'cm',
      (a, b, c, i) => {
        const k = [2, 3, 4, 6, 8, 12][i % 6],
          r = k * (1 + (Math.floor(i / 6) % 8)),
          deg = i > 0 && k === 8 ? 135 : i > 0 && k === 3 ? 240 : 360 / k;
        const whole = area ? r * r : 2 * r,
          answer = (whole * deg) / 360;
        const d = num(
          `半径 ${r} cm、中心角 ${deg}° のおうぎ形。${area ? '面積は何 cm²' : '弧の長さは何 cm'}？`,
          `${area ? '円全体の面積' : '円周の長さ'}は ${pi(whole)}。中心角は360°の ${ratio(deg, 360)} なので、${pi(whole)} × ${ratio(deg, 360)} = ${pi(answer)}。`,
          ...[
            answer,
            whole,
            2 * answer,
            area ? (2 * r) / k : (r * r) / k,
            whole - answer,
            answer / 2,
            answer - 1,
            answer + 1,
            area ? answer - r / k : answer / 4,
          ].map(pi)
        );
        d.visual = `<figure class="sector-guide"><div style="--angle:${deg}deg"></div><figcaption>中心角 ${deg}° ・ 半径 ${r} cm</figcaption></figure>`;
        return d;
      }
    );
  lesson('bisector', '角の二等分線', 'angle', (a, b, c, i) => {
    const h = 21 + i;
    if (i % 2)
      return num(
        `半直線BDは∠ABCの二等分線。∠ABD = ${h}° のとき、∠ABCは何度？`,
        `同じ大きさの角が2つあるので ${h} × 2 = ${2 * h}。`,
        2 * h,
        h,
        180 - h,
        90 - h,
        180 - 2 * h,
        90 + h,
        h / 2
      );
    return num(
      `∠ABC = ${2 * h}°。半直線BDがこの角を二等分するとき、∠ABDは何度？`,
      `二等分した角は同じ大きさです。${2 * h} ÷ 2 = ${h}。`,
      h,
      2 * h,
      180 - 2 * h,
      90 - h,
      180 - h,
      h + 5
    );
  });
  group(1, 'solids', '空間図形');
  for (const cone of [false, true])
    lesson(
      cone ? 'pyramid' : 'prism',
      cone ? '角錐の体積' : '角柱の体積',
      'vol',
      (a, b, c) => {
        if (a % 2 === 1) {
          const h = 3 * c,
            base = cone ? a * b : (a * b) / 2;
          const v = cone ? base * c : base * h;
          return num(
            cone
              ? `底面が縦 ${a} cm、横 ${b} cm の長方形で、高さ ${h} cm の四角錐の体積は何 cm³？`
              : `底面は底辺 ${a} cm、高さ ${b} cm の三角形。柱の高さが ${h} cm の三角柱の体積は何 cm³？`,
            `底面積は ${a} × ${b}${cone ? '' : ' ÷ 2'} = ${base}。次に ${base} × ${h}${cone ? ' ÷ 3' : ''} = ${v}。`,
            v,
            a * b * h,
            base,
            base + h,
            v / 2,
            v * 2,
            v * 3,
            v / 3
          );
        }
        const base = 3 * a,
          h = b,
          v = base * h;
        return num(
          `底面積 ${base} cm²、高さ ${h} cm の${cone ? '四角錐' : '三角柱'}の体積は何 cm³？`,
          `底面積と高さの積は ${base} × ${h} = ${v}。${cone ? '角錐は同じ底面積と高さの角柱の体積の3分の1です。' : '三角形の面積は求めてあるので、さらに2で割る必要はありません。'}`,
          cone ? v / 3 : v,
          cone ? v : v / 3,
          v / 2,
          base + h,
          v * 3,
          v * 2,
          base * (h + 1),
          a * (h - 1),
          a * (h - 2),
          v / 6
        );
      }
    );
  lesson('cylinder', '円柱の表面積', 'area', (r, h) => {
    const ends = 2 * r * r,
      side = 2 * r * h;
    return num(
      `底面の半径 ${r} cm、高さ ${h} cm の円柱の表面積は何 cm²？`,
      `底面2枚で ${pi(ends)}、側面は円周×高さで ${pi(side)}。この2つを足します。`,
      ...[
        ends + side,
        ends / 2 + side,
        side,
        ends + side / 2,
        ends,
        2 * (ends + side),
        ends + 2 * side,
        2 * ends + side,
      ].map(pi)
    );
  });
  lesson('cone', '円錐の体積', 'vol', (r, b) => {
    const h = b * 3;
    return num(
      `底面の半径 ${r} cm、高さ ${h} cm の円錐の体積は何 cm³？`,
      `底面積は ${pi(r * r)}。高さ ${h} をかけ、円柱の体積の3分の1にします。`,
      ...[
        r * r * b,
        r * r * h,
        2 * r * b,
        r * b,
        r * r * b * 2,
        r * r * b * 4,
        r * r * (b - 1),
      ].map(pi)
    );
  });
  group(1, 'data', 'データの活用');
  const dataQ = (xs, question) => `${list(xs)} の${question}は？`;
  lesson('mean', '平均値', '', (a, b, c) => {
    const n = a + b;
    return num(
      dataQ(shuffleValues([n - b, n + 2, n + a, n + b, n - a - 2]), '平均値'),
      `5個の値の合計は ${5 * n}。データの個数で割ると ${5 * n} ÷ 5 = ${n}。`,
      n,
      5 * n,
      n + 2,
      n - 2,
      n + 1,
      n - 1,
      n - a,
      n + b
    );
  });
  lesson('median', '中央値', '', (a, b, c) => {
    const mid = a + b;
    if (a % 2 === 1) {
      const sorted = [a, mid - 2, mid - 1, mid + 1, mid + c, mid + c + 3];
      return num(
        dataQ(shuffleValues(sorted), '中央値'),
        `並べ替えると ${list(sorted)}。中央の2個の平均は (${mid - 1} + ${mid + 1}) ÷ 2 = ${mid}。`,
        mid,
        mid - 1,
        mid + 1,
        mid + c,
        mid - 2,
        a,
        mid + c + 3
      );
    }
    const xs = shuffleValues([a + b + c + 5, a, a + b + c, a + b - 1, a + b]);
    return num(
      dataQ(xs, '中央値'),
      `小さい順に並べると ${list([...xs].sort((x, y) => x - y))}。5個の中央は3番目です。`,
      a + b,
      a + b + c,
      a + b - 1,
      a + b + 1,
      a,
      a + b + c + 5,
      a + b - 2
    );
  });
  lesson('spread', 'データの範囲', '', (a, b, c) => {
    const hi = a + b + c;
    if (a % 2 === 1)
      return num(
        `気温が ${list(shuffleValues([-a, 0, b, hi, -1]))} 度のときの範囲は何度？`,
        `最大値から最小値を引くので ${hi} − (−${a}) = ${hi + a}。`,
        hi + a,
        hi - a,
        hi,
        a,
        hi + a + 1,
        hi + a + b,
        hi + 1
      );
    return num(
      dataQ(
        shuffleValues([a + b, a, hi, a + 1, a + c]),
        '範囲（最大値と最小値の差）'
      ),
      `最大値は ${hi}、最小値は ${a}。範囲は ${hi} − ${a} です。`,
      hi - a,
      hi,
      a,
      hi + a,
      hi - a + 1,
      hi - a - 1,
      b,
      c
    );
  });
  lesson('relative', '相対度数', '', (a, b, c) => {
    const n = b * 10;
    return num(
      `${n}人のうち、通学時間が10分以上20分未満の人は ${a * b}人。この階級の相対度数は？`,
      `階級の度数を全体の人数で割ります。${a * b} ÷ ${n} = ${a / 10}。`,
      a / 10,
      (10 - a) / 10,
      a / 100,
      (a + 1) / 10,
      (a - 1) / 10,
      (a + 2) / 100,
      1 - a / 100
    );
  });
  group(2, 'angles', '平行線と角');
  lesson('parallel', '平行線と錯角・同位角', 'angle', (a, b, c, i) => {
    const h = 42 + i;
    const pos = ['alternate', 'adjacent', 'corresponding', 'adjacent'][i % 4];
    const other = pos === 'adjacent';
    const relation = other
      ? '錯角と一直線を作る隣の角'
      : pos === 'alternate'
        ? '錯角'
        : '同位角';
    const row = num(
      `平行な2直線に1本の直線が交わる。${h}° の角の${relation} x は何度？`,
      `平行線の${pos === 'corresponding' ? '同位角' : '錯角'}は等しいので ${h}°。` +
        (other ? `隣の角は 180 − ${h} = ${180 - h}° です。` : ''),
      other ? 180 - h : h,
      other ? h : 180 - h,
      90 - h,
      2 * h,
      90 + h,
      180 - 2 * h
    );
    return { ...row, visual: transversal(h, pos) };
  });
  lesson('exterior', '三角形の外角', 'angle', (a, b) => {
    const x = 4 * a + 10,
      y = 5 * b + 5;
    if (a % 2 === 1)
      return num(
        `三角形ABCで頂点Cの外角は ${x + y}°、∠A = ${x}°。∠Bは何度？`,
        `外角は∠Aと∠Bの和なので ${x + y} − ${x} = ${y}。`,
        y,
        180 - x - y,
        x + y,
        x,
        180 - x,
        Math.abs(x - y),
        y / 2
      );
    return num(
      `三角形ABCで ∠A = ${x}°、∠B = ${y}°。頂点Cの外角は何度？`,
      `外角は隣り合わない2つの内角の和です。${x} + ${y} = ${x + y}。`,
      x + y,
      180 - x - y,
      180 - x,
      180 - y,
      Math.abs(x - y),
      x + y + 5,
      x,
      y,
      Math.abs(x - y)
    );
  });
  lesson('polygon', '多角形の内角の和', 'angle', (a, b, c, i) => {
    const n = 4 + Math.floor(i / 3);
    if (i % 3 === 1)
      return num(
        `内角の和が ${180 * (n - 2)}° の凸多角形。辺は何本？`,
        `180で割ると三角形の個数が ${n - 2}。辺はそれより2本多いので ${n} 本です。`,
        n,
        n - 2,
        n - 1,
        n + 2,
        n + 1,
        n - 3
      );
    if (i % 3 === 2) {
      if (360 % n !== 0) return;
      const angle = 180 - 360 / n;
      return num(
        `正${n}角形の内角1つは何度？`,
        `内角の和を辺の数で割ると ${180 * (n - 2)} ÷ ${n} = ${angle}。`,
        angle,
        360 / n,
        180 / n,
        180 - 180 / n,
        angle / 2,
        180 + 360 / n
      );
    }

    return num(
      `辺が${n}本ある凸多角形の内角の和は何度？`,
      `1つの頂点から対角線を引くと ${n - 2} 個の三角形になります。180 × ${n - 2} を計算します。`,
      180 * (n - 2),
      180 * n,
      180 * (n - 1),
      360,
      180 * (n - 3),
      90 * n,
      180 * (n - 4),
      180 * (n + 1)
    );
  });
  group(2, 'figures', '三角形と四角形');
  lesson('isosceles', '二等辺三角形の底角', 'angle', (a, b, c, i) => {
    const h = 14 + 2 * i;
    if (i % 2) {
      const base = 90 - h / 2;
      return num(
        `AB = AC の二等辺三角形ABCで ∠B = ${base}°。頂角 ∠Aは何度？`,
        `2つの底角を引きます。180 − 2 × ${base} = ${h}。`,
        h,
        base,
        180 - base,
        base * 2,
        h / 2,
        90 - base / 2
      );
    }

    return num(
      `AB = AC の二等辺三角形ABCで ∠A = ${h}°。∠Bは何度？`,
      `残りの2つの角は等しいので、(180 − ${h}) ÷ 2 を計算します。`,
      90 - h / 2,
      180 - h,
      h / 2,
      h,
      90 + h / 2,
      180 - h / 2
    );
  });
  lesson('parallelogram', '平行四辺形の角', 'angle', (a, b, c, i) => {
    const h = i % 2 ? 132 - i : 37 + i;
    if (i % 3 === 2)
      return num(
        `平行四辺形ABCDで ∠A = ${h}°。向かい合う ∠Cは何度？`,
        `平行四辺形の対角は等しいので、∠Cも ${h}° です。`,
        h,
        180 - h,
        h / 2,
        (180 - h) / 2,
        90,
        90 + h / 2
      );
    return num(
      `平行四辺形ABCDで ∠A = ${h}°。隣の ∠Bは何度？`,
      `隣り合う角の和は180°。180 − ${h} で求めます。向かい合う角と区別しましょう。`,
      180 - h,
      h,
      90 - h,
      2 * h,
      90 + h,
      h + 5
    );
  });
  group(2, 'chance', '確率');
  lesson('marbles', '玉を1個取り出す確率', '', (a, b) => {
    const total = a + b;
    return num(
      `赤玉${a}個と白玉${b}個の袋から、無作為に1個取り出す。赤玉が出る確率は？`,
      `全部で ${total} 個、そのうち赤は ${a} 個です。${a}/${total} を約分できるときは約分します。`,
      ratio(a, total),
      ...(a < b ? [ratio(a, b)] : []),
      '1/2',
      ratio(b, total),
      ratio(1, total),
      '1/2',
      ...(a < b ? [ratio(a, b)] : []),
      ratio(a - 1, total),
      ratio(a + 1, total),
      ratio(a, total - 1)
    );
  });
  lesson('without-replacement', '玉を戻さずに2個取り出す確率', '', (a, b) => {
    const n = a + b;
    return num(
      `赤玉${a}個と白玉${b}個の袋から、無作為に1個ずつ、戻さずに2個取り出す。両方とも赤の確率は？`,
      `順序を区別すると全体で ${n} × ${n - 1} 通り。赤が続くのは ${a} × ${a - 1} 通りです。`,
      ratio(a * (a - 1), n * (n - 1)),
      ratio(a * a, n * n),
      ratio(a, n),
      ratio(a * b, n * (n - 1)),
      ratio(a * (a - 1), n * n),
      ratio(a - 1, n * (n - 1)),
      ratio(a * (a - 1), n * (n + 1))
    );
  });
  lesson('cards', '番号札と余事象', '', (a, b) => {
    const n = 2 * b + a;
    return num(
      `1から${n}までの番号札を各1枚用意し、無作為に1枚引く。${a} の倍数でない確率は？`,
      `${a} の倍数は ${Math.floor(n / a)} 枚。全体の ${n} 枚からこの枚数を引きます。`,
      ratio(n - Math.floor(n / a), n),
      ratio(Math.floor(n / a), n),
      ratio(n - Math.floor(n / a) - 1, n),
      ratio(1, n),
      ratio(n - Math.floor(n / a) + 1, n),
      ratio(n - Math.floor(n / a), n - 1),
      ratio(n - 1, n)
    );
  });
  group(2, 'box', '箱ひげ図と四分位数');
  for (const spread of [false, true])
    lesson(
      spread ? 'iqr' : 'quartile',
      spread ? '四分位範囲' : '第1四分位数',
      '',
      (a, b, c) => {
        const x = a + b,
          y = x + c + 3,
          values = [a, x - 1, x + 1, x + 2, y - 2, y - 1, y + 1, y + 3];
        if (a % 2 === 1) {
          const d = num(
            `箱ひげ図の5つの値は小さい順に ${list([a, x, (x + y) / 2, y, y + 3])}。${spread ? '四分位範囲' : '第1四分位数'}は？`,
            `箱の左端は ${x}、右端は ${y}。` +
              (spread
                ? `箱の幅は ${y} − ${x} = ${y - x}。`
                : '左端が第1四分位数です。'),
            spread ? y - x : x,
            y + 3 - a,
            a,
            y,
            (x + y) / 2,
            y + 3,
            x - a,
            y - x,
            x
          );
          return { ...d, visual: boxPlot(a, x, (x + y) / 2, y, y + 3) };
        }
        return num(
          dataQ(values, spread ? '四分位範囲' : '第1四分位数'),
          `下半分の中央2個の平均は (${x - 1} + ${x + 1}) ÷ 2 = ${x}。` +
            (spread
              ? `上半分では ${y}。第3四分位数から第1四分位数を引きます。`
              : '下半分だけで中央値を求めます。'),
          spread ? y - x : x,
          spread ? y + 3 - a : x - 1,
          spread ? x : x + 1,
          y,
          y + 3 - a,
          x + 2,
          a,
          spread ? y - x - 1 : x - 2,
          spread ? y - x - 2 : x + 3,
          spread ? y - x - 4 : x + 4
        );
      }
    );
  group(3, 'similarity', '相似な図形');
  for (const [slug, name, exponent, measure, unit] of [
    ['length', '相似比と辺の長さ', 1, '辺の長さ', 'cm'],
    ['area', '相似比と面積比', 2, '面積', 'cm²'],
    ['volume', '相似比と体積比', 3, '体積', 'cm³'],
  ]) {
    lesson(slug, name, unit, (a, b, c) => {
      if (a % 2 === 1) {
        const p = 2,
          q = 3,
          base = b + c;
        const start = base * p ** exponent,
          finish = base * q ** exponent;
        return num(
          `相似な${exponent === 3 ? '立体' : '図形'}AとBの相似比は 2：3。Aの${measure}が ${start} ${unit} のとき、Bの${exponent === 1 ? '対応する' : ''}${measure}は何 ${unit}？`,
          `${measure}の比は ${2 ** exponent}：${3 ** exponent}。${start} ÷ ${2 ** exponent} × ${3 ** exponent} = ${finish}。`,
          finish,
          start * 3,
          start / 2,
          start * 1.5,
          start * 2,
          base * 3,
          base * 9,
          base * 27,
          start + 3
        );
      }
      const k = 2 + (b % 5),
        m = a + c;
      return num(
        `相似な${exponent === 3 ? '立体' : '図形'}AとBの相似比は 1：${k}。Aの${measure}が ${m} ${unit} のとき、Bの${exponent === 1 ? '対応する' : ''}${measure}は何 ${unit}？`,
        `${measure}は相似比の${['', 'まま', '2乗', '3乗'][exponent]}で、${k ** exponent} 倍になります。${m} × ${k ** exponent} を計算します。`,
        m * k ** exponent,
        m * k,
        m * k * k,
        m * k ** 3,
        m + k,
        m * (k + 1),
        m * (k - 1) ** exponent,
        m * (k + 1) ** exponent,
        (m - 1) * k ** exponent,
        (m + 1) * k ** exponent,
        m
      );
    });
  }
  group(3, 'circle', '円周角の定理');
  for (const central of [false, true])
    lesson(
      central ? 'central' : 'inscribed',
      central ? '円周角から中心角を求める' : '中心角から円周角を求める',
      'angle',
      (a, b, c, i) => {
        const n = i % 3 === 1 ? 100 + i : 17 + i;
        const row = num(
          `同じ弧に対する${central ? '円周角' : '中心角'}が ${central ? n : 2 * n}°。この弧に対する${central ? '中心角' : '円周角'}は何度？`,
          `同じ弧の中心角は円周角の2倍。${central ? n + ' × 2' : 2 * n + ' ÷ 2'} を計算します。`,
          central ? 2 * n : n,
          central ? n : 2 * n,
          180 - 2 * n,
          90 - n,
          180 - n,
          n + 3,
          n - 3,
          n / 2,
          360 - 2 * n,
          90 + n / 2
        );
        return { ...row, visual: circleAngles(n, central) };
      }
    );
  group(3, 'pythagoras', '三平方の定理');
  for (const missing of [false, true])
    lesson(
      missing ? 'leg' : 'hypotenuse',
      missing ? '斜辺以外の辺の長さ' : '斜辺の長さ',
      'cm',
      (a, b, c, i) => {
        if (i % 2) {
          const m = 2 + Math.floor(i / 2);
          const k = missing ? 3 : 2;
          return num(
            missing
              ? `直角三角形の斜辺が ${2 * m} cm、ほかの1辺が ${m} cm。残る辺は何 cm？`
              : `直角をはさむ2辺が ${m} cm と ${m} cm の直角三角形。斜辺は何 cm？`,
            `長さの2乗は ${missing ? 2 * m : m}² ${missing ? '−' : '+'} ${m}² = ${m * m * k}。正の平方根をとると ${m}√${k} です。`,
            m + '√' + k,
            m + '√' + (5 - k),
            m * 2,
            m,
            m + '√5',
            m * m * k,
            '√' + k
          );
        }
        const [u, v, w] = [
            [3, 4, 5],
            [5, 12, 13],
            [8, 15, 17],
            [7, 24, 25],
            [20, 21, 29],
          ][(i / 2) % 5],
          k = 1 + Math.floor(i / 10);
        const x = k * u,
          y = k * v,
          z = k * w;
        return num(
          missing
            ? `直角三角形の斜辺が ${z} cm、ほかの1辺が ${x} cm。残る辺は何 cm？`
            : `直角をはさむ2辺が ${x} cm と ${y} cm の直角三角形。斜辺は何 cm？`,
          `求める長さの2乗は ${missing ? z : x}² ${missing ? '−' : '+'} ${missing ? x : y}² = ${(missing ? y : z) ** 2}。長さなので正の平方根をとります。`,
          missing ? y : z,
          missing ? z - x : x + y,
          missing ? z + x : y - x,
          (missing ? y : z) ** 2,
          (missing ? y : z) + 1,
          (missing ? y : z) - 1,
          (missing ? y : z) - 2,
          (missing ? y : z) + 2
        );
      }
    );
  lesson('diagonal', '直方体の対角線', 'cm', (a, b, c, i) => {
    const [u, v, w, n] = [
        [2, 3, 6, 7],
        [3, 4, 12, 13],
        [4, 4, 7, 9],
        [1, 4, 8, 9],
        [6, 6, 7, 11],
      ][i % 5],
      k = 1 + Math.floor(i / 5);
    const x = u * k,
      y = v * k,
      z = w * k;
    const row = num(
      `縦 ${x} cm、横 ${y} cm、高さ ${z} cm の直方体。空間の対角線は何 cm？`,
      `底面の対角線に三平方の定理を使い、さらに高さも含めます。${x}² + ${y}² + ${z}² = ${(n * k) ** 2} の正の平方根です。`,
      n * k,
      x + y + z,
      n * k + 1,
      n * k - 1,
      z,
      (n * k) ** 2,
      n * k + 2,
      n * k - 2
    );
    return { ...row, visual: cuboid(x, y, z) };
  });
  group(3, 'survey', '標本調査');
  lesson('estimate', '割合から全体の個数を推定', '個', (a, b) => {
    const total = b * 100;
    return num(
      `製品${total}個から無作為に50個調べると、${a}個が不良品だった。全体の不良品は推定何個？`,
      `標本での不良品の割合は ${a}/50。全体の ${total} にこの割合をかけます。`,
      2 * a * b,
      a * b,
      2 * a * b + a,
      2 * b * (50 - a),
      2 * b * (a + 1),
      2 * b * (a - 1),
      a,
      2 * a * (b - 1)
    );
  });
  lesson('capture', '標識を使った個体数の推定', '匹', (a, b) => {
    const tagged = 10 * a;
    return num(
      `魚${tagged}匹に印を付けて池に戻した。十分に混ざった後、無作為に${b * 5}匹を捕まえると印付きが5匹。池全体の魚は推定何匹？`,
      `印付きの割合は 5/${5 * b} = 1/${b}。全体の 1/${b} が ${tagged} 匹なので、${tagged} × ${b} です。`,
      tagged * b,
      tagged + 5 * b,
      tagged * 5 * b,
      tagged * (b - 1),
      tagged * b + tagged,
      tagged * b + 5 * b,
      tagged + b * 5 - 5
    );
  });
  return {
    slug: 'geometry',
    subject: 'math',
    label: '数学・図形とデータ',
    path,
    units,
    bundles: mathBundles(units, path, fields),
  };
}
