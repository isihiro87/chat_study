/**
 * プレミアムコースの案内（LIFF `/liff/premium-info`）。
 * リッチメニュー「プレミアム」と、無料版 flex の「詳細を見る」から開かれる。
 *
 * **中身は `src/components/premium/PremiumLanding.tsx`（正本）**。ここは
 * - LIFF 認証（`useLiffAuth`）
 * - `users/{uid}.plan === 'premium'` の判定（→ hero を「利用中」に差し替える）
 * - `liff_premium_info_view` の funnel 記録（`?src=` 付き）
 * だけを持つ薄いラッパー。Web 版（`/premium` = `PremiumLandingPage`）と同じ画面を出す。
 *
 * ## 2026-09-09 に作り直した理由
 * Web 版と LIFF 版で別々に文言・見た目を持っていたため、価格や特典の書き方がずれた
 * （旧 LIFF 版には絵文字アイコンが残っていた）。**LP は1本**にして、差は
 * 「認証の取り方」と「利用中の表示」だけにする。
 *
 * ⚠️ 閲覧に認証は要らない。認証が取れなくても LP 本文は見せる
 *   （`LiffAuthFailedScreen` は出さない）。取れないのは「利用中」判定と計測だけ。
 * ⚠️ 事実（480円・週1 vs 毎日・それ以外の差は無い・準備中）の書き方は
 *   `PremiumLanding.tsx` の冒頭コメントに集約してある。
 */
import { useEffect, useMemo } from 'react';
import { LoadingScreen } from '../components/common/LoadingScreen';
import { PremiumLanding } from '../components/premium/PremiumLanding';
import { useAuth } from '../contexts/AuthContext';
import { useLiffAuth } from '../hooks/useLiffAuth';
import { logFunnelEvent } from '../utils/funnelEvent';

/**
 * 申し込みの受付を開いているか。
 *
 * ⚠️ `false` のあいだは CTA が「はじまったらLINEでお知らせ」になり、
 *    申込フォーム（`/liff/premium-apply`）や保護者リンクへは進ませない。
 * 開くときは `PremiumLandingPage.SIGNUP_OPEN` と `functions` 側の
 * `PREMIUM_SIGNUP_OPEN` を**同時に**切り替えること
 * （`docs/operations/premium-dormant-inventory.md` の再開チェックリスト）。
 */
const SIGNUP_OPEN = true;

export function LiffPremiumInfoPage() {
  const { user, loading, userDoc, userDocLoaded } = useAuth();
  const { attempted: liffAuthAttempted } = useLiffAuth(
    import.meta.env.VITE_LIFF_ID_PREMIUM_INFO as string | undefined
  );

  // ?src=richmenu / flex 等（計測用。表示には使わない）。
  const src = useMemo(
    () => new URLSearchParams(window.location.search).get('src'),
    []
  );

  useEffect(() => {
    document.title = 'プレミアムコース｜チャットでスタディ';
  }, []);

  // 計測: 認証が確立したタイミングで一度だけ閲覧イベントを記録する。
  useEffect(() => {
    if (!user) return;
    void logFunnelEvent('liff_premium_info_view', { source: src ?? 'direct' });
  }, [user, src]);

  // 契約済みの人に訴求を見せないよう、plan が読めるまでは待つ。
  // ⚠️ 認証が取れなかった場合（`user` が無い）は待たずに本文を出す。
  const waitingForPlan =
    !liffAuthAttempted || loading || (!!user && !userDocLoaded);
  if (waitingForPlan) {
    return <LoadingScreen />;
  }

  return (
    <PremiumLanding
      variant="liff"
      signupOpen={SIGNUP_OPEN}
      alreadyPremium={userDoc?.plan === 'premium'}
      src={src}
    />
  );
}

export default LiffPremiumInfoPage;
