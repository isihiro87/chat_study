/**
 * プレミアムコースの申し込み（LIFF `/liff/premium-apply`）。
 *
 * ## 2026-09-08 に中身を入れ替えた理由
 * 旧版は「7日間おためし → 続けるなら ¥680・値上げ後も据え置き」という前提で書かれていた。
 * オーナー決定でプランは **「登録した時間に毎日1問がとどく」だけ・月額 ¥480（税込）** に
 * 単純化され、おためし期間・値上げ・価格の据え置き特典は**存在しない**。
 *
 * ## いまの造り
 * - `SIGNUP_OPEN === false` のあいだは **申し込みを受け付けない**。フォームも決済も出さず
 *   「まだ募集していません」カードだけを見せる（`PremiumLandingPage` と同じ扱い）。
 * - 契約済み（`plan === 'premium'`）なら「プレミアムコース利用中」。
 * - 募集を開いたときの導線は残してある: 保護者同意チェック →
 *   `createStripeCheckoutSession`（`VITE_PREMIUM_CHECKOUT_FN_URL`）→ Stripe Checkout。
 *   子ども本人が決済できないケース用に「保護者に決済リンクを送る」も残置。
 * - ファネル計測（`liff_premium_apply_view` ほか）はそのまま。
 */
import { useEffect, useMemo, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore/lite';
import { db } from '../firebase/config';
import { useAuth } from '../contexts/AuthContext';
import { useLiffAuth } from '../hooks/useLiffAuth';
import { LoadingScreen } from '../components/common/LoadingScreen';
import { LiffAuthFailedScreen } from '../components/common/LiffAuthFailedScreen';
import { logFunnelEvent } from '../utils/funnelEvent';
import {
  type ApplicationGrade,
  type ApplicationPreferredHour,
  type ApplicationSubject,
  type PremiumApplicationSource,
} from '../types/premium';

/**
 * 申し込みの受付を開いているか。
 *
 * ⚠️ `false` のあいだはフォーム・決済を一切出さない。開くときは
 * `PremiumLandingPage.SIGNUP_OPEN` / `LiffPremiumInfoPage.SIGNUP_OPEN` と
 * `functions` 側の `PREMIUM_SIGNUP_OPEN` を**同時に**切り替えること
 * （`docs/operations/premium-dormant-inventory.md` の再開チェックリスト）。
 */
const SIGNUP_OPEN = false;

/**
 * URL の ?src=... から受け取る Source。値が一致しなければ 'other'。
 * ⚠️ `trial-*` / `post-trial-*` は旧おためし導線の名残で、いまは webhook から発火しない。
 *    受け取っても壊れないよう、型（`PremiumApplicationSource`）に合わせて残置している。
 */
const VALID_SOURCES: PremiumApplicationSource[] = [
  'trial-day0',
  'trial-day1',
  'trial-day3',
  'trial-day6',
  'trial-day7-morning',
  'trial-day7-evening',
  'trial-day7-night',
  'post-trial-day8',
  'post-trial-day15',
  'post-trial-day30',
  'winback-day7',
  'winback-day14',
  'first-answer',
  'milestone',
  'other',
];

function parseSourceParam(value: string | null): PremiumApplicationSource {
  if (!value) return 'other';
  return (VALID_SOURCES as readonly string[]).includes(value)
    ? (value as PremiumApplicationSource)
    : 'other';
}

type Plan = 'free' | 'premium';
type Status =
  | 'loading'
  // 申し込める状態（募集中のときだけ意味を持つ）
  | 'ready'
  | 'already_premium'
  | 'submitting'
  | 'error';

const GRADE_NUM_TO_LABEL = (g: 1 | 2 | 3 | null): ApplicationGrade | null => {
  if (g === 1) return '中1';
  if (g === 2) return '中2';
  if (g === 3) return '中3';
  return null;
};

interface UserProfile {
  subject: ApplicationSubject | null;
  grade: ApplicationGrade | null;
  preferredHour: ApplicationPreferredHour | null;
  plan: Plan;
}

/** 月額（税込）。⚠️ 変えたら LP（`PremiumLandingPage`）と `/legal` も直す。 */
const PRICE_YEN = 480;
const CHECKOUT_FN_URL = import.meta.env.VITE_PREMIUM_CHECKOUT_FN_URL as
  | string
  | undefined;

const HEADING_FONT = { fontFamily: "'Zen Maru Gothic', sans-serif" } as const;

const HOUR_LABELS: Record<number, string> = {
  6: '朝6時',
  7: '朝7時',
  16: '夕方4時',
  18: '夕方6時',
  19: '夕方7時',
  20: '夜8時',
};

interface CheckoutSessionResponse {
  url?: string;
  error?: string;
}

function buildCheckoutReturnUrl(result: 'success' | 'cancel'): string {
  const url = new URL('/liff/premium-apply', window.location.origin);
  url.searchParams.set('checkout', result);
  return url.toString();
}

export function LiffPremiumApplyPage() {
  const { user, loading, userDoc, userDocLoaded } = useAuth();
  const { attempted: liffAuthAttempted } = useLiffAuth(
    import.meta.env.VITE_LIFF_ID_PREMIUM_APPLY as string | undefined
  );

  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  // 保護者に共有する Stripe Checkout リンク（本人が発行→保護者が別端末で決済）
  const [parentLink, setParentLink] = useState<string | null>(null);

  // URL param: ?parent=true → 保護者経由フラグ、?src=... → 申込経路
  const urlParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  );
  const isParentInitiated = urlParams.get('parent') === 'true';
  const applicationSource = useMemo(
    () => parseSourceParam(urlParams.get('src')),
    [urlParams]
  );

  // 計測: 認証確立後に1回だけ閲覧イベントを記録 + 離脱検知用に開始時刻を Firestore に書き込む
  useEffect(() => {
    if (!user) return;
    void logFunnelEvent('liff_premium_apply_view', {
      source: applicationSource,
      parent: isParentInitiated,
    });

    // 申込フォーム途中離脱フォローアップ用に premiumApplicationStartedAt を記録。
    void setDoc(
      doc(db, 'users', user.uid),
      {
        premiumApplicationStartedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ).catch((err) => {
      console.warn(
        '[LiffPremiumApplyPage] premiumApplicationStartedAt 記録失敗:',
        err
      );
    });
  }, [user, applicationSource, isParentInitiated]);

  // AuthContext がロード済みの userDoc から派生（getDoc 重複を排除）
  useEffect(() => {
    if (loading) return;
    if (!user) return;
    if (!userDocLoaded) return;
    if (!userDoc) {
      setErrorMessage('読み込みに失敗しました。再度開き直してください。');
      setStatus('error');
      return;
    }
    const subject = (userDoc.subject as ApplicationSubject | null) ?? null;
    const grade: ApplicationGrade | null = GRADE_NUM_TO_LABEL(userDoc.grade);
    const preferredHour =
      (userDoc.preferredHour as ApplicationPreferredHour | null) ?? null;
    const plan: Plan = userDoc.plan;
    setProfile({ subject, grade, preferredHour, plan });
    setStatus(plan === 'premium' ? 'already_premium' : 'ready');
  }, [user, loading, userDoc, userDocLoaded]);

  // 未成年者の単独契約は民法上あとで取り消しが可能なため、申込時点で保護者の
  // 同意を取得したことを明示的に確認する。チェックされるまで submit 不可。
  const [parentConsent, setParentConsent] = useState(false);

  const canSubmit = useMemo(() => {
    if (!SIGNUP_OPEN) return false;
    if (status !== 'ready') return false;
    if (!profile) return false;
    return parentConsent;
  }, [profile, status, parentConsent]);

  const handleSubmit = async () => {
    if (!SIGNUP_OPEN) return;
    if (!user || !profile) return;
    if (!CHECKOUT_FN_URL) {
      setErrorMessage(
        '決済ページの準備中です。しばらくしてからもう一度お試しください。'
      );
      return;
    }
    setStatus('submitting');
    setErrorMessage(null);
    try {
      const idToken = await user.getIdToken();
      const response = await fetch(CHECKOUT_FN_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          successUrl: buildCheckoutReturnUrl('success'),
          cancelUrl: buildCheckoutReturnUrl('cancel'),
        }),
      });
      const data = (await response.json()) as CheckoutSessionResponse;
      if (!response.ok || !data.url) {
        throw new Error(data.error || 'checkout_session_failed');
      }
      void logFunnelEvent('liff_premium_apply_submit', {
        applicationType: 'paid_subscribe',
        source: applicationSource,
        parent: isParentInitiated,
      });
      void logFunnelEvent('liff_apply_checkout_opened', {
        source: applicationSource,
      });
      window.location.href = data.url;
      return;
    } catch (err) {
      console.error('[LiffPremiumApplyPage] checkout failed', err);
      setErrorMessage(
        '決済ページを開けませんでした。通信状況を確認のうえ、もう一度お試しください。'
      );
      setStatus('ready');
      return;
    }
  };

  // 保護者に「別端末で決済できるリンク」を発行して共有する。
  // 本人が保護者ではないケース（保護者同意チェック不要）の救済導線。
  const handleSendToParent = async () => {
    if (!SIGNUP_OPEN) return;
    if (!user || !profile) return;
    if (!CHECKOUT_FN_URL) {
      setErrorMessage(
        '決済ページの準備中です。しばらくしてからお試しください。'
      );
      return;
    }
    setStatus('submitting');
    setErrorMessage(null);
    try {
      const idToken = await user.getIdToken();
      const response = await fetch(CHECKOUT_FN_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          successUrl: buildCheckoutReturnUrl('success'),
          cancelUrl: buildCheckoutReturnUrl('cancel'),
        }),
      });
      const data = (await response.json()) as CheckoutSessionResponse;
      if (!response.ok || !data.url) {
        throw new Error(data.error || 'checkout_session_failed');
      }
      setParentLink(data.url);
      void logFunnelEvent('liff_apply_parent_link_shared', {
        source: applicationSource,
      });
      setStatus('ready');
      // 共有を試みる（キャンセル/未対応でも、リンクは画面に表示されるので問題ない）
      try {
        if (typeof navigator !== 'undefined' && navigator.share) {
          await navigator.share({
            title: 'チャットでスタディ プレミアムコース',
            text: `お子さまのプレミアムコース（月${PRICE_YEN.toLocaleString()}円・税込／毎日1問が届く）のお支払いをお願いします。下のリンクから手続きできます。`,
            url: data.url,
          });
        } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
          await navigator.clipboard.writeText(data.url);
        }
      } catch {
        /* ユーザーが共有をキャンセル等。リンクは画面に表示済み */
      }
    } catch (err) {
      console.error('[LiffPremiumApplyPage] parent link failed', err);
      setErrorMessage(
        'リンクの発行に失敗しました。通信状況を確認のうえ、もう一度お試しください。'
      );
      setStatus('ready');
    }
  };

  if (loading || !liffAuthAttempted) {
    return <LoadingScreen />;
  }
  if (!user) {
    return <LiffAuthFailedScreen nextPath="/liff/premium-apply" />;
  }
  if (status === 'loading') {
    return <LoadingScreen />;
  }

  if (status === 'error' && !profile) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-sm text-red-600 mb-3">{errorMessage}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-amber-500 hover:bg-amber-600 text-white rounded-full px-6 py-2 text-sm font-medium"
          >
            再読み込み
          </button>
        </div>
      </div>
    );
  }

  if (status === 'already_premium') {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pb-12">
        <header className="bg-amber-500">
          <div className="max-w-2xl mx-auto px-4 py-6">
            <h1
              className="text-xl font-bold text-white text-center"
              style={HEADING_FONT}
            >
              ✨ ご利用ありがとうございます
            </h1>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4">
          <section className="mt-4 bg-white rounded-2xl shadow-sm p-5 text-center">
            <p
              className="text-sm font-bold text-gray-800 mb-2"
              style={HEADING_FONT}
            >
              プレミアムコース利用中です
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              追加のお手続きは不要です。設定や解約のご相談はリッチメニュー「設定・サポート」からお問い合わせください。
            </p>
          </section>
        </main>
      </div>
    );
  }

  // ⚠️ 募集前は、フォームも決済も出さない。
  if (!SIGNUP_OPEN) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] pb-12">
        <header className="bg-amber-500">
          <div className="max-w-2xl mx-auto px-4 py-7 text-center">
            <h1
              className="text-2xl font-bold text-white leading-snug"
              style={HEADING_FONT}
            >
              プレミアムコース
            </h1>
            <p className="text-sm text-white/95 mt-2 leading-relaxed">
              準備中 — まだ募集していません
            </p>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4">
          <section className="mt-4 bg-white rounded-2xl shadow-sm p-5">
            <p
              className="text-sm font-bold text-gray-800 mb-2"
              style={HEADING_FONT}
            >
              まだ募集していません
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              月{PRICE_YEN.toLocaleString()}
              円（税込）で、選んだ時間に毎日1問が届くコースを準備しています。
              受付を始めたら、公式LINEでお知らせします。
            </p>
            <p className="text-xs text-gray-600 leading-relaxed mt-2">
              いまの機能はぜんぶ無料で使えるので、そのまま続けてね。
            </p>
          </section>
          <p className="text-xs text-gray-400 text-center mt-6 leading-relaxed">
            チャットでスタディ
          </p>
        </main>
      </div>
    );
  }

  const s = profile!;
  const submitting = status === 'submitting';

  return (
    <div className="min-h-screen bg-[#FAF9F7] pb-12">
      <header className="bg-amber-500">
        <div className="max-w-2xl mx-auto px-4 py-6">
          {isParentInitiated && (
            <div className="mb-2 inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white">
              保護者の方からの申込
            </div>
          )}
          <h1
            className="text-2xl font-bold text-white text-center leading-snug"
            style={HEADING_FONT}
          >
            ✨ プレミアムコースに申し込む
          </h1>
          <p className="text-xs text-white/90 text-center mt-1">
            選んだ時間に、毎日1問がとどきます
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 space-y-4 -mt-2">
        {/* 価格の確認 */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden border border-amber-100">
          <div className="px-5 py-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span
                className="text-4xl font-bold text-amber-600"
                style={HEADING_FONT}
              >
                ¥{PRICE_YEN.toLocaleString()}
              </span>
              <span className="text-xs text-gray-600">/月（税込）</span>
            </div>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              1日あたり約16円。いつでも解約でき、解約後は次の請求はありません。
              いま無料で使えている機能は、これからも無料のままです。
            </p>
          </div>
        </section>

        {/* 申込内容 */}
        <section className="bg-white rounded-2xl shadow-sm p-5">
          <div className="text-xs text-gray-500 mb-2">申込内容の確認</div>
          <dl className="text-sm text-gray-700 space-y-1">
            <div className="flex gap-2">
              <dt className="text-gray-500 w-16 shrink-0">教科</dt>
              <dd>{s.subject ? labelForSubject(s.subject) : '未設定'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-gray-500 w-16 shrink-0">学年</dt>
              <dd>{s.grade ?? '未設定'}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-gray-500 w-16 shrink-0">配信時刻</dt>
              <dd>
                {s.preferredHour
                  ? (HOUR_LABELS[s.preferredHour] ?? `${s.preferredHour}時`)
                  : '未設定'}
              </dd>
            </div>
          </dl>
        </section>

        {errorMessage && (
          <p className="text-center text-sm text-red-600">{errorMessage}</p>
        )}

        {/* 送信ボタン */}
        <section>
          <label className="flex items-start gap-2 cursor-pointer mb-3 px-2">
            <input
              type="checkbox"
              checked={parentConsent}
              onChange={(e) => {
                setParentConsent(e.target.checked);
                if (e.target.checked) {
                  void logFunnelEvent('liff_apply_consent_checked', {
                    source: applicationSource,
                    parent: isParentInitiated,
                  });
                }
              }}
              className="mt-0.5 h-4 w-4 accent-amber-500 flex-shrink-0"
            />
            <span className="text-xs text-gray-700 leading-relaxed">
              私は保護者です。お子さまの利用について同意のうえ、本契約を申し込みます。
              <a
                href="https://www.chatstudy.jp/legal"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-amber-600 underline"
              >
                特商法表記
              </a>
              ・
              <a
                href="https://www.chatstudy.jp/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 underline"
              >
                利用規約
              </a>
              ・
              <a
                href="https://www.chatstudy.jp/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 underline"
              >
                プライバシーポリシー
              </a>
              に同意します。
            </span>
          </label>
          <button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={!canSubmit || submitting || !CHECKOUT_FN_URL}
            className="w-full bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition rounded-full py-3 text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
            style={HEADING_FONT}
          >
            {submitting
              ? '送信中...'
              : !CHECKOUT_FN_URL
                ? 'お申し込みの受付準備中'
                : `月${PRICE_YEN.toLocaleString()}円で申し込む`}
          </button>
          {!parentConsent && (
            <p className="mt-1 text-[11px] text-gray-400 text-center">
              保護者の同意確認後に押せるようになります
            </p>
          )}
          <p className="text-xs text-gray-400 text-center mt-3 leading-relaxed">
            {CHECKOUT_FN_URL
              ? '次の画面で決済情報を入力します。いつでも解約できます。'
              : 'お申し込みの準備ができ次第、こちらから手続きできるようになります。'}
          </p>
        </section>

        {/* 保護者ハンドオフ：本人が保護者にお願いする導線（同意チェック不要） */}
        {CHECKOUT_FN_URL && (
          <section className="mt-4">
            <div className="my-2 flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">
                保護者の方にお願いする場合
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-2 px-1">
              保護者の方が別のスマホ・PCで決済できるリンクを送れます。保護者の方がリンクから決済すると、このアカウントで登録が完了します。
            </p>
            <button
              type="button"
              onClick={() => void handleSendToParent()}
              disabled={submitting}
              className="w-full border border-amber-500 text-amber-600 hover:bg-amber-50 active:scale-[0.98] transition rounded-full py-3 text-sm font-bold disabled:opacity-50"
              style={HEADING_FONT}
            >
              {submitting ? '準備中...' : '👨‍👩‍👧 保護者に決済リンクを送る'}
            </button>
            {parentLink && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                <p className="text-xs text-amber-900 leading-relaxed mb-2">
                  ✅
                  リンクを発行しました。このリンクを保護者の方に送ってください（LINE・メールなど）。保護者の方が決済すると登録完了です。
                </p>
                <p className="text-[11px] text-gray-600 break-all bg-white rounded-lg p-2 border border-gray-200 select-all">
                  {parentLink}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard && parentLink) {
                      void navigator.clipboard.writeText(parentLink);
                    }
                  }}
                  className="mt-2 text-xs text-amber-600 underline"
                >
                  リンクをコピー
                </button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

function labelForSubject(subject: ApplicationSubject): string {
  return subject === 'history' ? '歴史' : '英語';
}
