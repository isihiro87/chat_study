/**
 * 地図タイピング用の地図（SVG）を作る。地図データが変わったときだけ実行する。
 *
 *   WORLD_ATLAS=<world-atlas の countries-50m.json> \
 *   NE_ADMIN1=<Natural Earth ne_10m_admin_1_states_provinces（拡張子なし）> \
 *   node scripts/generate-typing-maps.mjs
 *
 * 書き出すもの（public/typing/maps/）:
 *   - nihon.svg            … 日本（47都道府県。data-id="jp-01"〜"jp-47"）
 *   - east.svg ほか10枚    … 世界の練習セット（scripts/lib/countries.mjs の AREAS）ごと（data-id は ISO 3166 の2文字の小文字）
 *   - maps.json            … 地図ごとの大きさと、各地域の中心（小さい国は丸で囲むための半径つき）
 *
 * 出典: Natural Earth（パブリックドメイン）。世界は world-atlas（Natural Earth を TopoJSON にしたもの・ISC）経由。
 * 日本の教科書にあわせ、北方領土は日本（北海道）、クリミアはウクライナとして描く。
 * 原本は大きいのでリポジトリに入れない。できた SVG だけをコミットする。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readShapefile } from './lib/read-shapefile.mjs';
import { AREAS, COUNTRIES, MERGE_INTO } from './lib/countries.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(REPO, 'public', 'typing', 'maps');
const { WORLD_ATLAS, NE_ADMIN1 } = process.env;
if (!WORLD_ATLAS || !NE_ADMIN1) throw new Error('WORLD_ATLAS と NE_ADMIN1 を指定してください（このファイルの先頭を参照）');

// 地図の範囲 [西, 東, 南, 北]（経度・緯度）。オセアニアは日付変更線をまたぐので東経に直して描く
const VIEWS = {
  nihon: [128.2, 149.1, 26.85, 45.7],   // 下は鹿児島県の与論島（27.0°N）のすぐ下まで。沖縄県は右下のすみに枠で載せる（下の OKINAWA_INSET）
  east: [72, 150, -11, 54],
  south: [38, 110, -1, 56],
  west: [24, 64, 11, 44],
  euw: [-25, 35, 41, 71.5],
  eue: [-10, 50, 34, 60],
  afn: [-26, 45, -2, 38],
  afs: [5, 60, -35, 19],
  amn: [-170, -52, 6, 72],
  ams: [-100, -20, -56, 13],
  oc: [110, 212, -48, 16],
};
const WIDTH = 1000;

/* ---------- 投影（メルカトル） ---------- */
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (Math.max(-80, Math.min(80, lat)) * Math.PI) / 360));
function projector([w, e, s, n]) {
  const k = WIDTH / (e - w);
  const top = merc(n), h = ((top - merc(s)) * 180) / Math.PI * k;
  const shift = e > 180 ? (lon) => (lon < 0 ? lon + 360 : lon) : (lon) => lon;
  return { h, p: ([lon, lat]) => [(shift(lon) - w) * k, ((top - merc(lat)) * 180) / Math.PI * k] };
}

/* ---------- 形の入れかえ（日本の教科書にあわせる） ---------- */
const centerOf = (ring) => [ring.reduce((a, p) => a + p[0], 0) / ring.length, ring.reduce((a, p) => a + p[1], 0) / ring.length];
const inBox = ([lon, lat], [w, e, s, n]) => lon >= w && lon <= e && lat >= s && lat <= n;
const NORTHERN_TERRITORIES = [145.3, 149, 43.2, 45.7];   // 択捉・国後・色丹・歯舞
const CRIMEA = [32.3, 36.8, 44.3, 46.3];

