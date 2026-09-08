/**
 * プレミアムコースの案内 LP（ルート `/premium`）。
 *
 * ## 2026-09-08 に中身を入れ替えた理由
 * 直前版（2026-08-18）は「毎日配信＋記述の即採点＋スタ先生ほぼ無制限＋賢いAI＋イラスト見放題」の
 * **5大特典を ¥680 で売る LP** だった。だがオーナー決定でプランは
 * **「問題が毎日とどく」だけ・月額 ¥480** に単純化された。
 * - 旧版の AI 系特典（記述採点 / 無制限チャット / 上位モデル / イラスト見放題）は
 *   **AI の実費が価格を上回る**ため、この価格のプランには含めない。ここから削除した。
 * - 画像 `/images/premium/grading.png`（記述採点の絵）も、売っていない機能の絵なので外した。
 *
 * ## 2026-09-08（2回目）: 見た目の作り直し
 * 「チープすぎる。シンプルでいいけど、プロが作ったような見やすさが欲しい」という指摘への対応。
 * - **絵文字アイコンを全廃**し、インラインSVG（線画・24px・amber-100 のタイル）に置き換えた。
 *   絵文字は端末ごとに色も形も変わるので、規約の「紫禁止」すら守れない（実際に紫の絵文字が出ていた）。
 * - **ヒーローのイラスト（`/images/premium/hero.png`）をやめ、LINEトークの再現（CSSだけ）にした**。
 *   絵の背景が箱より狭く、右側にクリーム色の帯が出て「壊れて見える」状態だったのが直接の理由。
 *   ついでに「実際に何が届くのか」を1画面で見せられる。保護者向けの `parent.png` も同じ理由で外した。
 * - **空白の帯**（スクロールすると何も無い画面が出る）の原因は、`max-w-3xl`（768px）の
 *   細い1カラムに短いセクションを積み、セクション間に 160px 以上の余白を置いていたこと。
 *   1568px 幅では左右がほぼ空になり、着地する位置によっては1画面まるごと余白に見えた。
 *   **JS（IntersectionObserver / opacity-0）や min-height の問題ではない**ので、
 *   横幅（max-w-6xl のグリッド）と中身の密度、帯の塗り分けで解消している。
 *   ⚠️ ここに「スクロールしたら現れる」演出を足さないこと。JS のタイミングで本文が消える。
 *
 * ## 書くときの原則
 * - ⚠️ **いま無料で使えているものを、有料側に書かない。** 2026-08-17 に全ユーザーへ
 *   「いま使っているものは、これからも無料のまま」と告知済み。ここで裏切らない。
 *   とくに **「1問解く」は無料のまま・回数制限なし**。プレミアムの差は
 *   「自分から開かなくても届く」ことだけ、と正直に書く。
 * - ⚠️ **募集前は申し込みを受け付けない**（`SIGNUP_OPEN`）。AIチャットにも
 *   「準備中・まだ募集していない」と案内させているので、LPだけ先に走らせない。
 * - ⚠️ **優位性の言い切りを書かない**（景表法）。「日本一」「最安」「必ず点が上がる」は禁止。
 *   価格の言い換え（1日あたり約16円 / ジュース1本より安い）までにとどめる。
 * - デザイン規約（`docs/design-guide.md`）: アクセントは amber-500、背景 #FAF9F7、
 *   セクション区切りは #F5F3F0、グラデーション禁止、影は shadow-sm まで、indigo/purple 禁止。
 */
import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * 申し込みの受付を開いているか。
 *
 * ⚠️ `false` のあいだは CTA が「はじまったらお知らせ」になり、決済へは進ませない。
 * 開くときは `functions` 側の `PREMIUM_FLOW_ENABLED` と**同時に**切り替えること
 * （`docs/operations/premium-dormant-inventory.md` の再開チェックリスト）。
 */
const SIGNUP_OPEN = false;

/**
 * LINE のブランドカラー（LINE Green）。
 *
 * ⚠️ `docs/design-guide.md` ではグリーンは「正解」のセマンティックカラーだが、
 *    **公式LINEへ誘導するボタンだけはブランド側の規定が優先**する例外。
 *    アンバーで塗ると「LINEのボタン」だと認識されず、タップ率が落ちる。
 *    この色をLINE導線以外に使わないこと。
 */
const LINE_GREEN = '#06C755';

