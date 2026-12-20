/**
 * Firestore `users/{uid}` のサーバー側型定義。
 *
 * クライアント側の `src/contexts/AuthContext.tsx` の `UserDoc` は LIFF / Web で
 * 表示するための整形済みサブセット。サーバー側（Cloud Functions）は本ファイルの
 * 型を参照する。
 *
 * フィールドはすべて optional 扱いにする（Firestore のドキュメントは段階的に
 * 拡張されるため、古いドキュメントには新フィールドが存在しないことが多い）。
 */

import type { Timestamp } from 'firebase-admin/firestore';

/** ユーザーの活性状態。最終回答日からの経過日数で算出される。 */
export type UserStatus = 'active' | 'at-risk' | 'dormant' | 'churned';

/**
 * Win-back メッセージのタッチポイント。
 * 値は「最終回答からの経過日数の目安」を表す（命名は -1 オフセット）。
 * - day3  → 最終回答から 4 日目に送信（at-risk 入り）
 * - day5  → 6 日目（at-risk 中の追撃。2026-06 追加）
 * - day7  → 8 日目（dormant 入り）
 * - day10 → 11 日目（dormant 中の追撃。2026-06 追加）
 * - day14 → 15 日目（churned 入り・最終）
 */
export type WinbackTouchpoint = 'day3' | 'day5' | 'day7' | 'day10' | 'day14';

/**
 * ロック可能な月額価格。
 * 480 = 2026-09 再開の「毎日1問が届く」プレミアムコース（現行）。
 * 680 / 980 = 旧プレミアム（体験中ロック / 通常）。既存ユーザーの値として残る。
 */
export type LockedMonthlyPrice = 480 | 680 | 980;

/** 範囲設定ナッジの A/B バリアント（文言別の設定転換を計測するため）。 */
export type ScopeNudgeVariant = 'A' | 'B';

/** プラン種別（既存） */
export type Plan = 'free' | 'premium';

/** プランのソース（既存） */
export type PlanSource = 'trial' | 'paid' | 'trial_expired' | null;

/** 配信時刻（既存。テスト範囲は要件上 6/7/16/17/18/19/20/21 だが旧 18/20 も互換維持） */
export type PreferredHour = 6 | 7 | 16 | 17 | 18 | 19 | 20 | 21;

/** Win-back 送信履歴の1件 */
export interface WinbackHistoryEntry {
  variationId: string;
  sentAt: Timestamp;
}

/** Trial 期間中の機能利用状況（D-10 アクティベーション可視化用） */
export interface TrialUsage {
  extraQuestionCount: number;
  jikkuriOpened: boolean;
  weakReviewUsed: boolean;
}

/** Trial リマインダー送信履歴（milestone 別） */
export interface TrialReminderHistory {
  day1?: Timestamp;
  day2?: Timestamp;
  day3?: Timestamp;
  day3Parent?: Timestamp;
  day4?: Timestamp;
  day5?: Timestamp;
  day6?: Timestamp;
  day7Morning?: Timestamp;
  day7Evening?: Timestamp;
  day7Night?: Timestamp;
}

/** Trial 期限切れ後フォローアップ送信履歴 */
export interface PostTrialFollowupHistory {
  day15?: Timestamp;
  day30?: Timestamp;
}

/** Onboarding 未完了リマインダー送信履歴 */
export interface OnboardingReminderHistory {
  day1?: Timestamp;
  day3?: Timestamp;
  day7?: Timestamp;
}

/** Win-back 送信履歴（タッチポイント別） */
export interface WinbackHistory {
  day3?: WinbackHistoryEntry[];
  day5?: WinbackHistoryEntry[];
  day7?: WinbackHistoryEntry[];
  day10?: WinbackHistoryEntry[];
  day14?: WinbackHistoryEntry[];
}

/** フォールバック AI チャットの 1 ターン（user / model）。 */
export interface AiChatTurn {
  role: 'user' | 'model';
  text: string;
}

/**
 * 最後に出題した問題のスナップショット（`users/{uid}.lastQuestion`）。
 * AI チャットボットが直近の問題について解説できるよう、正解・解説まで含めて保持する。
 */
export interface LastQuestionSnapshot {
  /** Firestore `questions` のドキュメント ID。 */
  id: string;
  /** 単元名（questions.topic）。 */
  topic: string;
  /** 問題文。 */
  text: string;
  /** 4 択の選択肢。 */
  choices: string[];
  /** 正解の選択肢インデックス（0-3）。 */
  correctChoiceId: number;
  /** 解説文。 */
  explanation: string;
  /**
   * 公式LINE がこの問題を**送った時刻**（ms・2026-08-06 追加）。
   *
   * AI の会話履歴には「公式LINEが何を送ったか」が入らないため、
   * 〔生徒の発言〕→〔問題の配信〕→〔生徒の発言②〕という順番のとき、
   * AI からは配信が見えず**②を①の続き**と誤解していた。
   * `aiChat.lastChatAt` と比べれば配信が AI の返信より後かが分かる。
   */
  sentAtMs?: number;
}

