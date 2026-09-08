/** 単元ごとの正答率を全ユーザーの stats.byTopic から集計（つまずき単元の特定）。 */
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { writeFileSync } from 'node:fs';
if (getApps().length === 0) {
  initializeApp({
    credential: applicationDefault(),
    projectId: 'chatstudy-63477',
  });
}
const db = getFirestore();
const agg = new Map<
  string,
  { total: number; correct: number; users: number }
>();
let cursor: FirebaseFirestore.QueryDocumentSnapshot | null = null;
let scanned = 0;
while (true) {
  let q = db.collection('users').orderBy('__name__').limit(500);
  if (cursor) q = q.startAfter(cursor);
  const snap = await q.get();
  if (snap.empty) break;
  for (const d of snap.docs) {
    scanned++;
    const byTopic = d.data().stats?.byTopic;
    if (!byTopic || typeof byTopic !== 'object') continue;
    for (const [topic, v] of Object.entries(
      byTopic as Record<string, { total?: number; correct?: number }>
    )) {
      const t = typeof v?.total === 'number' ? v.total : 0;
      const c = typeof v?.correct === 'number' ? v.correct : 0;
      if (t <= 0 || c < 0 || c > t) continue;
      const cur = agg.get(topic) ?? { total: 0, correct: 0, users: 0 };
      cur.total += t;
      cur.correct += c;
      cur.users += 1;
      agg.set(topic, cur);
    }
  }
  cursor = snap.docs[snap.docs.length - 1];
  if (snap.size < 500) break;
}
const rows = [...agg.entries()]
  .map(([topic, v]) => ({
    topic,
    出題: v.total,
    正答率: v.correct / v.total,
    人数: v.users,
  }))
  .sort((a, b) => a.正答率 - b.正答率);

console.log(`走査 ${scanned} 人 / 単元 ${agg.size}\n`);
console.log('■ 正答率が低い＝みんながつまずく単元 TOP15（出題100問以上）');
rows
  .filter((r) => r.出題 >= 100)
  .slice(0, 15)
  .forEach((r, i) =>
    console.log(
      `${String(i + 1).padStart(2)}. ${(r.正答率 * 100).toFixed(1)}%  ${r.topic}（${r.出題}問 / ${r.人数}人）`
    )
  );

// ⚠️ **全単元ぶんをファイルへ落とす。**
// 以前は「出題100問以上」だけを表示して保存しなかったため、閾値を変えたくなるたびに
// 4,150人の全走査をやり直すことになった（CLAUDE.md の read 規律違反）。
// 出題が少ない単元も、件数つきで残しておけば「参考値」として使い分けられる。
const out = [
  '# 単元別 正答率（全単元・生データ）',
  '',
  `取得: \`npx tsx scripts/_topic-accuracy.ts\`（users を全走査 約${scanned} read）`,
  '**再取得不要。** 閾値を変えたいときはこの表を読み直す。',
  '',
  `- 走査 **${scanned}人** / 単元 **${agg.size}**`,
  '- ⚠️ 出題数が少ない行は**偶然のブレが大きい**。教材づくりの優先度に使うなら 30問以上を目安に。',
  '',
  '| 正答率 | 単元 | 出題 | 人数 |',
  '|---|---|---|---|',
  ...rows.map(
    (r) =>
      `| ${(r.正答率 * 100).toFixed(1)}% | ${r.topic} | ${r.出題} | ${r.人数} |`
  ),
  '',
].join('\n');
const path = 'docs/operations/log-snapshots/2026-08-11-topic-accuracy-all.md';
writeFileSync(path, out, 'utf8');
console.log(`\n全 ${rows.length} 単元を ${path} へ保存しました`);
