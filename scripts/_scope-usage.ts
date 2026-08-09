/** 範囲設定の実際の選ばれ方を見る（連続した「習ったところまで」か／とびとびか）。 */
import { createRequire } from 'node:module';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
const req = createRequire(import.meta.url);
const f = req('../functions/src/lineScopeFlow.ts');

if (getApps().length === 0) {
  initializeApp({
    credential: applicationDefault(),
    projectId: 'chatstudy-63477',
  });
}
const db = getFirestore();

const GRADE: Record<string, number> = { 中1: 1, 中2: 2, 中3: 3 };
let scanned = 0,
  withScope = 0,
  prefix = 0,
  gap = 0,
  allSel = 0,
  run = 0;
const counts: number[] = [];
let cursor: FirebaseFirestore.QueryDocumentSnapshot | null = null;

while (scanned < 4200) {
  let q = db.collection('users').orderBy('__name__').limit(500);
  if (cursor) q = q.startAfter(cursor);
  const snap = await q.get();
  if (snap.empty) break;
  for (const doc of snap.docs) {
    const x = doc.data();
    scanned++;
    const topics = x.testScope?.topics;
    if (!Array.isArray(topics) || topics.length === 0) continue;
    const grade = GRADE[x.grade as string];
    const subject = x.subject as string;
    if (!grade || !subject || !f.supportsEraFlow(subject, grade)) continue;
    withScope++;
    const sel: string[] = f.topicsToSel(subject, grade, topics);
    const metas = f.getEraMetas(subject, grade);
    const order = metas.map((m: { eraId: string }) => m.eraId);
    const idx = sel
      .map((id) => order.indexOf(id))
      .filter((i) => i >= 0)
      .sort((a, b) => a - b);
    counts.push(idx.length);
    if (idx.length === order.length) {
      allSel++;
      continue;
    }
    // 先頭から連続しているか（＝「習ったところまで」）
    const isPrefix = idx.every((v, i) => v === i);
    // 途中から始まる連続区間か（＝「第3章〜第5章」のようなテスト範囲）
    const isRun = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
    if (isPrefix) prefix++;
    else if (isRun) run++;
    else gap++;
  }
  cursor = snap.docs[snap.docs.length - 1];
  if (snap.size < 500) break;
}
const avg = counts.reduce((a, b) => a + b, 0) / (counts.length || 1);
console.log(
  `走査 ${scanned} 人 / 範囲設定あり（時代フロー対応）${withScope} 人`
);
console.log(
  `  先頭からの連続（＝習ったところまで）: ${prefix} (${((prefix / withScope) * 100).toFixed(1)}%)`
);
console.log(
  `  全部選択                            : ${allSel} (${((allSel / withScope) * 100).toFixed(1)}%)`
);
console.log(
  `  途中からの連続区間（第N章〜第M章）  : ${run} (${((run / withScope) * 100).toFixed(1)}%)`
);
console.log(
  `  本当にとびとび                      : ${gap} (${((gap / withScope) * 100).toFixed(1)}%)`
);
console.log(
  `  → 連続区間で表せる合計              : ${(((prefix + run + allSel) / withScope) * 100).toFixed(1)}%`
);
console.log(`  選択単元数の平均                    : ${avg.toFixed(1)}`);
