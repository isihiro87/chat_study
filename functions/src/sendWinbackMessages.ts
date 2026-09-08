/**
 * Win-back メッセージ送信 cron。
 *
 * 設計（2026-08-12 に**配信ベース**へ置き換え）:
 *   - 毎日 JST 19:00 に発火
 *   - **自動配信を止めたユーザー**（`deliveryStoppedAt` あり）を抽出
 *   - **配信を止めた日からの経過日数（JST 暦日）** が
 *     `deliveryEngagement.WINBACK_AFTER_STOP` に一致する日に送信
 *   - winbackSelector で 90日重複回避ロジックを通してバリエーション選択
 *   - 送信後 winbackHistory / lastWinbackAt 更新、deliveryStats 加算
 *
 * 2026-06 改修（回復ウィンドウ内のタッチ数を増やす）:
 *   - 以前は「今日 statusChangedAt が変わった人」だけに送っていたため、
 *     1 ユーザーが受け取る Win-back は day4 / day8 / day15 の生涯 3 回だけだった。
 *   - 効いている CTA（ワンタップ復帰）を churned 化(15日)の前に厚く当てるため、
 *     回復可能な at-risk(4-7日) と dormant(8-14日) のウィンドウ内に追撃を追加し、
 *     day4 / **day6** / day8 / **day11** / day15 の 5 回に増やした。
 *   - しきい値（status の 3/7/14）は据え置き＝毎日配信の停止タイミングは不変。
 *
 * 注意:
 *   - winbackHistory に既に同日・同 touchpoint の entry があればスキップ（重複防止）
 *   - 「再開」キーワード等で active に戻ったユーザーは status クエリに入らないので対象外
 */

import * as functions from 'firebase-functions/v1';

import { getLineClient } from './lineWebhook';
import { logServerFunnelEvent } from './funnelEvent';
import { recordPushDelivery } from './deliveryStats';
import { selectNextWinbackVariation } from './winbackSelector';
import { isPushSuspended } from './pushSuspension';
import { canPush, notePushSent } from './pushQuota';
import {
  daysBetweenJst,
  getJstDateString,
  shouldSkipCronPush,
} from './userStatus';
import {
  touchpointForDaysSinceStop,
  WINBACK_LOOKBACK_DAYS,
} from './deliveryEngagement';
import type {
  WinbackTouchpoint,
  UserDoc,
  WinbackHistoryEntry,
} from './userDocTypes';

// スケジュールは deliveryEngagement.WINBACK_AFTER_STOP（停止から 1/5/12 日）へ移した。
// day5 / day10 の追撃は廃止（5→3タッチポイント・枠節約）。文言バンクは残置。

interface SendStats {
  totalProcessed: number;
  sent: number;
  skipped: number;
  failed: number;
  blockedSkipped: number;
  byTouchpoint: Record<WinbackTouchpoint, number>;
  priceLockReopened: number;
}