/** 月額（税込）。⚠️ ここを変えたら「1日あたり約16円」の文言も直す。 */
const PRICE_YEN = 480;
const FN_BASE = 'https://asia-northeast1-chatstudy-63477.cloudfunctions.net';
const CONTACT_URL = 'https://line.chatstudy.jp/liff/contact';
/** 特定商取引法に基づく表記（`src/App.tsx` の `/legal` = `LegalNoticePage`）。 */
const LEGAL_URL = 'https://www.chatstudy.jp/legal';

/** 見出し用フォント（`docs/design-guide.md`）。本文は Noto Sans JP のまま。 */
const HEADING_FONT = { fontFamily: "'Zen Maru Gothic', sans-serif" };

/** いまも無料で使えるもの（＝有料側に移さないと約束したもの）。 */
const FREE_ITEMS: string[] = [
  '週1回（月曜）に届く1問',
  '「1問解く」でいつでも何問でも',
  '苦手を復習',
  'じっくり学ぶ（暗記カード・4択クイズ）',
  '出題範囲設定',
  '参考書 19冊・93単元を読む',
  'スタ先生に質問・理解度チェック',
];

/**
 * 配信時刻の選択肢。
 *
 * ⚠️ 実装（`src/pages/LiffSettingsPage.tsx` の `HOURS`）と**同じ表記**にすること。
 *    LPだけ「16時」と書くと、設定画面の「夕方4時」と結びつかない。
 */
const DELIVERY_HOURS: string[] = [
  '朝6時',
  '朝7時',
  '夕方4時',
  '夕方6時',
  '夜8時',
];

/* ============================================================
 * アイコン（線画・24px・stroke 1.75）
 * ⚠️ 絵文字は使わない。端末ごとに色・形が変わり、デザイン規約（紫禁止）を守れない。
 * ========================================================== */

interface IconProps {
  className?: string;
}

/** 線画アイコンの共通ラッパー。 */
function Icon({
  className = 'h-6 w-6',
  children,
}: IconProps & { children: ReactNode }) {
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
function IconInbox({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M3 13h4l1.5 2.5h7L17 13h4" />
      <path d="M5.5 5.5h13l2.5 7.5v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4l2.5-7.5Z" />
    </Icon>
  );
}

/** 時間。 */
function IconClock({ className }: IconProps) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </Icon>
  );
}

/** もう1問（追加）。 */
function IconPlusCircle({ className }: IconProps) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8.5v7M8.5 12h7" />
    </Icon>
  );
}

/** 安心（守られている）。 */
function IconShieldCheck({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M12 3.5 5 6v5.5c0 4 2.9 7.4 7 8.5 4.1-1.1 7-4.5 7-8.5V6l-7-2.5Z" />
      <path d="m9.2 11.8 2 2 3.6-3.8" />
    </Icon>
  );
}

/** 支払い（カード）。 */
function IconCard({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M6.5 14.5h3" />
    </Icon>
  );
}

/** 会話・質問。 */
function IconChat({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M20 12.5c0 3.6-3.6 6.5-8 6.5-.9 0-1.8-.1-2.6-.3L5 20.5l1-3.2C4.7 16.1 4 14.4 4 12.5 4 8.9 7.6 6 12 6s8 2.9 8 6.5Z" />
    </Icon>
  );
}

/** カレンダー（毎日）。 */
function IconCalendar({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3.5v3M16 3.5v3" />
    </Icon>
  );
}

/** チェック（無料のまま使えるもの）。 */
function IconCheck({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Icon>
  );
}

/** プラス（FAQ の開閉。開くと 45度回して × に見せる）。 */
function IconPlus({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M12 6v12M6 12h12" />
    </Icon>
  );
}

/** 円（料金）。 */
function IconYen({ className }: IconProps) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m9 8.5 3 3.5 3-3.5M9.5 13h5M9.5 15.5h5M12 12v4" />
    </Icon>
  );
}

/** アイコンを載せるタイル（40px・amber-100 / amber-600）。 */
function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
      {children}
    </span>
  );
}

interface Benefit {
  /** アイコンの種類。⚠️ 絵文字ではなく、上の線画アイコンに対応するキー。 */
  icon: 'inbox' | 'clock' | 'plus';
  title: string;
  body: string;
  free: string;
}

