/**
 * 「イラストで流れを確認」（教材カードのカルーセル）の、副作用なしのロジック。
 *
 * 回答後の「つづけて学ぼう」から開く。**reply で返すので配信枠は消費しない**が、
 * 画像は1セット5〜6枚あり、無制限に開かれると通信量と Storage の転送量が伸びる。
 * そこで**無料は1日2回まで**にし、プレミアムは無制限にする。
 *
 * ⚠️ ここには Firestore も LINE も出てこない（テストしやすさのため）。
 *    読み書きは `lineWebhook.handleMaterialPostback` が担当する。
 */
import type { MaterialSet } from './generated/material-carousel-index.generated';

/** 無料ユーザーが1日に開ける回数。 */
export const MATERIAL_DAILY_LIMIT = 2;

/** `users/{uid}.materialView` に持つ状態。 */
export interface MaterialViewState {
  /** 集計対象の JST 日（YYYY-MM-DD）。今日と違えば 0 から数え直す */
  dateJST?: string;
  /** その日に開いた**単元名**。同じ単元を何度開いても1つ */
  units?: string[];
  /** 旧形式（単元を持たずに回数だけ数えていたころ）の残り。読むだけ */
  count?: number;
}

export interface MaterialViewDecision {
  allowed: boolean;
  /** 今日すでに開いた**単元の数**（当日でなければ 0） */
  used: number;
  /** これを開いたあとに残る回数。プレミアムは null（無制限） */
  remaining: number | null;
  /** 同じ単元をもう一度開いた（枠を使わない）か */
  repeat: boolean;
  /** 開けたときに書き戻す状態 */
  nextState: { dateJST: string; units: string[]; count: number };
}

/**
 * 開いてよいかを決める。
 *
 * ⚠️ **数えるのは「開いた回数」ではなく「開いた単元の数」**。
 *    同じ単元をもう一度開いても、届くのは**まったく同じ5枚**なので、
 *    それで枠を1つ使わせるのは取り上げているだけになる。
 *    読み返し・見直しは何度でもできる（テスト前にこそ見返す）。
 *
 * ⚠️ **プレミアムは数えない。** 上限が無いのにカウンタだけ回すと、
 *    あとで「無料に戻ったら初日から上限」という分かりにくい挙動になる。
 */
export function evaluateMaterialView(options: {
  plan: 'free' | 'premium';
  state: MaterialViewState | undefined;
  todayJST: string;
  /** これから開こうとしている単元名 */
  unit: string;
}): MaterialViewDecision {
  const { plan, state, todayJST, unit } = options;
  const isToday = state?.dateJST === todayJST;

  const units =
    isToday && Array.isArray(state?.units)
      ? state.units.filter(
          (u): u is string => typeof u === 'string' && u !== ''
        )
      : [];
  // 旧形式（回数だけ）のドキュメントが同じ日に残っていることがある。
  // どの単元だったかは分からないので、**多いほう**を使った数とみなす（甘くしない）。
  const legacy =
    isToday && typeof state?.count === 'number' && state.count > 0
      ? Math.floor(state.count)
      : 0;
  const used = Math.max(units.length, legacy);
  const repeat = units.includes(unit);

  if (plan === 'premium') {
    return {
      allowed: true,
      used,
      remaining: null,
      repeat,
      nextState: { dateJST: todayJST, units, count: used },
    };
  }

  // 同じ単元は枠を使わない（中身が同じなので）
  if (repeat) {
    return {
      allowed: true,
      used,
      remaining: Math.max(0, MATERIAL_DAILY_LIMIT - used),
      repeat: true,
      nextState: { dateJST: todayJST, units, count: used },
    };
  }

  if (used >= MATERIAL_DAILY_LIMIT) {
    return {
      allowed: false,
      used,
      remaining: 0,
      repeat: false,
      nextState: { dateJST: todayJST, units, count: used },
    };
  }

  const nextUnits = [...units, unit];
  return {
    allowed: true,
    used,
    remaining: MATERIAL_DAILY_LIMIT - nextUnits.length,
    repeat: false,
    nextState: {
      dateJST: todayJST,
      units: nextUnits,
      // 旧形式しか見ない古いコードが残っていても数が合うように、両方書く
      count: Math.max(nextUnits.length, legacy + 1),
    },
  };
}

