/**
 * ショートドラマ案内（2026-12-20 17:30）の反応を見る（読み取りのみ）。
 * AIチャットを当日使った人（aiChat.dateJST 等価・最大600件）と、送信後のブロックだけを読む。
 * 実行: npx tsx scripts/_drama-notice-reactions.ts [YYYY-MM-DD]
 */
import { readFileSync } from 'node:fs';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
initializeApp({
  credential: applicationDefault(),
  projectId: 'chatstudy-63477',
});
const db = getFirestore();
const st = JSON.parse(
  readFileSync('out/line-announce/youtube-drama-202612-4types.json', 'utf8')
);
const type = new Map<string, string>();
for (const [k, ids] of Object.entries(st.ids as Record<string, string[]>))
  ids.forEach((i) => type.set(`line:${i}`, k));
const t0 = Date.parse(st.sent['A-0']);
const day =
  process.argv[2] ?? new Date(Date.now() + 324e5).toISOString().slice(0, 10);
async function main() {
  const s = await db
    .collection('users')
    .where('aiChat.dateJST', '==', day)
    .limit(600)
    .get();
  console.log(
    new Date(Date.now() + 324e5).toISOString().slice(11, 19),
    '当日AI利用',
    s.size
  );
  const hit = s.docs.filter((d) => type.has(d.id));
  console.log('うち案内を受けた人', hit.length);
  for (const d of hit) {
    const c = d.data().aiChat;
    const keys = Object.keys(c)
      .filter((k) => k !== 'history')
      .map(
        (k) =>
          `${k}=${c[k]?.toDate ? c[k].toDate().toISOString() : JSON.stringify(c[k])}`
      )
      .join(' ');
    console.log(
      `\n[${type.get(d.id)} ${d.data().grade}] ${keys.slice(0, 200)}`
    );
    for (const h of (c.history ?? []).slice(-8))
      console.log('  ', JSON.stringify(h).slice(0, 330));
  }
  const b = await db
    .collection('users')
    .where('blockedAt', '>=', Timestamp.fromMillis(t0))
    .limit(500)
    .get();
  const n: Record<string, number> = {};
  b.docs.forEach((d) => {
    const k = type.get(d.id) ?? '案内なし';
    n[k] = (n[k] ?? 0) + 1;
  });
  console.log('\n送信後のブロック', b.size, n);
  const p = await db
    .collection('users')
    .where('deliveryPausedAt', '>=', Timestamp.fromMillis(t0))
    .limit(200)
    .get();
  console.log(
    '送信後の配信おやすみ',
    p.docs.filter((d) => type.has(d.id)).length
  );
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
