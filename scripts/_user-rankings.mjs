/**
 * ユーザーの各種ランキング（連続正解・連続学習・累計・正答率・AI利用）。
 *
 * `users` を1回だけ全走査する（約5,100 read）。CLAUDE.md の read 規律のとおり
 * **必要なフィールドだけ `select()` で引き**、集計はメモリ内で完結させる。
 * 結果は docs/operations/log-snapshots/ に保存すること（再取得しないため）。
 *
 * 実行:
 *   node scripts/_user-rankings.mjs            # 上位10件ずつ
 *   node scripts/_user-rankings.mjs --top 20
 *
 * ⚠️ 出力に LINE の表示名は出さない（uid の先頭だけ）。運用で本人を特定したいときは
 *    uid で users を引く。
 */
import admin from 'firebase-admin';

admin.initializeApp({ projectId: 'chatstudy-63477' });
const db = admin.firestore();

const TOP = Number(process.argv[process.argv.indexOf('--top') + 1]) || 10;

/** uid を短く（`line:U0402cb63...`）。 */
const shortUid = (uid) => uid.replace(/^line:/, '').slice(0, 10);

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

function rank(rows, key, { min = 0, label, unit = '', extra } = {}) {
  const list = rows
    .filter((r) => num(r[key]) > min)
    .sort((a, b) => num(b[key]) - num(a[key]))
    .slice(0, TOP);
  console.log(`\n### ${label}`);
  if (!list.length) {
    console.log('  該当なし');
    return;
  }
  list.forEach((r, i) => {
    const medal = ['🥇', '🥈', '🥉'][i] ?? `${String(i + 1).padStart(2)}.`;
    console.log(
      `  ${medal} ${String(num(r[key])).padStart(5)}${unit}  ${shortUid(r.uid)}` +
        (extra ? `  ${extra(r)}` : '')
    );
  });
}

/** 分位点（0〜1）。 */
function q(sorted, p) {
  if (!sorted.length) return 0;
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))];
}

(async () => {
  const snap = await db
    .collection('users')
    .select('stats', 'aiChat', 'grade', 'subject', 'status', 'materialView')
    .get();

  console.log(`# ユーザーランキング（users ${snap.size}件を走査）`);

  const rows = snap.docs.map((d) => {
    const v = d.data();
    const s = v.stats ?? {};
    const total = num(s.totalAnswered);
    const correct = num(s.totalCorrect);
    return {
      uid: d.id,
      grade: v.grade ?? '—',
      subject: v.subject ?? '—',
      status: v.status ?? '—',
      correctStreak: num(s.correctStreak),
      streakCurrent: num(s.streak?.current),
      streakLongest: num(s.streak?.longest),
      totalAnswered: total,
      totalCorrect: correct,
      accuracy: total > 0 ? Math.round((correct / total) * 1000) / 10 : 0,
      aiTotal: num(v.aiChat?.totalCount),
    };
  });

  const withAnswers = rows.filter((r) => r.totalAnswered > 0);
  console.log(
    `1問以上解いた人: ${withAnswers.length} / ${rows.length}` +
      `（${((withAnswers.length / rows.length) * 100).toFixed(1)}%）`
  );

  rank(rows, 'correctStreak', {
    label: '✅ いま連続正解が続いている人（現在の連続正解数）',
    unit: '問',
    extra: (r) => `累計${r.totalAnswered}問・正答率${r.accuracy}%`,
  });

  rank(rows, 'streakCurrent', {
    label: '🔥 いま連続学習が続いている人（現在の連続日数）',
    unit: '日',
    extra: (r) => `最長${r.streakLongest}日・累計${r.totalAnswered}問`,
  });

  rank(rows, 'streakLongest', {
    label: '🏆 連続学習日数の最長記録（歴代）',
    unit: '日',
    extra: (r) => `いま${r.streakCurrent}日・累計${r.totalAnswered}問`,
  });

  rank(rows, 'totalAnswered', {
    label: '📚 累計回答数',
    unit: '問',
    extra: (r) => `正答率${r.accuracy}%・最長${r.streakLongest}日`,
  });

  // 正答率は母数が小さいと 100% が並ぶので下限を置く。
  const MIN_FOR_ACCURACY = 100;
  const acc = rows
    .filter((r) => r.totalAnswered >= MIN_FOR_ACCURACY)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, TOP);
  console.log(`\n### 🎯 正答率（${MIN_FOR_ACCURACY}問以上を解いた人のみ）`);
  acc.forEach((r, i) => {
    const medal = ['🥇', '🥈', '🥉'][i] ?? `${String(i + 1).padStart(2)}.`;
    console.log(
      `  ${medal} ${String(r.accuracy).padStart(5)}%  ${shortUid(r.uid)}  ` +
        `${r.totalCorrect}/${r.totalAnswered}問`
    );
  });

  rank(rows, 'aiTotal', {
    label: '💬 AIチャットの利用回数（通算・2026-08-06〜の積算）',
    unit: '回',
    extra: (r) => `累計${r.totalAnswered}問`,
  });

  // 分布（ランキングだけだと「上位が特殊」なのか「全体が高い」のか分からない）
  console.log('\n### 📊 分布（1問以上解いた人のなか）');
  const sortedAnswered = withAnswers
    .map((r) => r.totalAnswered)
    .sort((a, b) => a - b);
  const sortedLongest = withAnswers
    .map((r) => r.streakLongest)
    .sort((a, b) => a - b);
  console.log(
    `  累計回答数    中央値 ${q(sortedAnswered, 0.5)} / 上位25% ${q(sortedAnswered, 0.75)} / 上位10% ${q(sortedAnswered, 0.9)} / 上位1% ${q(sortedAnswered, 0.99)}`
  );
  console.log(
    `  最長連続日数  中央値 ${q(sortedLongest, 0.5)} / 上位25% ${q(sortedLongest, 0.75)} / 上位10% ${q(sortedLongest, 0.9)} / 上位1% ${q(sortedLongest, 0.99)}`
  );
  const streakDist = {};
  withAnswers.forEach((r) => {
    const k =
      r.streakLongest >= 30
        ? '30日以上'
        : r.streakLongest >= 14
          ? '14〜29日'
          : r.streakLongest >= 7
            ? '7〜13日'
            : r.streakLongest >= 3
              ? '3〜6日'
              : '1〜2日';
    streakDist[k] = (streakDist[k] ?? 0) + 1;
  });
  console.log('  最長連続日数の分布:');
  ['30日以上', '14〜29日', '7〜13日', '3〜6日', '1〜2日'].forEach((k) => {
    const n = streakDist[k] ?? 0;
    console.log(
      `    ${k.padEnd(9)} ${String(n).padStart(5)}人 （${((n / withAnswers.length) * 100).toFixed(1)}%）`
    );
  });

  // いま連続が生きている人（＝表彰・声かけの候補）
  const alive = rows.filter((r) => r.streakCurrent >= 3).length;
  const aliveCorrect = rows.filter((r) => r.correctStreak >= 5).length;
  console.log(
    `\n  いま3日以上連続学習中: ${alive}人 ／ いま5問以上連続正解中: ${aliveCorrect}人`
  );

  process.exit(0);
})().catch((e) => {
  console.error('ERR', e.stack);
  process.exit(1);
});
