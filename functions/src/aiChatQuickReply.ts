/**
 * AI 応答に添える Quick Reply の組み立て（純粋ロジック）。
 *
 * AI が正しく操作を案内しても、ユーザーがその操作をしない取りこぼしが実会話で
 * 多かったため、話題に応じたワンタップ導線を応答に添える。
 * **チップは reply に載るだけなので配信枠もコストも増えない。**
 *
 * URL（LIFF）は `lineWebhook` の定数を**引数で受け取る**。ここで再定義すると
 * 値が二重管理になり、片方だけ更新される事故になるため。
 *
 * 副作用なし・環境非依存（`lineWebhook` / firebase-admin を import しない）。
 */

/** Quick Reply の最小形（`aiReplySplit.buildReplyMessages` に渡す形）。 */
export interface AiQuickReply {
  items: Array<{ type: 'action'; action: Record<string, string> }>;
}

type QuickReplyItem = AiQuickReply['items'][number];

/** LINE の Quick Reply は詰め込みすぎると読まれない。3件までに絞る。 */
export const MAX_QUICK_REPLY_ITEMS = 3;

/** チップに使う URL（`lineWebhook` から渡す）。 */
export interface QuickReplyUrls {
  /** 「じっくり学ぶ」の LIFF URL */
  units: string;
  /** お問い合わせの LIFF URL */
  contact: string;
  /** AI 設定ページ（`/ai`）。1回だけ出す案内チップに使う */
  aiSettings?: string;
}

/**
 * AI 設定ページ（`/ai`）への案内チップ。
 *
 * **1人につき1回だけ**、AI からの最初の応答に添える（`aiChat.personaPromptedAt`）。
 * 「AI の名前や話し方を自分で決められる」ことは、言われないと気づけない。
 * かといって毎回出すとうるさいので、最初の1回に絞る。
 */
export function chipAiSettings(url: string): QuickReplyItem {
  return {
    type: 'action',
    action: { type: 'uri', label: '🤖 AIの性格設定', uri: url },
  };
}

/** 「1問解く」（postback は `lineWebhook.handlePostback` に実在するもの）。 */
export function chipExtraQuestion(): QuickReplyItem {
  return {
    type: 'action',
    action: {
      type: 'postback',
      label: '✏️ 1問解く',
      data: 'type=extra_question&src=ai_chat',
      displayText: '1問解く',
    },
  };
}

/** 「苦手を復習」。 */
export function chipWeakReview(): QuickReplyItem {
  return {
    type: 'action',
    action: {
      type: 'postback',
      label: '🔁 苦手を復習',
      data: 'type=weak_review',
      displayText: '苦手を復習',
    },
  };
}

/**
 * 「学年・教科を変更」（postback は `lineWebhook.handlePostback` に実在。1日3回まで）。
 *
 * 「設定変更」（message チップ・配信時刻もまとめて変える動線）ではなくこちらを
 * 使うのは、**教科を変えたいという意図に過不足がない**ため（回数はどちらも1日3回）。
 */
export function chipChangeLearning(): QuickReplyItem {
  return {
    type: 'action',
    action: {
      type: 'postback',
      label: '🎓 学年・教科を変更',
      data: 'type=change_learning&src=ai_chat',
      displayText: '学年・教科を変更',
    },
  };
}

/** 「じっくり学ぶ」（LIFF なので uri アクション）。 */
export function chipDeepStudy(unitsUrl: string): QuickReplyItem {
  return {
    type: 'action',
    action: { type: 'uri', label: '📚 じっくり学ぶ', uri: unitsUrl },
  };
}

/**
 * 教科名（`SUBJECT_AVAILABILITY` の4教科＋生徒が実際に使う言い方）。
 * 準備中の数学・国語も拾う（「数学がやりたい」に何も出さないより、
 * 変更画面で選べる教科を見せたほうが早い）。
 */
const SUBJECT_WORD = /歴史|英語|理科|地理|社会|公民|数学|国語/;

/** 「その教科をやりたい／に変えたい」を表す言い方。 */
const SUBJECT_SWITCH_VERB =
  /したい|やりたい|やる|お願い|ほしい|に変え|に変更|がいい|にして|選び|できる/;

/** 教科をまとめて指す言い方。 */
const ALL_SUBJECTS = /全教科|ぜんきょうか|全部の教科|教科.{0,4}全部/;

/**
 * 教科名の直指定を「教科を変えたい」と解釈する上限文字数。
 *
 * ⚠️ **長文の内容質問で誤爆させないための境界。** 「英語の現在完了について教えて」
 * のような質問にも教科名は出るので、そこで変更チップを出すと的外れなうえ
 * チップ枠（最大3件）を1つ潰す。実測（2026-08-06〜15 の全会話）では
 * 教科変更の発話 56件のうち **52件が20文字以内・中央値7文字**で、
 * 内容質問とはっきり分かれていた。
 */
