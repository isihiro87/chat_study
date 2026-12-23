#!/usr/bin/env node
/**
 * タイプでスタディ: SNS で共有したときの画像（og:image・1200×630）をゲームごとに作る。
 *
 *   node scripts/generate-typing-og.mjs
 *
 * 出力: public/typing/og/{top,kenchou,eitango,kokki,shuto,nihon,sekai}.png
 * （歴史は今までの public/typing/og-image.png のまま）
 *
 * - 絵はトップページのカードと同じ codex 生成の絵（public/typing/art/top-*.webp）
 * - 国旗と地図は本物のデータ（public/typing/flags/*.svg・public/typing/maps/*.svg = Natural Earth）
 * - グラデーションは使わない（単色＋濃い同系色）
 */
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TYPING = resolve(REPO, 'public', 'typing');
const OUT = resolve(TYPING, 'og');
mkdirSync(OUT, { recursive: true });

const FONT = "'Yu Gothic','YuGothic','Meiryo',sans-serif";
const MONO = "'Consolas','JetBrains Mono',monospace";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dataUri = (buf, type) => `data:${type};base64,${buf.toString('base64')}`;

async function artUri(name) {
  const src = name === 'logo' ? sharp(resolve(TYPING, 'favicon.svg'), { density: 600 }) : sharp(resolve(TYPING, 'art', `top-${name}.webp`));
  const png = await src.resize(260, 260, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return dataUri(png, 'image/png');
}

// 地図: 色をつけた SVG を PNG にしてはめこむ
async function mapUri(view, id, crop, w, h) {
  let svg = readFileSync(resolve(TYPING, 'maps', `${view}.svg`), 'utf8');
  svg = svg
    .replace(/<rect class="sea"/, '<rect fill="#cfe9fb"')
    .replace(/<rect class="inset-line"/, '<rect fill="none" stroke="#7d93ab" stroke-width="2"')
    .replace(/<g class="land"/, '<g class="land" fill="#f3f6f9" stroke="#8aa0b8" stroke-width="1.4" stroke-linejoin="round"')
    .replace(new RegExp(`<path data-id="${id}"`), '<path fill="#f59e0b" stroke="#9a4a06" stroke-width="2.2" data-id="' + id + '"');
  if (crop) svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${crop}"`);
  const png = await sharp(Buffer.from(svg)).resize(w, h, { fit: 'contain', background: '#cfe9fb' }).png().toBuffer();
  return dataUri(png, 'image/png');
}

async function flagUri(code, h) {
  const png = await sharp(resolve(TYPING, 'flags', `${code}.svg`), { density: 300 }).resize({ height: h }).png().toBuffer();
  const meta = await sharp(png).metadata();
  return { uri: dataUri(png, 'image/png'), w: meta.width, h: meta.height };
}

const ACCENT = '#2f7df0', INK = '#21324e', SUB = '#5d6f8c', TEAL = '#0e9a93';

function frame({ art, title, lead, sample, foot }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#eef6fd"/>
  <rect width="1200" height="14" fill="${ACCENT}"/>
  <rect x="40" y="44" width="1120" height="542" rx="34" fill="#ffffff" stroke="#d6e4f2" stroke-width="3"/>
  <image x="76" y="78" width="200" height="200" xlink:href="${art}"/>
  <text x="304" y="150" font-family="${FONT}" font-size="66" font-weight="800" fill="${INK}">${esc(title)}</text>
  <text x="306" y="220" font-family="${FONT}" font-size="34" font-weight="700" fill="${ACCENT}">${esc(lead)}</text>
  <text x="306" y="268" font-family="${FONT}" font-size="26" font-weight="700" fill="${SUB}">タイプでスタディ ・ chatstudy.jp/typing</text>
  ${sample}
  <text x="76" y="552" font-family="${FONT}" font-size="28" font-weight="700" fill="${SUB}">${esc(foot)}</text>
</svg>`;
}

// 例の問題（左に問題・右にローマ字）
const qa = (q, a, roman, y = 320) => `<g transform="translate(76,${y})">
    <rect width="1048" height="176" rx="22" fill="#f4f8fd" stroke="#dbe6f3" stroke-width="2"/>
    <text x="36" y="66" font-family="${FONT}" font-size="32" font-weight="700" fill="${SUB}">Q. ${esc(q)}</text>
    <text x="36" y="136" font-family="${FONT}" font-size="54" font-weight="800" fill="${INK}">${esc(a)}</text>
    <text x="${36 + 56 * [...a].length + 30}" y="133" font-family="${MONO}" font-size="40" font-weight="700" fill="${TEAL}">${esc(roman)}</text>
  </g>`;

const FOOT = 'ぜんぶ無料・登録なし ／ 見て打つ → かくして打つ で覚えられる';

const pages = [
  {
    file: 'top', art: 'logo', title: '勉強タイピング', lead: '歴史・英単語・県庁所在地・国旗・地図',
    sample: async () => {
      const names = ['rekishi', 'eitango', 'kenchou', 'kokki', 'chizu', 'sekai'];
      const labels = ['歴史', '英単語', '県庁所在地', '国旗', '日本地図', '世界地図'];
      const uris = await Promise.all(names.map(artUri));
      return uris.map((u, i) => `<g transform="translate(${76 + i * 176},318)">
    <rect width="160" height="190" rx="20" fill="#f4f8fd" stroke="#dbe6f3" stroke-width="2"/>
    <image x="24" y="14" width="112" height="112" xlink:href="${u}"/>
    <text x="80" y="164" text-anchor="middle" font-family="${FONT}" font-size="${labels[i].length > 4 ? 21 : 26}" font-weight="800" fill="${INK}">${labels[i]}</text>
  </g>`).join('\n');
    },
    foot: 'ぜんぶ無料・登録なし ／ 中学の勉強を、ローマ字で打って覚えよう',
  },
  { file: 'shuto', art: 'shuto', title: '世界の首都タイピング', lead: '世界197か国の国名と国旗を見て首都を打つ', sample: async () => qa('カナダの首都は？', 'オタワ', 'otawa'), foot: FOOT },
  { file: 'kenchou', art: 'kenchou', title: '県庁所在地タイピング', lead: '47都道府県の県庁所在地を打って覚える', sample: async () => qa('愛媛県の県庁所在地は？', '松山市', 'matsuyama'), foot: FOOT },
  { file: 'eitango', art: 'eitango', title: '中学英単語タイピング', lead: '中1〜中3の英単語1,031語のつづりを打つ', sample: async () => qa('「美しい」を英語で', 'beautiful', '', 320), foot: FOOT },
  {
    file: 'kokki', art: 'kokki', title: '国旗タイピング', lead: '世界197か国の国旗を見て国名を打つ',
    sample: async () => {
      const f = await flagUri('fr', 120);
      return `<g transform="translate(76,320)">
    <rect width="1048" height="176" rx="22" fill="#f4f8fd" stroke="#dbe6f3" stroke-width="2"/>
    <image x="36" y="28" width="${f.w}" height="${f.h}" xlink:href="${f.uri}"/>
    <text x="${36 + f.w + 40}" y="70" font-family="${FONT}" font-size="30" font-weight="700" fill="${SUB}">Q. この国旗の国は？</text>
    <text x="${36 + f.w + 40}" y="138" font-family="${FONT}" font-size="54" font-weight="800" fill="${INK}">フランス</text>
    <text x="${36 + f.w + 300}" y="135" font-family="${MONO}" font-size="40" font-weight="700" fill="${TEAL}">furansu</text>
  </g>`;
    },
    foot: FOOT,
  },
  {
    file: 'nihon', art: 'chizu', title: '日本地図タイピング', lead: '色のついた都道府県の名前を打つ',
    sample: async () => {
      const m = await mapUri('nihon', 'jp-20', '300 430 420 292', 500, 348);
      return `<g transform="translate(76,306)">
    <rect width="1048" height="206" rx="22" fill="#f4f8fd" stroke="#dbe6f3" stroke-width="2"/>
    <clipPath id="mc"><rect x="16" y="16" width="250" height="174" rx="16"/></clipPath>
    <image x="16" y="16" width="250" height="174" preserveAspectRatio="xMidYMid slice" xlink:href="${m}" clip-path="url(#mc)"/>
    <text x="310" y="80" font-family="${FONT}" font-size="30" font-weight="700" fill="${SUB}">Q. 色のついた都道府県は？</text>
    <text x="310" y="152" font-family="${FONT}" font-size="54" font-weight="800" fill="${INK}">長野県</text>
    <text x="530" y="149" font-family="${MONO}" font-size="40" font-weight="700" fill="${TEAL}">nagano</text>
  </g>`;
    },
    foot: '47都道府県 ／ 地方ごとに練習・白地図をぬって制覇しよう',
  },
  {
    file: 'sekai', art: 'sekai', title: '世界地図タイピング', lead: '世界197か国の場所を地図で覚える',
    sample: async () => {
      const m = await mapUri('euw', 'fr', '181 655 560 390', 500, 348);
      return `<g transform="translate(76,306)">
    <rect width="1048" height="206" rx="22" fill="#f4f8fd" stroke="#dbe6f3" stroke-width="2"/>
    <clipPath id="mc"><rect x="16" y="16" width="250" height="174" rx="16"/></clipPath>
    <image x="16" y="16" width="250" height="174" preserveAspectRatio="xMidYMid slice" xlink:href="${m}" clip-path="url(#mc)"/>
    <text x="310" y="80" font-family="${FONT}" font-size="30" font-weight="700" fill="${SUB}">Q. 色のついた国は？</text>
    <text x="310" y="152" font-family="${FONT}" font-size="54" font-weight="800" fill="${INK}">フランス</text>
    <text x="570" y="149" font-family="${MONO}" font-size="40" font-weight="700" fill="${TEAL}">furansu</text>
  </g>`;
    },
    foot: '地方ごとに練習・小さい国は拡大図つき ／ ぜんぶ無料・登録なし',
  },
];

for (const p of pages) {
  if (process.argv[2] && process.argv[2] !== p.file) continue;
  const svg = frame({ art: await artUri(p.art), title: p.title, lead: p.lead, sample: await p.sample(), foot: p.foot });
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(OUT, `${p.file}.png`));
  console.log('og:', p.file);
}
