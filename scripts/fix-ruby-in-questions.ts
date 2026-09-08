/**
 * Firestore `questions` に残ったルビ記法 {漢字|よみ} を「漢字（よみ）」へ直す。
 *
 * 原因: `sync-questions-from-content.ts` の conv() が数学のLaTeXしか変換しておらず、
 * ルビが素通りしていた（同期側は修正済み）。このスクリプトは**既に入ってしまった
 * ドキュメントの修復**用で、該当分だけを書き換える（全件 re-sync より安全・安価）。
 *
 * 使い方:
 *   gcloud auth application-default login
 *   npx tsx scripts/fix-ruby-in-questions.ts            # dry-run
 *   npx tsx scripts/fix-ruby-in-questions.ts --apply
 */
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { rubyToParenthesized, hasRubyMarkup } from '../src/utils/ruby';

const PROJECT = 'chatstudy-63477';
const APPLY = process.argv.includes('--apply');

async function main(): Promise<void> {
  if (getApps().length === 0) {
    initializeApp({ credential: applicationDefault(), projectId: PROJECT });
  }
  const db = getFirestore();
  const snap = await db.collection('questions').get();
  console.log(
    `\n=== ルビ記法の修復 ${APPLY ? '【書き込み】' : '(DRY RUN)'} ===`
  );
  console.log(`questions: ${snap.size}件 read`);

  const targets: Array<{ id: string; patch: Record<string, unknown> }> = [];
  for (const doc of snap.docs) {
    const x = doc.data();
    const patch: Record<string, unknown> = {};

    if (typeof x.text === 'string' && hasRubyMarkup(x.text)) {
      patch.text = rubyToParenthesized(x.text);
    }
    if (typeof x.explanation === 'string' && hasRubyMarkup(x.explanation)) {
      patch.explanation = rubyToParenthesized(x.explanation);
    }
    if (
      Array.isArray(x.choices) &&
      x.choices.some((c: unknown) => typeof c === 'string' && hasRubyMarkup(c))
    ) {
      patch.choices = x.choices.map((c: unknown) =>
        typeof c === 'string' ? rubyToParenthesized(c) : c
      );
    }
    if (Object.keys(patch).length > 0) targets.push({ id: doc.id, patch });
  }

  console.log(`修復対象: ${targets.length}件`);
  const byField = { text: 0, choices: 0, explanation: 0 };
  targets.forEach((t) => {
    if (t.patch.text) byField.text++;
    if (t.patch.choices) byField.choices++;
    if (t.patch.explanation) byField.explanation++;
  });
  console.log(
    `  内訳: 問題文 ${byField.text} / 選択肢 ${byField.choices} / 解説 ${byField.explanation}`
  );
  targets
    .slice(0, 5)
    .forEach((t) =>
      console.log(
        `  例: ${t.id}\n      → ${String(t.patch.text ?? t.patch.explanation ?? '').slice(0, 70)}`
      )
    );

  if (!APPLY) {
    console.log('\n▶ DRY RUN。--apply で書き込みます。');
    return;
  }
  let written = 0;
  for (let i = 0; i < targets.length; i += 400) {
    const chunk = targets.slice(i, i + 400);
    const batch = db.batch();
    for (const t of chunk)
      batch.set(db.doc(`questions/${t.id}`), t.patch, { merge: true });
    await batch.commit();
    written += chunk.length;
    console.log(`  書き込み ${written}/${targets.length}`);
  }
  console.log(`\n✅ 完了: ${written}件を修復しました`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
