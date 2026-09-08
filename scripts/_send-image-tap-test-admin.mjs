/**
 * 「画像をタップして拡大できるか」「保存されにくくできるか」の実機テスト（管理人へ）。
 *
 * LINE クライアントの挙動は仕様書だけでは確定できないので、3パターンを送って
 * 実際の端末で確かめる。確認したいのは各パターンで
 *   ① タップで拡大できるか
 *   ② 保存ボタンが出るか（＝かんたんに保存できてしまうか）
 *   ③ 長押しで「転送」できてしまうか
 *
 *   node scripts/_send-image-tap-test-admin.mjs
 */
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';

const PROJECT = 'chatstudy-63477';
const BUCKET = 'chatstudy-63477-tsudumon';
const TO = process.argv[2] || 'U429b1d951fc7236c9e8e85e5ca96b910';
const IMG = 'docs/samples/civil-summary.png';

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
if (!TOKEN) { console.error('チャネルトークンが見つかりません'); process.exit(1); }

if (getApps().length === 0) initializeApp({ credential: applicationDefault(), projectId: PROJECT });
const bucket = getStorage().bucket(BUCKET);

/** 恒久URL（ダウンロードトークン方式）。 */
async function uploadWithToken(dest) {
  const token = randomUUID();
  await bucket.upload(IMG, {
    destination: dest,
    metadata: { contentType: 'image/png', metadata: { firebaseStorageDownloadTokens: token } },
  });
  return `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(dest)}?alt=media&token=${token}`;
}

/**
 * 期限つき署名URL。URLが外に漏れても時間で切れる。
 * 恒久トークンURLは一度知られると誰でも見られるので、有料コンテンツはこちらが望ましい。
 */
async function signedUrl(dest, days = 7) {
  const [url] = await bucket.file(dest).getSignedUrl({
    action: 'read',
    expires: Date.now() + days * 24 * 60 * 60 * 1000,
  });
  return url;
}

const dest = 'line-samples/tap-test/civil-summary.png';
const permanent = await uploadWithToken(dest);
console.log('恒久URL :', permanent.slice(0, 90) + '…');

// 期限つき署名URLは**サービスアカウント**が要る（ADC のユーザー認証では署名できない）。
// 本番で使うなら鍵を用意する。ここでは取れなければトークンURLで代用してテストを続ける。
let signed = permanent;
try {
  signed = await signedUrl(dest, 7);
  console.log('署名URL :', signed.slice(0, 90) + '…');
} catch (error) {
  console.warn('署名URLは作れませんでした（サービスアカウントが必要）:', error.name);
  console.warn('→ C は恒久URLで代用します。挙動（タップ→ブラウザ）の確認はできます。');
}

// ⚠️ LINE の push は **1回に5メッセージまで**。ラベルは説明文にまとめる。
const messages = [
  {
    type: 'text',
    // テンプレートリテラルで実際の改行を書く（\n のエスケープを挟まない）。
    text: `［実機テスト］同じ画像を3つの送り方で送ります。
この下から順に A → B → C です。

A：画像メッセージ（type: image）
B：Flexの画像（タップ動作なし）
C：Flexの画像（タップでブラウザ表示）

それぞれ確かめてください👇
① タップで拡大できるか
② 保存ボタンが出るか
③ 長押しで転送できるか`,
  },

  // A: 画像メッセージ。LINE標準のビューアが開く想定（保存ボタンが出るはず）。
  { type: 'image', originalContentUrl: permanent, previewImageUrl: permanent },

  // B: Flex の hero（action なし）。タップしても何も起きない想定。
  {
    type: 'flex',
    altText: 'B：Flex画像（action なし）',
    contents: {
      type: 'bubble',
      size: 'mega',
      hero: {
        type: 'image', url: permanent, size: 'full',
        aspectRatio: '1040:1560', aspectMode: 'fit', backgroundColor: '#FAF9F7',
      },
      body: {
        type: 'box', layout: 'vertical', paddingAll: '10px',
        contents: [{ type: 'text', text: 'B：タップ動作なし', size: 'xs', color: '#9CA3AF' }],
      },
    },
  },

  // C: Flex の hero に uri アクション。ブラウザで開いて拡大させる想定。
  {
    type: 'flex',
    altText: 'C：Flex画像（タップでブラウザ）',
    contents: {
      type: 'bubble',
      size: 'mega',
      hero: {
        type: 'image', url: permanent, size: 'full',
        aspectRatio: '1040:1560', aspectMode: 'fit', backgroundColor: '#FAF9F7',
        action: { type: 'uri', label: '拡大して見る', uri: signed },
      },
      body: {
        type: 'box', layout: 'vertical', paddingAll: '10px',
        contents: [{ type: 'text', text: 'C：タップ→ブラウザで拡大', size: 'xs', color: '#9CA3AF' }],
      },
    },
  },
];

const res = await fetch('https://api.line.me/v2/bot/message/push', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
  body: JSON.stringify({ to: TO, messages }),
});
if (!res.ok) { console.error('送信失敗', res.status, await res.text()); process.exit(1); }
console.log(`\n送信しました → ${TO}（3パターン）`);