/**
 * カルーセルのバブル1つ。
 *
 * 見た目の決まりごとは `docs/material-image-guidelines.md` §1 が正本。要点は2つ。
 * - ⚠️ **画像に描いてある文字を、カード側のテキストで繰り返さない**
 *   （見出しはタイトル帯に、まとめはしめの帯に、すでに描いてある）。
 * - ⚠️ **バブルごとに高さの違うものを入れない**。カルーセルは全バブルの高さを
 *   いちばん高いものにそろえるので、1枚だけ背が高いと**残り全部の下に空白**が出る。
 */
function buildBubble(url: string, index: number, total: number): unknown {
  const isLast = index === total - 1;
  return {
    type: 'bubble' as const,
    size: 'mega' as const,
    hero: {
      type: 'image' as const,
      url,
      size: 'full' as const,
      // 生成画像は 1040×1300（4:5）
      aspectRatio: '1040:1300',
      aspectMode: 'fit' as const,
      backgroundColor: '#FAF9F7',
      // ⚠️ action は付けない。Storage の恒久URLを踏ませるのは、
      //    流出・バケット構造の露出を招くわりに得られるのは画像1枚の表示だけ。
    },
    footer: {
      type: 'box' as const,
      layout: 'horizontal' as const,
      paddingAll: '10px',
      contents: [
        {
          type: 'text' as const,
          text: `${index + 1} / ${total}`,
          size: 'xs' as const,
          color: '#F59E0B',
          weight: 'bold' as const,
        },
        {
          type: 'text' as const,
          text: isLast ? 'ここまで' : '→ スワイプでつぎへ',
          size: 'xs' as const,
          color: '#9CA3AF',
          align: 'end' as const,
        },
      ],
    },
  };
}

/** LINE の carousel の上限（バブル数）。 */
export const CAROUSEL_MAX_BUBBLES = 12;

/**
 * 1セットぶんの返信メッセージを作る（案内テキスト＋カルーセル）。
 *
 * 残り回数は**案内テキストの側**に書く。カードに入れると
 * バブルの高さが変わって、上の「空白」問題を自分で踏むことになる。
 */
export function buildMaterialMessages(options: {
  set: MaterialSet;
  /** 残り回数。null は無制限（プレミアム） */
  remaining: number | null;
}): unknown[] {
  const { set, remaining } = options;
  const images = set.images.slice(0, CAROUSEL_MAX_BUBBLES);
  const total = images.length;

  // 「同じ分野は何度でも」を必ず添える。これが無いと、見直したいのに
  // 枠が減るのを恐れて開かなくなる（実際には減らない）。
  const remainText =
    remaining === null
      ? ''
      : remaining > 0
        ? `\n※ 新しい分野は今日あと${remaining}つ見られるよ（同じ分野の見直しは何度でもOK）`
        : '\n※ 新しい分野は今日はここまで（同じ分野の見直しは何度でもOK）';

  return [
    {
      type: 'text' as const,
      text: `［${set.unit}］${total}枚で流れがつかめるよ。横にスワイプしてね👉\n※ ${total}枚目はテスト前用の暗記カード${remainText}`,
    },
    {
      type: 'flex' as const,
      altText: `${set.unit}（${total}枚・横スワイプ）`,
      contents: {
        type: 'carousel' as const,
        contents: images.map((u, i) => buildBubble(u, i, total)),
      },
      // 行動ボタンはバブルの中に置かない（置くと全バブルの下に空白が出る）。
      quickReply: {
        items: [
          {
            type: 'action' as const,
            action: {
              type: 'postback' as const,
              label: '✏️ もう一問解く',
              data: 'type=extra_question&src=material',
              displayText: 'もう一問解く',
            },
          },
        ],
      },
    },
  ];
}

/**
 * 上限に達した人へ返す文。
 *
 * ⚠️ **できないことだけ言って終わらない。** ここで止めると学習そのものが止まる。
 *    いま使える手（もう一問・暗記カード）へ必ず逃がす。
 */
export function buildMaterialLimitText(unitName: string): string {
  return (
    `イラストで見られる新しい分野は、今日はここまでなんだ📚\n` +
    `1日に${MATERIAL_DAILY_LIMIT}つの分野まで見られるから、［${unitName}］はまた明日ひらいてみてね。\n` +
    '今日すでに見た分野なら、何度でも見直せるよ。\n\n' +
    'いまは「もう一問解く」で続きの練習ができるよ✏️'
  );
}
