/**
 * 回答後カード「つづけて学ぼう」3ボタンの利用状況。
 *  🃏この分野を暗記/📝クイズ → LIFF起動 liff_units_open (src=post_answer)
 *  ✏️もう一問解く          → extra_question_tap (src=post_answer)
 *  🤖AIに質問する          → ai_intro_tap (src=post_answer)  ※2026-08-06 追加
 * ⚠️ premiumFunnelEvents は (eventType, occurredAt) の複合indexが無いので
 *    orderBy せず、eventType 単独クエリ＋メモリ集計にする。
 */
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();
const ev = db.collection('premiumFunnelEvents');
const jst = (d) => new Date(d.getTime() + 9 * 3600000).toISOString().slice(0, 10);

const TYPES = [
  ['liff_units_open', '🃏 この分野を暗記/クイズ'],
  ['extra_question_tap', '✏️ もう一問解く'],
  ['ai_intro_tap', '🤖 AIに質問する'],
];

const result = {};
for (const [type, label] of TYPES) {
  const total = (await ev.where('eventType', '==', type).count().get()).data().count;
  const snap = await ev.where('eventType', '==', type).limit(8000).get();
  const bySrc = {}, byDate = {}, uu = new Set(), uuPost = new Set();
  let min = null, max = null;
  for (const d of snap.docs) {
    const x = d.data();
    const src = x.context?.src ?? '(なし)';
    bySrc[src] = (bySrc[src] ?? 0) + 1;
    uu.add(x.uid);
    const t = x.occurredAt?.toDate?.();
    if (src === 'post_answer') {
      uuPost.add(x.uid);
      if (t) {
        const k = jst(t);
        byDate[k] = (byDate[k] ?? 0) + 1;
        if (!min || t < min) min = t;
        if (!max || t > max) max = t;
      }
    }
  }
  result[type] = { label, total, fetched: snap.size, bySrc, byDate, uu: uu.size, uuPost: uuPost.size, min, max };
  console.log(`\n=== ${label}  (${type}) ===`);
  console.log(`  総件数: ${total}（取得 ${snap.size}）  ユニーク: ${uu.size}人`);
  console.log(`  src内訳: ${JSON.stringify(bySrc)}`);
  console.log(`  post_answer のユニーク: ${uuPost.size}人`);
  if (min) console.log(`  post_answer 期間: ${jst(min)} 〜 ${jst(max)}`);
  const days = Object.keys(byDate).sort().slice(-8);
  if (days.length) console.log(`  直近の日別: ${days.map((d) => `${d.slice(5)}:${byDate[d]}`).join(' ')}`);
}

// 分母: カードが出た回数 ≒ 4択の回答数（workbook 経由を除く）
console.log('\n=== 分母（回答数）===');
for (const [label, from, to] of [
  ['8/06-8/10（AIボタン追加後）', '2026-08-06', '2026-08-11'],
  ['7/28-8/10（直近2週間）', '2026-07-28', '2026-08-11'],
]) {
  const c = (await db.collection('answers')
    .where('answeredAt', '>=', Timestamp.fromDate(new Date(`${from}T00:00:00+09:00`)))
    .where('answeredAt', '<', Timestamp.fromDate(new Date(`${to}T00:00:00+09:00`)))
    .count().get()).data().count;
  console.log(`  ${label}: ${c} 回答`);
}
