/**
 * 配信ベースの離脱判定（純粋ロジック・副作用なし）。
 *
 * ## なぜ日数ベースをやめたか（2026-08-12）
 *
 * 従来は `status`（最終回答からの日数: active 0〜3 / at-risk 4〜7 / …）で
 * 配信対象を決めていた。これは**配信頻度が変わるたびに破綻する**。
 *
 * - 週1（月曜）配信にすると、月曜に解いても次の月曜は7日後＝at-risk。
 *   `dailyQuiz` は `status=='active'` にしか送らないので、
 *   **自分で「1問解く」を押さない人には2回目が届かない**。
 * - Win-back は「最終回答から4日目」等。週1だと、月曜に解く普通の生徒に
 *   木曜「久しぶり」が飛ぶ。**解いているのに催促される。**
 * - 2026-07 の配信停止では、**こちらが送っていない期間**の日数で
 *   1,906人が濡れ衣の休眠扱いになった。
 *
 * そこで判定を「**配信した問題に連続で答えなかった回数**」へ置き換える。
 * 送った回数で数えるので、週1でも毎日でも意味が変わらない。
 *
 * 設計: .steering/20260812-delivery-based-engagement/
 */

import type { WinbackTouchpoint } from './userDocTypes';

/**
 * オンボ期間中（毎日配信）のしきい値。
 * 毎日配信で3回にすると**3日で切れて**しまい厳しすぎるため寛容にする
 * （ユーザー指示 2026-08-12）。
 */
export const UNANSWERED_LIMIT_ONBOARDING = 5;

/** 卒業後（週1・月曜）のしきい値。3回＝3週間ぶん無視された状態。 */
export const UNANSWERED_LIMIT_REGULAR = 3;

/** このユーザーに適用するしきい値。 */
export function unansweredLimit(isOnboarding: boolean): number {
  return isOnboarding ? UNANSWERED_LIMIT_ONBOARDING : UNANSWERED_LIMIT_REGULAR;
}

/**
 * いま自動配信してよいか。
 *
 * ⚠️ `count` が `undefined`（フィールド未定義）は **0 とみなして配信する**。
 * 「値が無いから送らない」に倒すと、新規ユーザーが**無言で配信対象から消える**
 * という気づきにくい事故になる（`blocked != true` の範囲クエリで既に踏んだ罠と同型）。
 */
export function shouldDeliverNow(
  count: number | undefined | null,
  isOnboarding: boolean
): boolean {
  const c = typeof count === 'number' && Number.isFinite(count) ? count : 0;
  return c < unansweredLimit(isOnboarding);
}

/**
 * 今回の配信でしきい値に到達したか（＝ここで自動配信を止める）。
 * `nextCount` は「この配信を数えたあと」の値。
 */
export function reachesStop(nextCount: number, isOnboarding: boolean): boolean {
  return nextCount >= unansweredLimit(isOnboarding);
}

/**
 * Win-back のスケジュール（**配信を止めた日からの経過日数**）。
 *
 * 起点を「最終回答日」から「配信を止めた日」へ変えたので、
 * 解き続けている人には構造的に飛ばない。
 *
 * タッチポイントは5→3へ減らした（`day5` / `day10` の追撃は廃止・枠節約）。
 * 文言バンク（`winbackVariations.ts`）は既存のものをそのまま使う。
 */
export const WINBACK_AFTER_STOP: ReadonlyArray<{
  days: number;
  touchpoint: WinbackTouchpoint;
}> = [
  { days: 1, touchpoint: 'day3' },
  { days: 5, touchpoint: 'day7' },
  { days: 12, touchpoint: 'day14' },
];

/** 配信停止から `days` 日目に送るべき Win-back。該当しなければ null。 */
export function touchpointForDaysSinceStop(
  days: number
): WinbackTouchpoint | null {
  return WINBACK_AFTER_STOP.find((s) => s.days === days)?.touchpoint ?? null;
}

/** Win-back の対象として見る最大日数（これより古い停止は静観）。 */
export const WINBACK_LOOKBACK_DAYS = 90;