/**
 * プレミアムで増えること。**無料との差**を必ず並べて書く。
 *
 * ⚠️ 3つだけ。ここに AI の機能（記述採点・無制限チャット・イラスト）を足さない。
 *    ¥480 に含まれるのは「毎日とどく」ことだけ。
 */
const BENEFITS: Benefit[] = [
  {
    icon: 'inbox',
    title: '問題が、毎日とどく',
    body: '登録した時間に、毎日1問。「やらなきゃ」と思い出さなくても、届いたから開くだけ。それが毎日つづきます。',
    free: '無料は週1回（月曜）だけ',
  },
  {
    icon: 'clock',
    title: '届く時間は、自分で選べる',
    body: `${DELIVERY_HOURS.join('・')}から選べます。朝の支度前でも、部活のあとでも、自分の生活に合う時間に。あとから何度でも変えられます。`,
    free: '無料も時間は選べます',
  },
  {
    icon: 'plus',
    title: '届いた日は、そのまま「もう1問」',
    body: '届いた1問を解いたあと、「1問解く」を押せば何問でも続けられます。回数の制限はありません。乗ってきた日は、そのまま進めます。',
    free: '無料と同じ（ここは差をつけません）',
  },
];

function BenefitIcon({ icon }: { icon: Benefit['icon'] }) {
  if (icon === 'clock') return <IconClock />;
  if (icon === 'plus') return <IconPlusCircle />;
  return <IconInbox />;
}

interface QA {
  q: string;
  a: string;
}

// ⚠️「いま無料の機能は有料になるか」は入れない。
//    冒頭の「まず、大事なこと」で先に答えているので、FAQ に置くと同じ話の繰り返しになる。
const FAQ: QA[] = [
  {
    q: '対応している教科は？',
    a: '歴史・英語・理科・地理です（数学は準備中）。',
  },
  {
    q: '中学生本人が申し込めますか？',
    a: 'お支払いは保護者の方にお願いしています。このページから、保護者の方に渡すリンクを作れます。',
  },
  {
    q: '配信をおやすみしているあいだも、お金はかかりますか？',
    a: '加入しているあいだは、毎月の料金がかかります。おやすみしていても、いつでも配信を再開できます。しばらく使わないときは解約もできます。',
  },
  {
    q: 'やめたいときは？',
    a: '解約はいつでもできます。解約後は次の請求はありません。やめたあとも、無料の機能はこれまでどおり使えます。',
  },
  {
    q: 'いつ始まりますか？',
    a: 'まだ決まっていません。準備ができしだい、公式LINEでお知らせします。',
  },
];

/**
 * LINE のふきだしマーク（白抜き）。
 *
 * ⚠️ これは**ロゴそのものではない**。公式の「友だち追加」ボタン画像は
 *    LINE for Business が配布しているので、本番で厳密に合わせるなら
 *    そちらの画像アセットに差し替えること。
 */
function LineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M12 3C6.9 3 2.75 6.36 2.75 10.5c0 3.71 3.29 6.82 7.73 7.41.3.06.71.2.81.46.09.24.06.6.03.84l-.13.79c-.04.23-.19.91.79.5.98-.42 5.28-3.11 7.2-5.32 1.33-1.46 1.97-2.94 1.97-4.68C21.15 6.36 17 3 12 3Z" />
    </svg>
  );
}

/**
 * 申し込みの導線。
 *
 * ⚠️ **ここに来るのは、ほぼ全員が登録ずみの生徒**（公式LINEやAIの案内から来る）。
 *    だから「友だち追加」を出しても意味がない（2026-08-18 指摘）。
 *    中学生は決済できないので、このページの仕事は
 *    **「保護者に渡すリンクを作ってあげる」**こと。そこまでやって初めて決済につながる。
 */
