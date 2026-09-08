import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();

// ① 正答率が極端に低い問題の「正解キー」を実際に見る
const qs = await db.collection('questions').where('totalAnswered', '>=', 30).get();
const rows = qs.docs.map((d) => {
  const x = d.data();
  const t = x.totalAnswered ?? 0, c = x.totalCorrect ?? 0;
  return { id: d.id, t, c, rate: t ? c / t : 0, x };
}).sort((a, b) => a.rate - b.rate);

console.log('=== 正答率ワースト6の正解キーと解説 ===');
for (const r of rows.slice(0, 6)) {
  const x = r.x;
  console.log(`\n[${(r.rate * 100).toFixed(0)}% ${r.c}/${r.t}] ${x.text}`);
  (x.choices ?? []).forEach((c, i) =>
    console.log(`   ${i === x.correctChoiceId ? '★' : ' '} ${i}: ${c}`));
  console.log(`   解説: ${String(x.explanation ?? '').slice(0, 90)}`);
}

// ② ルビ記法 {漢字|よみ} が本文に生で残っていないか
let ruby = 0; const rubySample = [];
const all = await db.collection('questions').select('text', 'subject').get();
for (const d of all.docs) {
  const t = String(d.data().text ?? '');
  if (/\{[^}|]+\|[^}]+\}/.test(t)) { ruby++; if (rubySample.length < 6) rubySample.push(`[${d.data().subject}] ${t.slice(0, 60)}`); }
}
console.log(`\n=== ルビ記法 {漢字|よみ} が本文に残っている問題: ${ruby}件 / ${all.size}件 ===`);
rubySample.forEach((s) => console.log(`   ${s}`));