export const SUBJECT_SWITCH_MAX_LENGTH = 20;

/**
 * **ユーザーの発話**から候補チップを組む（順序＝優先度）。
 *
 * 2026-07-26: 検出する意図を3種から8種に拡充（苦手復習・じっくり学ぶ・
 * 配信おやすみ/再開・お問い合わせ）。
 * 2026-08-15: 教科名の直指定（「理科がしたい」「歴史に変更したい」）を追加。
 */
function intentItemsFromUserText(
  userText: string,
  urls: QuickReplyUrls
): QuickReplyItem[] {
  const items: QuickReplyItem[] = [];

  if (
    /設定変更|せってい|(時間|時刻|教科|学年)[^\n]{0,6}(変え|変更|かえ)/.test(
      userText
    )
  ) {
    items.push({
      type: 'action',
      action: {
        type: 'message',
        label: '⚙ 設定変更をひらく',
        text: '設定変更',
      },
    });
  }
  // 教科名を直に挙げた希望（「理科がしたい」「歴史に変更したい」「全教科」）。
  // ⚠️ 生徒は「教科」という単語を使わないので、上の `設定変更` 判定では
  //    一件も拾えていなかった（実測 0/56）。教科名そのもので拾う。
  if (
    ALL_SUBJECTS.test(userText) ||
    (userText.length <= SUBJECT_SWITCH_MAX_LENGTH &&
      SUBJECT_WORD.test(userText) &&
      SUBJECT_SWITCH_VERB.test(userText))
  ) {
    items.push(chipChangeLearning());
  }
  if (/範囲|単元|習ってない|習っていない|ならってない/.test(userText)) {
    items.push({
      type: 'action',
      action: {
        type: 'postback',
        label: '🎯 出題範囲設定',
        data: 'type=scope_start',
        displayText: '出題範囲設定',
      },
    });
  }
  if (
    /問題|クイズ|解きたい|ときたい|届かない|届いてない|来ない|こない/.test(
      userText
    )
  ) {
    items.push(chipExtraQuestion());
  }
  // 苦手・復習の話題（AI が「苦手を復習」を案内しても押されない取りこぼしが多い）
  if (
    /苦手|にがて|ニガテ|復習|ふくしゅう|まちがえ|間違え|やり直|解き直/.test(
      userText
    )
  ) {
    items.push(chipWeakReview());
  }
  // 暗記カード・まとめて学習したい話題
  if (
    /暗記|カード|フラッシュ|じっくり|まとめて|集中|たくさん解/.test(userText)
  ) {
    items.push(chipDeepStudy(urls.units));
  }
  // 「配信が多い・止めたい」→ ブロックではなく「おやすみ」へ逃がす
  if (
    /うるさい|多すぎ|多い|通知[^\n]{0,4}(切|止|オフ)|止めたい|やめたい|おやすみ|休みたい|送らないで/.test(
      userText
    )
  ) {
    items.push({
      type: 'action',
      action: {
        type: 'postback',
        label: '😴 配信をおやすみ',
        data: 'type=pause_delivery',
        displayText: '配信をおやすみする',
      },
    });
  }
  if (/再開|また送って|また届|もう一度届|復活/.test(userText)) {
    items.push({
      type: 'action',
      action: {
        type: 'postback',
        label: '▶️ 配信を再開',
        data: 'type=resume_delivery',
        displayText: '配信を再開する',
      },
    });
  }
  // AI では解決できない不具合・要望は運営へ
  if (
    /問い合わせ|といあわせ|不具合|バグ|エラー|動かない|直らない|運営に|人に聞/.test(
      userText
    )
  ) {
    items.push({
      type: 'action',
      action: { type: 'uri', label: '📩 お問い合わせ', uri: urls.contact },
    });
  }

  return items;
}

/**
 * **AI が案内した操作**を拾うためのパターン（2026-08-06 追加）。
 *
 * 従来はユーザーの発話だけを見ていたため、
 * 「テストが近いんだけど何すればいい？」→ AI が『出題範囲設定で範囲を決めよう』と
 * 案内しても、発話に「範囲」が無いのでボタンが出なかった。実会話でも
 * **「AI が正しく操作を案内してもユーザーがその操作をしない」取りこぼしが最大の損失**
 * だったので、AI の応答からもボタンを出す。
 *
 * ⚠️ **実在するボタン名をそのまま書いたときだけ**拾う。ユーザー発話と同じ緩い
 * 正規表現をかけると、説明文に出てきただけの「問題」などで誤爆する。ここは表記を
 * 絞って精度を優先する（`aiChatPrompt` のサービス知識に載っている名前と揃えること）。
 *
 * ⚠️ 実行するのは**既存の postback ハンドラ**。AI が直接 Firestore を書くことは無いので、
 * 「範囲設定は確認タップ必須」という設計方針（誤設定＝配信ゼロ）を満たしたまま、
 * 会話から操作へつなげられる。
 */
