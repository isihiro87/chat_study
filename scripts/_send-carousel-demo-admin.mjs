/**
 * 教材画像を「1通にまとめて横スワイプで見せる」配信（管理人だけへ push）。
 *
 * ## ⚠️ 教材画像は **必ず Flex カルーセル**で送る（2026-08-10 決定）
 * **画像メッセージ（type: image）は使わない。** LINE 標準のビューアが開き、
 * 保存ボタンが1タップで押せてしまうため。Flex の画像なら標準ビューアを経由しない。
 * hero に外部URLの action も付けない（Storage の恒久URLを踏ませない）。
 *
 * その代わり**拡大できない**ので、**1枚に情報を詰めない**。
 * 拡大したくなる密度になったら、それは1枚に詰めすぎているサイン＝**枚数を分ける**。
 *
 * スクリーンショットは防げないと割り切っている。それでも画像メッセージを避けるのは、
 * 原本PNGがそのまま保存・再配布されるのと、スクショが撮られるのとでは差があるため。
 *
 * LINE の **Flex Message の carousel** を使う。バブルを横に並べ、指でスワイプできる。
 * **配信枠の消費は1通**（画像の枚数ぶんではない）。枠がひっ迫している状況では、
 * 「1通で複数枚届ける」こと自体に価値がある。
 *
 * 画像は HTTPS の公開URLが必要なので、Firebase Storage に上げてから URL を作る
 * （`_send-flex-video-admin.mjs` と同じダウンロードトークン方式）。
 *
 *   node scripts/_send-carousel-demo-admin.mjs             # 全セット
 *   node scripts/_send-carousel-demo-admin.mjs muromachi   # 1セットだけ
 *   node scripts/_send-carousel-demo-admin.mjs U…         # 宛先を変える
 */
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';

const PROJECT = 'chatstudy-63477';
const BUCKET = 'chatstudy-63477-tsudumon';

const args = process.argv.slice(2);
const TO = args.find((a) => a.startsWith('U')) ?? 'U429b1d951fc7236c9e8e85e5ca96b910';
const only = args.find((a) => !a.startsWith('U'));

for (const line of readFileSync('functions/.env', 'utf8').split(/\r?\n/)) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const eq = t.indexOf('=');
  if (eq < 0) continue;
  const k = t.slice(0, eq).trim();
  let v = t.slice(eq + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    v = v.slice(1, -1);
  }
  if (!(k in process.env)) process.env[k] = v;
}
const TOKEN = process.env.LINE_MESSAGING_CHANNEL_ACCESS_TOKEN;
if (!TOKEN) {
  console.error('チャネルトークンが見つかりません');
  process.exit(1);
}

if (getApps().length === 0) {
  initializeApp({ credential: applicationDefault(), projectId: PROJECT });
}
const bucket = getStorage().bucket(BUCKET);

/** ローカルPNGを上げて、公開URL（ダウンロードトークン付き）を返す。 */
async function upload(localPath, destPath) {
  const token = randomUUID();
  await bucket.upload(localPath, {
    destination: destPath,
    metadata: {
      contentType: 'image/png',
      metadata: { firebaseStorageDownloadTokens: token },
    },
  });
  return `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(destPath)}?alt=media&token=${token}`;
}

/**
 * 1単元＝**説明4枚＋暗記1枚の計5枚で1セット**（2026-08-10 決定）。
 *
 * ⚠️ 暗記は**別セットにしない**。説明を読み終えた流れのまま5枚目で覚える材料を渡すほうが、
 *    「読んだ → 覚える」が一続きになる。別便にすると、暗記だけ届いても文脈が無い。
 * ⚠️ 5枚を通して**登場するキャラクターは1人だけ**（`briefs/_CAST.md` の最重要ルール）。
 *    横スワイプで連続して見るので、枚ごとに人が変わると中身に集中できない。
 */
