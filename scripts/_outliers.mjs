import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();
const n = async (q) => (await q.count().get()).data().count;

console.log('=== 問題の規模 ===');
console.log(`questions 総数: ${await n(db.collection('questions'))}`);
console.log(`  30回以上出題: ${await n(db.collection('questions').where('totalAnswered', '>=', 30))}`);

// 出題回数の多い問題だけ読む（read を絞る）
const qs = await db.collection('questions').where('totalAnswered', '>=', 30).get();
console.log(`  → ${qs.size}件 read\n`);
const rows = qs.docs.map((d) => {
  const x = d.data();
  const t = x.totalAnswered ?? 0, c = x.totalCorrect ?? 0;
  return { id: d.id, t, c, rate: t ? c / t : 0, topic: x.topic, subject: x.subject, text: String(x.text ?? '').slice(0, 44) };
});

console.log('=== 正答率が極端に低い問題（下位10・答えが誤っている疑い）===');
rows.sort((a, b) => a.rate - b.rate).slice(0, 10).forEach((r) =>
  console.log(`  ${(r.rate * 100).toFixed(0).padStart(3)}%  ${String(r.c).padStart(4)}/${String(r.t).padStart(4)}  [${r.subject}] ${r.text}`));

console.log('\n=== 正答率が極端に高い問題（上位5・簡単すぎ）===');
rows.sort((a, b) => b.rate - a.rate).slice(0, 5).forEach((r) =>
  console.log(`  ${(r.rate * 100).toFixed(0).padStart(3)}%  ${String(r.c).padStart(4)}/${String(r.t).padStart(4)}  [${r.subject}] ${r.text}`));

console.log('\n=== 出題回数が多い問題 上位5 ===');
rows.sort((a, b) => b.t - a.t).slice(0, 5).forEach((r) =>
  console.log(`  ${String(r.t).padStart(5)}回 正答${(r.rate * 100).toFixed(0)}%  [${r.subject}] ${r.text}`));

console.log('\n=== 累計回答数の多いユーザー 上位12 ===');
const us = await db.collection('users').orderBy('stats.totalAnswered', 'desc').limit(12).get();
us.docs.forEach((d, i) => {
  const x = d.data();
  const s = x.stats ?? {};
  console.log(`  ${String(i + 1).padStart(2)}. ${String(s.totalAnswered).padStart(5)}問  正答${s.totalCorrect != null && s.totalAnswered ? Math.round((s.totalCorrect / s.totalAnswered) * 100) : '-'}%  連続${s.streak?.current ?? 0}日(最長${s.streak?.longest ?? 0})  ${x.grade ?? '?'}/${x.subject ?? '?'}  status=${x.status}`);
});