/**
 * フォールバック AI チャット（Gemini）のユーザー別状態。
 * コスト管理のための日次カウントと、文脈維持のための直近会話履歴を持つ。
 */
export interface AiChatState {
  /** 当日カウントの基準となる JST 日付（YYYY-MM-DD）。日付が変わると count リセット。 */
  dateJST?: string;
  /** 当日の AI 応答利用回数。 */
  count?: number;
  /** 直近の会話履歴（user/model 交互。プラン別の上限ターンでトリミング）。 */
  history?: AiChatTurn[];
  /** 最終 AI 応答日時。 */
  lastChatAt?: Timestamp;
  /**
   * AI 注意書きを最後に表示した JST 月（YYYY-MM）。
   * 当月と異なる（未設定含む）なら、その月の最初の応答に注意書きを添える。
   */
  lastDisclaimerMonth?: string;
  // ---- 2026-08-06 追加 ----
  /** 当月の使用回数の基準となる JST 月（YYYY-MM）。 */
  monthJST?: string;
  /** 当月の使用回数（無料の月次上限＝公平性の判定に使う）。 */
  monthCount?: number;
  /** リセットされない通算の使用回数（計測用。`count` は日次でリセットされるため）。 */
  totalCount?: number;
  /** 初回利用日時（2026-08-06 以降に初めて使った人だけ入る）。 */
  firstChatAt?: Timestamp;
  /** 検索的想起を最後に行った JST 日（無料は1日1回まで）。 */
  recallDateJST?: string;
  /** AI 設定ページ（`/ai`）の案内チップを出した日時。**1人1回だけ**出す判定に使う。 */
  personaPromptedAt?: Timestamp;
  /** インターネット検索の回数の基準となる JST 日付。 */
  searchDateJST?: string;
  /** その日の検索回数（既定 3回/日で打ち止め）。 */
  searchCount?: number;
}

/**
 * `users/{uid}` の完全型。
 *
 * 既存ドキュメントには新フィールドが存在しないことがあるため、ほぼ全フィールドが optional。
 * 読み取り側は必ず undefined を考慮すること。
 */
export interface UserDoc {
  // === 基本情報 ===
  lineUserId?: string;
  displayName?: string;
  nickname?: string | null;
  grade?: '中1' | '中2' | '中3';
  subject?: 'history' | 'english';
  preferredHour?: PreferredHour;

  /**
   * 毎日配信→週1配信の切替案内（新規=登録7日目 / 既存=14日目）を送った日時。
   * `dailyQuiz` が二重送信を防ぐためのフラグ（2026-06 配信モデル）。
   */
  deliveryTransitionNotifiedAt?: Timestamp;

  // === プラン関連 ===
  plan?: Plan;
  planSource?: PlanSource;
  premiumUntil?: Timestamp;
  trialStartedAt?: Timestamp;
  trialExpiredAt?: Timestamp;
  richMenuType?: 'free' | 'trial' | 'premium';

  /**
   * つづもん（PDF問題集＋参考書）のライセンス登録状態。
   * ライセンスコード（TZM-XXXX-XXXX）を LINE で送ると
   * `handleTsudumonActivation` が書き込む。ワーク演習・参考書のつづ先生対話の
   * ゲート判定は `tsudumonCore.evaluateTsudumonAccess` がこのスナップショット
   * だけで行う（license doc はホットパスで読まない）。
   * 正本は tsudumonLicenses/{code}（revoke 等はそちらを更新→再登録で反映）。
   */
  tsudumon?: {
    code: string;
    plan: '中1' | '中2' | '中3' | 'set';
    years: number;
    activatedAt: Timestamp;
    expiresAt: Timestamp;
  };

  // === 活性状態（新規・休眠ユーザー除外システム用） ===

  /**
   * 活性状態。`recalculateUserStatuses` cron で日次更新される。
   * 既存ドキュメントは "active" として扱う。
   */
  status?: UserStatus;

  /**
   * 公式 LINE アカウントをブロック中かどうか。
   * webhook の `unfollow` イベント受信時に true、`follow` (再フォロー) で false。
   * `true` のユーザーには cron 系 push (dailyQuiz / trialDrip* / winback /
   * onboardingReminder / abandonReminder / postTrialFollowup / premiumNudge /
   * firstExtraFollowup) を送らない。
   */
  blocked?: boolean;

  /** ブロック発生（unfollow 受信）日時 */
  blockedAt?: Timestamp;

  /** 再フォロー（follow 受信）日時 */
  unblockedAt?: Timestamp;

