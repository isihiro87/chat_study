/**
 * 保護者ページ（ルート `/parents`）。子から渡されたカードのURLを開いた保護者が見る。
 *
 * ## なぜこのページが要るか
 * **中学生本人は決済できない。** そして保護者が自分のスマホで普通に登録すると、
 * 保護者自身のアカウントにサブスクが付いて**子のプレミアムが開かない**。
 * 「保護者に払ってもらう」経路は、専用に作らないと構造的に存在しない。
 *
 * ## 作りの要点
 * - ⚠️ **ここは「お金を払うか決める画面」**。素っ気ないと不信感になる（2026-08-18 作り直し）。
 *   最初に出すのは商品説明ではなく**お子さまがすでに積み上げた実績**。
 *   「うちの子はもう続けている」が伝わってから、はじめて料金の話が入る。
 * - URL の `?t=` は **HMAC 署名付きのランダムID**。⚠️ 子のIDは載っていない。
 * - 決済に LINE ログインを**求めない**。保護者は「払う」だけで終われる。
 * - 表示する子の情報は学年・教科・学習量だけ（⚠️ 本名などはサーバーも返さない）。
 *
 * デザイン規約（`docs/design-guide.md`）: アクセント amber-500 / 背景 #FAF9F7 /
 * グラデーション禁止 / 影は shadow-sm まで / indigo・purple 禁止。
 *
 * 対になるページ: `/parents/thanks`（決済完了）。サーバー: `functions/src/premiumParent.ts`
 */
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const FN_BASE = 'https://asia-northeast1-chatstudy-63477.cloudfunctions.net';
const CONTACT_URL = 'https://line.chatstudy.jp/liff/contact';
const TERMS_URL = 'https://www.chatstudy.jp/terms';
const LEGAL_URL = 'https://www.chatstudy.jp/legal';
const PRICE_YEN = 480;

interface ChildSummary {
  grade: string;
  subject: string;
  totalAnswered: number;
  streak: number;
}

type ViewState =
  | { status: 'loading' }
  | { status: 'error'; reason: 'invalid' | 'expired' | 'network' }
  | {
      status: 'ready';
      signupOpen: boolean;
      alreadyPremium: boolean;
      child: ChildSummary;
    };

/** 無料とプレミアムの差。⚠️ 無料側を必ず併記する（取り上げないことを示す）。 */
const COMPARISON: Array<{ label: string; free: string; premium: string }> = [
  { label: '問題のお届け', free: '週1回（月曜）', premium: '毎日' },
  { label: '記述問題の採点', free: '—', premium: 'その場でAIが採点' },
  { label: 'AIの先生に相談', free: '回数の上限あり', premium: 'ほぼ無制限' },
  { label: 'AIの賢さ・記憶', free: '標準', premium: 'より深く・長く記憶' },
  {
    label: 'イラストで流れを確認',
    free: '1日あたりの上限あり',
    premium: 'ほぼ見放題',
  },
  { label: '練習問題・苦手復習・参考書', free: '無料', premium: '無料のまま' },
];

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF9F7] text-gray-800">
      <div className="max-w-2xl mx-auto px-5 py-10 sm:py-14">{children}</div>
    </div>
  );
}

/** 実績の数字。ここがこのページでいちばん強い材料。 */
function StatCard({
  value,
  unit,
  label,
}: {
  value: string;
  unit: string;
  label: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 px-4 py-4 text-center">
      <p className="text-3xl font-bold text-amber-600 leading-none tabular-nums">
        {value}
        <span className="text-base font-bold text-gray-500 ml-0.5">{unit}</span>
      </p>
      <p className="text-xs text-gray-500 mt-2">{label}</p>
    </div>
  );
}

function TrustRow({
  icon,
  title,
  body,
}: {
  icon: string;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-3.5">
      <span className="text-xl leading-6 shrink-0" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="font-bold text-sm text-gray-800">{title}</p>
        <p className="text-sm text-gray-600 leading-relaxed mt-0.5">{body}</p>
      </div>
    </div>
  );
}