const SETS = [
  {
    key: 'muromachi',
    intro:
      '［室町時代の民衆］5枚で基本がわかります。横にスワイプしてね👉\n※ 5枚目はテスト前用の暗記カード',
    altText: '室町時代の民衆（5枚・横スワイプ）',
    slides: [
      { file: 'muromachi-1.png', title: '① 村が自分たちで決めた', note: '惣・寄合・おきて・入会地' },
      { file: 'muromachi-2.png', title: '② 借金を帳消しにしろ', note: '土倉・酒屋・馬借 → 徳政令' },
      { file: 'muromachi-3.png', title: '③ 2つの土一揆をわける', note: '1428 正長 ／ 1441 嘉吉' },
      { file: 'muromachi-4.png', title: '④ 町でも自治が始まった', note: '堺・博多・京都' },
      { file: 'muromachi-5.png', title: '⑤ まずはこの2つから', note: 'テスト前は、まずここから見返そう' },
    ],
  },
  {
    key: 'civil',
    intro:
      '［市民革命］4枚で基本がわかります。横にスワイプしてね👉\n※ 画像4枚で push は「1通」だけ',
    altText: '市民革命（4枚・横スワイプ）',
    slides: [
      { file: 'civil-explain-1.png', title: '① なぜ王の時代が終わったのか', note: '答えは「税」。3つに共通する幹' },
      { file: 'civil-explain-2.png', title: '② イギリス', note: '天秤で王と議会。手に入れたのは 議会' },
      { file: 'civil-explain-3.png', title: '③ アメリカ', note: '空っぽの議席。手に入れたのは 独立' },
      { file: 'civil-explain-4.png', title: '④ フランス＋まとめ', note: '平民だけが課税。手に入れたのは 平等' },
    ],
  },
];

/**
 * 1枚ぶんのバブル。
 *
 * ⚠️ **「1問といてみる」は最後のカードにだけ置く**（2026-08-10 修正）。
 * 全カードに同じボタンを並べると、まだ読み終わっていないのに問題へ誘導することになり、
 * カード同士の区別もつかなくなる。最後まで見た人にだけ次の行動を出す。
 *
 * ⚠️ **隣にカードがあることを見た目で分かるようにする**。
 *   - バブルを `kilo`（細め）にして、次のカードが画面の端にのぞくようにする
 *   - 「1 / 5」のようなページ表示を入れる
 *   - 最後以外のカードには「→ スワイプでつぎへ」を出す
 */
function buildBubble(url, slide, index, total) {
  const isLast = index === total - 1;
  return {
    type: 'bubble',
    // 画像を大きく見せたいので mega。「隣に続きがある」ことは
    // ページ表示（1/5）と「→ スワイプでつぎへ」で伝える（幅を犠牲にしない）。
    size: 'mega',
    hero: {
      type: 'image',
      url,
      size: 'full',
      // 生成画像は 1040×1300（4:5）。比率を合わせると切れずに収まる。
      aspectRatio: '1040:1300',
      aspectMode: 'fit',
      backgroundColor: '#FAF9F7',
      // ⚠️ **hero に action を付けない**（2026-08-10 の判断）。
      //    拡大のために Storage の URL を直接開かせると、
      //    「恒久URLが漏れる」「バケット構造が見える」「LINEを離れて戻るのが面倒」の
      //    3つを抱えるわりに、得られるのは画像1枚の表示だけで割に合わなかった。
      //    そもそも拡大が要るのは1枚に詰めすぎているからで、**枚数を分ける**ほうが素直。
    },
    body: {
      type: 'box',
      layout: 'vertical',
      spacing: 'xs',
      paddingAll: '12px',
      contents: [
        {
          type: 'text',
          text: `${index + 1} / ${total}`,
          size: 'xs',
          color: '#F59E0B',
          weight: 'bold',
        },
        {
          type: 'text',
          text: slide.title,
          weight: 'bold',
          size: 'md',
          color: '#111827',
          wrap: true,
        },
        { type: 'text', text: slide.note, size: 'sm', color: '#6B7280', wrap: true },
      ],
    },
    footer: {
      type: 'box',
      layout: 'vertical',
      paddingAll: '10px',
      contents: [
        isLast
          ? {
              type: 'button',
              style: 'primary',
              color: '#F59E0B',
              height: 'sm',
              action: {
                type: 'postback',
                label: '✏️ 1問といてみる',
                data: 'type=extra_question&src=carousel_demo',
                displayText: '1問解く',
              },
            }
          : {
              type: 'text',
              text: '→ スワイプでつぎへ',
              size: 'xs',
              color: '#9CA3AF',
              align: 'end',
            },
      ],
    },
  };
}

for (const set of SETS) {
  if (only && set.key !== only) continue;

  const bubbles = [];
  for (const slide of set.slides) {
    const url = await upload(`docs/samples/${slide.file}`, `line-samples/carousel/${slide.file}`);
    console.log(`アップロード: ${slide.file}`);
    bubbles.push(buildBubble(url, slide, bubbles.length, set.slides.length));
  }

  const res = await fetch('https://api.line.me/v2/bot/message/push', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({
      to: TO,
      messages: [
        { type: 'text', text: set.intro },
        { type: 'flex', altText: set.altText, contents: { type: 'carousel', contents: bubbles } },
      ],
    }),
  });

  if (!res.ok) {
    console.error(`送信失敗 ${set.key}`, res.status, await res.text());
    continue;
  }
  console.log(`送信しました → ${TO}：${set.key}（画像${bubbles.length}枚 / push 1通）\n`);
}
