/** 8月の一問一答 使用状況スナップショット。count集計＋単一フィールド範囲のみ（激安）。 */
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
initializeApp({ credential: applicationDefault(), projectId: 'chatstudy-63477' });
const db = getFirestore();
const n = async (q) => (await q.count().get()).data().count;
const T = (s) => Timestamp.fromDate(new Date(`${s}+09:00`));
const users = db.collection('users'), answers = db.collection('answers');

console.log('=== 登録者と status（現在）===');
console.log(`  登録者総数: ${await n(users)}`);
for (const s of ['active', 'at-risk', 'dormant', 'churned']) {
  console.log(`  ${s.padEnd(8)}: ${await n(users.where('status', '==', s))}`);
}

console.log('\n=== 回答数（日別・JST）===');
let total = 0;
for (let d = 1; d <= 11; d++) {
  const from = `2026-08-${String(d).padStart(2, '0')}T00:00:00`;
  const to = `2026-08-${String(d + 1).padStart(2, '0')}T00:00:00`;
  const c = await n(answers.where('answeredAt', '>=', T(from)).where('answeredAt', '<', T(to)));
  total += c;
  const wd = ['日','月','火','水','木','金','土'][new Date(`2026-08-${String(d).padStart(2,'0')}T00:00:00+09:00`).getUTCDay()];
  console.log(`  8/${String(d).padStart(2)}(${wd}) ${String(c).padStart(5)}`);
}
console.log(`  8月合計: ${total}`);

console.log('\n=== 回答したユニークユーザー（users.lastAnsweredAt ベース）===');
for (const [label, from] of [
  ['8月に1回でも回答', '2026-08-01T00:00:00'],
  ['直近3日（8/9以降）', '2026-08-09T00:00:00'],
  ['直近24時間（8/10以降）', '2026-08-10T00:00:00'],
]) console.log(`  ${label}: ${await n(users.where('lastAnsweredAt', '>=', T(from)))}人`);

console.log('\n=== 8/3の休眠復旧はどうなったか ===');
// 救済対象は lastAnsweredAt が [6/26, 8/1) だった人（1,906件をactiveへ）。
// いまも同じ範囲に留まる＝復旧後も一度も解いていない人。
const notReturned = await n(users
  .where('lastAnsweredAt', '>=', T('2026-06-26T00:00:00'))
  .where('lastAnsweredAt', '<', T('2026-08-01T00:00:00')));
console.log(`  復旧対象: 1,906人`);
console.log(`  うち復旧後も未回答: ${notReturned}人`);
console.log(`  → 戻ってきた: 約${1906 - notReturned}人（${Math.round(((1906 - notReturned) / 1906) * 100)}%）`);

console.log('\n=== 配信枠（deliveryStats/2026-08）===');
const ds = (await db.doc('deliveryStats/2026-08').get()).data();
console.log(`  合計 ${ds.totalPushCount} / 30,000（${((ds.totalPushCount / 30000) * 100).toFixed(1)}%）`);
const by = Object.entries(ds.pushCountByType).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
by.forEach(([k, v]) => console.log(`    ${k.padEnd(20)} ${v}`));
