/**
 * プレミアムコース（月額480円・毎日1問とどく）の案内 LP 本体（正本）。
 *
 * Web（`/premium` = `PremiumLandingPage`）と LIFF（`/liff/premium-info` =
 * `LiffPremiumInfoPage`）の**両方がこの1本を描画する**。2つのページで文言が
 * ずれる事故（2026-09-08: 片方だけ絵文字・片方だけ旧価格）を止めるため。
 *
 * ## 事実（ここから外れることを書かない）
 * - プレミアムは **月額 480円（税込）**。無料は **週1回（月曜）** 配信、
 *   プレミアムは **登録した時間に毎日1問**。**差はこれだけ**。
 * - AI（スタ先生）・記述採点・イラスト見放題・おためし期間・値上げ・価格据え置きは
 *   **存在しない**。書かない。
 * - 「いま使えているものは、これからも無料のまま」を必ず入れる
 *   （2026-08-17 に全ユーザーへ告知済み。ここで裏切らない）。
 * - 景表法: 「日本一」「最安」「必ず」「みんな」等の断定・優位性表現は禁止。
 *   値ごろ感は「1日あたり約16円」までにとどめる。
 *
 * ## 準備中（`signupOpen === false`）の見せ方
 * 「まだ募集していません」を**何度も書かない**。出すのは
 * ① hero のチップ ② CTA の文言 ③ `#notice` の1文 の3つだけ。
 * 現行版は同じ注意箱が3回出ていて、それだけで画面が埋まっていた。
 *
 * ## 見た目のルール（`docs/design-guide.md`）
 * - 背景 `#FAF9F7` / 帯は `#F5F3F0` と白の交互 / アクセントは **amber-500 のみ**。
 * - indigo・purple・violet、グラデーション、`shadow-md` 以上は禁止。
 * - **絵文字アイコン禁止**（端末で色・形が変わり紫が出る）。線画のインラインSVGを使う。
 * - **ラスター画像禁止**。届くものは CSS のモック（WeekStrip＋トーク）で見せる。
 * - スマホ 375〜430px が第一。横スクロールを出さない。
 * - ⚠️ IntersectionObserver 等の「スクロールで現れる」演出を足さないこと
 *   （JS のタイミングで本文が消える事故が起きる）。
 *
 * ⚠️ このコンポーネントから**学習データを import しない**
 *   （`src/data/subjects` / topic-registry / katex 等）。`dist-line` は slim ビルド。
 */
import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export interface PremiumLandingProps {
  /** 描画元。Web か LIFF かで「申込先URL」と「ログイン導線の戻り先」だけが変わる。 */
  variant: 'web' | 'liff';
  /** 申し込みの受付を開いているか（呼び出し側の `SIGNUP_OPEN`）。 */
  signupOpen: boolean;
  /** LIFF 側で `plan === 'premium'` のとき true。hero を「利用中」に差し替える。 */
  alreadyPremium?: boolean;
  /** `?src=` の値（計測用。表示には使わない）。 */
  src?: string | null;
}

/** 月額（税込）。⚠️ ここを変えたら「1日あたり約16円」も直す。 */
const PRICE_YEN = 480;
/** 1か月に届く数（無料 / プレミアム）。 */
const FREE_PER_MONTH = '4〜5';
const PREMIUM_PER_MONTH = '約30';

const FN_BASE = 'https://asia-northeast1-chatstudy-63477.cloudfunctions.net';
const CONTACT_URL = 'https://line.chatstudy.jp/liff/contact';
/** 特定商取引法に基づく表記（`src/App.tsx` の `/legal`）。 */
const LEGAL_URL = 'https://www.chatstudy.jp/legal';

/**
 * LINE のブランドカラー（LINE Green）。
 * ⚠️ `docs/design-guide.md` では緑は「正解」の色だが、**公式LINEへ渡す導線だけ**は
 *    ブランド側が優先する例外。それ以外に使わない。
 */
const LINE_GREEN = '#06C755';

