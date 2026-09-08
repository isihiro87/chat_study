/** 移行後、Win-back のタッチポイント当日（停止から1/5/12日）に当たる人数を数える。 */
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();
const now = new Date();
const jstDay = (d) => Math.floor((d.getTime() + 9 * 3600000) / 86400000);
const today = jstDay(now);

let cursor = null, scanned = 0;
const hist = {};
for (;;) {
  let q = db.collection('users').orderBy('__name__').limit(500);
  if (cursor) q = q.startAfter(cursor);
  const snap = await q.get();
  if (snap.empty) break;
  scanned += snap.size;
  for (const d of snap.docs) {
    const x = d.data();
    const st = typeof x.status === 'string' ? x.status : 'active';
    if (st !== 'dormant' && st !== 'churned') continue;
    const la = x.lastAnsweredAt?.toDate?.();
    if (!la) continue;
    const days = today - jstDay(la);
    hist[days] = (hist[days] ?? 0) + 1;
  }
  cursor = snap.docs[snap.docs.length - 1];
  if (snap.size < 500) break;
}
console.log(`走査 ${scanned}件`);
console.log('\n停止からの経過日ごとの人数（dormant/churned のみ・0〜16日）');
for (let d = 0; d <= 16; d++) {
  const c = hist[d] ?? 0;
  const tp = d === 1 ? ' ← day3 が飛ぶ' : d === 5 ? ' ← day7 が飛ぶ' : d === 12 ? ' ← day14 が飛ぶ' : '';
  if (c > 0 || tp) console.log(`  ${String(d).padStart(2)}日: ${String(c).padStart(4)}${tp}`);
}
const burst = (hist[1] ?? 0) + (hist[5] ?? 0) + (hist[12] ?? 0);
console.log(`\n移行直後にWin-backが飛ぶ見込み: ${burst}人`);
