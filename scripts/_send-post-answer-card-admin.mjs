/**
 * 回答後の「つづけて学ぼう」カードを、**本番と同じ組み立て**で管理人へ送る（実機確認用）。
 *
 * 見た目の判断は実機でしかできない（Flex の枠線・区切り線・ボタンの高さは
 * シミュレータと差が出る）。デザインを変えたら必ず一度これで見る。
 *
 * 2パターン送る:
 *   1. イラストがある単元（主ボタン = イラストで流れを確認・ボタン4つ）
 *   2. イラストが無い単元（主ボタン = もう一問解く・ボタン3つ）
 *
 * 使い方（先に `cd functions && npm run build`）:
 *   node scripts/_send-post-answer-card-admin.mjs
 *   node scripts/_send-post-answer-card-admin.mjs U<別のuserId>
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

/** 既定の宛先＝管理人。 */
const DEFAULT_TO = 'U429b1d951fc7236c9e8e85e5ca96b910';
const TO = process.argv[2] || DEFAULT_TO;

// functions/.env からチャネルトークンを読む（他の admin スクリプトと同じ手順）。
for (const line of readFileSync('functions/.env', 'utf8').split(/\r?\n/)) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const eq = t.indexOf('=');
  if (eq < 0) continue;
  const k = t.slice(0, eq).trim();
  let v = t.slice(eq + 1).trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1);
  }
  if (!(k in process.env)) process.env[k] = v;
}

const TOKEN = process.env.LINE_MESSAGING_CHANNEL_ACCESS_TOKEN;
if (!TOKEN) {
  console.error('LINE_MESSAGING_CHANNEL_ACCESS_TOKEN が見つかりません');
  process.exit(1);
}

// ビルド済み lib からビルダーを借りる（本番と同じコードで組む）。
const requireCjs = createRequire(import.meta.url);
const { buildPostAnswerNextStepFlexMessage } = requireCjs(
  '../functions/lib/lineWebhook.js'
);
const { MATERIAL_SETS } = requireCjs(
  '../functions/lib/generated/material-carousel-index.generated.js'
);

const withMaterial = Object.keys(MATERIAL_SETS)[0];
if (!withMaterial) {
  console.error('MATERIAL_SETS が空です（先に npm run build / 索引の再生成を）');
  process.exit(1);
}

const cases = [
  { label: `イラストあり（${withMaterial}）`, topicName: withMaterial },
  { label: 'イラストなし', topicName: 'イラストがまだ無い単元' },
];

const messages = cases.map((c) =>
  buildPostAnswerNextStepFlexMessage({ topicName: c.topicName })
);

const res = await fetch('https://api.line.me/v2/bot/message/push', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
  body: JSON.stringify({ to: TO, messages }),
});

if (!res.ok) {
  console.error('送信失敗', res.status, await res.text());
  process.exit(1);
}
console.log(`送信しました → ${TO}`);
cases.forEach((c) => console.log(`  - ${c.label}`));
