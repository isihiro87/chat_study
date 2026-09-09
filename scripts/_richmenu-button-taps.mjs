import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();
const ev = db.collection('premiumFunnelEvents');
const T = (s) => Timestamp.fromDate(new Date(`${s}T00:00:00+09:00`));
const FROM = '2026-08-26', TO = '2026-09-09';
const n = await ev.where('occurredAt', '>=', T(FROM)).where('occurredAt', '<', T(TO)).count().get();
console.log(`期間 ${FROM}〜${TO} イベント総数: ${n.data().count}`);
const snap = await ev.where('occurredAt', '>=', T(FROM)).where('occurredAt', '<', T(TO)).select('eventType','uid','context').get();
const WANT = new Set(['extra_question_tap','weak_review_tap','liff_units_open','ai_intro_tap','richmenu_premium_info_tap','not_learned_tap','delivery_paused','delivery_resumed','material_view']);
const agg = {};
const typeTotals = {};
for (const d of snap.docs) {
  const x = d.data();
  typeTotals[x.eventType] = (typeTotals[x.eventType] ?? 0) + 1;
  if (!WANT.has(x.eventType)) continue;
  const src = x.context?.src ?? x.context?.source ?? '(none)';
  const k = `${x.eventType} | src=${src}`;
  agg[k] ??= { n: 0, uu: new Set() };
  agg[k].n++; agg[k].uu.add(x.uid);
}
console.log('\n[全eventType 件数]');
for (const [k,v] of Object.entries(typeTotals).sort((a,b)=>b[1]-a[1])) console.log(`  ${k}: ${v}`);
console.log('\n[ボタン系 eventType × src]');
for (const [k,v] of Object.entries(agg).sort((a,b)=>b[1].n-a[1].n)) console.log(`  ${k}: ${v.n}回 / UU ${v.uu.size}`);
const answers = (await db.collection('answers').where('answeredAt','>=',T(FROM)).where('answeredAt','<',T(TO)).count().get()).data().count;
console.log(`
同期間 answers: ${answers}`);
const wb = (await db.collection('users').where('richMenuType','==','workbook').count().get()).data().count;
console.log(`users.richMenuType=workbook（タブ式メニューが個別リンクされたまま）: ${wb}人`);