/** 見出し用フォント。本文は Noto Sans JP のまま。 */
const HEADING_FONT = { fontFamily: "'Zen Maru Gothic', sans-serif" };

/**
 * 配信時刻の選択肢。
 * ⚠️ 実装（`src/pages/LiffSettingsPage.tsx` の `HOURS`）と同じ表記にすること。
 */
const DELIVERY_HOURS = ['朝6時', '朝7時', '夕方4時', '夕方6時', '夜8時'];

/* ============================================================
 * アイコン（線画・stroke 1.75）。⚠️ 絵文字は使わない。
 * ========================================================== */

function Icon({
  className = 'h-6 w-6',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

/** 届く（受信トレイ）。 */
function IconInbox({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M3 13h4l1.5 2.5h7L17 13h4" />
      <path d="M5.5 5.5h13l2.5 7.5v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4l2.5-7.5Z" />
    </Icon>
  );
}

/** 時間。 */
function IconClock({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </Icon>
  );
}

/** 記録（積み上がる棒）。 */
function IconChart({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M4 20h16" />
      <path d="M7 20v-5M12 20V9M17 20v-8" />
    </Icon>
  );
}

/** 同じ（チェック）。 */
function IconCheck({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Icon>
  );
}

/** 予定・お知らせ。 */
function IconCalendar({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </Icon>
  );
}

/** 料金。 */
function IconYen({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M7 5.5 12 12l5-6.5" />
      <path d="M12 12v6.5M8.5 13.5h7M8.5 16.5h7" />
    </Icon>
  );
}

/** 支払い（カード）。 */
function IconCard({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M6.5 14.5h3" />
    </Icon>
  );
}

/** 安心（守られている）。 */
function IconShieldCheck({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M12 3.5 5 6v5.5c0 4 2.9 7.4 7 8.5 4.1-1.1 7-4.5 7-8.5V6l-7-2.5Z" />
      <path d="m9.2 11.8 2 2 3.6-3.8" />
    </Icon>
  );
}

/** 開閉（FAQ）。開くと45度回して × に見せる。 */
function IconPlus({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M12 5.5v13M5.5 12h13" />
    </Icon>
  );
}

/**
 * LINE のふきだしマーク（白抜き）。
 * ⚠️ これは**ロゴそのものではない**。厳密に合わせるなら LINE for Business が
 *    配布する公式アセットに差し替えること。
 */
function LineIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 3C6.9 3 2.75 6.36 2.75 10.5c0 3.71 3.29 6.82 7.73 7.41.3.06.71.2.81.46.09.24.06.6.03.84l-.13.79c-.04.23-.19.91.79.5.98-.42 5.28-3.11 7.2-5.32 1.33-1.46 1.97-2.94 1.97-4.68C21.15 6.36 17 3 12 3Z" />
    </svg>
  );
}

/** 線画アイコンを載せる amber のタイル。 */
function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
      {children}
    </span>
  );
}

/* ============================================================
 * hero のビジュアル（CSS だけ。画像は使わない）
 * ========================================================== */

const WEEK = ['月', '火', '水', '木', '金', '土', '日'];