  /**
   * ユーザー自身による配信一時停止フラグ（設定メニューの「配信をおやすみ」）。
   * true の間は cron 由来 push（dailyQuiz / 週1 / 移行案内 / Win-back）を送らない。
   * reply 系（1問解く / 苦手復習 / AIチャット / 範囲設定）は停止中も使える。
   * 解除は resume_delivery postback または復帰キーワード（handleRestartIntent）。
   */
  deliveryPaused?: boolean;

  /** 配信一時停止した日時 */
  deliveryPausedAt?: Timestamp;

  /** 配信を再開した日時 */
  deliveryResumedAt?: Timestamp;

  /**
   * ショートドラマの案内を送った記録（scripts/send-youtube-ab-test.ts が書く）。
   * これがある人にだけ、AI が案内の中身を知った状態で返事をする。
   */
  videoNotice?: { sentAtMs: number };

  /** 最終回答日時。`onAnswerCreated` で更新される。 */
  lastAnsweredAt?: Timestamp;

  /** status が最後に変わった日時。Win-back 送信判定の起点。 */
  statusChangedAt?: Timestamp;

  // === Win-back 関連（新規） ===

  /** 最終 Win-back 送信日時（粗い重複回避用） */
  lastWinbackAt?: Timestamp;

  /** Win-back 送信履歴（タッチポイント別、過去90日分） */
  winbackHistory?: WinbackHistory;

  // === Trial 関連（新規） ===

  /** Trial 中の機能利用状況 */
  trialUsage?: TrialUsage;

  /** Trial リマインダー送信履歴（milestone 別マップ） */
  lastTrialReminderAt?: TrialReminderHistory;

  /** Trial 期限切れ後フォローアップ送信履歴 */
  postTrialFollowupAt?: PostTrialFollowupHistory;

  // === 価格ロック関連（新規） ===

  /** 価格ロックが有効な期限。trial 中なら trialStartedAt + 7日。 */
  priceLockExpiresAt?: Timestamp;

  /** 登録時に確定した永続価格。 */
  lockedMonthlyPrice?: LockedMonthlyPrice;

  /** Win-back で価格ロック再オープンした日時（trial 経験者・生涯1回） */
  priceLockReopenedAt?: Timestamp;

  /** 価格ロック再オープン使用済みフラグ（true なら再度の再オープン不可） */
  priceLockReopenUsed?: boolean;

  // === Onboarding 関連（新規拡張） ===

  /**
   * Onboarding 状態（既存）。
   * ⚠️ 完了は `"complete"`（webhook / remindIncompleteOnboarding の実書き込み）。
   * かつて型が `"completed"` になっていて実体と不一致だった（集計スクリプトが
   * 完了 0% と誤表示していた原因）。実データに合わせて `"complete"` を正とする。
   */
  onboardingState?:
    | 'started'
    | 'awaiting_name'
    | 'awaiting_grade'
    | 'awaiting_subject'
    | 'awaiting_hour'
    | 'reminded'
    | 'complete';

  /** Onboarding 未完了リマインダー送信履歴（Day 1/3/7） */
  onboardingReminderAt?: OnboardingReminderHistory;

  // === テスト範囲設定ナッジ（回答後 push） ===

  /** 範囲設定ナッジを送った累計回数（SCOPE_SETUP_NUDGE_MAX で打ち切り）。 */
  scopeSetupNudgeCount?: number;

  /** 最後に範囲設定ナッジを送った日時。 */
  lastScopeSetupNudgeAt?: Timestamp;

  /**
   * 範囲設定ナッジの A/B バリアント（uid 固定）。文言別の設定転換を計測する。
   */
  scopeSetupNudgeVariant?: ScopeNudgeVariant;

  // === プレミアム申込フォーム離脱検知（新規） ===

  /** プレミアム申込フォーム到達日時 */
  premiumApplicationStartedAt?: Timestamp;

  /** プレミアム申込フォーム離脱リマインド送信日時 */
  abandonedApplicationReminderAt?: Timestamp;

  // === 学習状態（既存） ===

  /** 連続学習日数。dormant 移行時にリセット。 */
  dayStreak?: number;

  /** 最終学習日（JST 日付文字列、既存） */
  lastStudiedDateJst?: string;

  // === フォールバック AI チャット（新規） ===

  /**
   * 2026-08 の配信枠ひっ迫おしらせを reply で届けた時刻（1人1回にするための印）。
   * ⚠️ このおしらせに**単独 push の経路は無い**（枠が無いことを伝えるために枠を使わない）。
   */
  quotaNoticeSentAt?: Timestamp;

  /** Gemini フォールバック応答の日次カウント・会話履歴。 */
  aiChat?: AiChatState;

