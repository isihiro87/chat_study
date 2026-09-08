/**
 * 配信を止めた期間の定義（**唯一の正本**）。
 *
 * ## なぜ独立したモジュールなのか
 * この情報は2箇所から要る:
 *   - `pushSuspension.ts` … いま push を止めるべきか
 *   - `userStatus.ts` … 止まっていた期間を差し引いた「実質の最終回答日」
 * ところが `pushSuspension` は `userStatus.daysBetweenJst` を使うので、
 * `userStatus` から `pushSuspension` を import すると**循環参照**になる。
 * そこで **何も import しないこのモジュール**に定義を置き、両者から参照する。
 *
 * ## なぜ「止めた期間」を status の判定から差し引くのか
 * 配信が止まっている間、生徒には**解く機会そのものが無い**。それを無回答として
 * 数えると、離れていない人まで dormant / churned に落ちる。
 * 2026-07 の停止では **64.5%（2,395人）が配信対象外**になり、朝6時・7時設定の
 * 約7割に「今日の1問」が届かなくなった（`docs/operations/log-snapshots/
 * 2026-08-03-post-suspension-status-collapse.md`）。
 *
 * ## ⚠️ 次に配信を止めるときは、必ずここに1行足す
 * 2026-08-08 まで、この救済は 2026-07 の期間が `userStatus.ts` に**直接
 * 書き込まれた一度きりの対応**だった。そのため次に月末の枠切れで止めると、
 * 同じ崩壊がそのまま再発する状態だった。ここに足せば
 * status 判定・「おかえり」フローの両方に自動で効く。
 */

export interface SuspensionWindow {
  /** 何の停止か（ログ・ドキュメント用の短い説明） */
  label: string;
  /** 停止の開始（JST） */
  start: Date;
  /** 停止の終了＝配信が戻る時刻（JST） */
  end: Date;
  /**
   * 判定の起点を繰り上げる先。**配信再開のおしらせを送った日**にする。
   * ここを基準に「再開後に解いたかどうか」で自然に status が動く。
   */
  baseline: Date;
  /**
   * 救済の対象にする「停止前の現役」の幅（日）。
   * 停止開始の N 日前までに回答があった人だけを救う
   * （何ヶ月も放置している人まで active に戻さないため）。
   */
  activeWindowDays: number;
}

/**
 * 配信を止めた期間の一覧（古い順）。
 *
 * 上限を停止**終了**にしているのは、**停止中に自分から「1問解く」で解いていた人**を
 * 取りこぼさないため。上限を停止開始にすると「7/1に解いた人は救われるのに
 * 7/27に解いた人は救われない」という逆転が起きる（2026-08-03 実測 211人が該当）。
 */
export const PUSH_SUSPENSION_WINDOWS: readonly SuspensionWindow[] = [
  {
    label: '2026-07 配信枠ひっ迫',
    start: new Date('2026-07-26T00:00:00+09:00'),
    end: new Date('2026-08-01T00:00:00+09:00'),
    // 配信再開のおしらせを送った日。週2（月・木）なので 8/3・8/6 の2回受けられる。
    baseline: new Date('2026-08-03T00:00:00+09:00'),
    activeWindowDays: 30,
  },
  {
    /**
     * 2026-08 の枠切れ（ユーザー指示 2026-08-17「登録後3日分の push 以外は完全に
     * ストップして」）。
     *
     * 実績: 8/17 時点で **28,459 / 30,000通**（内訳 dailyQuiz 15,742 /
     * tsudumonIntroNudge 3,289 / augNotice 3,281 / winback 3,198）。
     * このままだと月末 約51,900通＝**約22,000通の超過（~¥3/通で約¥66,000）**。
     * 8/11 に週1（月）へ絞ったが、それ以前の消費で今月ぶんはすでに使い切っている。
     *
     * 例外は `NEW_USER_PUSH_DAYS`（登録3日以内）だけ。最初の数日で
     * 「毎日届く体験」が無いと、そのまま離脱してしまうため。
     *
     * ⚠️ **end は月初（枠がリセットされる時刻）。** 9/1 を過ぎると自動的に
     * 通常配信へ戻る。**9月も止めたいなら end と baseline を延ばすこと。**
     */
    label: '2026-08 配信枠ひっ迫（登録3日以内のみ配信）',
    start: new Date('2026-08-17T00:00:00+09:00'),
    end: new Date('2026-09-01T00:00:00+09:00'),
    // 再開後の最初の週1配信日。9/1 は火曜で、週1配信は月曜だけなので 9/7。
    // ここを起点に「再開後に解いたか」で status が自然に動く。
    baseline: new Date('2026-09-07T00:00:00+09:00'),
    /**
     * ⚠️ **7月の 30 日ではなく 7 日**。
     *
     * 救済の目的は「**こちらが配信しなかったせいで**無回答になった人を守る」こと。
     * 8/1 に配信が戻ってから 8/17 に止めるまでの16日間は解く機会があったので、
     * その間に離れていった人は**自分の意思で離れている**＝救済の対象ではない。
     *
     * 起点を伸ばすと、7月の停止で一度救済したのに戻ってこなかった人まで
     * active に戻ってしまう。それは離脱者を蘇らせるだけでなく、
     * **9月の再開時にその人たちへ配信して枠を食う**（枠を守るための停止なのに逆効果）。
     *
     * 7 日なら起点は 8/10 で、週1配信（月曜）の直近1回ぶん＝
     * 「止めた時点で現役だった人」だけを救える
     * （8/10 より前が最終回答なら、8/17 の時点ですでに dormant 相当）。
     * 7月の期間（〜8/1）とも重ならないので、どちらが適用されるか一意に決まる。
     */
    activeWindowDays: 7,
  },
];

/** いずれかの停止期間に含まれるか。 */
export function isWithinSuspension(now: Date): boolean {
  const t = now.getTime();
  return PUSH_SUSPENSION_WINDOWS.some(
    (w) => t >= w.start.getTime() && t < w.end.getTime()
  );
}

/**
 * この最終回答日時に適用すべき救済（該当する中でいちばん新しい baseline）を返す。
 * 該当しなければ null。
 *
 * 対象は「停止開始の `activeWindowDays` 日前 〜 停止終了」に回答がある人。
 */
export function findSuspensionGrace(
  lastAnsweredAt: Date
): SuspensionWindow | null {
  const t = lastAnsweredAt.getTime();
  let found: SuspensionWindow | null = null;
  for (const w of PUSH_SUSPENSION_WINDOWS) {
    const from = w.start.getTime() - w.activeWindowDays * 24 * 60 * 60 * 1000;
    if (t >= from && t < w.end.getTime()) {
      // 複数該当したら**いちばん新しい baseline** を採る。
      if (!found || w.baseline.getTime() > found.baseline.getTime()) {
        found = w;
      }
    }
  }
  return found;
}

/** 現在（または直近）の停止期間。後方互換の定数を組み立てるために使う。 */
export const CURRENT_SUSPENSION_WINDOW =
  PUSH_SUSPENSION_WINDOWS[PUSH_SUSPENSION_WINDOWS.length - 1];
