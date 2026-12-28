// Coordinates are in a 260 by 160 diagram. The prompt states all givens.
const line = ([x, y], [a, b], kind = '') =>
  `<i class="${kind}" style="left:${x}px;top:${y}px;width:${Math.hypot(a - x, b - y)}px;transform:rotate(${Math.atan2(b - y, a - x)}rad)"></i>`;
const note = (x, y, t) => `<b style="left:${x}px;top:${y}px">${t}</b>`;
const figure = (body, alt) =>
  `<figure role="img" aria-label="${alt}" class="geo-sketch">${body}</figure>`;
export function transversal(angle, position) {
  const dx = 38 / Math.tan((angle * Math.PI) / 180);
  return figure(
    line([14, 42], [246, 42]) +
      line([14, 118], [246, 118]) +
      line([130 + dx * 1.9, 7.8], [130 - dx * 1.9, 152.2], 'accent') +
      note(130 + dx - 41, 59, angle + '°') +
      note(
        130 - dx + (position === 'alternate' ? 40 : -34),
        position === 'corresponding' ? 135 : 102,
        'x'
      ),
    '平行な横線2本を斜線が横切り、上の交点の左下と下の交点の' +
      { alternate: '右上', corresponding: '左下', adjacent: '左上' }[position] +
      'を示した図'
  );
}
export function circleAngles(n, central) {
  const rad = (n * Math.PI) / 180;
  const a = [130 - 63 * Math.sin(rad), 80 + 63 * Math.cos(rad)],
    b = [260 - a[0], a[1]],
    o = [130, 80],
    p = [130, 17];
  return figure(
    `<div class="arc-ring" style="--from:${180 - n}deg;--angle:${2 * n}deg"></div>` +
      line(p, a) +
      line(p, b) +
      line(o, a, 'accent') +
      line(o, b, 'accent') +
      (n < 55
        ? line([130, 42], [57, 42], 'leader') +
          note(33, 42, central ? n + '°' : 'x') +
          line([130, 104], [203, 104], 'leader') +
          note(229, 104, central ? 'x' : 2 * n + '°')
        : note(130, 40, central ? n + '°' : 'x') +
          note(130, 103, central ? 'x' : 2 * n + '°')),
    '赤い弧に対する円周角と中心角。円の最上部が円周角の頂点。'
  );
}
export function boxPlot(min, q1, med, q3, max) {
  const x = (n) => 22 + ((n - min) * 216) / (max - min);
  const values = [min, q1, med, q3, max];
  const labels = values.map((n, i) => note(x(n), i % 2 ? 37 : 119, n)).join('');
  const marks = values
    .map((n, i) =>
      line(
        [x(n), i === 0 || i === 4 ? 68 : 56],
        [x(n), i === 0 || i === 4 ? 92 : 104],
        i === 2 ? 'accent' : ''
      )
    )
    .join('');
  return figure(
    line([22, 80], [x(q1), 80]) +
      line([x(q3), 80], [238, 80]) +
      line([x(q1), 56], [x(q3), 56]) +
      line([x(q1), 104], [x(q3), 104]) +
      marks +
      labels,
    '箱ひげ図。最小値から順に' + values.join('、')
  );
}
export function cuboid(x, y, z) {
  const points = [
    [32, 57],
    [176, 57],
    [176, 140],
    [32, 140],
    [83, 19],
    [227, 19],
    [227, 102],
    [83, 102],
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];
  return figure(
    edges
      .map(([a, b]) =>
        line(points[a], points[b], a === 7 || b === 7 ? 'aux' : '')
      )
      .join('') +
      line(points[3], points[6], 'aux') +
      line(points[3], points[5], 'accent') +
      note(100, 150, y) +
      note(212, 132, x) +
      note(18, 95, z),
    '直方体の空間対角線を赤、底面の対角線を破線で示した見取り図。単位はcm。'
  );
}

export function parallelCut(t) {
  const a = [110, 20],
    b = [32, 134],
    c = [226, 134];
  const point = (end) => a.map((v, i) => v + t * (end[i] - v));
  const d = point(b),
    e = point(c);
  return figure(
    line(a, b) +
      line(b, c) +
      line(c, a) +
      line(d, e, 'accent') +
      note(110, 10, 'A') +
      note(22, 140, 'B') +
      note(236, 140, 'C') +
      note(d[0] - 14, d[1], 'D') +
      note(e[0] + 14, e[1], 'E'),
    '三角形ABCの辺AB上のDと辺AC上のEを結んだ図'
  );
}
