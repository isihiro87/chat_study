/**
 * 3ボタンを同一期間で正確に比較する。
 * eventType+occurredAt の複合indexが無いので、occurredAt の範囲クエリ（単一フィールド）で
 * 取り切ってから eventType をメモリで振り分ける。
 */
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();
const ev = db.collection('premiumFunnelEvents');
const T = (s) => Timestamp.fromDate(new Date(`${s}T00:00:00+09:00`));
const jstDate = (d) => new Date(d.getTime() + 9 * 3600000).toISOString().slice(0, 10);

const FROM = '2026-08-06', TO = '2026-08-11'; // AIボタン追加後
const n = await ev.where('occurredAt', '>=', T(FROM)).where('occurredAt', '<', T(TO)).count().get();
console.log(`期間 ${FROM}〜${TO} のイベント総数: ${n.data().count}（これだけ read します）`);

const snap = await ev.where('occurredAt', '>=', T(FROM)).where('occurredAt', '<', T(TO)).get();
const WANT = {
  liff_units_open: '🃏 この分野を暗記/クイズ',
  extra_question_tap: '✏️ もう一問解く',
  ai_intro_tap: '🤖 AIに質問する',
};
const agg = {};
for (const k of Object.keys(WANT)) agg[k] = { all: 0, post: 0, uu: new Set(), byDate: {} };
for (const d of snap.docs) {
  const x = d.data();
  const a = agg[x.eventType];
  if (!a) continue;
  a.all++;
  if ((x.context?.src ?? '') !== 'post_answer') continue;
  a.post++;
  a.uu.add(x.uid);
  const t = x.occurredAt?.toDate?.();
  if (t) { const k = jstDate(t); a.byDate[k] = (a.byDate[k] ?? 0) + 1; }
}

const answers = (await db.collection('answers')
  .where('answeredAt', '>=', T(FROM)).where('answeredAt', '<', T(TO)).count().get()).data().count;
console.log(`同期間の回答数（カードが出た回数の上限）: ${answers}\n`);

for (const [k, label] of Object.entries(WANT)) {
  const a = agg[k];
  const ctr = answers ? ((a.post / answers) * 100).toFixed(1) : '-';
  console.log(`${label}`);
  console.log(`  post_answer からのタップ: ${a.post} 回 / ユニーク ${a.uu.size}人 / CTR ${ctr}%`);
  console.log(`  （全src合計 ${a.all} 回）`);
  const days = Object.keys(a.byDate).sort();
  console.log(`  日別: ${days.map((d) => `${d.slice(5)}:${a.byDate[d]}`).join('  ')}\n`);
}