/* ---------- 世界（TopoJSON を読む） ---------- */
function decodeTopo(topo) {
  const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
  const arcs = topo.arcs.map((arc) => { let x = 0, y = 0; return arc.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]); });
  const line = (ids) => {
    const pts = [];
    for (const i of ids) {
      const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
      pts.push(...(pts.length ? a.slice(1) : a));
    }
    return pts;
  };
  return topo.objects.countries.geometries.map((g) => {
    const polys = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : [];
    return { id: g.id, name: g.properties.name, rings: polys.flatMap((poly) => poly.map(line)) };
  });
}
const world = decodeTopo(JSON.parse(readFileSync(WORLD_ATLAS, 'utf8')));
const byName = (name) => {
  const f = world.filter((c) => c.name === name);
  if (f.length !== 1) throw new Error(`world-atlas に ${name} が ${f.length} 件あります`);
  return f[0];
};
for (const [code, , , , name] of COUNTRIES) if (name) byName(name).code = code;
{
  // 日本が国として承認していない地域は、となりの国に含める（ソマリランド→ソマリア、北キプロス→キプロス）
  for (const [name, code] of MERGE_INTO) {
    const from = byName(name), to = world.find((c) => c.code === code);
    to.rings.push(...from.rings);
    world.splice(world.indexOf(from), 1);
  }
  const ru = byName('Russia'), jp = byName('Japan'), ua = byName('Ukraine');
  const move = (from, to, box) => {
    const moved = from.rings.filter((r) => inBox(centerOf(r), box));
    from.rings = from.rings.filter((r) => !moved.includes(r));
    to.rings.push(...moved);
    return moved.length;
  };
  console.log('世界: 北方領土', move(ru, jp, NORTHERN_TERRITORIES), '・クリミア', move(ru, ua, CRIMEA), 'の形を付け替え');
}

/* ---------- 日本（Natural Earth の都道府県） ---------- */
const admin1 = readShapefile(NE_ADMIN1, (p) => p.adm0_a3 === 'JPN' || p.adm0_a3 === 'TUV' || (p.adm0_a3 === 'RUS' && p.name === 'Sakhalin'));
const prefs = admin1.filter((f) => f.props.adm0_a3 === 'JPN').map((f) => ({ code: f.props.iso_3166_2.toLowerCase(), name: f.props.name_ja, rings: f.rings }));
if (prefs.length !== 47) throw new Error('都道府県が47ではありません: ' + prefs.length);
{
  const hokkaido = prefs.find((p) => p.code === 'jp-01');
  const islands = admin1.filter((f) => f.props.adm0_a3 === 'RUS').flatMap((f) => f.rings).filter((r) => inBox(centerOf(r), NORTHERN_TERRITORIES));
  hokkaido.rings.push(...islands);
  console.log('日本: 北方領土の島', islands.length, 'つを北海道に入れた');
}
// Natural Earth は奄美群島（鹿児島県）を沖縄県に入れているので、鹿児島県へもどす。
// 与論島・沖永良部島・徳之島・奄美大島・喜界島（東経128.3度より東・北緯26.95度より北）。
// 伊平屋島（127.97°E）・硫黄鳥島（128.23°E）は沖縄県なのでこの線で分かれる
{
  const oki = prefs.find((q) => q.code === 'jp-47'), kago = prefs.find((q) => q.code === 'jp-46');
  const amami = oki.rings.filter((r) => { const [lon, lat] = centerOf(r); return lon >= 128.3 && lat >= 26.95; });
  oki.rings = oki.rings.filter((r) => !amami.includes(r));
  kago.rings.push(...amami);
  console.log('日本: 奄美群島の島', amami.length, 'つを鹿児島県へ');
}
// 沖縄県は、右下のすみ（太平洋のあいているところ）へ載せ、枠で囲む。
// こうすると日本全体を大きく1枚に入れられる。大東諸島は、沖縄本島・先島諸島のすぐ右にならべる
const OKINAWA_INSET = { scale: 1, pad: 8 };
let okinawaFrame = null;
{
  const [w, e, , n] = VIEWS.nihon;
  const k = WIDTH / (e - w), top = merc(n), deg = 180 / Math.PI;
  const fwd = ([lon, lat]) => [(lon - w) * k, (top - merc(lat)) * deg * k];
  const inv = ([x, y]) => [x / k + w, (2 * Math.atan(Math.exp(top - y / (deg * k))) - Math.PI / 2) * deg];
  const H = (top - merc(VIEWS.nihon[2])) * deg * k;
  const oki = prefs.find((q) => q.code === 'jp-47');
  const groups = [oki.rings.filter((r) => centerOf(r)[0] < 130), oki.rings.filter((r) => centerOf(r)[0] >= 130)];
  const bbox = (rings) => { const pts = rings.flat().map(fwd); return [Math.min(...pts.map((q) => q[0])), Math.min(...pts.map((q) => q[1])), Math.max(...pts.map((q) => q[0])), Math.max(...pts.map((q) => q[1]))]; };
  const S = OKINAWA_INSET.scale, P = OKINAWA_INSET.pad;
  const [mx0, my0, mx1, my1] = bbox(groups[0]);
  const daito = groups[1].length ? bbox(groups[1]) : null;
  const total = (mx1 - mx0) * S + (daito ? P + (daito[2] - daito[0]) * S : 0);
  const L = WIDTH - P * 2 - total;            // 右下のすみ
  const ox = L - mx0 * S, oy = H - P * 2 - my1 * S;
  const moved = groups[0].map((ring) => ring.map((q) => { const [x, y] = fwd(q); return inv([x * S + ox, y * S + oy]); }));
  let frameTop = H - P * 2 - (my1 - my0) * S;
  if (daito) {   // 大東諸島: 本島のすぐ右・同じ高さのまま
    const ex = L + (mx1 - mx0) * S + P - daito[0] * S;
    moved.push(...groups[1].map((ring) => ring.map((q) => { const [x, y] = fwd(q); return inv([x * S + ex, y * S + oy]); })));
    frameTop = Math.min(frameTop, daito[1] * S + oy);
  }
  oki.rings = moved;
  okinawaFrame = [L - P, frameTop - P, total + P * 2, H - P - (frameTop - P)].map((v) => Math.round(v * 2) / 2);
  console.log('日本: 沖縄県を右下のすみへ（枠', okinawaFrame.join(','), '）');
}

