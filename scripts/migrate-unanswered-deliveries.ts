/**
 * 配信ベースの離脱判定へ移行する一度きりのスクリプト（2026-08-12）。
 *
 * `dailyQuiz` の対象判定を `status=='active'` から
 * `unansweredDeliveries`（配信して答えなかった連続回数）へ置き換えたので、
 * 既存ユーザーに初期値を入れる。
 *
 * | 現在の status      | unansweredDeliveries | deliveryStoppedAt        |
 * |--------------------|---------------------:|--------------------------|
 * | active / at-risk   | 0（配信を続ける）    | 付けない                 |
 * | dormant / churned  | 3（＝停止扱い）      | **その人の lastAnsweredAt** |
 *
 * ⚠️ **dormant/churned に `deliveryStoppedAt = 今` を入れてはいけない。**
 * Win-back は停止からの経過日（1/5/12日）で送るため、翌日に千数百人へ
 * 一斉送信が走る。過去の日付（最終回答日）を入れることで
 * 「とっくにタッチポイントを過ぎた人」となり静観される。
 *
 * at-risk を 0 にするのは、週1化でルールが変わった直後だから
 * （新ルールでの3回を改めて与える）。
 *
 * 使い方:
 *   gcloud auth application-default login
 *   npx tsx scripts/migrate-unanswered-deliveries.ts            # dry-run
 *   npx tsx scripts/migrate-unanswered-deliveries.ts --apply
 */
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

const PROJECT = 'chatstudy-63477';
const APPLY = process.argv.includes('--apply');
const PAGE_SIZE = 500;
/** 卒業後のしきい値（deliveryEngagement.UNANSWERED_LIMIT_REGULAR と同値）。 */
const STOP_COUNT = 3;

async function main(): Promise<void> {
  if (getApps().length === 0) {
    initializeApp({ credential: applicationDefault(), projectId: PROJECT });
  }
  const db = getFirestore();
  const now = new Date();

  console.log(
    `\n=== 配信ベース離脱判定への移行 ${APPLY ? '【書き込み】' : '(DRY RUN)'} ===`
  );

  const plan: Array<{ id: string; patch: Record<string, unknown> }> = [];
  const tally = { keep: 0, stop: 0, alreadySet: 0, noStopDate: 0 };
  let scanned = 0;
  let cursor: FirebaseFirestore.QueryDocumentSnapshot | null = null;

  for (;;) {
    let q = db
      .collection('users')
      .orderBy('__name__')
      .limit(PAGE_SIZE) as FirebaseFirestore.Query;
    if (cursor) q = q.startAfter(cursor);
    const snap = await q.get();
    if (snap.empty) break;
    scanned += snap.size;

    for (const doc of snap.docs) {
      const x = doc.data() as Record<string, unknown>;
      // 既に新方式のフィールドが入っている人は触らない（再実行しても安全）。
      if (typeof x.unansweredDeliveries === 'number') {
        tally.alreadySet++;
        continue;
      }
      const status = typeof x.status === 'string' ? x.status : 'active';
      const stopped = status === 'dormant' || status === 'churned';

      if (!stopped) {
        tally.keep++;
        plan.push({ id: doc.id, patch: { unansweredDeliveries: 0 } });
        continue;
      }

      // 停止扱い。起点は「最後に解いた日」＝実質的に離れた日。
      const la = x.lastAnsweredAt as { toDate?: () => Date } | undefined;
      const stoppedAt =
        la && typeof la.toDate === 'function' ? la.toDate() : null;
      if (!stoppedAt) {
        // 一度も解いていない休眠。Win-back の起点が作れないので配信だけ止める
        // （deliveryStoppedAt を入れないので Win-back の対象にもならない）。
        tally.noStopDate++;
        plan.push({ id: doc.id, patch: { unansweredDeliveries: STOP_COUNT } });
        continue;
      }
      tally.stop++;
      plan.push({
        id: doc.id,
        patch: {
          unansweredDeliveries: STOP_COUNT,
          deliveryStoppedAt: Timestamp.fromDate(stoppedAt),
        },
      });
    }

    cursor = snap.docs[snap.docs.length - 1];
    if (snap.size < PAGE_SIZE) break;
  }

  console.log(`走査: ${scanned}件（read=${scanned}）`);
  console.log(`  配信を続ける（active/at-risk → 0）      : ${tally.keep}`);
  console.log(
    `  停止扱い（dormant/churned → ${STOP_COUNT}）       : ${tally.stop}`
  );
  console.log(
    `  停止だが起点なし（未回答の休眠）        : ${tally.noStopDate}`
  );
  console.log(
    `  既に新方式（スキップ）                  : ${tally.alreadySet}`
  );
  console.log(`  書き込み対象: ${plan.length}件`);

  // 事故検知: 停止起点が「今日から12日以内」の人が多いと、翌日以降に
  // Win-back が一斉送信されてしまう。想定外なので必ず気づけるようにする。
  const soon = plan.filter((p) => {
    const ts = p.patch.deliveryStoppedAt as Timestamp | undefined;
    if (!ts) return false;
    const days = (now.getTime() - ts.toDate().getTime()) / 86400000;
    return days <= 12;
  }).length;
  console.log(
    `  うち停止から12日以内（Win-back が飛びうる）: ${soon}件` +
      (soon > 50 ? '  ⚠️ 多すぎないか確認すること' : '')
  );

  if (!APPLY) {
    console.log('\n▶ DRY RUN。--apply で書き込みます。');
    return;
  }

  let written = 0;
  for (let i = 0; i < plan.length; i += 400) {
    const chunk = plan.slice(i, i + 400);
    const batch = db.batch();
    for (const p of chunk) {
      batch.set(db.doc(`users/${p.id}`), p.patch, { merge: true });
    }
    await batch.commit();
    written += chunk.length;
    console.log(`  書き込み ${written}/${plan.length}`);
  }
  console.log(`\n✅ 完了: ${written}件`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
