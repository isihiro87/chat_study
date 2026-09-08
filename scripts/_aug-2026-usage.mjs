/**
 * 2026年8月 公式LINE「チャットでスタディ（一問一答）」月次利用状況スナップショット。
 * count() 集計＋単一 doc 取得のみ（全件スキャンなし）。
 * 実行: node scripts/_aug-2026-usage.mjs
 */
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";

const PROJECT_ID = "chatstudy-63477";
const JUN_START = Date.UTC(2026, 4, 31, 15, 0, 0); // 2026-06-01 00:00 JST
const JUL_START = Date.UTC(2026, 5, 30, 15, 0, 0); // 2026-07-01
const AUG_START = Date.UTC(2026, 6, 31, 15, 0, 0); // 2026-08-01
const SEP_START = Date.UTC(2026, 7, 31, 15, 0, 0); // 2026-09-01
const NOW = Date.now();
const ts = (ms) => Timestamp.fromMillis(ms);

async function main() {
  initializeApp({ credential: applicationDefault(), projectId: PROJECT_ID });
  const db = getFirestore();
  const users = db.collection("users");
  const answers = db.collection("answers");

  const cnt = async (label, q) => {
    try {
      return (await q.count().get()).data().count;
    } catch (e) {
      console.log(`  [skip] ${label}: ${String(e.message).slice(0, 140)}`);
      return null;
    }
  };

  const out = {};
  out.generatedAt = new Date(NOW + 9 * 3600000).toISOString().replace("Z", " JST");

  for (const m of ["2026-06", "2026-07", "2026-08"]) {
    const snap = await db.doc(`deliveryStats/${m}`).get();
    out[`delivery_${m}`] = snap.exists ? snap.data() : null;
    const ai = await db.doc(`aiCostStats/${m}`).get();
    out[`ai_${m}`] = ai.exists ? ai.data() : null;
  }

  out.totalUsers = await cnt("total", users);
  out.blocked = await cnt("blockedTotal", users.where("blocked", "==", true));
  out.newAug = await cnt("newAug", users.where("onboardingStartedAt", ">=", ts(AUG_START)).where("onboardingStartedAt", "<", ts(SEP_START)));
  out.newJul = await cnt("newJul", users.where("onboardingStartedAt", ">=", ts(JUL_START)).where("onboardingStartedAt", "<", ts(AUG_START)));
  out.blockedAug = await cnt("blockedAug", users.where("blockedAt", ">=", ts(AUG_START)).where("blockedAt", "<", ts(SEP_START)));
  out.blockedJul = await cnt("blockedJul", users.where("blockedAt", ">=", ts(JUL_START)).where("blockedAt", "<", ts(AUG_START)));

  out.lastAnsAug = await cnt("lastAnsweredInAug", users.where("lastAnsweredAt", ">=", ts(AUG_START)).where("lastAnsweredAt", "<", ts(SEP_START)));
  out.lastAns7d = await cnt("lastAnswered7d", users.where("lastAnsweredAt", ">=", ts(NOW - 7 * 86400000)));
  out.lastAns30d = await cnt("lastAnswered30d", users.where("lastAnsweredAt", ">=", ts(NOW - 30 * 86400000)));

  out.status = {};
  for (const s of ["active", "at-risk", "dormant", "churned"]) {
    out.status[s] = await cnt(`status:${s}`, users.where("status", "==", s));
  }

  // 配信ベース離脱判定（2026-08-12 導入）
  out.deliveryStopped = await cnt("deliveryStoppedAt exists", users.where("deliveryStoppedAt", "!=", null));
  out.unanswered = {};
  for (const n of [0, 1, 2, 3, 4, 5]) {
    out.unanswered[n] = await cnt(`unansweredDeliveries==${n}`, users.where("unansweredDeliveries", "==", n));
  }
  out.deliveryPaused = await cnt("deliveryPaused", users.where("deliveryPaused", "==", true));

  out.ansAug = await cnt("answersAug", answers.where("answeredAt", ">=", ts(AUG_START)).where("answeredAt", "<", ts(SEP_START)));
  out.ansJul = await cnt("answersJul", answers.where("answeredAt", ">=", ts(JUL_START)).where("answeredAt", "<", ts(AUG_START)));
  out.ansJun = await cnt("answersJun", answers.where("answeredAt", ">=", ts(JUN_START)).where("answeredAt", "<", ts(JUL_START)));
  out.ansTotal = await cnt("answersTotal", answers);
  out.ansAugCorrect = await cnt("answersAugCorrect", answers.where("isCorrect", "==", true).where("answeredAt", ">=", ts(AUG_START)).where("answeredAt", "<", ts(SEP_START)));

  out.bySubject = {};
  for (const s of ["history", "geography", "science", "english", "math"]) {
    out.bySubject[s] = await cnt(`subject:${s}`, answers.where("subject", "==", s).where("answeredAt", ">=", ts(AUG_START)).where("answeredAt", "<", ts(SEP_START)));
  }
  out.bySource = {};
  for (const s of ["extra", "daily", "weak_review", "restart", "onboarding", "workbook", "sample"]) {
    out.bySource[s] = await cnt(`source:${s}`, answers.where("source", "==", s).where("answeredAt", ">=", ts(AUG_START)).where("answeredAt", "<", ts(SEP_START)));
  }

  out.weekly = [];
  const bounds = [
    ["08/01-07", AUG_START, AUG_START + 7 * 86400000],
    ["08/08-14", AUG_START + 7 * 86400000, AUG_START + 14 * 86400000],
    ["08/15-21", AUG_START + 14 * 86400000, AUG_START + 21 * 86400000],
    ["08/22-28", AUG_START + 21 * 86400000, AUG_START + 28 * 86400000],
    ["08/29-", AUG_START + 28 * 86400000, SEP_START],
  ];
  for (const [label, a, b] of bounds) {
    out.weekly.push([label, await cnt(`week:${label}`, answers.where("answeredAt", ">=", ts(a)).where("answeredAt", "<", ts(b)))]);
  }

  // 機能利用
  out.scopeSet = await cnt("testScope set", users.where("testScope.lastSource", "!=", null));
  out.onboardComplete = await cnt("onboarding complete", users.where("onboardingState", "==", "complete"));
  out.aiUsedAug = await cnt("aiChat last used in Aug", users.where("aiChat.dateJST", ">=", "2026-08-01").where("aiChat.dateJST", "<", "2026-09-01"));
  out.aiUsedEver = await cnt("aiChat ever", users.where("aiChat.dateJST", ">=", "2000-01-01"));
  out.tsudumonActive = await cnt("tsudumon active", users.where("tsudumon.active", "==", true));

  console.log(JSON.stringify(out, null, 2));
}

main().catch((e) => { console.error(e); process.exit(1); });