// ツバルは world-atlas（1:50m）に無いので、1:10m の州・県データの形を使う
{
  const rings = admin1.filter((f) => f.props.adm0_a3 === 'TUV').flatMap((f) => f.rings);
  if (!rings.length) throw new Error('ツバルの形がありません');
  world.push({ name: 'Tuvalu', code: 'tv', rings });
}

/* ---------- SVG にする ---------- */
// 形を地図の四角（少し外側）で切り取る（Sutherland–Hodgman）。点をふちに寄せるだけだと、
// ふちに細い線のような切れはしが残る。見えない海岸線の細かさも捨てられるので、ファイルも小さくなる
function clipRing(pts, x0, y0, x1, y1) {
  const edges = [
    [(q) => q[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])]],
    [(q) => q[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]],
    [(q) => q[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0]],
    [(q) => q[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1]],
  ];
  let out = pts;
  for (const [inside, cross] of edges) {
    const src = out;
    out = [];
    for (let i = 0; i < src.length; i++) {
      const cur = src[i], prev = src[(i + src.length - 1) % src.length];
      if (inside(cur)) { if (!inside(prev)) out.push(cross(prev, cur)); out.push(cur); }
      else if (inside(prev)) out.push(cross(prev, cur));
    }
    if (!out.length) break;
  }
  return out;
}
function pathOf(rings, p, keepTiny, H) {
  let d = '';
  for (const ring of rings) {
    const pts = [];
    for (const q of clipRing(ring.map(p), -4, -4, WIDTH + 4, H + 4)) {
      const [x, y] = q.map((v) => Math.round(v * 2) / 2);
      const last = pts[pts.length - 1];
      if (!last || Math.abs(last[0] - x) + Math.abs(last[1] - y) >= 1) pts.push([x, y]);
    }
    if (!pts.length) continue;   // 地図の外にある島
    if (pts.length < 3) { if (!keepTiny) continue; while (pts.length < 3) pts.push(pts[0]); }
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    if (!keepTiny && (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) < 1.5) continue;   // 1px より小さい島は省く
    d += 'M' + pts.map((q) => q.join(' ')).join('L') + 'Z';
  }
  return d;
}

