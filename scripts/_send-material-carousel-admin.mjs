/**
 * `out/materials/` の教材画像を、単元まるごと Flex カルーセルで送る（既定は管理人だけ）。
 *
 *   node scripts/_send-material-carousel-admin.mjs history/05-warrior-kamakura/rise-of-bushi
 *   node scripts/_send-material-carousel-admin.mjs <単元パス> <単元パス> --dry   # 送らずに中身だけ確認
 *   node scripts/_send-material-carousel-admin.mjs <単元パス> U…                # 宛先を変える
 *
 * ## `_send-carousel-demo-admin.mjs` との違い
 * あちらは試作フェーズの `docs/samples/*.png` を**手書きの配列**で送る見本。
 * こちらは **`materials/` のブリーフと `out/materials/` の画像から自動で組み立てる**ので、
 * 92単元どれでも単元パスを渡すだけで送れる。配信の形（Flex カルーセル・1通・
 * hero に action を付けない）は見本とまったく同じで、
 * 決定の理由は `docs/material-image-guidelines.md` §1 が正本。
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';

const PROJECT = 'chatstudy-63477';
const BUCKET = 'chatstudy-63477-tsudumon';
const SRC = 'materials';
const OUT = join('out', 'materials');

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const TO = args.find((a) => /^U[0-9a-f]{32}$/.test(a)) ?? 'U429b1d951fc7236c9e8e85e5ca96b910';
const unitPaths = args.filter((a) => a !== '--dry' && !/^U[0-9a-f]{32}$/.test(a));

if (unitPaths.length === 0) {
  console.error('使い方: node scripts/_send-material-carousel-admin.mjs <単元パス> [<単元パス>…] [U…] [--dry]');
  process.exit(2);
}

/**
 * ブリーフ1枚の見出しを取り出す。
 * ⚠️ **カードには出さない**（画像のタイトル帯に描いてあるため）。`--dry` の確認表示専用。
 */
