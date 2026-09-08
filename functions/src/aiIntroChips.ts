/**
 * AI チャットの入口（`ai_intro` postback）で出す質問例チップ（純粋データ）。
 *
 * チップは `message` アクション＝**押すとその文がそのままトークに送られる**。
 * だから通常のフォールバック経路（`handleAiChat`）に自然に流れる……のだが、
 * **他の「テキスト待ち受け」と正面衝突する**。
 *
 * ## ⚠️ 2026-08-17 の事故（本番で発生）
 *
 * ワーク演習の記述問題が出ている最中に「💬 相談したい」を押したところ、
 * 送られた「ちょっと相談したいことがあるんだけど」が**答案として AI 採点され、
 * 0／10点**が記録された（`classifyWorkbookInput` は末尾が「？」でも
 * 質問の言い回しでもないテキストを既定で答案とみなすため）。
 *
 * ```
 * 生徒: ちょっと相談したいことがあるんだけど
 * Bot : ❌ 不正解… 🤖 AI採点: 0／10点
 *       質問ではなく問題への回答を書いてね！
 * ```
 *
 * ## だからここが正本
 *
 * `handleAiIntroPostback`（チップを出す側）と
 * `workbookTopic.classifyWorkbookInput`（テキストを答案か質問かに振り分ける側）が
 * **同じ配列を見る**。完全一致なら絶対に答案として扱わない。
 *
 * **チップを足す・文言を変えるときは必ずここを直すこと。**
 * ここに無いテキストのボタンを増やすと、また採点されて 0 点が付く。
 */

export interface AiIntroChip {
  /** LINE のクイックリプライのラベル（20文字まで）。 */
  label: string;
  /** 押したときに送られる本文。**これが `classifyWorkbookInput` の除外キー**。 */
  text: string;
}

/**
 * 質問例チップ（最大4件までしか出さない＝`handleAiIntroPostback` 側で slice）。
 *
 * 先頭が「さっきの問題」なのは、この入口が**回答後カードからしか出ない**ため
 * （`type=ai_intro&src=post_answer`）。直前に解いた1問は
 * `users/{uid}.lastQuestion` として問題文・選択肢・正解・解説ごと文脈に入っているので、
 * 単元名で聞き直させるより的が絞れて、返ってくる解説も具体的になる。
 */
export const AI_INTRO_CHIPS: readonly AiIntroChip[] = [
  {
    label: '📖 さっきの問題を解説',
    text: 'さっきの問題をもっと詳しく解説して',
  },
  { label: '🔍 私のニガテは？', text: '私のニガテな単元はどこ？' },
  { label: '📷 宿題の写真', text: '宿題の写真を送るから教えて' },
  { label: '💬 相談したい', text: 'ちょっと相談したいことがあるんだけど' },
] as const;

/** チップ本文の集合（完全一致判定用）。 */
export const AI_INTRO_CHIP_TEXTS: ReadonlySet<string> = new Set(
  AI_INTRO_CHIPS.map((c) => c.text)
);

/** このテキストは AI チップから送られたものか（＝答案として採点してはいけない）。 */
export function isAiIntroChipText(text: string): boolean {
  return AI_INTRO_CHIP_TEXTS.has(text.trim());
}