// 日付変更線をまたぐ島（ロシア東端・フィジー）は、西経を東経に直して1つにつなげる。直さないと地図の端から端へ帯ができる
const unwrap = (ring) => {
  const lons = ring.map((q) => q[0]);
  return Math.max(...lons) - Math.min(...lons) > 180 ? ring.map(([lon, lat]) => [lon < 0 ? lon + 360 : lon, lat]) : ring;
};

function build(view, shapes) {
  const box = VIEWS[view];
  const { h, p } = projector(box);
  const [w, e, s, n] = box;
  const margin = 8;
  const visible = (ring) => ring.some(([lon, lat]) => {
    const L = e > 180 && lon < 0 ? lon + 360 : lon;
    return L >= w - margin && L <= e + margin && lat >= s - margin && lat <= n + margin;
  });
  const marks = {};
  let body = '';
  for (const f of shapes) {
    const rings = f.rings.map(unwrap).filter(visible);
    if (!rings.length) continue;
    const d = pathOf(rings, p, !!f.code, h);
    if (!d) continue;
    body += f.code ? `<path data-id="${f.code}" d="${d}"/>` : `<path d="${d}"/>`;
    if (f.code) {
      // 中心＝いちばん大きい島の外わくの重心。小さい国は丸で囲むので半径もつける
      // 画面の外の部分は地図のふちに寄せてから測る（ロシアの中心はシベリアにあり、ヨーロッパの地図の外になるため）
      const projected = rings.map((r) => r.map(p).map(([x, y]) => [Math.max(0, Math.min(WIDTH, x)), Math.max(0, Math.min(h, y))]));
      const area = (r) => Math.abs(r.reduce((a, q, i) => { const t = r[(i + 1) % r.length]; return a + q[0] * t[1] - t[0] * q[1]; }, 0) / 2);
      const main = projected.reduce((a, r) => (area(r) > area(a) ? r : a));
      const [cx, cy] = centerOf(main);
      const xs = main.map((q) => q[0]), ys = main.map((q) => q[1]);
      const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      if (cx >= 0 && cx <= WIDTH && cy >= 0 && cy <= h) marks[f.code] = [Math.round(cx), Math.round(cy), size < 24 ? 18 : 0];
    }
  }
  const H = Math.round(h);
  const frame = view === 'nihon' && okinawaFrame ? `<rect class="inset-line" x="${okinawaFrame[0]}" y="${okinawaFrame[1]}" width="${okinawaFrame[2]}" height="${okinawaFrame[3]}"/>` : '';
  writeFileSync(resolve(OUT, view + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${H}"><clipPath id="clip-${view}"><rect width="${WIDTH}" height="${H}"/></clipPath><rect class="sea" width="${WIDTH}" height="${H}"/>${frame}<g class="land" clip-path="url(#clip-${view})">${body}</g></svg>\n`);
  return { w: WIDTH, h: H, marks };
}

mkdirSync(OUT, { recursive: true });
const meta = { nihon: build('nihon', prefs) };
for (const [v] of AREAS) meta[v] = build(v, world.filter((c) => c.name !== 'Antarctica'));
writeFileSync(resolve(OUT, 'maps.json'), JSON.stringify(meta) + '\n');
writeFileSync(resolve(OUT, 'LICENSE.txt'), '地図は Natural Earth ( https://www.naturalearthdata.com/ ) のデータから作っています（パブリックドメイン）。\n世界地図は world-atlas ( https://github.com/topojson/world-atlas ) を通して使っています。\n日本の教科書にあわせ、北方領土は日本、クリミアはウクライナとして描いています。\n');
for (const [v, m] of Object.entries(meta)) console.log(v, `${m.w}x${m.h}`, Object.keys(m.marks).length + '地域', `小さいので丸: ${Object.entries(m.marks).filter(([, x]) => x[2]).map(([k]) => k).join(',') || 'なし'}`);