  /**
   * 「🖼 イラストで流れを確認」（教材カードのカルーセル）の日次記録。
   * 無料は**1日2つの分野**まで（`materialCarouselCore.MATERIAL_DAILY_LIMIT`）、プレミアムは無制限。
   * ⚠️ 数えるのは**回数ではなく分野の数**。同じ分野の見直しは何度でもできる（届くのは同じ画像）。
   * ⚠️ プレミアムのあいだは**増やさない**（無料へ戻った初日にいきなり上限になるため）。
   */
  materialView?: {
    /** 集計対象の JST 日（YYYY-MM-DD） */
    dateJST?: string;
    /** その日に開いた単元名。同じ単元は1つだけ入る */
    units?: string[];
    /** 旧形式（単元名を持たず回数だけ数えていたころ）の名残 */
    count?: number;
  };

  /**
   * 最後に送った教材カード（イラスト）のスナップショット。
   *
   * ⚠️ **AI の会話履歴にはチャットのやり取りしか入らない。** これが無いと、
   * イラストを送った直後に「これどういうこと？」と聞かれても、AI は
   * **何が送られたのかを知らないまま**答えることになる（画像の中身も読めない）。
   * 見出しだけを渡して「何の話か」を分かるようにする。
   */
  lastMaterial?: {
    /** 単元名 */
    unit?: string;
    /** 幹（ひとことで言うと何の話か） */
    trunk?: string;
    /** 1枚目から順に並んだ各枚の見出し */
    titles?: string[];
    /** 送った時刻（ms）。`aiChat.lastChatAt` と比べて会話の順番を判断する */
    sentAtMs?: number;
  };

  /**
   * このユーザーに最後に出題した問題のスナップショット。
   * 問題送信時（毎日配信 / 追加で解く / 苦手復習）に書き込み、AI チャットボットが
   * 「さっきの問題」等の質問に答えられるよう buildSystemPrompt で文脈に注入する。
   * 配信時刻は別フィールド `lastQuestionDeliveredAt` を参照。
   */
  lastQuestion?: LastQuestionSnapshot;

  /**
   * 最後に**解答した**問題の ID（重複タップ検知用に既存）。
   *
   * `lastQuestion.id` と一致していれば「直近に届いた問題はもう解いた」＝
   * 画面に正解と解説が出ている状態。`buildLastQuestionContext` はこれを見て、
   * **解答済みなら正解も解説も詳しく説明してよい**に切り替える
   * （まだ解いていない問題の答えを言わない、がカンニング防止の本来の意図）。
   */
  lastAnsweredQuestionId?: string;

  // === ムビスタ（授業動画アプリ）連携（新規 2026-07） ===

  /**
   * 動画学習アプリ「ムビスタ」（chatstudy.jp/mubista）での学習記録。
   * `recordMubistaProgress` Function 経由でのみ書き込む（クライアント直書き禁止）。
   * `buildSystemPrompt` が「スタ先生」の文脈として要約注入する（同一AI体験）。
   * 統合設計: docs/ideas/mubista-line-shared-brain.md
   */
  mubista?: MubistaProgress;

  // === メタ ===
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  lastRichMenuUpdatedAt?: Timestamp;
}

/** ムビスタでの単元ごとの学習サマリ（read 規律のため 1 フィールドに集約）。 */
export interface MubistaUnit {
  /** 単元の表示名（例「鎌倉幕府の成立」） */
  title: string;
  /** 視聴進捗 0..1（最大到達率を保持＝下がらない） */
  progress: number;
  /** 直近視聴日時 */
  viewedAt: Timestamp;
  /** 直近セッションのクイズ集計 */
  quiz?: {
    asked: number;
    correct: number;
    /** 間違えた概念（重複排除・最大 8 件） */
    wrongConcepts: string[];
  };
}

/** 横断の「直近まちがえた概念」（LINE 声かけ用）。 */
export interface MubistaWrong {
  unit: string;
  concept: string;
  at: Timestamp;
}

/** `users/{uid}.mubista` の全体。 */
export interface MubistaProgress {
  lastViewedAt: Timestamp;
  /** 直近に見た単元 id */
  lastUnit: string;
  /** 単元 id → サマリ（最大 40 件・古い viewedAt から間引き） */
  units: Record<string, MubistaUnit>;
  /** 横断・最大 10 件・新しい順 */
  recentWrong: MubistaWrong[];
  /** ムビスタAIとの会話の軽い要約（任意・フェーズ4） */
  aiSummary?: string;
}

/**
 * UserDoc から `WinbackHistoryEntry[]` を取得するヘルパー。
 * 未定義時は空配列を返す。
 */
export function getWinbackHistoryFor(
  user: UserDoc,
  touchpoint: WinbackTouchpoint
): WinbackHistoryEntry[] {
  return user.winbackHistory?.[touchpoint] ?? [];
}
