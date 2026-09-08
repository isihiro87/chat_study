/**
 * 本番の「🖼 イラストで流れを確認」が返すのと**まったく同じメッセージ**を、管理人へ push して確かめる。
 *
 *   npx tsx scripts/_send-material-preview-admin.ts 武士の成長
 *   npx tsx scripts/_send-material-preview-admin.ts 武士の成長 平安京と新しい仏教 --remaining=1
 *
 * ⚠️ 見た目の確認は**必ずこれで行う**こと。手書きの JSON で確かめると、
 *    本番のビルダーを直したときに確認したものと配信されるものがずれる。
 * 本番は reply（配信枠ゼロ）だが、ここは手動確認なので push を使う（管理人1人ぶん）。
 */
import { readFileSync } from 'node:fs';
import type { MaterialSet } from '../functions/src/generated/material-carousel-index.generated';

// ⚠️ `functions/src` は CommonJS 向けにコンパイルされる設定なので、
//    ルート（"type": "module"）の scripts から**名前つき import はできない**
//    （名前空間に `default` しか出てこない）。動的 import ＋ interop で受け取る。
const interop = async <T>(p: Promise<unknown>): Promise<T> => {
  const m = (await p) as Record<string, unknown> & { default?: unknown };
  return ((m.default as T | undefined) ?? (m as unknown as T)) as T;
};

const { MATERIAL_SETS } = await interop<{
  MATERIAL_SETS: Record<string, MaterialSet>;
}>(import('../functions/src/generated/material-carousel-index.generated.ts'));

const { buildMaterialMessages } = await interop<{
  buildMaterialMessages: (o: {
    set: MaterialSet;
    remaining: number | null;
  }) => unknown[];
}>(import('../functions/src/materialCarouselCore.ts'));

const args = process.argv.slice(2);
const TO =
  args.find((a) => /^U[0-9a-f]{32}$/.test(a)) ??
  'U429b1d951fc7236c9e8e85e5ca96b910';
const remainingArg = args.find((a) => a.startsWith('--remaining='));
const remaining = remainingArg ? Number(remainingArg.slice(12)) : 1;
const units = args.filter(
  (a) => !a.startsWith('--') && !/^U[0-9a-f]{32}$/.test(a)
);

if (units.length === 0) {
  console.error(
    '使い方: npx tsx scripts/_send-material-preview-admin.ts <単元名> [<単元名>…]'
  );
  console.error(`索引にある単元: ${Object.keys(MATERIAL_SETS).length}`);
  process.exit(2);
}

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
  console.error('チャネルトークンが見つかりません（functions/.env）');
  process.exit(1);
}

for (const unit of units) {
  const set = MATERIAL_SETS[unit];
  if (!set) {
    console.error(`索引にありません: ${unit}`);
    continue;
  }
  const messages = buildMaterialMessages({
    set,
    remaining: Number.isFinite(remaining) ? remaining : null,
  });

  const res = await fetch('https://api.line.me/v2/bot/message/push', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify({ to: TO, messages }),
  });
  if (!res.ok) {
    console.error(`送信失敗 ${unit}`, res.status, await res.text());
    continue;
  }
  console.log(
    `送信しました → ${TO}：${set.unit}（${set.images.length}枚 / push 1通）`
  );
}