/** 「無料は月曜だけ / プレミアムは毎日」を1目盛りで見せる。 */
function WeekRow({ label, days }: { label: string; days: boolean[] }) {
  return (
    <div>
      <p className="mb-2 text-[11px] font-bold text-gray-500">{label}</p>
      <div className="grid grid-cols-7 gap-1">
        {WEEK.map((day, i) => (
          <div key={day} className="text-center">
            <span
              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold ${
                days[i]
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              {day}
            </span>
            <span
              className={`mt-1 block text-[9px] font-bold ${
                days[i] ? 'text-amber-700' : 'text-transparent'
              }`}
            >
              1問
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * hero のビジュアル。上に週間ストリップ、下に「届いたトーク」の見本。
 * ⚠️ イラストを置くより、**実際に届くもの**を見せるほうが説明が要らない。
 */
function WeekStrip() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="space-y-4">
        <WeekRow
          label="無料"
          days={[true, false, false, false, false, false, false]}
        />
        <div className="border-t border-gray-100" />
        <WeekRow label="プレミアム" days={WEEK.map(() => true)} />
      </div>

      {/* 届いたところ（LINEトークの見本） */}
      <div className="mt-4 rounded-xl bg-[#F5F3F0] p-3">
        <div className="mb-2.5 flex items-center gap-2">
          <span
            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: LINE_GREEN }}
          >
            <LineIcon className="h-3 w-3" />
          </span>
          <span className="text-[11px] font-bold text-gray-600">
            チャットでスタディ
          </span>
          <span className="ml-auto text-[10px] font-bold tabular-nums text-gray-400">
            朝7:00
          </span>
        </div>
        <p className="mb-2 inline-block rounded-2xl rounded-tl-md border border-gray-200 bg-white px-3 py-1.5 text-[12px] text-gray-700">
          おはよう！今日の1問だよ
        </p>
        <div className="rounded-2xl rounded-tl-md border border-gray-200 bg-white p-3">
          <p className="mb-1 text-[10px] font-bold text-amber-600">
            今日の1問 ・ 歴史
          </p>
          <p className="mb-2 text-[12px] font-bold leading-snug text-gray-800">
            鎌倉幕府を開いたのは、だれ？
          </p>
          <div className="space-y-1">
            {['源頼朝', '平清盛', '足利尊氏'].map((choice) => (
              <p
                key={choice}
                className="rounded-lg border border-gray-200 px-2 py-1 text-[11px] text-gray-400"
              >
                {choice}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * CTA
 * ========================================================== */

/**
 * 「おうちの人にわたすリンク」を作る導線。
 *
 * ⚠️ ここに来るのは、ほぼ全員が登録ずみの生徒（公式LINE や AI の案内から来る）。
 *    中学生は決済できないので、このページの仕事は
 *    **保護者に渡すリンクを作ってあげる**こと。そこまでやって初めて申し込みにつながる。
 * ⚠️ 募集前（`signupOpen === false`）は**この導線ごと出さない**。
 *    リンクの先は申し込みなので、準備中に渡すと保護者が行き止まりに当たる
 *    （サーバ側 `PREMIUM_SIGNUP_OPEN=false` は 410 を返す）。
 */
function ParentLinkCta({ variant }: { variant: 'web' | 'liff' }) {
  const { user, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const nextPath = variant === 'liff' ? '/liff/premium-info' : '/premium';

  const createLink = useCallback(async () => {
    if (!user) return;
    setBusy(true);
    setError('');
    try {
      const idToken = await user.getIdToken();
      const res = await fetch(`${FN_BASE}/premiumInviteCreate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      const data = await res.json();
      if (data?.ok && typeof data.url === 'string') {
        setLink(data.url);
        return;
      }
      setError(
        data?.reason === 'already_premium'
          ? 'すでにプレミアムコースを使っているよ！'
          : 'リンクを作れませんでした。時間をおいて試してみてね。'
      );
    } catch {
      setError('通信に失敗しました。電波の良い場所で試してみてね。');
    } finally {
      setBusy(false);
    }
  }, [user]);

  // できあがったリンク。コピーと LINE 共有の両方を出す（片方だけだと詰まる）。
  if (link) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-white p-4 text-left">
        <p className="mb-1 text-sm font-bold text-gray-800">
          おうちの人に、このリンクを見せてね
        </p>
        <p className="mb-3 text-xs leading-relaxed text-gray-500">
          プレミアムコースの説明と、お申し込みのページです。2週間で使えなくなります。
        </p>
        <p className="mb-3 break-all rounded-xl bg-[#FAF9F7] p-3 text-xs text-gray-600">
          {link}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(link);
              setCopied(true);
            }}
            className="flex-1 rounded-full border-2 border-gray-200 bg-white py-3 text-sm font-bold text-gray-700 transition-transform active:scale-95"
          >
            {copied ? 'コピーしたよ' : 'リンクをコピー'}
          </button>
          <a
            href={`https://line.me/R/share?text=${encodeURIComponent(
              `チャットでスタディのプレミアムコースだよ。見てもらえるとうれしいです。\n${link}`
            )}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-white transition-transform active:scale-95"
            style={{ backgroundColor: LINE_GREEN }}
          >
            <LineIcon />
            LINEで送る
          </a>
        </div>
      </div>
    );
  }

  if (loading) {
    return <p className="text-sm text-gray-500">読み込んでいます…</p>;
  }

  // 未ログインなら、まず LINE ログイン（`/scope`・`/ai` と同じ方式）。
  if (!user) {
    return (
      <Link
        to={`/welcome?next=${nextPath}`}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 transition-transform active:scale-95 sm:w-auto"
      >
        <LineIcon className="h-4 w-4" />
        おうちの人に見せる
      </Link>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={createLink}
        disabled={busy}
        className="w-full rounded-full border-2 border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 transition-transform active:scale-95 disabled:opacity-60 sm:w-auto"
      >
        {busy ? '作成中…' : 'おうちの人に見せる'}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}

/**
 * 主 CTA。状態は3つだけ。
 * - 利用中: 出さない（訴求しない）
 * - 募集前: `#notice`（準備中の1文）へスクロールさせる
 * - 募集中: 申し込みへ進む
 */
function PrimaryCta({
  variant,
  signupOpen,
  alreadyPremium,
  compact = false,
}: {
  variant: 'web' | 'liff';
  signupOpen: boolean;
  alreadyPremium: boolean;
  compact?: boolean;
}) {
  if (alreadyPremium) return null;

  // ⚠️ 固定バーは 375px 幅で価格ブロックと並ぶ。compact は詰めて折り返させない。
  const size = compact
    ? 'shrink-0 whitespace-nowrap px-4 py-2.5 text-xs'
    : 'w-full px-8 py-4 text-base sm:w-auto';
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-bold text-white transition-transform active:scale-95 ${size}`;

  if (!signupOpen) {
    return (
      <a href="#notice" className={`${base} bg-gray-800`}>
        {compact ? 'はじまったらお知らせ' : 'はじまったらLINEでお知らせ'}
      </a>
    );
  }

  const applyUrl =
    variant === 'liff'
      ? '/liff/premium-apply?src=lp'
      : 'https://line.chatstudy.jp/liff/premium-apply?src=lp';

  return (
    <a href={applyUrl} className={`${base} bg-amber-500`}>
      申し込みへ進む
    </a>
  );
}

/* ============================================================
 * 本文の中身（文言はここに集約する）
 * ========================================================== */

/** 無料とプレミアムの比較。⚠️ 差がない行も正直に「同じ」と書く。 */
const COMPARISON: {
  label: string;
  free: string;
  premium: string;
}[] = [
  { label: '届く回数', free: '週1回（月曜）', premium: '毎日1問' },
  { label: '届く時間', free: '選べる', premium: '選べる' },
  { label: '1問解く（何問でも）', free: 'same', premium: 'same' },
  { label: '苦手を復習', free: 'same', premium: 'same' },
  { label: 'じっくり学ぶ', free: 'same', premium: 'same' },
  { label: '出題範囲設定', free: 'same', premium: 'same' },
  { label: 'スタ先生に質問', free: 'same', premium: 'same' },
  {
    label: '月額',
    free: '0円',
    premium: `${PRICE_YEN.toLocaleString()}円（税込）`,
  },
];

function ComparisonCell({ value }: { value: string }) {
  if (value === 'same') {
    return (
      <span className="inline-flex items-center justify-center text-gray-500">
        <IconCheck />
        <span className="sr-only">使える</span>
      </span>
    );
  }
  return <span className="text-gray-700">{value}</span>;
}

/**
 * プレミアムで変わること。
 * ⚠️ 断定表現を書かない（「必ず上がる」「みんな続く」は禁止）。「〜しやすい」まで。
 */
const CHANGES: {
  icon: 'inbox' | 'clock' | 'chart';
  title: string;
  body: string;
}[] = [
  {
    icon: 'inbox',
    title: '思い出さなくていい',
    body: '「やらなきゃ」と思い出さなくても、選んだ時間に届きます。あとは開いて、こたえるだけ。',
  },
  {
    icon: 'clock',
    title: '1問は30秒くらい',
    body: `4つからえらぶだけなので、部活で帰りがおそい日でも続けやすい。届く時間は${DELIVERY_HOURS.join(
      '・'
    )}から選べます。`,
  },
  {
    icon: 'chart',
    title: '記録がつながる',
    body: '解いた日がつながると、続けた日数や正答率が「成績・記録」にたまっていきます。',
  },
];

function ChangeIcon({ icon }: { icon: (typeof CHANGES)[number]['icon'] }) {
  if (icon === 'clock') return <IconClock />;
  if (icon === 'chart') return <IconChart />;
  return <IconInbox />;
}

/**
 * 申し込みの手順。中学生は決済できないので「保護者に渡すまで」を見せる。
 * ⚠️ 募集前は「おうちの人に見せる」ボタン自体を出していないので、
 *    ①だけ「はじまったらボタンが出る」と書く（無いボタンを「押すと」と言わない）。
 */
function buildSteps(signupOpen: boolean): { title: string; body: string }[] {
  return [
    {
      title: 'きみがリンクを作る',
      body: signupOpen
        ? 'ボタンを押すと、おうちの人に見せるページのリンクができます。'
        : 'はじまったら、このページにボタンが出ます。押すと、おうちの人に見せるページのリンクができます。',
    },
    ...STEPS_REST,
  ];
}

const STEPS_REST: { title: string; body: string }[] = [
  {
    title: 'おうちの人に見せる',
    body: 'コピーして送るか、「LINEで送る」からそのまま渡せます。',
  },
  {
    title: 'おうちの人が申し込む',
    body: 'お支払いはおうちの人の画面で終わります。きみのスマホで料金がかかることはありません。',
  },
];

/** 保護者向けの事実。⚠️ この箱だけ敬体で書く。 */
const PARENT_FACTS: {
  icon: 'yen' | 'calendar' | 'card' | 'shield';
  title: string;
  body: string;
}[] = [
  {
    icon: 'yen',
    title: `月額 ${PRICE_YEN.toLocaleString()}円（税込）`,
    body: 'お子さまが選んだ時間に、毎日1問が公式LINEへ届きます。',
  },
  {
    icon: 'calendar',
    title: 'いつでも解約できます',
    body: '解約後の請求はありません。やめたあとも、無料の機能はこれまでどおりお使いいただけます。',
  },
  {
    icon: 'card',
    title: 'お支払いはクレジットカード',
    body: '決済は Stripe を利用します。カード情報を当方で保持することはありません。',
  },
  {
    icon: 'shield',
    title: 'お申し込みは保護者の方の画面で',
    body: 'お子さまだけで契約が完了することはありません。本名・住所・学校名などを、こちらから尋ねることもありません。',
  },
];

function ParentFactIcon({
  icon,
}: {
  icon: (typeof PARENT_FACTS)[number]['icon'];
}) {
  if (icon === 'yen') return <IconYen />;
  if (icon === 'calendar') return <IconCalendar />;
  if (icon === 'card') return <IconCard />;
  return <IconShieldCheck />;
}

/**
 * よくある質問（現行 LP の5問を引き継ぐ）。
 * ⚠️「いま無料の機能は有料になるか」は入れない。比較表の下で先に答えているので、
 *    ここに置くと同じ話の繰り返しになる。
 */
function buildFaq(signupOpen: boolean): { q: string; a: string }[] {
  return [
    {
      q: '対応している教科は？',
      a: '歴史・英語・理科・地理です（数学は準備中）。',
    },
    {
      q: '中学生本人が申し込めますか？',
      // ⚠️ 募集前は「このページからリンクを作れる」と書かない（ボタンが無い）。
      a: signupOpen
        ? 'お支払いは保護者の方にお願いしています。このページから、保護者の方に渡すリンクを作れます。'
        : 'お支払いは保護者の方にお願いしています。募集がはじまったら、このページから保護者の方に渡すリンクを作れます。',
    },
    {
      q: '配信をおやすみしているあいだも、お金はかかりますか？',
      a: '加入しているあいだは、毎月の料金がかかります。おやすみしていても、いつでも配信を再開できます。しばらく使わないときは解約もできます。',
    },
    {
      q: 'やめたいときは？',
      a: '解約はいつでもできます。解約後は次の請求はありません。やめたあとも、無料の機能はこれまでどおり使えます。',
    },
    signupOpen
      ? {
          q: 'いつから届きますか？',
          a: 'お申し込みが完了したあと、次に来る配信時刻から毎日届きます。届く時間はあとから「設定・サポート」で変えられます。',
        }
      : {
          q: 'いつ始まりますか？',
          a: 'まだ決まっていません。準備ができしだい、公式LINEでお知らせします。',
        },
  ];
}

/** セクション見出し（アイブロウ → h2）。全セクションで同じ形にする。 */
function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: ReactNode;
}) {
  return (
    <div className="mb-6">
      <p className="mb-1.5 text-xs font-bold tracking-wide text-amber-700">
        {eyebrow}
      </p>
      <h2
        className="text-2xl font-bold leading-snug text-gray-800 [font-feature-settings:'palt'] md:text-3xl"
        style={HEADING_FONT}
      >
        {title}
      </h2>
    </div>
  );
}

/* ============================================================
 * 本体
 * ========================================================== */

export function PremiumLanding({
  variant,
  signupOpen,
  alreadyPremium = false,
}: PremiumLandingProps) {
  useEffect(() => {
    // 見出し用フォント（Zen Maru Gothic）はサイト全体では読み込んでいないので、
    // この LP を開いたときだけ足す（他ページの読み込みを増やさない）。
    const id = 'premium-lp-heading-font';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&display=swap';
    document.head.appendChild(link);
  }, []);

  const faq = buildFaq(signupOpen);
  const showParentLink = signupOpen && !alreadyPremium;

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-gray-800">
      {/* ============= トップバー ============= */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-12 max-w-md items-center justify-between px-5 md:max-w-4xl">
          <span
            className="text-sm font-bold text-gray-800"
            style={HEADING_FONT}
          >
            チャットでスタディ
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-700">
            プレミアムコース
          </span>
        </div>
      </header>

      {/* ============= Hero ============= */}
      <section className="px-5 pb-10 pt-8 md:pb-14 md:pt-12">
        <div className="mx-auto grid max-w-md gap-8 md:max-w-4xl md:grid-cols-2 md:items-center">
          <div>
            {alreadyPremium ? (
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                <IconCheck className="h-3.5 w-3.5" />
                プレミアムコース利用中
              </span>
            ) : (
              !signupOpen && (
                <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800">
                  <IconCalendar className="h-3.5 w-3.5" />
                  準備中 — はじまったら公式LINEでお知らせ
                </span>
              )
            )}

            <h1
              className="text-[28px] font-bold leading-[1.25] text-gray-800 [font-feature-settings:'palt'] md:text-4xl"
              style={HEADING_FONT}
            >
              毎日1問、
              <br className="sm:hidden" />
              きみの時間にとどく。
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
              無料は月曜だけ。プレミアムは、毎日。
              選んだ時間に公式LINEへ1問とどきます。
            </p>

            <div className="mt-6 border-t border-gray-200 pt-5">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-5xl font-bold tabular-nums text-gray-800">
                  ¥{PRICE_YEN.toLocaleString()}
                </span>
                <span className="text-sm font-bold text-gray-600">
                  /月（税込）
                </span>
              </div>
              {/* ⚠️ 値ごろ感は言い換えまで。「最安」「日本一」は書かない（景表法）。 */}
              <p className="mt-1.5 text-sm text-gray-500">1日あたり約16円</p>
            </div>

            <div className="mt-5 space-y-2.5">
              <PrimaryCta
                variant={variant}
                signupOpen={signupOpen}
                alreadyPremium={alreadyPremium}
              />
              {showParentLink && <ParentLinkCta variant={variant} />}
            </div>

            {!signupOpen && !alreadyPremium && (
              <p
                id="notice"
                className="mt-4 scroll-mt-4 border-l-2 border-amber-300 pl-3 text-xs leading-relaxed text-gray-600"
              >
                いまは準備中です。はじまったら、この公式LINEでお知らせします。
              </p>
            )}
          </div>

          <WeekStrip />
        </div>
      </section>

      {/* ============= ちがいはひとつ ============= */}
      <section className="bg-white px-5 py-12 md:py-16">
        <div className="mx-auto max-w-md md:max-w-2xl">
          <SectionHeading
            eyebrow="ちがいはひとつ"
            title={
              <>
                無料とプレミアム、
                <br className="sm:hidden" />
                ちがいは“届く回数”だけ
              </>
            }
          />
          <table className="w-full table-fixed border-collapse text-[11px] sm:text-xs">
            <thead>
              <tr>
                <th className="w-[40%] pb-2 text-left">
                  <span className="sr-only">項目</span>
                </th>
                <th className="w-[30%] border-b-2 border-gray-200 pb-2 text-center font-bold text-gray-500">
                  無料
                </th>
                <th className="w-[30%] border-b-2 border-amber-400 pb-2 text-center font-bold text-amber-700">
                  プレミアム
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-b border-gray-100">
                  <th
                    scope="row"
                    className="py-2.5 pr-2 text-left font-bold leading-snug text-gray-700"
                  >
                    {row.label}
                  </th>
                  <td className="py-2.5 text-center leading-snug">
                    <ComparisonCell value={row.free} />
                  </td>
                  <td className="bg-amber-50 py-2.5 text-center font-bold leading-snug">
                    <ComparisonCell value={row.premium} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 rounded-xl bg-[#FAF9F7] p-3 text-xs leading-relaxed text-gray-600">
            いま使えているものは、これからも無料のままです。
            プレミアムを始めても、始めなくても、そこは変わりません。
          </p>
        </div>
      </section>

      {/* ============= 届くと何が変わる ============= */}
      <section className="bg-[#F5F3F0] px-5 py-12 md:py-16">
        <div className="mx-auto max-w-md md:max-w-4xl">
          <SectionHeading eyebrow="届くと" title="毎日とどくと、こうなる" />
          <div className="grid gap-3 md:grid-cols-3">
            {CHANGES.map((item) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-4 md:flex-col"
              >
                <IconTile>
                  <ChangeIcon icon={item.icon} />
                </IconTile>
                <div className="min-w-0">
                  <p
                    className="mb-1 text-sm font-bold text-gray-800"
                    style={HEADING_FONT}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed text-gray-600">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============= 1か月でとどく数 ============= */}
      <section className="bg-white px-5 py-12 md:py-16">
        <div className="mx-auto max-w-md md:max-w-2xl">
          <SectionHeading
            eyebrow="1か月で"
            title="とどく問題の数がちがいます"
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-gray-200 bg-[#FAF9F7] p-4 text-center">
              <p className="text-xs font-bold text-gray-500">無料</p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-gray-700">
                {FREE_PER_MONTH}
                <span className="ml-0.5 text-sm font-bold">問</span>
              </p>
              <p className="mt-1 text-[11px] text-gray-500">月曜だけ</p>
            </div>
            <div className="rounded-2xl border-2 border-amber-300 bg-white p-4 text-center">
              <p className="text-xs font-bold text-amber-700">プレミアム</p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-amber-600">
                {PREMIUM_PER_MONTH}
                <span className="ml-0.5 text-sm font-bold">問</span>
              </p>
              <p className="mt-1 text-[11px] text-gray-500">毎日1問</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-gray-500">
            どちらも「1問解く」で、自分から何問でも解けます。
          </p>
        </div>
      </section>

      {/* ============= 申し込みはおうちの人と ============= */}
      <section className="bg-[#F5F3F0] px-5 py-12 md:py-16">
        <div className="mx-auto max-w-md md:max-w-2xl">
          <SectionHeading
            eyebrow="申し込みのしかた"
            title="申し込みは、おうちの人と"
          />
          <ol className="space-y-2.5">
            {buildSteps(signupOpen).map((step, i) => (
              <li
                key={step.title}
                className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-4"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-800">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* ⚠️ この箱だけ敬体（読むのは保護者）。 */}
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
            <p
              className="mb-4 text-base font-bold text-gray-800"
              style={HEADING_FONT}
            >
              保護者の方へ
            </p>
            <ul className="space-y-3.5">
              {PARENT_FACTS.map((fact) => (
                <li key={fact.title} className="flex gap-3">
                  <IconTile>
                    <ParentFactIcon icon={fact.icon} />
                  </IconTile>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-800">
                      {fact.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
                      {fact.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-gray-500">
              <a href={LEGAL_URL} className="underline">
                特定商取引法に基づく表記
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ============= よくある質問 ============= */}
      <section className="bg-white px-5 py-12 md:py-16">
        <div className="mx-auto max-w-md md:max-w-2xl">
          <SectionHeading eyebrow="よくある質問" title="気になるところ" />
          <div className="space-y-2">
            {faq.map((qa, i) => (
              <details
                key={qa.q}
                open={i === 0}
                className="group rounded-2xl border border-gray-200 bg-[#FAF9F7] px-4 py-3 open:border-amber-200 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-gray-800 [&::-webkit-details-marker]:hidden">
                  <span>{qa.q}</span>
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <IconPlus className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-2.5 border-t border-gray-200 pt-2.5 text-xs leading-relaxed text-gray-600">
                  {qa.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============= 最後の CTA ============= */}
      <section className="px-5 py-12 md:py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-gray-200 bg-white p-6 text-center md:max-w-2xl">
          <h2
            className="text-xl font-bold leading-snug text-gray-800 md:text-2xl"
            style={HEADING_FONT}
          >
            {alreadyPremium
              ? '今日も1問、とどきます'
              : signupOpen
                ? 'おうちの人に、相談してみよう'
                : 'はじまったら、いちばんに知らせます'}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-gray-600 md:text-sm">
            {alreadyPremium
              ? '設定した時間に毎日1問。時間は「設定・サポート」からいつでも変えられます。'
              : 'いまの機能は、これからも無料のまま使えます。'}
          </p>
          <div className="mt-5 flex flex-col items-center gap-2.5">
            <PrimaryCta
              variant={variant}
              signupOpen={signupOpen}
              alreadyPremium={alreadyPremium}
            />
            {showParentLink && (
              <div className="w-full text-left">
                <ParentLinkCta variant={variant} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============= フッター ============= */}
      <footer className="border-t border-gray-200 px-5 py-8 pb-24 text-center text-xs text-gray-500 md:pb-8">
        <p className="mb-2 font-bold text-gray-700" style={HEADING_FONT}>
          チャットでスタディ
        </p>
        <p className="mb-2">
          <a href={CONTACT_URL} className="underline">
            お問い合わせ
          </a>
          <span className="mx-2 text-gray-300">|</span>
          <a href={LEGAL_URL} className="underline">
            特定商取引法に基づく表記
          </a>
        </p>
        <p className="text-gray-400">
          © {new Date().getFullYear()} チャットでスタディ
        </p>
      </footer>

      {/* ============= スマホの固定バー ============= */}
      {/* ⚠️ ここに「準備中」の注意を足さない（hero のチップ・CTA・#notice の3つだけ）。 */}
      {!alreadyPremium && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white px-4 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 leading-tight">
              <p className="text-base font-bold tabular-nums text-gray-800">
                ¥{PRICE_YEN.toLocaleString()}
                <span className="ml-1 text-[11px] font-bold text-gray-500">
                  /月（税込）
                </span>
              </p>
              <p className="text-[10px] text-gray-500">1日あたり約16円</p>
            </div>
            <PrimaryCta
              variant={variant}
              signupOpen={signupOpen}
              alreadyPremium={alreadyPremium}
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default PremiumLanding;
