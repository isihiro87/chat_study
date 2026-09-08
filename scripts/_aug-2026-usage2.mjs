/** 2026年8月 補足: 配信通数/AIコスト（単一doc）＋ answers サンプリング（教科/経路/正答率）＋日別。 */
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
const PROJECT_ID = "chatstudy-63477";
const AUG_START = Date.UTC(2026, 6, 31, 15, 0, 0);
const SEP_START = Date.UTC(2026, 7, 31, 15, 0, 0);
const DAY = 86400000;
const ts = (ms) => Timestamp.fromMillis(ms);
initializeApp({ credential: applicationDefault(), projectId: PROJECT_ID });
const db = getFirestore();

for (const m of ["2026-06", "2026-07", "2026-08"]) {
  const s = await db.doc(`deliveryStats/${m}`).get();
  console.log(`=== deliveryStats/${m} ===`);
  console.log(JSON.stringify(s.exists ? s.data() : null));
}
const ai = await db.doc("aiCostStats/2026-08").get();
if (ai.exists) {
  const d = ai.data();
  const { byTierDay, ...rest } = d;
  console.log("=== aiCostStats/2026-08 (byTierDay除く) ===");
  console.log(JSON.stringify(rest));
}

// --- サンプリング（10スライス×200 = 2,000 read）---
const SLICES = 10, PER = 200;
const span = SEP_START - AUG_START;
const bySubject = {}, bySource = {}, byGrade = {};
let n = 0, correct = 0;
const uids = new Set();
for (let i = 0; i < SLICES; i++) {
  const from = AUG_START + Math.floor((span * i) / SLICES);
  const snap = await db.collection("answers")
    .where("answeredAt", ">=", ts(from)).where("answeredAt", "<", ts(SEP_START))
    .orderBy("answeredAt", "asc").limit(PER).get();
  for (const d of snap.docs) {
    const v = d.data(); n++;
    if (v.isCorrect === true) correct++;
    bySubject[v.subject ?? "(none)"] = (bySubject[v.subject ?? "(none)"] ?? 0) + 1;
    bySource[v.source ?? "(none)"] = (bySource[v.source ?? "(none)"] ?? 0) + 1;
    if (v.grade != null) byGrade[String(v.grade)] = (byGrade[String(v.grade)] ?? 0) + 1;
    if (typeof v.uid === "string") uids.add(v.uid);
  }
}
console.log(`=== サンプル (n=${n}) ===`);
console.log("正答率:", ((correct / n) * 100).toFixed(1) + "%");
console.log("教科別:", JSON.stringify(bySubject));
console.log("source別:", JSON.stringify(bySource));
console.log("学年別:", JSON.stringify(byGrade));
console.log("ユニークuid:", uids.size);

// --- funnel events ---
console.log("=== premiumFunnelEvents (2026-08) ===");
for (const e of ["extra_question_tap","weak_review_tap","not_learned_tap","sample_question_answered","winback_sent","restart_intent_detected","delivery_paused","delivery_resumed","monthly_report_viewed","tsudumon_activated","ai_chat_message"]) {
  try {
    const c = (await db.collection("premiumFunnelEvents").where("eventType","==",e).where("occurredAt",">=",ts(AUG_START)).where("occurredAt","<",ts(SEP_START)).count().get()).data().count;
    console.log(`  ${e}: ${c}`);
  } catch (err) { console.log(`  ${e}: [skip] ${String(err.message).slice(0,80)}`); }
}

// --- 日別 ---
console.log("date,answers,newUsers");
for (let d = 0; d < 30; d++) {
  const a = AUG_START + d * DAY, b = a + DAY;
  const ans = (await db.collection("answers").where("answeredAt", ">=", ts(a)).where("answeredAt", "<", ts(b)).count().get()).data().count;
  const usr = (await db.collection("users").where("onboardingStartedAt", ">=", ts(a)).where("onboardingStartedAt", "<", ts(b)).count().get()).data().count;
  console.log([new Date(a + 9 * 3600000).toISOString().slice(0, 10), ans, usr].join(","));
}
