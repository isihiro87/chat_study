/** 8/12 の新規登録スパイクの流入元をサンプルで確認（200 read）。 */
import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
initializeApp({ credential: applicationDefault(), projectId: "chatstudy-63477" });
const db = getFirestore();
const ts = (ms) => Timestamp.fromMillis(ms);
const D = 86400000;
const AUG12 = Date.UTC(2026, 7, 11, 15, 0, 0);
for (const [label, from, to] of [["08-12", AUG12, AUG12 + D], ["08-16", AUG12 + 4 * D, AUG12 + 5 * D]]) {
  const snap = await db.collection("users")
    .where("onboardingStartedAt", ">=", ts(from)).where("onboardingStartedAt", "<", ts(to))
    .select("referrer", "grade", "onboardingState", "lastAnsweredAt").limit(200).get();
  const ref = {}, grade = {}, st = {};
  let answered = 0;
  for (const d of snap.docs) {
    ref[d.get("referrer") ?? "(none)"] = (ref[d.get("referrer") ?? "(none)"] ?? 0) + 1;
    grade[d.get("grade") ?? "(none)"] = (grade[d.get("grade") ?? "(none)"] ?? 0) + 1;
    st[d.get("onboardingState") ?? "(none)"] = (st[d.get("onboardingState") ?? "(none)"] ?? 0) + 1;
    if (d.get("lastAnsweredAt")) answered++;
  }
  console.log(`=== ${label} sample n=${snap.size} ===`);
  console.log(" referrer:", JSON.stringify(ref));
  console.log(" grade:", JSON.stringify(grade));
  console.log(" onboarding:", JSON.stringify(st), "answered:", answered);
}