function ApplyCta() {
  const { user, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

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

  if (!SIGNUP_OPEN) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-5 text-left">
        <p className="mb-1.5 flex items-center gap-2 font-bold text-gray-800">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
            <IconCalendar className="h-4 w-4" />
          </span>
          まだ募集していません
        </p>
        <p className="text-sm leading-relaxed text-gray-600">
          準備ができしだい、公式LINEでお知らせします。
          いまの機能はぜんぶ無料で使えるので、そのまま続けてね。
        </p>
      </div>
    );
  }

  // できあがったリンク。コピーとLINE共有の両方を出す（片方だけだと詰まる）。
  if (link) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-white p-5 text-left">
        <p className="mb-2 font-bold text-gray-800">
          おうちの人に、このリンクを見せてね
        </p>
        <p className="mb-4 text-xs leading-relaxed text-gray-500">
          プレミアムコースの説明と、お申し込みのページです。2週間で使えなくなります。
        </p>
        <p className="mb-4 break-all rounded-xl bg-[#FAF9F7] p-3 text-xs">
          {link}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(link)}
            className="flex-1 rounded-full border-2 border-gray-200 bg-white py-3 font-bold text-gray-700 transition-transform active:scale-95"
          >
            リンクをコピー
          </button>
          <a
            href={`https://line.me/R/share?text=${encodeURIComponent(
              `チャットでスタディのプレミアムコースだよ。見てもらえるとうれしいです。
${link}`
            )}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full py-3 font-bold text-white transition-transform active:scale-95"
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

  // 未ログインなら、まず LINE ログイン（/scope・/ai と同じ方式）。
  if (!user) {
    return (
      <div>
        <Link
          to="/welcome?next=/premium"
          className="inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-bold text-white shadow-sm transition-transform active:scale-95"
          style={{ backgroundColor: LINE_GREEN }}
        >
          <LineIcon />
          おうちの人にわたすリンクを作る
        </Link>
        <p className="mt-3 text-xs text-gray-500">
          LINEでログインすると、その場でリンクが作れます
        </p>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={createLink}
        disabled={busy}
        className="rounded-full bg-amber-500 px-8 py-4 text-base font-bold text-white shadow-sm transition-transform active:scale-95 disabled:opacity-60"
      >
        {busy ? '作成中…' : 'おうちの人にわたすリンクを作る'}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-gray-500">
        お支払いは保護者の方の画面で行います。
        <br />
        きみのスマホで料金が発生することはありません。
      </p>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}

/* ============================================================
 * レイアウトの部品
 * ========================================================== */

/** セクションの見出し（アイブロウ → h2 → リード文）。全セクションで同じ形にする。 */
function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <p className="mb-3 text-xs font-bold tracking-[0.2em] text-amber-600">
        {eyebrow}
      </p>
      <h2
        className="text-balance text-3xl font-bold leading-tight tracking-tight text-gray-800 [font-feature-settings:'palt'] md:text-4xl"
        style={HEADING_FONT}
      >
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
          {lead}
        </p>
      )}
    </div>
  );
}

/**
 * ヒーローの「LINEトーク」再現（CSSだけ・画像なし）。
 *
 * ⚠️ イラストを置くより、**実際に届くもの**を見せるほうが説明が要らない。
 *    問題文・選択肢は実在の出題に合わせた見本（歴史）。
 */
function TalkMock() {
  return (
    <div className="mx-auto w-full max-w-[320px]">
      <div className="rounded-[2rem] border border-gray-200 bg-white p-3 shadow-sm">
        <div className="rounded-[1.6rem] bg-[#F5F3F0] px-3 pb-4 pt-3">
          <div className="mb-3 flex items-center gap-2 border-b border-gray-200 pb-2">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: LINE_GREEN }}
            >
              <IconChat className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-bold text-gray-700">
              チャットでスタディ
            </span>
          </div>

          <p className="mb-3 text-center">
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold tabular-nums text-gray-500">
              朝7:00
            </span>
          </p>

          <div className="mb-2 max-w-[85%] rounded-2xl rounded-tl-md border border-gray-200 bg-white px-3 py-2 text-[12px] leading-relaxed text-gray-700">
            おはよう。今日の1問がとどいたよ。
          </div>

          <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-gray-200 bg-white p-3">
            <p className="mb-1.5 text-[10px] font-bold tracking-wide text-amber-600">
              今日の1問 ・ 歴史
            </p>
            <p className="mb-2.5 text-[13px] font-bold leading-snug text-gray-800">
              鎌倉幕府を開いたのは、だれ？
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {['源頼朝', '平清盛', '足利尊氏', '北条時宗'].map((choice) => (
                <span
                  key={choice}
                  className="rounded-lg border border-gray-200 px-2 py-1.5 text-center text-[11px] text-gray-600"
                >
                  {choice}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 「毎日つづく」ことを1目盛りで見せる */}
      <div className="mt-5 flex items-center justify-center gap-1.5">
        <span className="mr-1 text-xs font-bold text-gray-500">毎日</span>
        {['月', '火', '水', '木', '金', '土', '日'].map((day) => (
          <span
            key={day}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-700"
          >
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

/** 無料とプレミアムの比較。⚠️ 差がない行も正直に同じと書く。 */
const COMPARISON: { label: string; free: string; premium: string }[] = [
  { label: '届く頻度', free: '週1回・月曜', premium: '毎日' },
  { label: '1か月に届く数', free: '4〜5問', premium: '約30問' },
  { label: '届く時間', free: '選べる', premium: '選べる' },
  { label: '「1問解く」で追加', free: '何問でも', premium: '何問でも' },
  { label: '料金', free: '¥0', premium: `¥${PRICE_YEN.toLocaleString()}` },
];

/** 申し込みの手順。中学生は決済できないので「保護者に渡すまで」を見せる。 */
const STEPS: { n: string; title: string; body: string }[] = [
  {
    n: '1',
    title: 'リンクを作る',
    body: '下のボタンを押すと、おうちの人に見せるページのリンクができます。',
  },
  {
    n: '2',
    title: 'おうちの人に見せる',
    body: 'コピーして送るか、「LINEで送る」からそのまま渡せます。きみが解いた問題数も一緒に伝わります。',
  },
  {
    n: '3',
    title: 'おうちの人が申し込む',
    body: 'お支払いはおうちの人の画面で完了します。きみのスマホで料金が発生することはありません。',
  },
];

/** 保護者向けの事実。 */
const PARENT_FACTS: {
  icon: 'yen' | 'calendar' | 'card' | 'shield';
  t: string;
  d: string;
}[] = [
  {
    icon: 'yen',
    t: `月額 ¥${PRICE_YEN.toLocaleString()}（税込）`,
    d: 'お子さまが選んだ時間に、毎日1問が公式LINEへ届きます。',
  },
  {
    icon: 'calendar',
    t: 'いつでも解約できます',
    d: '解約後は次の請求はありません。解約後も、無料の機能はこれまでどおりお使いいただけます。',
  },
  {
    icon: 'card',
    t: 'お支払いはクレジットカード',
    d: '決済は Stripe を利用します。カード情報を当方で保持することはありません。',
  },
  {
    icon: 'shield',
    t: 'お申し込みは保護者の方の画面で',
    d: 'お子さまだけで契約が完了することはありません。',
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

export function PremiumLandingPage() {
  useEffect(() => {
    document.title = 'プレミアムコース｜チャットでスタディ';
    // 見出し用フォント（Zen Maru Gothic）はサイト全体では読み込んでいないので、
    // この LP を開いたときだけ追加する（他ページの読み込みを増やさない）。
    const id = 'premium-lp-heading-font';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div className="bg-[#FAF9F7] text-gray-800">
      {/* ============= Hero ============= */}
      <section className="px-5 pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            {!SIGNUP_OPEN && (
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold text-amber-800">
                <IconCalendar className="h-4 w-4" />
                準備中 — まだ募集していません
              </span>
            )}
            <h1
              className="text-balance text-4xl font-bold leading-[1.15] tracking-tight text-gray-800 [font-feature-settings:'palt'] md:text-5xl"
              style={HEADING_FONT}
            >
              問題が、
              <span className="underline decoration-amber-400 decoration-4 underline-offset-[6px]">
                毎日
              </span>
              とどく。
              <br />
              プレミアムコース
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
              無料だと、問題が届くのは週1回（月曜）だけ。
              プレミアムなら、自分で選んだ時間に、毎日1問とどきます。
            </p>

            <div className="mt-7 border-t border-gray-200 pt-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-4xl font-bold tabular-nums text-gray-800 md:text-5xl">
                  ¥{PRICE_YEN.toLocaleString()}
                </span>
                <span className="text-sm font-bold text-gray-600">
                  / 月（税込）
                </span>
                <span className="text-sm text-gray-500">1日あたり約16円</span>
              </div>
              {/* ⚠️ 値ごろ感は「言い換え」まで。「最安」「日本一」は書かない（景表法）。 */}
              <p className="mt-2 text-sm text-gray-500">
                ジュース1本より安い金額です。
              </p>
            </div>

            <div className="mx-auto mt-6 max-w-md md:mx-0">
              <ApplyCta />
            </div>
          </div>

          <div className="md:col-span-5">
            <TalkMock />
          </div>
        </div>
      </section>

      {/* ============= いまも無料 ============= */}
      <section className="border-t border-gray-200 bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="まず、大事なこと"
            title="いま使えているものは、ぜんぶ無料のままです"
            lead="プレミアムを始めても、これらが使えなくなることはありません。"
          />
          <ul className="mx-auto grid max-w-4xl gap-2.5 sm:grid-cols-2">
            {FREE_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-[#FAF9F7] px-4 py-3.5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-sm leading-snug text-gray-700 md:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============= こんな人に ============= */}
      <section className="bg-[#F5F3F0] px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="こんな人に"
            title="心あたり、ありますか？"
            lead="どれかに当てはまるなら、「届く」だけで変わることがあります。"
          />
          <ul className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <IconCalendar />,
                text: '月曜だけだと、次の週まで忘れてしまう',
              },
              {
                icon: <IconChat />,
                text: '自分からアプリを開くのが、なんとなく苦手',
              },
              {
                icon: <IconClock />,
                text: 'テスト前だけじゃなく、毎日少しずつやりたい',
              },
            ].map((item) => (
              <li
                key={item.text}
                className="flex h-full flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6"
              >
                <IconTile>{item.icon}</IconTile>
                <p className="text-base font-bold leading-relaxed text-gray-800">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============= プレミアムで増えること ============= */}
      {/* ⚠️ 3つだけ。AI の機能をここに足さない（¥480 に含まれていない）。 */}
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="プレミアムでできること"
            title="ちがうのは、この3つです"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <article
                key={b.title}
                className="flex h-full flex-col rounded-2xl border border-gray-200 bg-[#FAF9F7] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-bold tabular-nums tracking-widest text-amber-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <IconTile>
                    <BenefitIcon icon={b.icon} />
                  </IconTile>
                </div>
                <h3
                  className="mb-2 text-lg font-bold leading-snug tracking-tight text-gray-800 [font-feature-settings:'palt']"
                  style={HEADING_FONT}
                >
                  {b.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-gray-600">
                  {b.body}
                </p>
                <span className="mt-auto inline-flex w-fit rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-500">
                  {b.free}
                </span>
              </article>
            ))}
          </div>
          {/* ⚠️ ここを隠さない。「1問解く」は無料のままなので、
              知らずに課金させると 2026-08-17 の約束を裏切ることになる。 */}
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-gray-500">
            ※「1問解く」で自分から解くのは、無料のままです。
            プレミアムのちがいは「自分から開かなくても、届く」ことです。
          </p>
        </div>
      </section>

      {/* ============= 無料とのちがい ============= */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            eyebrow="くらべてみると"
            title="無料と、どこが違う？"
          />
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-gray-200 bg-[#FAF9F7] text-center text-xs font-bold md:text-sm">
              <span className="px-3 py-3.5" />
              <span className="px-3 py-3.5 text-gray-500">無料</span>
              <span className="bg-amber-100 px-3 py-3.5 text-amber-800">
                プレミアム
              </span>
            </div>
            <div className="divide-y divide-gray-200">
              {COMPARISON.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[1.2fr_1fr_1fr] items-stretch text-center"
                >
                  <span className="px-3 py-4 text-left text-xs font-bold text-gray-700 md:text-sm">
                    {row.label}
                  </span>
                  <span className="px-3 py-4 text-sm tabular-nums text-gray-600 md:text-base">
                    {row.free}
                  </span>
                  <span className="bg-amber-50 px-3 py-4 text-sm font-bold tabular-nums text-amber-700 md:text-base">
                    {row.premium}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-gray-500">
            ※「約30問」は、30日ある月のめやすです。
            どちらも「1問解く」で、自分から何問でも解けます。
          </p>
        </div>
      </section>

      {/* ============= おうちの人に相談する ============= */}
      {/* ⚠️ 中学生は決済できない。だから「申し込む」ではなく
          **「おうちの人に渡すまで」**を導線として見せる。
          募集前でも手順は見せておく（何をすればいいか分かっていれば、開始時に動ける）。 */}
      <section id="apply" className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="申し込みのしかた"
            title="おうちの人に、相談してみよう"
          />
          <ol className="relative mx-auto grid max-w-4xl gap-8 md:grid-cols-3 md:gap-6">
            <span
              className="absolute left-[12%] right-[12%] top-5 hidden h-px bg-gray-200 md:block"
              aria-hidden="true"
            />
            {STEPS.map((step) => (
              <li key={step.n} className="relative text-center md:text-left">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 font-bold text-white ring-8 ring-white">
                  {step.n}
                </span>
                <p className="mb-1.5 font-bold text-gray-800">{step.title}</p>
                <p className="text-sm leading-relaxed text-gray-600">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-12 max-w-md text-center">
            <ApplyCta />
          </div>
        </div>
      </section>

      {/* ============= 保護者の方へ ============= */}
      <section className="bg-[#F5F3F0] px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="保護者の方へ"
            title="料金と、お支払いのこと"
          />
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {PARENT_FACTS.map((item) => (
              <div
                key={item.t}
                className="flex h-full gap-4 rounded-2xl border border-gray-200 bg-white p-5"
              >
                <IconTile>
                  <ParentFactIcon icon={item.icon} />
                </IconTile>
                <div className="min-w-0">
                  <p className="mb-1 font-bold text-gray-800">{item.t}</p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {item.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-8 max-w-2xl text-center">
            <p className="text-sm leading-relaxed text-gray-600">
              学習の記録はお子さまごとに保存されます。個人情報（本名・住所・学校名など）を、
              こちらから尋ねることはありません。
            </p>
            <p className="mt-4 text-xs text-gray-500">
              <a href={LEGAL_URL} className="underline hover:text-gray-700">
                特定商取引法に基づく表記
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ============= FAQ ============= */}
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="よくある質問" title="気になるところ" />
          <div className="space-y-3">
            {FAQ.map((qa, i) => (
              <details
                key={qa.q}
                open={i === 0}
                className="group rounded-2xl border border-gray-200 bg-[#FAF9F7] px-5 py-4 open:border-amber-200 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-gray-800 [&::-webkit-details-marker]:hidden">
                  <span className="text-sm md:text-base">{qa.q}</span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <IconPlus className="h-4 w-4 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 border-t border-gray-200 pt-3 text-sm leading-relaxed text-gray-600">
                  {qa.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============= 最終 CTA ============= */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center md:px-12">
          <h2
            className="text-balance text-2xl font-bold leading-tight tracking-tight text-gray-800 [font-feature-settings:'palt'] md:text-3xl"
            style={HEADING_FONT}
          >
            {SIGNUP_OPEN
              ? 'おうちの人に、相談してみよう'
              : 'はじまったら、いちばんに知らせます'}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-600 md:text-base">
            {SIGNUP_OPEN
              ? 'リンクを作って見せるだけ。お支払いはおうちの人の画面で完了します。いつでもやめられます。'
              : 'いまは公式LINEの機能を、ぜんぶ無料で使ってみてください。'}
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <ApplyCta />
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 px-5 py-10 pb-28 text-center text-xs text-gray-500 md:pb-10">
        <p className="mb-3 font-bold text-gray-700">チャットでスタディ</p>
        <p className="mb-3">
          <a href={LEGAL_URL} className="underline hover:text-gray-700">
            特定商取引法に基づく表記
          </a>
          <span className="mx-2 text-gray-300">|</span>
          <a href={CONTACT_URL} className="underline hover:text-gray-700">
            お問い合わせ
          </a>
        </p>
        <p className="text-gray-400">
          © {new Date().getFullYear()} チャットでスタディ
        </p>
      </footer>

      {/* ============= スマホの固定バー ============= */}
      {/* ⚠️ 募集前は押せないボタンにする（決済へ進ませない）。 */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            <p className="text-lg font-bold tabular-nums text-gray-800">
              ¥{PRICE_YEN.toLocaleString()}
              <span className="ml-1 text-xs font-bold text-gray-500">
                / 月（税込）
              </span>
            </p>
            <p className="text-[11px] text-gray-500">1日あたり約16円</p>
          </div>
          {SIGNUP_OPEN ? (
            <a
              href="#apply"
              className="rounded-full bg-gray-800 px-6 py-3 text-sm font-bold text-white transition-transform active:scale-95"
            >
              申し込みのしかた
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="rounded-full bg-gray-300 px-6 py-3 text-sm font-bold text-gray-600"
            >
              準備中
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PremiumLandingPage;