export const sendWinbackMessages = functions
  .region('asia-northeast1')
  .pubsub.schedule('0 19 * * *')
  .timeZone('Asia/Tokyo')
  .onRun(async () => {
    const startedAt = Date.now();
    console.log('[sendWinbackMessages] start');

    const { initializeApp, getApps } = await import('firebase-admin/app');
    const { getFirestore, FieldValue, Timestamp } =
      await import('firebase-admin/firestore');
    if (getApps().length === 0) {
      initializeApp();
    }
    const db = getFirestore();

    let lineClient;
    try {
      lineClient = await getLineClient();
    } catch (error) {
      console.error(
        '[sendWinbackMessages] getLineClient failed; abort:',
        error
      );
      return;
    }

    const stats: SendStats = {
      totalProcessed: 0,
      sent: 0,
      skipped: 0,
      failed: 0,
      blockedSkipped: 0,
      byTouchpoint: { day3: 0, day5: 0, day7: 0, day10: 0, day14: 0 },
      priceLockReopened: 0,
    };

    const now = new Date();
    const todayJst = getJstDateString(now);

    // 2026-07 配信枠ひっ迫による push 一時停止（pushSuspension.ts）。
    // Win-back の対象は「最終回答から4日以上」＝登録3日以内の新規ユーザーは
    // 構造上ここに入らないため、期間中は cron ごと空振りさせる（users の
    // 全 status スキャン read も無駄なので、クエリ前に return する）。
    if (isPushSuspended(now)) {
      console.log(
        '[sendWinbackMessages] skipped: push suspended (2026-07 配信枠ひっ迫)'
      );
      return;
    }

    // 自動配信を止めたユーザーだけを抽出する（2026-08-12 に status ベースから変更）。
    // `deliveryStoppedAt` はフィールドがある人にしかヒットしないが、ここでは
    // **それが正しい**（止まっていない人に Win-back は要らない）。
    // 古すぎる停止（90日超）は全タッチポイントを過ぎているので静観＝read もしない。
    const lookbackFrom = new Date(
      now.getTime() - WINBACK_LOOKBACK_DAYS * 24 * 60 * 60 * 1000
    );
    {
      const snap = await db
        .collection('users')
        .where('deliveryStoppedAt', '>=', lookbackFrom)
        .get();

      for (const doc of snap.docs) {
        stats.totalProcessed++;
        const uid = doc.id;
        const data = doc.data() as UserDoc & Record<string, unknown>;

        // 公式 LINE をブロック中、または配信を一時停止中（deliveryPaused、
        // 設定メニューの「配信をおやすみ」）のユーザーには Win-back を送らない。
        // 自分の意思で止めた人への復帰催促は逆効果（ブロック誘因）になるため。
        if (shouldSkipCronPush(data)) {
          stats.blockedSkipped++;
          continue;
        }

        // **配信を止めた日**からの経過日数（JST 暦日）でスケジュール判定する。
        // 最終回答日ではないので、解き続けている人には構造的に飛ばない。
        const stoppedAtRaw = data.deliveryStoppedAt as
          | { toDate?: () => Date }
          | undefined;
        const stoppedDate =
          stoppedAtRaw && typeof stoppedAtRaw.toDate === 'function'
            ? stoppedAtRaw.toDate()
            : null;
        if (!stoppedDate) {
          stats.skipped++;
          continue;
        }

        const daysSinceStop = daysBetweenJst(stoppedDate, now);

        // 文言バンクが「ひさしぶり」の度合いに使う値。**スケジュール判定には
        // 使わない**（判定は上の daysSinceStop）。最終回答が無ければ停止日で代用する。
        const lastAnsweredAtRaw = data.lastAnsweredAt as
          | { toDate?: () => Date }
          | undefined;
        const lastAnsweredDate =
          lastAnsweredAtRaw && typeof lastAnsweredAtRaw.toDate === 'function'
            ? lastAnsweredAtRaw.toDate()
            : stoppedDate;
        const daysSinceLastAnswer = daysBetweenJst(lastAnsweredDate, now);

        // 所定の日（停止から 1 / 5 / 12 日）でなければスキップ。
        const touchpoint = touchpointForDaysSinceStop(daysSinceStop);
        if (!touchpoint) {
          stats.skipped++;
          continue;
        }

        const lineUserId =
          typeof data.lineUserId === 'string'
            ? data.lineUserId
            : uid.startsWith('line:')
              ? uid.slice('line:'.length)
              : '';
        if (!lineUserId) {
          console.warn(
            `[sendWinbackMessages] lineUserId 不在のため skip uid=${uid}`
          );
          stats.skipped++;
          continue;
        }

        // 既に今日この touchpoint の Win-back を送っていればスキップ
        const historyForTp =
          ((data.winbackHistory as Record<string, unknown> | undefined)?.[
            touchpoint
          ] as WinbackHistoryEntry[] | undefined) ?? [];
        const sentToday = historyForTp.some((h) => {
          const entryDate =
            h.sentAt && typeof h.sentAt.toDate === 'function'
              ? h.sentAt.toDate()
              : null;
          return entryDate && getJstDateString(entryDate) === todayJst;
        });
        if (sentToday) {
          stats.skipped++;
          continue;
        }

        // 履歴を Date 配列に変換して selector に渡す
        const historyLite = historyForTp.map((h) => ({
          variationId: h.variationId,
          sentAt: h.sentAt.toDate(),
        }));

        const variation = selectNextWinbackVariation({
          touchpoint,
          history: historyLite,
          now,
        });

        const weakCount = ((data.stats as Record<string, unknown> | undefined)
          ?.weakCount ?? 0) as number;

        // 2026-06: ニックネーム廃止に伴い名前呼びかけは行わない（nickname を渡さない）。
        const bodyText = variation.body({
          daysSinceLastAnswer,
          weakReviewCount: weakCount,
        });

        // 2026-06: トライアル/プレミアム導線停止に伴い、Day7 の ¥680 価格ロック
        // 再オープン案内は送らない（priceLock 関連の append / 書き込みを撤去）。
        const priceLockReopenedThisRun = false;

        // ⚠️ **月間 push 上限（30,000通）の関門**（ユーザー指示 2026-08-17）。
        //    Win-back は「戻ってきてほしい」ための push なので、
        //    枠を超えてまで送る理由はない。上限に達したらこの run は打ち切る。
        if (!(await canPush())) {
          console.warn(
            `[sendWinbackMessages] 月間 push 上限に達したので中断 sent=${stats.sent}`
          );
          break;
        }

        try {
          await lineClient.pushMessage({
            to: lineUserId,
            // 実復帰の主経路は「キーワード入力」ではなく「直接もう一度解く」こと
            // （計測で確認済み）。摩擦を下げるためワンタップ CTA を付ける。
            // タップ → postback type=restart → handleRestartIntent（おかえり + 1問）。
            // 明示タップなので復帰キーワードの誤爆防止ゲート（8日）は通さない。
            messages: [
              {
                type: 'text',
                text: bodyText,
                quickReply: {
                  items: [
                    {
                      type: 'action',
                      action: {
                        type: 'postback',
                        label: '今日の1問に挑戦',
                        data: 'type=restart&src=winback',
                        displayText: '今日の1問に挑戦',
                      },
                    },
                  ],
                },
              },
            ],
          });
        } catch (error) {
          console.error(
            `[sendWinbackMessages] push failed uid=${uid} tp=${touchpoint}:`,
            error
          );
          stats.failed++;
          continue;
        }

        // 履歴更新
        const newEntry = {
          variationId: variation.id,
          sentAt: Timestamp.fromDate(now),
        };
        const updates: Record<string, unknown> = {
          winbackHistory: {
            [touchpoint]: FieldValue.arrayUnion(newEntry),
          },
          lastWinbackAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        };

        try {
          await doc.ref.set(updates, { merge: true });
        } catch (error) {
          console.error(
            `[sendWinbackMessages] history update failed uid=${uid}:`,
            error
          );
          // push は成功しているので、失敗してもログのみ
        }

        await logServerFunnelEvent('winback_sent', uid, {
          touchpoint,
          variationId: variation.id,
          priceLockReopened: priceLockReopenedThisRun,
        });
        await recordPushDelivery('winback');
        notePushSent();

        stats.sent++;
        stats.byTouchpoint[touchpoint]++;
        if (priceLockReopenedThisRun) stats.priceLockReopened++;
      }
    }

    const elapsed = Date.now() - startedAt;
    console.log(
      `[sendWinbackMessages] done: processed=${stats.totalProcessed}, ` +
        `sent=${stats.sent}, skipped=${stats.skipped}, failed=${stats.failed}, ` +
        `blockedSkipped=${stats.blockedSkipped}, ` +
        `day3=${stats.byTouchpoint.day3}, day5=${stats.byTouchpoint.day5}, ` +
        `day7=${stats.byTouchpoint.day7}, day10=${stats.byTouchpoint.day10}, ` +
        `day14=${stats.byTouchpoint.day14}, priceLockReopened=${stats.priceLockReopened}, ` +
        `elapsed=${elapsed}ms`
    );
  });