export function ParentCheckoutPage() {
  const [view, setView] = useState<ViewState>({ status: 'loading' });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const token =
    typeof window === 'undefined'
      ? ''
      : (new URLSearchParams(window.location.search).get('t') ?? '');

  useEffect(() => {
    document.title = 'プレミアムコースのご案内｜チャットでスタディ';
  }, []);

  useEffect(() => {
    // ⚠️ **検索に載せない。** トークンごとの個別ページなので、
    //    インデックスされると意味がないうえ、URLが外に出る経路を増やす。
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  useEffect(() => {
    if (!token) {
      setView({ status: 'error', reason: 'invalid' });
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(
          `${FN_BASE}/premiumInviteView?t=${encodeURIComponent(token)}`
        );
        const data = await res.json();
        if (cancelled) return;
        if (!data?.ok) {
          setView({
            status: 'error',
            reason: data?.reason === 'expired' ? 'expired' : 'invalid',
          });
          return;
        }
        setView({
          status: 'ready',
          signupOpen: !!data.signupOpen,
          alreadyPremium: !!data.alreadyPremium,
          child: data.child as ChildSummary,
        });
      } catch {
        if (!cancelled) setView({ status: 'error', reason: 'network' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const startCheckout = useCallback(async () => {
    setBusy(true);
    setNotice('');
    try {
      const res = await fetch(`${FN_BASE}/premiumParentCheckout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ t: token }),
      });
      const data = await res.json();
      if (data?.ok && typeof data.url === 'string') {
        window.location.href = data.url;
        return;
      }
      setNotice(
        typeof data?.message === 'string'
          ? data.message
          : 'お手続きを開始できませんでした。時間をおいてお試しください。'
      );
    } catch {
      setNotice('通信に失敗しました。電波の良い場所でお試しください。');
    } finally {
      setBusy(false);
    }
  }, [token]);

  if (view.status === 'loading') {
    return (
      <Shell>
        <div className="animate-pulse space-y-4" aria-label="読み込み中">
          <div className="h-6 w-32 bg-gray-200 rounded" />
          <div className="h-10 bg-gray-200 rounded" />
          <div className="h-28 bg-gray-200 rounded-2xl" />
        </div>
      </Shell>
    );
  }

  if (view.status === 'error') {
    const message =
      view.reason === 'expired'
        ? 'このご案内は有効期限が切れています。お子さまに、公式LINEからもう一度発行してもらってください。'
        : view.reason === 'network'
          ? '通信に失敗しました。電波の良い場所で、もう一度お試しください。'
          : 'このご案内は見つかりませんでした。URLが途中で切れていないかご確認ください。';
    return (
      <Shell>
        <div className="bg-white rounded-3xl border border-gray-200 p-7">
          <h1 className="text-xl font-bold mb-3">ご案内を開けませんでした</h1>
          <p className="text-gray-700 leading-relaxed mb-6 text-sm">
            {message}
          </p>
          <a href={CONTACT_URL} className="text-amber-700 underline text-sm">
            お問い合わせ
          </a>
        </div>
      </Shell>
    );
  }

  const { child, signupOpen, alreadyPremium } = view;
  const profile = [child.grade, child.subject].filter(Boolean).join('・');

  return (
    <Shell>
      {/* ── お子さまの実績を先に見せる。商品説明はそのあと ── */}
      <p className="text-xs font-bold text-amber-700 tracking-wide mb-2">
        保護者の方へ
      </p>
      <h1 className="text-2xl sm:text-[1.75rem] font-bold leading-relaxed mb-6">
        お子さまが、
        <br />
        「もっと続けたい」と考えています
      </h1>

      <img
        src="/images/premium/parent.png"
        alt="スマホの画面を見せて相談している中学生と保護者"
        width={1000}
        height={600}
        loading="eager"
        className="w-full rounded-3xl mb-6"
      />

      <div className="bg-white rounded-3xl border border-amber-200 p-5 sm:p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg" aria-hidden="true">
            📘
          </span>
          <p className="text-sm font-bold text-gray-800">
            これまでの学習{profile && `（${profile}）`}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            value={child.totalAnswered.toLocaleString()}
            unit="問"
            label="これまでに解いた問題"
          />
          <StatCard
            value={String(child.streak)}
            unit="日"
            label="いま続いている連続学習"
          />
        </div>
        <p className="text-xs text-gray-500 leading-relaxed mt-4">
          お子さまは公式LINEで、毎日コツコツ問題を解いています。
          プレミアムコースは、その習慣をもう一段のばすためのものです。
        </p>
      </div>

      {/* ── 何が変わるか。無料側を必ず併記する ── */}
      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden mb-4">
        <div className="px-5 py-4 border-b border-gray-100">
          <p className="text-sm font-bold text-gray-800">
            いまのまま（無料）と、プレミアム
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500">
                <th className="text-left font-normal px-5 py-2">できること</th>
                <th className="text-left font-normal px-3 py-2 w-[27%]">
                  無料
                </th>
                <th className="text-left font-bold px-3 py-2 w-[30%] text-amber-700">
                  プレミアム
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-gray-100 align-top"
                >
                  <td className="px-5 py-3 text-gray-700">{row.label}</td>
                  <td className="px-3 py-3 text-gray-500">{row.free}</td>
                  <td className="px-3 py-3 font-bold text-gray-800">
                    {row.premium}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="px-5 py-4 text-xs text-gray-500 leading-relaxed border-t border-gray-100">
          ※
          いまお使いの機能が有料になることはありません。プレミアムは追加される部分だけです。
        </p>
      </div>

      {/* サービス全体をじっくり読みたい保護者向け。
          ⚠️ このページは「決める」ための要約なので、詳細は LP へ逃がす。 */}
      <Link
        to="/premium"
        className="flex items-center justify-between gap-3 bg-white rounded-3xl border border-gray-200 px-5 py-4 mb-4 active:scale-[0.99] transition-transform"
      >
        <span>
          <span className="block text-sm font-bold text-gray-800">
            サービスの詳しい説明を見る
          </span>
          <span className="block text-xs text-gray-500 mt-0.5">
            できること・料金・よくある質問
          </span>
        </span>
        <span className="text-amber-600 font-bold shrink-0" aria-hidden="true">
          →
        </span>
      </Link>

      {/* ── 料金と安心材料 ── */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 mb-6">
        <div className="flex items-baseline gap-2 pb-4 mb-4 border-b border-gray-100">
          <span className="text-4xl font-bold text-amber-600 tabular-nums">
            ¥{PRICE_YEN.toLocaleString()}
          </span>
          <span className="text-sm text-gray-600">/ 月（税込）</span>
        </div>
        <div className="space-y-4">
          <TrustRow
            icon="🔓"
            title="いつでも解約できます"
            body="解約後も、無料の機能はこれまでどおりお使いいただけます。引き止めはしません。"
          />
          <TrustRow
            icon="🔒"
            title="カード情報は当方に残りません"
            body="お支払いは Stripe の決済画面で行われます。カード番号を当方が受け取ることはありません。"
          />
          <TrustRow
            icon="🧒"
            title="お子さまだけで契約は完了しません"
            body="お支払いは保護者の方の操作で完了します。この画面から進んだ場合のみ登録されます。"
          />
          <TrustRow
            icon="🛟"
            title="重い相談は大人へつなぎます"
            body="AIだけで抱えこませず、必要なときは信頼できる大人や公的な窓口の案内を出す設計です。"
          />
        </div>
      </div>

      {/* ── 行動 ── */}
      {alreadyPremium ? (
        <div className="rounded-3xl bg-amber-50 border border-amber-200 p-5 text-sm leading-relaxed">
          このお子さまはすでにプレミアムコースをご利用中です。お手続きは不要です。
        </div>
      ) : signupOpen ? (
        <>
          <button
            type="button"
            onClick={startCheckout}
            disabled={busy}
            className="w-full rounded-full bg-amber-500 text-white font-bold py-4 text-lg shadow-sm active:scale-95 disabled:opacity-60 transition-transform"
          >
            {busy
              ? 'お手続きの準備中…'
              : `月額 ¥${PRICE_YEN.toLocaleString()} で申し込む`}
          </button>
          <p className="text-xs text-gray-500 text-center mt-3 leading-relaxed">
            次の画面（Stripe）でお支払い情報をご入力いただきます。
            <br />
            この画面では、まだ料金は発生しません。
          </p>
          {notice && (
            <p className="mt-4 text-sm text-red-600 leading-relaxed">
              {notice}
            </p>
          )}
        </>
      ) : (
        <div className="rounded-3xl bg-white border border-gray-200 p-5 text-sm leading-relaxed">
          <p className="font-bold text-gray-800 mb-1">現在、準備中です</p>
          <p className="text-gray-600">
            プレミアムコースの受付はまだ始まっていません。開始しましたら、お子さまの公式LINEでお知らせします。
          </p>
        </div>
      )}

      <div className="mt-10 pt-6 border-t border-gray-200 text-xs text-gray-500 leading-relaxed">
        <p className="mb-2">
          運営: チャットでスタディ |{' '}
          <a href={TERMS_URL} className="underline">
            利用規約
          </a>
          {' | '}
          <a href={LEGAL_URL} className="underline">
            特定商取引法に基づく表記
          </a>
        </p>
        <p>
          ご不明な点は
          <a href={CONTACT_URL} className="underline mx-1">
            お問い合わせ
          </a>
          からご連絡ください。
        </p>
      </div>
    </Shell>
  );
}

export default ParentCheckoutPage;