const MODEL_ACTION_RULES: ReadonlyArray<{
  re: RegExp;
  build: (urls: QuickReplyUrls) => QuickReplyItem;
}> = [
  {
    re: /設定変更/,
    build: () => ({
      type: 'action',
      action: {
        type: 'message',
        label: '⚙ 設定変更をひらく',
        text: '設定変更',
      },
    }),
  },
  {
    re: /出題範囲設定|出題範囲を設定/,
    build: () => ({
      type: 'action',
      action: {
        type: 'postback',
        label: '🎯 出題範囲設定',
        data: 'type=scope_start',
        displayText: '出題範囲設定',
      },
    }),
  },
  // 「学年・教科」という並びは、実会話ではこのボタン（と設定変更フロー）の話に
  // しか出てこなかったので、`を変更` まで求めずここで拾う
  // （「メニューから『学年・教科』を設定してね」等も拾える。実測で誤爆ゼロ）。
  // ⚠️ **「教科を変更」だけには広げない。** AI の説明文（「教科を変更したいときは…」）
  //    に頻出するため、そこまで緩めると毎回チップが出てしまう。
  { re: /学年・教科|学年や教科/, build: () => chipChangeLearning() },
  { re: /1問解く|一問解く|もう1問|もう一問/, build: () => chipExtraQuestion() },
  { re: /苦手を復習|ニガテを復習/, build: () => chipWeakReview() },
  { re: /じっくり学ぶ/, build: (urls) => chipDeepStudy(urls.units) },
  {
    re: /配信をおやすみ|おやすみモード/,
    build: () => ({
      type: 'action',
      action: {
        type: 'postback',
        label: '😴 配信をおやすみ',
        data: 'type=pause_delivery',
        displayText: '配信をおやすみする',
      },
    }),
  },
  {
    re: /配信を再開/,
    build: () => ({
      type: 'action',
      action: {
        type: 'postback',
        label: '▶️ 配信を再開',
        data: 'type=resume_delivery',
        displayText: '配信を再開する',
      },
    }),
  },
  {
    re: /お問い合わせ/,
    build: (urls) => ({
      type: 'action',
      action: { type: 'uri', label: '📩 お問い合わせ', uri: urls.contact },
    }),
  },
];

/** AI の応答から、案内された操作のチップを組む。 */
export function modelActionItems(
  modelText: string | undefined,
  urls: QuickReplyUrls
): QuickReplyItem[] {
  if (!modelText) return [];
  return MODEL_ACTION_RULES.filter((r) => r.re.test(modelText)).map((r) =>
    r.build(urls)
  );
}

/** 同じボタン（label が同一）を重複させない。 */
function dedupeItems(items: QuickReplyItem[]): QuickReplyItem[] {
  const seen = new Set<string>();
  const out: QuickReplyItem[] = [];
  for (const item of items) {
    const key = item.action.label ?? JSON.stringify(item.action);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

/**
 * 話題から Quick Reply を組む。上から順に詰めて最大3件。
 *
 * **AI が案内した操作を優先**する（2026-08-06）。AI が『出題範囲設定で決めよう』と
 * 言っているのに、ユーザー発話由来の別チップで枠が埋まると案内が空振りするため。
 *
 * @param modelText AI の応答本文。省略時は従来どおりユーザー発話だけで判定する。
 */
export function buildIntentQuickReply(
  userText: string,
  urls: QuickReplyUrls,
  modelText?: string,
  /**
   * AI 設定ページの案内を**先頭に1つ**入れる（1人1回だけの初回案内）。
   * 判定は呼び出し側（`aiChat`）が `personaPromptedAt` で行う。
   */
  includeAiSettings = false
): AiQuickReply | undefined {
  const settingsChip =
    includeAiSettings && urls.aiSettings
      ? [chipAiSettings(urls.aiSettings)]
      : [];
  const items = dedupeItems([
    ...settingsChip,
    ...modelActionItems(modelText, urls),
    ...intentItemsFromUserText(userText, urls),
  ]);
  if (items.length === 0) return undefined;
  return { items: items.slice(0, MAX_QUICK_REPLY_ITEMS) };
}

/**
 * AI が使えないとき（1日の上限到達・生成エラー）に添える導線。
 *
 * 40回に到達する子は**最もよく使ってくれている層**なのに、従来は「また明日ね」で
 * 会話が終端していた。AI 以外（1問解く・苦手を復習・じっくり学ぶ）は上限と無関係に
 * 使えるので、そこへ逃がす。
 */
export function buildFallbackQuickReply(urls: QuickReplyUrls): AiQuickReply {
  return {
    items: [chipExtraQuestion(), chipWeakReview(), chipDeepStudy(urls.units)],
  };
}
