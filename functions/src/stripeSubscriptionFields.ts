/**
 * Stripe Subscription オブジェクトから、`users/{uid}` に書き戻す2項目
 * （`currentPeriodEnd` / `cancelAtPeriodEnd`）を取り出す純粋関数。
 *
 * 2026-09-08 追加。理由: `stripeWebhook.ts` が次回請求日を**トップレベルの
 * `current_period_end`** から読んでいたが、現行 API（2025-04-30.basil 以降・
 * 本アカウントの配信は `2026-04-22.dahlia`）ではこのフィールドは存在せず
 * `items.data[].current_period_end` に移動している。結果として値が常に
 * undefined になり、`premiumUntil` / `currentPeriodEnd` が**一度も書かれず**、
 * `isPremiumActive` が「premiumUntil 無し＝無期限」と解釈して解約後も
 * プレミアムのままになっていた。
 *
 * 抽出そのものは `stripeInvoiceFields.getSubscriptionPeriodEnd`（新旧両形対応）
 * に集約し、ここは「0 → undefined（＝書き込みをスキップ）」の変換と
 * `cancel_at_period_end` の型ガードだけを担う。
 *
 * 参照: docs/operations/stripe-premium-480-setup.md §7.2
 */

import { getSubscriptionPeriodEnd } from './stripeInvoiceFields';

export interface SubscriptionPeriodFields {
  /** 次回請求日（unix 秒）。取れなければ undefined＝Firestore へ書かない。 */
  currentPeriodEnd?: number;
  /** 解約予約フラグ。boolean 以外は undefined＝Firestore へ書かない。 */
  cancelAtPeriodEnd?: boolean;
}

/**
 * Subscription オブジェクト（webhook の `data.object` でも retrieve 結果でも可）を
 * `markPaid` の入力へ変換する。値が取れないときは **undefined** を返し、
 * 呼び出し側が「書かない」を選べるようにする（従来の挙動を保つ）。
 */
export function extractSubscriptionPeriodFields(
  subscription: unknown
): SubscriptionPeriodFields {
  if (
    subscription === null ||
    typeof subscription !== 'object' ||
    Array.isArray(subscription)
  ) {
    return {};
  }
  const record = subscription as Record<string, unknown>;
  const periodEnd = getSubscriptionPeriodEnd(record);
  const cancelAtPeriodEnd = record.cancel_at_period_end;
  return {
    currentPeriodEnd: periodEnd > 0 ? periodEnd : undefined,
    cancelAtPeriodEnd:
      typeof cancelAtPeriodEnd === 'boolean' ? cancelAtPeriodEnd : undefined,
  };
}