function readPanelTitle(file) {
  const md = readFileSync(file, 'utf8');
  return (md.match(/^#\s+(.+)$/m) ?? [, ''])[1].trim();
}

/** 単元フォルダから、送るぶんの材料をそろえる。画像が欠けていたら送らない。 */
function loadUnit(unitPath) {
  const dir = join(SRC, unitPath);
  if (!existsSync(join(dir, 'meta.json'))) throw new Error(`単元が見つかりません: ${dir}`);
  const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8'));
  const briefs = readdirSync(dir).filter((f) => /^\d{2}\.md$/.test(f)).sort();

  const slides = briefs.map((f) => {
    const n = f.slice(0, 2);
    const image = join(OUT, unitPath, `${n}.png`);
    return { n, image, title: readPanelTitle(join(dir, f)) };
  });

  const missing = slides.filter((s) => !existsSync(s.image));
  // ⚠️ 歯抜けのまま送らない。カルーセルは順に読ませる前提なので、
  //    途中が抜けると話がつながらず、確認にもならない。
  if (missing.length) {
    throw new Error(`画像が足りません（${missing.map((s) => s.n).join(',')}）: ${unitPath}`);
  }
  // LINE の carousel は最大12バブル
  if (slides.length > 12) throw new Error(`枚数が多すぎます（${slides.length}枚 > 12）: ${unitPath}`);
  return { meta, slides };
}

/**
 * バブル1つ。
 *
 * ⚠️ **画像に書いてある文字を、カード側のテキストで繰り返さない**（2026-08-15 修正）。
 * 見出しは画像のタイトル帯に、まとめの一言は画像のしめの帯に、**すでに描いてある**。
 * それをカード下にもう一度並べると、同じ文が上下に2回出て読みづらいだけだった。
 * カード側に置くのは、**画像には描けないもの**（何枚目か・次があること）に限る。
 *
 * ⚠️ **バブルごとに高さの違うものを入れない**（2026-08-15 修正）。
 * カルーセルは**全バブルの高さをいちばん高いバブルにそろえる**ので、
 * 最後の1枚にだけボタンを置くと、その高さのぶんが**残り全部の画像の下に空白**として出る。
 * 行動ボタンは Quick Reply（バブルの外）へ出す。
 */
function buildBubble(url, index, total) {
  const isLast = index === total - 1;
  return {
    type: 'bubble',
    size: 'mega',
    hero: {
      type: 'image',
      url,
      size: 'full',
      aspectRatio: '1040:1300', // 生成画像は 1040×1300（4:5）
      aspectMode: 'fit',
      backgroundColor: '#FAF9F7',
      // ⚠️ action は付けない（Storage の恒久URLを踏ませない）
    },
    // body は置かない（＝画像とテキストの重複を作らない）。
    // footer は**どの枚も1行**。ここが枚ごとに変わると、上のとおり空白になって返ってくる。
    footer: {
      type: 'box',
      layout: 'horizontal',
      paddingAll: '10px',
      contents: [
        { type: 'text', text: `${index + 1} / ${total}`, size: 'xs', color: '#F59E0B', weight: 'bold' },
        {
          type: 'text',
          text: isLast ? 'ここまで' : '→ スワイプでつぎへ',
          size: 'xs',
          color: '#9CA3AF',
          align: 'end',
        },
      ],
    },
  };
}

const units = unitPaths.map((p) => ({ path: p, ...loadUnit(p) }));

if (dry) {
  for (const u of units) {
    console.log(`\n■ ${u.meta.unit}（${u.slides.length}枚 / push 1通）  ${u.path}`);
    u.slides.forEach((s, i) => console.log(`  ${i + 1}. ${s.title}`));
  }
  console.log('\n--dry なので送っていません。');
  process.exit(0);
}

for (const line of readFileSync('functions/.env', 'utf8').split(/\r?\n/)) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const eq = t.indexOf('=');
  if (eq < 0) continue;
  const k = t.slice(0, eq).trim();
  let v = t.slice(eq + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  if (!(k in process.env)) process.env[k] = v;
}
const TOKEN = process.env.LINE_MESSAGING_CHANNEL_ACCESS_TOKEN;
if (!TOKEN) {
  console.error('チャネルトークンが見つかりません（functions/.env）');
  process.exit(1);
}

if (getApps().length === 0) initializeApp({ credential: applicationDefault(), projectId: PROJECT });
const bucket = getStorage().bucket(BUCKET);

/** ローカルPNGを上げて、公開URL（ダウンロードトークン付き）を返す。 */
async function upload(localPath, destPath) {
  const token = randomUUID();
  await bucket.upload(localPath, {
    destination: destPath,
    metadata: { contentType: 'image/png', metadata: { firebaseStorageDownloadTokens: token } },
  });
  return `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(destPath)}?alt=media&token=${token}`;
}

for (const u of units) {
  const bubbles = [];
  for (const s of u.slides) {
    const dest = `line-samples/materials/${u.path}/${s.n}.png`;
    bubbles.push(buildBubble(await upload(s.image, dest), bubbles.length, u.slides.length));
  }
  console.log(`アップロード: ${u.meta.unit}（${bubbles.length}枚）`);

  const last = u.slides.length;
  const res = await fetch('https://api.line.me/v2/bot/message/push', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({
      to: TO,
      messages: [
        {
          type: 'text',
          text: `［${u.meta.unit}］${last}枚で基本がわかります。横にスワイプしてね👉\n※ ${last}枚目はテスト前用の暗記カード`,
        },
        {
          type: 'flex',
          altText: `${u.meta.unit}（${last}枚・横スワイプ）`,
          contents: { type: 'carousel', contents: bubbles },
          // 行動ボタンはバブルの中に置かない（置くと全バブルの下に空白が出る）。
          // Quick Reply なら高さを食わず、読み終えたあとも画面下に残る。
          quickReply: {
            items: [
              {
                type: 'action',
                action: {
                  type: 'postback',
                  label: '✏️ 1問といてみる',
                  data: 'type=extra_question&src=material_carousel',
                  displayText: '1問解く',
                },
              },
            ],
          },
        },
      ],
    }),
  });

  if (!res.ok) {
    console.error(`送信失敗 ${u.path}`, res.status, await res.text());
    continue;
  }
  console.log(`送信しました → ${TO}：${u.meta.unit}（画像${bubbles.length}枚 / push 1通）\n`);
}
