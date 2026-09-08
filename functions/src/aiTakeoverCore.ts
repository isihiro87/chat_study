/**
 * 「運営が会話に入るあいだ AI を黙らせる」判定（純粋ロジック・副作用なし）。
 *
 * ## なぜ必要か
 * 運営が公式アカウントマネージャーから返信しても、生徒が次に送ったメッセージには
 * **AI が先に反応してしまう**ため、人どうしの会話が成立しない。
 *
 * ## なぜ自動検知できないのか
 * ⚠️ **LINE は「運営がマネージャーから送ったメッセージ」を webhook に流さない。**
 * こちら側のコードからは、人が入ったことを知る手段が無い。だから
 * **明示的に「代わる」と伝える操作**（`type=takeover` postback）が必要になる。
 *
 * ## 止めるのは AI の応答だけ
 * `1問解く` などのボタン操作は生徒の明示的な操作なので止めない。
 * 止めるのは自由文への AI 応答（`handleAiChatWith`）だけ＝**LLM も呼ばない（課金ゼロ）**。
 *
 * ## 必ず自動で戻す
 * 切り忘れると生徒が延々と無視される。`TAKEOVER_DURATION_MS` で自動失効させ、
 * 期限が切れたら何もしなくても AI が再開する。
 */

/** 1回の「代わる」で AI を止める時間。同じボタンを押し直すと延長される。 */
export const TAKEOVER_DURATION_MS = 60 * 60 * 1000;

/** `users/{uid}.aiTakeover` の形。 */
export interface TakeoverState {
  /** この時刻（ms）まで AI を止める。 */
  pausedUntilMs?: number;
  /** 代わり始めた時刻（ms）。表示用。 */
  startedAtMs?: number;
  /**
   * 「いま先生が見てるよ」を返した対象の期間（= その時の `pausedUntilMs`）。
   * 期間ごとに1回だけ返すために持つ（毎回返すとうるさく、人の返信とも混ざる）。
   */
  noticeSentForMs?: number;
  /** 代わった運営の LINE userId。誰が持っているか分かるように。 */
  byAdmin?: string;
}

function readNumber(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

/** 生の値から状態を読む（型が壊れていても落ちない）。 */
export function readTakeover(raw: unknown): TakeoverState {
  const s = (raw ?? {}) as TakeoverState;
  return {
    pausedUntilMs: readNumber(s.pausedUntilMs) ?? undefined,
    startedAtMs: readNumber(s.startedAtMs) ?? undefined,
    noticeSentForMs: readNumber(s.noticeSentForMs) ?? undefined,
    byAdmin: typeof s.byAdmin === 'string' ? s.byAdmin : undefined,
  };
}

/** いま運営が対応中（＝AI を止める）か。 */
export function isTakeoverActive(raw: unknown, nowMs: number): boolean {
  const until = readTakeover(raw).pausedUntilMs;
  return until !== undefined && until > nowMs;
}

/** 残り時間（分）。対応中でなければ 0。 */
export function remainingMinutes(raw: unknown, nowMs: number): number {
  const until = readTakeover(raw).pausedUntilMs;
  if (until === undefined || until <= nowMs) return 0;
  return Math.ceil((until - nowMs) / 60000);
}

/**
 * この期間で「いま先生が見てるよ」をまだ生徒に返していないか。
 *
 * **1期間につき1回だけ**返す。2通目以降は黙る（人が答えるので、
 * ここで機械が喋ると人の返信とぶつかる）。
 */
export function needsStudentNotice(raw: unknown, nowMs: number): boolean {
  if (!isTakeoverActive(raw, nowMs)) return false;
  const s = readTakeover(raw);
  return s.noticeSentForMs !== s.pausedUntilMs;
}

/**
 * 「代わる」を押したときの新しい状態。
 *
 * すでに対応中なら**そこから延長**する（`startedAtMs` は最初のまま）。
 * 延長時は `noticeSentForMs` を引き継がないので、生徒には
 * 「まだ見てるよ」がもう一度だけ届く（放置と区別がつく）。
 */
export function startTakeover(
  raw: unknown,
  nowMs: number,
  adminId: string,
  durationMs: number = TAKEOVER_DURATION_MS
): TakeoverState {
  const prev = readTakeover(raw);
  const wasActive = isTakeoverActive(raw, nowMs);
  return {
    pausedUntilMs: nowMs + durationMs,
    startedAtMs: wasActive ? (prev.startedAtMs ?? nowMs) : nowMs,
    byAdmin: adminId,
  };
}

/** 「AI に戻す」を押したときの状態（期限を過去にする＝即時再開）。 */
export function endTakeover(nowMs: number): TakeoverState {
  return { pausedUntilMs: nowMs - 1 };
}

/**
 * 生徒に返す一言。**人が入ったことを伝えて待たせる**のが目的。
 * 完全な無反応だと「壊れた」「無視された」と受け取られる。
 */
export const STUDENT_WAIT_NOTICE =
  'いま先生が見てくれているよ👀\nちょっとだけ待っててね🙏';

/** postback data に uid を載せるときのキー。 */
export const TAKEOVER_UID_PARAM = 'u';

/**
 * `line:U...` 形式の uid から LINE userId 部分を取り出す。
 * 運営の判定（`ADMIN_LINE_USER_IDS` は `U...` 生の形）と突き合わせるのに使う。
 */
export function toLineUserId(uid: string): string {
  return uid.startsWith('line:') ? uid.slice('line:'.length) : uid;
}
