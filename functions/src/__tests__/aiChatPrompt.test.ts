// @vitest-environment node
/**
 * AI チャットシステムプロンプトの静的一貫性テスト。
 *
 * 2026-07 の実会話スナップショット分析で、プロンプトの記述漏れ・名称ゆれが
 * そのまま AI の誤案内（偽の実行確認・メニュー名違い・略称捏造 等）になることが
 * 判明した。ここでは「プロンプトが正しい知識・禁止事項を含み続けること」を
 * ビルド時に保証する。文言を変えるときはこのテストも意図的に更新すること。
 *
 * ライブ評価（実際に Gemini に回答させて期待パターンと突き合わせる）は
 * scripts/eval-ai-chat.ts（要 GEMINI_API_KEY・手動実行）。
 */
import { describe, it, expect } from 'vitest';
import {
  buildPushPauseContext,
  buildAugResumeContext,
  buildLastMaterialContext,
  buildQuotaNoticeContext,
  buildSystemPrompt,
  buildUserStateContext,
} from '../aiChatPrompt';
import type { UserDoc } from '../userDocTypes';

const prompt = buildSystemPrompt(undefined);

describe('aiChatPrompt: サービス知識の正本', () => {
  it('サービス名と略称禁止', () => {
    expect(prompt).toContain('チャットでスタディ');
    expect(prompt).toContain('略したり');
    expect(prompt).toContain('ちゃすた'); // 禁止例として明記されている
  });

  it('ペルソナ: スタ先生・一人称わたし', () => {
    expect(prompt).toContain('スタ先生');
    expect(prompt).toContain('一人称は「わたし」');
  });

  it('メニューのボタン名は「出題範囲設定」（テスト範囲設定というボタンは無い）', () => {
    expect(prompt).toContain('ボタン名は「出題範囲設定」');
    expect(prompt).toContain('「テスト範囲設定」というボタンは無い');
  });

  /**
   * 2026-09-09: リッチメニューの左下を「出題範囲設定」→「プレミアム」に差し替えた。
   * 出題範囲設定は「設定・サポート」カードの中のボタンとしてだけ残っている。
   * ここが古いままだと、AI は 3,000 人に**もう存在しないメニューボタン**を案内し続ける
   * （2026-07 に「テスト範囲設定」で同じ事故が起きている）。
   */
  it('⚠️ 出題範囲設定は「設定・サポート」の中（メニュー直下のボタンではない）', () => {
    expect(prompt).toContain(
      'メニューの「設定・サポート」を開いて「出題範囲設定」'
    );
    expect(prompt).not.toContain('メニューの「出題範囲設定」');
    expect(prompt).not.toContain('メニューの『出題範囲設定』');
  });

  it('⚠️ リッチメニューは6つで、左下は「プレミアム」', () => {
    expect(prompt).toContain(
      '「1問解く」「苦手を復習」「じっくり学ぶ」「プレミアム」「成績・記録」「設定・サポート」'
    );
  });

  it('配信頻度: 初期は毎日→週1回（月曜）', () => {
    expect(prompt).toContain('週1回（月曜）');
  });

  /**
   * 2026-08-11 に自動配信を週1（月曜）へ絞った（配信枠節約・ユーザー指示）。
   * プロンプトは機能名を「毎日1問配信」と名乗ったままで、実会話にも
   * 「毎日問題が届く設定になっているよ」という誤案内が残っていた。
   */
  it('機能名として「毎日1問配信」を名乗らない（いまは週1）', () => {
    expect(prompt).not.toContain('毎日1問配信');
    expect(prompt).toContain('問題の自動配信（いまは週1回・月曜）');
  });

  /** 2026-08-15: 「設定変更」を1日1回 → 3回へ（`SETTINGS_CHANGE_DAILY_LIMIT`）。 */
  it('設定変更の回数は1日3回（1回と案内しない）', () => {
    expect(prompt).toContain('どちらも1日3回まで');
    expect(prompt).not.toContain('1日1回まで');
  });

  it('「毎日届く」と言わないガードがある', () => {
    expect(prompt).toContain('「毎日問題が届くよ」と言わない');
    // 毎日解きたい子の受け皿は「1問解く」。
    expect(prompt).toContain('「1問解く」ならいつでも何問でも解ける');
  });

  it('「できないこと」ガード（実行したフリ禁止）', () => {
    expect(prompt).toContain('実行したフリをしない');
    expect(prompt).toContain(
      '「変更したよ」「再開したよ」と実行済みのように言ってはいけない'
    );
    expect(prompt).toContain('「設定が完了したよ」と根拠なく言わない');
  });

  it('教科は1つだけ（追加不可）', () => {
    expect(prompt).toContain('登録できる教科は1つだけ');
  });

  it('料金: いま使える機能は無料', () => {
    expect(prompt).toContain('いま使える機能は、すべて無料');
    expect(prompt).toContain('つづもん');
    expect(prompt).toContain('TZM-');
    expect(prompt).toContain('継続希望');
  });

  it('⚠️ 「全機能無料」と言い切らせない（有料コースを準備中のため）', () => {
    // 言い切ると、プレミアム開始時にAIの案内と食い違う。
    expect(prompt).toContain(
      '「この公式LINEは全機能無料」「これからもずっと全部無料」と言い切らない'
    );
    // 代わりに使う言い方
    expect(prompt).toContain('いま使えているものは、これからも無料のまま');
  });

  it('⚠️ つづもんは終了（買い方・値段を案内しない）', () => {
    // 2026-08-06 に受付を止め、2026-08-15 にサービスとして終了と決めたのに、
    // 一問一答のプロンプトだけ「月額1,280円。くわしくは tsudumon.jp」と
    // 売り続けていた。生徒を行き止まりへ送るので、売り文句が復活したらここで落とす。
    expect(prompt).toContain('サービスを終了');
    expect(prompt).not.toContain('1,280');
    expect(prompt).not.toContain('https://tsudumon.jp/');
  });

  // 2026-09-09: 有料プランは「プレミアムコース」1つだけ（月480円・毎日1問）。
  // 申し込みの受付を開放したので、値段・内容・申し込みの流れを答えてよい。
  it('⚠️ プレミアムコースの値段（480円）と内容（毎日1問）は答えてよい', () => {
    expect(prompt).toContain('プレミアムコース');
    expect(prompt).toContain('480');
    expect(prompt).toContain('毎日1問');
    // 支払うのは保護者（中学生本人に決済させない）
    expect(prompt).toContain('保護者');
  });

  /**
   * 2026-09-09: リッチメニューの左下に「プレミアム」ボタンを足し、同じ日に
   * 申し込みの受付を開放した（`SIGNUP_OPEN=true`）。
   * 「どこで見られるの？」に答えられないと、せっかくのボタンが案内されない。
   */
  it('⚠️ メニューの「プレミアム」→案内ページ→「申し込みへ進む」を案内できる', () => {
    expect(prompt).toContain('メニューに「プレミアム」ボタンがある');
    expect(prompt).toContain('案内ページ');
    expect(prompt).toContain('月額480円（税込）');
    expect(prompt).toContain('申し込みへ進む');
  });

  it('⚠️ 申し込みの受付は開いている（受付前の古い案内が復活したら落とす）', () => {
    // ここが古いままだと、いま申し込める生徒に「まだ受け付けていない」と
    // 誤案内し続ける（3,000人の窓口なので影響が大きい）。
    expect(prompt).toContain('申し込みの受付は開いている');
    expect(prompt).not.toContain('受付はまだ');
    expect(prompt).not.toContain('まだ募集していない');
    expect(prompt).not.toContain('押しても申し込みはできない');
    expect(prompt).not.toContain('申し込みの受付はまだ始まっていません');
    expect(prompt).not.toContain('始まったらこのLINEでお知らせするよ');
  });

  it('⚠️ 支払いは保護者・解約はいつでも（中学生本人だけでは完了しない）', () => {
    expect(prompt).toContain('おうちの人');
    expect(prompt).toContain('中学生本人だけでは申し込みは終わらない');
    expect(prompt).toContain('おうちの人に見せる');
    expect(prompt).toContain('解約はいつでもできて、次の請求はない');
  });

  it('⚠️ AI は決済URL・申込フォームのURLを本文に書かない', () => {
    // 打ち間違い・にせのリンクを防ぐため、案内はメニュー経由までにとどめる。
    expect(prompt).toContain(
      '決済リンク・申し込みフォームのURLを、あなたが本文に書いてはいけない'
    );
    expect(prompt).not.toContain('/liff/premium-apply');
    expect(prompt).not.toContain('checkout.stripe.com');
  });

  it('⚠️ 受付中でも押し売りしない（聞かれたら答える）', () => {
    expect(prompt).toContain('押し売りしない');
    expect(prompt).toContain('聞かれたら答える');
  });

  it('⚠️ 公開されなかった旧プレミアム特典・旧価格を案内しない', () => {
    // 記述採点・イラスト見放題・AI強化・会話回数増は**存在しない**。
    // 旧価格 680/980 も同様。ここが復活すると、無い機能を売り始める。
    expect(prompt).toContain('AIの性能や機能は変わらない');
    expect(prompt).toContain(
      '記述のAI採点・イラスト見放題・会話の回数が増える・AIが賢くなる、といった特典は無い'
    );
    expect(prompt).not.toContain('680');
    expect(prompt).not.toContain('980');
    expect(prompt).not.toContain('イラスト見放題だと案内');
  });

  it('景表法: 断定的な最上級表現をプロンプトで禁じている', () => {
    expect(prompt).toContain(
      '「日本一」「最安」「必ず点が上がる」のような断定はしない'
    );
  });

  it('イラストで流れを確認（歴史のみ・1日2分野・そろっている分野だけ）', () => {
    expect(prompt).toContain('イラストで流れを確認');
    expect(prompt).toContain('1日に2つの分野まで');
    // 同じ分野の見直しは減らない。これを落とすと「見返すと減る」と誤案内する
    expect(prompt).toContain('同じ分野の見直しは何度でもできる');
    // 「あるフリ」をさせないための2点。範囲を外すと存在しない分野を案内し始める。
    expect(prompt).toContain('いまは歴史だけ');
    expect(prompt).toContain('イラストがそろっている分野にだけボタンが出る');
  });

  it('⚠️ AIは自分でイラストを送れない（実行したフリ禁止）', () => {
    expect(prompt).toContain('イラストや画像を自分で送ることはできない');
    expect(prompt).toContain(
      '「いま送るね」「送っておいたよ」と言ってはいけない'
    );
  });

  it('カンニング防止（配信問題の答えは教えない）が残っている', () => {
    expect(prompt).toContain('答えそのもの');
    expect(prompt).toContain('ヒント');
  });

  it('AI自作問題の禁止（公式の1問へ誘導）', () => {
    expect(prompt).toContain('四択問題やクイズを自作して出題しない');
    expect(prompt).toContain('自作の問題は出さず');
  });

  it('few-shot応対例セクションがある', () => {
    expect(prompt).toContain('# 応対例');
  });
});

/**
 * 直近の問題を「解答済みか」で扱いを変える（2026-08-17）。
 *
 * カンニング防止の本来の意図は「**まだ解いていない**問題の答えを言わない」こと。
 * 解答済みなら画面に正解も解説も出ているので、詳しく解説してよい。
 * ⚠️ ここが効かないと、回答後カードの「📖 さっきの問題を解説」を押した生徒に
 *    「自分でタップして答えてね」と返してしまう（もう答えているのに）。
 */
describe('buildLastQuestionContext: 解答済みかどうかで扱いを変える', () => {
  const lastQuestion = {
    id: 'q-history-001',
    topic: '大化の改新',
    text: '大化の改新が始まった年は？',
    choices: ['645年', '710年', '794年'],
    correctChoiceId: 0,
    explanation: '中大兄皇子らが蘇我氏を倒した。',
  };

  it('解答済み（lastAnsweredQuestionId が一致）なら詳しく解説してよい', () => {
    const p = buildSystemPrompt({
      lastQuestion,
      lastAnsweredQuestionId: 'q-history-001',
    } as unknown as UserDoc);
    expect(p).toContain('この問題は本人がすでに解答済み');
    expect(p).toContain('正解も解説も遠慮なく詳しく説明してよい');
    // もう答えているのに「タップして答えて」と言わせない。
    expect(p).toContain('「自分でタップして答えてね」とは言わないこと');
    expect(p).not.toContain('この問題の正解をそのまま教えてはいけない');
  });

  it('未解答なら従来どおり答えを伏せてヒントで導く', () => {
    const p = buildSystemPrompt({ lastQuestion } as unknown as UserDoc);
    expect(p).toContain('この問題の正解をそのまま教えてはいけない');
    expect(p).not.toContain('この問題は本人がすでに解答済み');
  });

  it('別の問題を解答済みでも、直近の問題は未解答扱い', () => {
    const p = buildSystemPrompt({
      lastQuestion,
      lastAnsweredQuestionId: 'q-history-999',
    } as unknown as UserDoc);
    expect(p).toContain('この問題の正解をそのまま教えてはいけない');
  });
});

describe('buildUserStateContext: 実データ注入', () => {
  const ts = (d: Date) => ({ toDate: () => d });
  // 2026-07-15 は水曜日
  const wed = new Date('2026-07-15T12:00:00+09:00');

  it('配信時刻・範囲・学習記録が入る', () => {
    const user = {
      preferredHour: 20,
      testScope: { topics: ['旧石器時代と縄文時代', '弥生時代'] },
      stats: {
        streak: { current: 7, longest: 10 },
        totalAnswered: 42,
        totalCorrect: 30,
      },
    } as unknown as UserDoc;
    const ctx = buildUserStateContext(user, wed);
    expect(ctx).toContain('夜8時');
    expect(ctx).toContain('2単元');
    expect(ctx).toContain('旧石器時代と縄文時代');
    expect(ctx).toContain('連続学習 7日');
    expect(ctx).toContain('累計 42問');
    expect(ctx).toContain('正答率71%');
  });

  it('登録7日以内は毎日配信期間と伝える', () => {
    const user = {
      onboardingStartedAt: ts(new Date('2026-07-12T12:00:00+09:00')),
    } as unknown as UserDoc;
    const ctx = buildUserStateContext(user, wed);
    expect(ctx).toContain('はじめの毎日配信');
  });

  it('8日以降は週1期間・月曜は配信がある日', () => {
    // 2026-07-13 は月曜（週1配信＝月のみの配信日）。
    const mon = new Date('2026-07-13T12:00:00+09:00');
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    const ctx = buildUserStateContext(user, mon);
    expect(ctx).toContain('週1回（月曜）');
    expect(ctx).toContain('配信がある日');
  });

  it('木曜も週1（月のみ）では非配信日になった', () => {
    const thu = new Date('2026-07-16T12:00:00+09:00');
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    expect(buildUserStateContext(user, thu)).toContain('配信が無い日');
  });

  it('水曜も非配信日のまま', () => {
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    const ctx = buildUserStateContext(user, wed);
    expect(ctx).toContain('配信が無い日');
  });

  it('火曜（非配信日）は「配信が無い日」と伝える', () => {
    const tue = new Date('2026-07-14T12:00:00+09:00');
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    const ctx = buildUserStateContext(user, tue);
    expect(ctx).toContain('配信が無い日');
  });

  it('範囲未設定は「学年ぜんぶ」と伝える', () => {
    const ctx = buildUserStateContext({} as UserDoc, wed);
    expect(ctx).toContain('学年ぜんぶから出題中');
  });
});

describe('aiChatPrompt: ユーザー文脈の差し込み', () => {
  it('学年・教科が入る', () => {
    const p = buildSystemPrompt({
      grade: '中2',
      subject: 'history',
    } as UserDoc);
    expect(p).toContain('学年: 中2');
    expect(p).toContain('登録教科: 歴史');
  });

  it('配信おやすみ中の注記が入る', () => {
    const p = buildSystemPrompt({ deliveryPaused: true } as UserDoc);
    expect(p).toContain('配信をおやすみ中');
  });
});

describe('配信一時停止中（2026-07 配信枠ひっ迫）の案内', () => {
  const ts = (d: Date) => ({ toDate: () => d });
  // 停止期間内（PUSH_SUSPENSION_START=7/26 〜 END=8/1）の日時
  const duringPause = new Date('2026-07-28T12:00:00+09:00');

  it('停止対象ユーザーには「自動配信おやすみ中」の知識が入る', () => {
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    const ctx = buildPushPauseContext(
      user as unknown as Record<string, unknown>,
      duringPause
    );
    expect(ctx).toContain('自動でとどく問題配信');
    expect(ctx).toContain('配信ワク');
    expect(ctx).toContain('1問解く');
    expect(ctx).toContain('来月');
  });

  it('登録3日以内の新規ユーザーには入らない（まだ配信が届くため）', () => {
    const user = {
      onboardingStartedAt: ts(new Date('2026-07-27T12:00:00+09:00')),
    } as unknown as UserDoc;
    expect(
      buildPushPauseContext(
        user as unknown as Record<string, unknown>,
        duringPause
      )
    ).toBe('');
  });

  it('停止期間外は入らない（8月に自動復帰）', () => {
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    expect(
      buildPushPauseContext(
        user as unknown as Record<string, unknown>,
        new Date('2026-08-05T12:00:00+09:00')
      )
    ).toBe('');
  });

  it('停止中は状態文脈でも「毎日／週1」と言わない', () => {
    const user = {
      onboardingStartedAt: ts(new Date('2026-05-01T12:00:00+09:00')),
    } as unknown as UserDoc;
    const ctx = buildUserStateContext(user, duringPause);
    expect(ctx).toContain('自動配信をおやすみ中');
    expect(ctx).not.toContain('週1回（月曜）の期間');
  });
});

describe('aiChatPrompt: Bot種別分岐（フェーズ5b）', () => {
  it('一問一答（既定・引数省略）は従来のプロンプトと完全に同一', () => {
    // buildSystemPrompt(undefined) は第2引数を渡さない既存呼び出しパターン。
    // 既定値 'ichimon' と明示的に 'ichimon' を渡した場合が完全一致すること、
    // かつファイル先頭の `prompt`（この変更前から使われている既存定数）とも
    // 一致することを保証し、「一問一答側は無変更」を機械的に検証する。
    const withoutArg = buildSystemPrompt(undefined);
    const withIchimon = buildSystemPrompt(undefined, 'ichimon');
    expect(withoutArg).toBe(prompt);
    expect(withIchimon).toBe(prompt);
  });

  it('つづもん用プロンプトは「全機能無料」を断言しない（むしろ禁止を明示する）', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    // 一問一答プロンプトが使う断言フレーズ（無料と言い切る文）が入っていないこと。
    expect(p).not.toContain('この公式LINEの機能はすべて無料');
    expect(p).not.toContain('お金はかからないから安心してね');
    expect(p).not.toContain('この公式LINEはぜんぶ無料で使えるよ');
    // 「全機能無料」という言い回し自体は、それを言うなという禁止指示として
    // 含まれてよい（断言ではなく禁止）。ここでは禁止指示があることを確認する。
    expect(p).toContain('絶対に言わない');
    expect(p).toContain('全機能無料');
  });

  it('つづもん用プロンプトは月額1,280円・3日間無料お試しに言及する', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('1,280円');
    expect(p).toContain('サブスク');
    expect(p).toContain('3日間');
    expect(p).toContain('お試し');
  });

  it('⚠️ つづもんBotにも「終了」の打ち消しが入る（売り文句の後ろから上書きする）', () => {
    // 商品説明（1,280円・お試し）は残したまま、**最後に**終了で打ち消す構造。
    // これが無いと、LPに「受付を停止しています」と出ているすぐ横で
    // AIが「月額1,280円でお申し込みできます」と答えてしまう。
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('いまの状況');
    expect(p).toContain('「つづもん」はサービスを終了した');
    expect(p).toContain('時期を約束しない');
    // ⚠️ プレミアムコースの案内は**一問一答だけ**。別サービスの窓口で
    //    「準備中です」と言われても、相手には何のことか分からない。
    expect(p).not.toContain('プレミアムコース');
    // 打ち消しは商品説明より**後ろ**にあること（順序が逆だと上書きされない）
    expect(p.lastIndexOf('いまの状況')).toBeGreaterThan(p.indexOf('1,280円'));
  });

  it('つづもん用プロンプトは参考書・問題集・QR・AI採点・理解度チェックを説明する', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('参考書');
    expect(p).toContain('問題集');
    expect(p).toContain('QRコード');
    expect(p).toContain('採点');
    expect(p).toContain('理解度チェック');
  });

  it('つづもん用プロンプトは一問一答固有の機能をつづもんの機能として案内しない', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('つづもんには無い');
    expect(p).toContain('出題範囲設定');
    expect(p).toContain('成績・記録');
  });

  // 2026-07-26 実機事故の回帰テスト:
  // users/{uid} は両Botで共有しているため、一問一答の登録教科（この人は地理）が
  // つづもんのプロンプトに混ざり、「まずは地理の範囲を確認して、ワークのページを
  // 分けて…」と、つづもんに存在しない教科の助言が返った。
  it('つづもん用プロンプトに一問一答の登録教科・配信設定を混ぜない', () => {
    const user = {
      grade: '中2',
      subject: 'geography',
      preferredHour: 20,
      testScope: { topics: ['世界の姿'] },
    } as unknown as UserDoc;
    const p = buildSystemPrompt(user, 'tsudumon');
    expect(p).toContain('学年: 中2'); // 学年は共有情報として使ってよい
    expect(p).not.toContain('登録教科'); // 一問一答の登録教科ブロックを注入しない
    expect(p).not.toContain('夜8時'); // 一問一答の配信時刻
    expect(p).not.toContain('世界の姿'); // 一問一答の出題範囲
    expect(p).toContain('中学歴史');
    // 他教科は「つづもんには無い」と明示する側で登場する（案内するためではない）
    expect(p).toContain('教材はまだ無く');
    expect(p).toContain('存在しない教材を前提にした具体案は出さない');
  });

  it('一問一答用プロンプトには従来どおり登録教科が入る（無改修の確認）', () => {
    const p = buildSystemPrompt(
      { grade: '中2', subject: 'geography' } as unknown as UserDoc,
      'ichimon'
    );
    expect(p).toContain('登録教科: 地理');
  });

  // 2026-07-26: つづもんに「今日の1単元」日次配信を実装したため、
  // 「毎日配信はつづもんに無い」と教えていた記述を撤去した。AIが自社の中心機能を
  // 否定しないよう、逆に「毎日届く」ことを知っている状態を固定する。
  it('つづもん用プロンプトは「今日の1単元」が毎日届くことを知っている', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('今日の1単元');
    expect(p).toContain('https://tsudumon.jp/map/');
    expect(p).not.toContain('毎日決まった時刻に1問届く「毎日配信」');
  });

  it('つづもん用プロンプトと一問一答用プロンプトは別内容', () => {
    const ichimon = buildSystemPrompt(undefined, 'ichimon');
    const tsudumon = buildSystemPrompt(undefined, 'tsudumon');
    expect(tsudumon).not.toBe(ichimon);
  });

  // AIペルソナの名前はBotごとに違う（2026-07-26 改名）。
  // つづもん＝「つづ先生」／一問一答・ムビスタ＝「スタ先生」。取り違えると
  // 生徒から見て別サービスの先生が名乗ることになるので、両方向を固定する。
  it('つづもん用プロンプトのペルソナは「つづ先生」（スタ先生と名乗らない）', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('つづ先生');
    expect(p).toContain('「つづ先生だよ」');
    expect(p).not.toContain('「スタ先生だよ」');
  });
});

describe('つづもん: 教材リンクの説明（2026-07-26 実機事故の回帰）', () => {
  // 単元が特定できた回はシステムがボタンを付けているのに、AIが
  // 「個別のリンクを送る機能はない」と否定してしまった。仕組みを教える文が
  // 消えると同じことが起きるので固定する。
  const p = buildSystemPrompt(undefined, 'tsudumon');

  it('「ボタンが付く」ことを知っている', () => {
    expect(p).toContain('システムがこの返信にボタンを付けて');
  });

  it('「リンクは送れない」と言ってはいけない、と明示されている', () => {
    expect(p).toContain('言ってはいけない');
    expect(p).toContain('実際には出せる');
  });

  it('章番号つきURLを推測で書かないよう禁じている', () => {
    expect(p).toContain('推測で作らない');
    expect(p).toContain('https://tsudumon.jp/map/');
  });
});

describe('つづもん: Web検索の使いどころ', () => {
  const p = buildSystemPrompt(undefined, 'tsudumon');

  // 2026-07-26: 「教材に無いことだけ」と絞りすぎて天気すら検索しなかったため、
  // 「知識で確実に答えられないことは迷わず検索する」へ書き換えた。
  it('日付が絡む質問は必ず検索する、と指示している', () => {
    expect(p).toContain('迷わず検索する');
    expect(p).toContain('あなたの記憶は古い');
    expect(p).toContain('歴史の学習内容そのものは検索しない');
  });

  it('検索結果の扱い（URLを貼らない・推測で埋めない）を指示している', () => {
    expect(p).toContain('URLは貼らない');
    expect(p).toContain('推測で埋めない');
  });
});

describe('つづもん: プロンプトの出し入れ（コスト最適化 2026-07-26）', () => {
  it('ヒント無し（既存の呼び出し）は従来どおり全部入る', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon');
    expect(p).toContain('つづもんの単元一覧');
    expect(p).toContain('復習する」と言われたとき');
    expect(p).toContain('インターネットで調べるとき');
  });

  it('雑談では重いブロック（単元一覧・復習・配信設定）を入れない', () => {
    const p = buildSystemPrompt(undefined, 'tsudumon', {
      promptText: '部活がしんどい',
    });
    expect(p).not.toContain('つづもんの単元一覧');
    expect(p).not.toContain('復習する」と言われたとき');
    expect(p).not.toContain('配信の曜日・時刻を変えたい');
    // サービス知識と教科の範囲は常に入る（誤案内を防ぐため）
    expect(p).toContain('つづもん');
    expect(p).toContain('中学歴史');
  });

  it('話題に応じて必要なブロックだけ入る', () => {
    expect(
      buildSystemPrompt(undefined, 'tsudumon', {
        promptText: 'テストの範囲を登録したい',
      })
    ).toContain('つづもんの単元一覧');
    expect(
      buildSystemPrompt(undefined, 'tsudumon', { promptText: '復習する' })
    ).toContain('復習する」と言われたとき');
    expect(
      buildSystemPrompt(undefined, 'tsudumon', { promptText: '毎日はうるさい' })
    ).toContain('配信の曜日・時刻を変えたい');
    expect(
      buildSystemPrompt(undefined, 'tsudumon', { promptText: '今日の天気は？' })
    ).toContain('インターネットで調べるとき');
  });

  it('不変の知識が先頭・可変の情報が後ろ（キャッシュが効く並び）', () => {
    const p = buildSystemPrompt(
      { grade: '中2' } as unknown as UserDoc,
      'tsudumon',
      { promptText: 'テストの範囲を登録したい' }
    );
    // サービス知識（不変）→ 単元一覧（不変）→ 相手の情報（可変）の順
    expect(p.indexOf('つづもんの単元一覧')).toBeLessThan(
      p.indexOf('今話している相手の情報')
    );
    expect(p.indexOf('あなたは中学生向け教材サービス')).toBe(0);
  });
});

describe('一問一答: プロンプトの出し入れ（コスト最適化 2026-07-26）', () => {
  // 分割前は 11,322 文字を毎ターン全量送っており、入力がコストの約85%を占めていた。
  // 話題別の7ブロック（約37%）を条件付きにする。
  it('ヒント無し（既存の呼び出し・テスト）は従来どおり全部入る', () => {
    const p = buildSystemPrompt(undefined);
    expect(p).toContain('困ったときの対処');
    expect(p).toContain('タイプでスタディ');
    expect(p).toContain('別売の問題集「つづもん」について');
    expect(p).toContain('このサービスを作っている人');
    expect(p).toContain('このトークは運営');
    expect(p).toContain('AIとのじょうずな付き合い方');
    expect(p).toContain('学習の進み方・モチベーション');
  });

  it('ふつうの学習質問では話題別ブロックを入れない（入力を30%以上削る）', () => {
    const full = buildSystemPrompt(undefined);
    const scoped = buildSystemPrompt(undefined, 'ichimon', {
      promptText: '鎌倉幕府はいつできたの？',
    });
    expect(scoped).not.toContain('タイプでスタディ');
    expect(scoped).not.toContain('このサービスを作っている人');
    expect(scoped.length).toBeLessThan(full.length * 0.7);
  });

  it('常時ブロックは話題に関わらず必ず入る（誤案内を防ぐ最低限）', () => {
    const scoped = buildSystemPrompt(undefined, 'ichimon', {
      promptText: '鎌倉幕府はいつできたの？',
    });
    // キャラクター・機能案内・操作方法・できないこと・守ること・料金
    expect(scoped).toContain('スタ先生');
    expect(scoped).toContain('ボタン名は「出題範囲設定」');
    expect(scoped).toContain('実行したフリをしない');
    expect(scoped).toContain('守ること');
    expect(scoped).toContain('いま使える機能は、すべて無料');
    expect(scoped).toContain('Markdown');
  });

  it('料金の節はつづもんブロックが無くても自己完結している', () => {
    const scoped = buildSystemPrompt(undefined, 'ichimon', {
      promptText: '鎌倉幕府はいつできたの？',
    });
    expect(scoped).not.toContain('別売の問題集「つづもん」について');
    // つづもんブロックが落ちても「終了した」ことだけは残る。
    // ⚠️ ここにつづもんの値段や申し込み先を戻さない（つづもんは終了）。
    expect(scoped).toContain('サービスを終了しました');
    // プレミアムの値段・内容・受付中であることは、この一行だけでも分かる。
    expect(scoped).toContain('月額480円');
    expect(scoped).toContain('毎日1問');
    expect(scoped).toContain('申し込みを受け付けています');
    expect(scoped).not.toContain('受付はまだ始まっていません');
    expect(scoped).not.toContain('https://tsudumon.jp/');
    // 「下の節を参照」のような宙に浮く参照を残さない
    expect(scoped).not.toContain('下の節を参照');
    expect(scoped).not.toContain('下の「つづもん」の節');
  });

  it('話題に応じて必要なブロックだけ入る', () => {
    const has = (text: string, block: string) =>
      buildSystemPrompt(undefined, 'ichimon', { promptText: text }).includes(
        block
      );
    expect(has('ボタン押しても反応がない', '困ったときの対処')).toBe(true);
    expect(has('タイピングのゲームってなに？', 'タイプでスタディ')).toBe(true);
    expect(
      has('つづもんっていくら？', '別売の問題集「つづもん」について')
    ).toBe(true);
    expect(has('これ誰が作ってるの？', 'このサービスを作っている人')).toBe(
      true
    );
    expect(has('この会話って見られてるの？', 'このトークは運営')).toBe(true);
    expect(has('宿題の答え教えて', 'AIとのじょうずな付き合い方')).toBe(true);
    expect(has('何日連続で続いてる？', '学習の進み方・モチベーション')).toBe(
      true
    );
  });

  it('不変の知識が先頭・可変の情報が後ろ（キャッシュが効く並び）', () => {
    const p = buildSystemPrompt(
      { grade: '中2', subject: 'history' } as unknown as UserDoc,
      'ichimon',
      { promptText: 'つづもんっていくら？' }
    );
    expect(p.indexOf('あなたは中学生向け学習サービス')).toBe(0);
    // 話題別ブロック（静的）→ 相手の情報（可変）の順
    expect(p.indexOf('別売の問題集「つづもん」について')).toBeLessThan(
      p.indexOf('今話している相手の情報')
    );
  });
});

describe('一問一答: ショートドラマの案内を受け取った人の文脈', () => {
  const HOUR = 3600_000;
  const at = (hoursAgo: number, bot: 'ichimon' | 'tsudumon' = 'ichimon') =>
    buildSystemPrompt(
      {
        videoNotice: { sentAtMs: Date.now() - hoursAgo * HOUR },
      } as never,
      bot,
      { promptText: 'おもしろかった！' }
    );
  const HEAD = '「ショートドラマ」の案内';

  it('案内を受け取っていない人には入れない', () => {
    expect(
      buildSystemPrompt(undefined, 'ichimon', { promptText: '動画みたよ' })
    ).not.toContain(HEAD);
  });

  it('3本の動画と冬休みの案内を載せる', () => {
    for (const s of [
      'xxo60VoRyxs',
      'hzqNnmjYkoM',
      'BVZyEzhWYgQ',
      '冬休み',
      'UC8wN9G_f_-ndSrKT1oYg_Zg',
    ]) {
      expect(at(1)).toContain(s);
    }
    // 案内から外した動画を話題にしない
    expect(at(1)).not.toContain('頭いい奴');
    expect(at(1)).not.toContain('田中くん');
  });

  it('48時間は最優先、その後は控えめ、14日を過ぎたら消える', () => {
    expect(at(1)).toContain('送ったばかりの、とても大事な情報');
    expect(at(72)).toContain(HEAD);
    expect(at(72)).not.toContain('送ったばかりの');
    expect(at(15 * 24)).not.toContain(HEAD);
  });

  it('つづもんBotには入れない', () => {
    expect(at(1, 'tsudumon')).not.toContain(HEAD);
  });
});

describe('一問一答: タイプでスタディの案内（2026-12 リニューアル）', () => {
  const p = buildSystemPrompt(undefined, 'ichimon', {
    promptText: 'タイピングのゲームってなに？',
  });

  it('いまの遊び方を載せる', () => {
    for (const s of [
      '年表タイムトラベル',
      '西暦57年',
      '宝物',
      '全国ランキング',
      'https://www.chatstudy.jp/typing/',
    ]) {
      expect(p).toContain(s);
    }
  });

  it('スマホでも用語一覧は見られると案内し、古い説明を残さない', () => {
    expect(p).toContain('時代別の用語一覧を見られる');
    expect(p).not.toContain('スマホ・タブレットでは遊べない');
    expect(p).not.toContain('モードは2つ');
    expect(p).toContain('という名前は**いまは無い**');
  });

  it('ゲームの名前だけでも知識が入る', () => {
    expect(
      buildSystemPrompt(undefined, 'ichimon', {
        promptText: 'タイムトラベルって何？',
      })
    ).toContain('タイプでスタディ');
  });
});

describe('一問一答: 学習ノート（中1理科サイト）の案内', () => {
  const at = (promptText: string) =>
    buildSystemPrompt(undefined, 'ichimon', { promptText });

  it('お知らせ・サイトの質問でブロックが入り、事実がそろっている', () => {
    for (const q of [
      'お知らせのサイトってなに？',
      '学習ノートって無料？',
      'おしべの袋の答えなに？',
      'さっきのメッセージのリンクどれ？',
    ]) {
      const p = at(q);
      expect(p).toContain('新しい学習サイト「学習ノート」');
      expect(p).toContain('https://ai-tutor2-nine.vercel.app/');
      expect(p).toContain('中1理科だけを無料でテスト公開中');
      expect(p).toContain('時期や順番を約束しない');
      expect(p).toContain('お知らせの約束もしない');
      expect(p).toContain('名前は本名でなくニックネームでよい');
    }
  });

  it('関係ない学習質問では入れない', () => {
    expect(at('鎌倉幕府はいつできたの？')).not.toContain('学習ノート');
  });

  it('つづもんBotには入れない', () => {
    expect(buildSystemPrompt(undefined, 'tsudumon')).not.toContain(
      'ai-tutor2-nine'
    );
  });

  it('作成者の学歴は「東大院に進学（中退）」まで', () => {
    const p = at('誰が作ってるの？');
    expect(p).toContain('に進学し（中退）');
    expect(p).not.toContain('大学院（東大大学院）を出た');
    expect(p).not.toContain('大学院を出て');
  });
});

describe('一問一答: 軽量プロフィール記憶の注入（2026-07-26）', () => {
  it('プロフィールが無ければ何も足さない（未設定の3,000人にトークンを載せない）', () => {
    expect(buildSystemPrompt(undefined)).not.toContain(
      'この子の設定と、覚えていること'
    );
  });

  it('覚えていることがあれば注入する', () => {
    const p = buildSystemPrompt({
      grade: '中2',
      aiProfile: { studentName: 'ミナト', likes: 'バスケ部' },
    } as unknown as UserDoc);
    expect(p).toContain('この子の設定と、覚えていること');
    expect(p).toContain('ミナト');
    expect(p).toContain('バスケ部');
  });
});

describe('buildAugResumeContext（2026-08 の配信再開まわりの一時知識）', () => {
  const jst = (iso: string) => new Date(`${iso}+09:00`);

  it('掲出期間中はおわび・8/4先行公開・配信ペース・17時配信の事実を含む', () => {
    const ctx = buildAugResumeContext(jst('2026-08-03T18:00:00'));
    expect(ctx).toContain('7/26');
    expect(ctx).toContain('8月4日');
    expect(ctx).toContain('週1回（月曜）');
    expect(ctx).toContain('17時');
    expect(ctx).toContain('つづもん');
  });

  it('価格を勝手に作らせない指示が入っている', () => {
    const ctx = buildAugResumeContext(jst('2026-08-03T18:00:00'));
    expect(ctx).toContain('自分で勝手に価格や条件を作らない');
  });

  it('期間を過ぎたら空文字（プロンプトを膨らませ続けない）', () => {
    expect(buildAugResumeContext(jst('2026-08-11T00:00:00'))).toBe('');
    expect(buildAugResumeContext(jst('2026-09-01T12:00:00'))).toBe('');
  });
});

describe('ワーク入力問題を解いている最中の文脈（buildSystemPrompt）', () => {
  // 実データの記述問題（古代文明の誕生 第1問）
  const QID = 'q-wbw-history-02-ancient-civilizations-1';
  const withSession = {
    grade: '中1',
    subject: 'history',
    workbookSession: {
      topic: '古代文明の誕生',
      kind: 'written',
      awaiting: { qid: QID },
    },
  } as unknown as UserDoc;

  it('解答待ちのときは、いま解いている問題を文脈に入れる', () => {
    const p = buildSystemPrompt(withSession);
    expect(p).toContain('いま解いている最中の問題');
    expect(p).toContain('古代文明の誕生');
    expect(p).toContain('記述問題');
  });

  it('答えの出し方（ボタン／「答え：」）を必ず案内させる', () => {
    const p = buildSystemPrompt(withSession);
    expect(p).toContain('✏️ 答えを書く');
    expect(p).toContain('答え：');
  });

  it('模範解答はプロンプトに載せない（そもそも漏らせない状態にする）', () => {
    const p = buildSystemPrompt(withSession);
    // 模範解答の本文が混ざっていないこと
    expect(p).not.toContain('大きな川の流域では、水と肥えた土');
  });

  it('解答待ちでなければ何も足さない（平常時のプロンプトを変えない）', () => {
    const p = buildSystemPrompt({
      grade: '中1',
      subject: 'history',
    } as UserDoc);
    expect(p).not.toContain('いま解いている最中の問題');
  });

  it('未知の問題IDなら何も足さない', () => {
    const p = buildSystemPrompt({
      grade: '中1',
      workbookSession: { awaiting: { qid: 'q-wbw-does-not-exist' } },
    } as unknown as UserDoc);
    expect(p).not.toContain('いま解いている最中の問題');
  });
});

/**
 * 会話の順番（2026-08-06）。
 *
 * AI の履歴には**チャットのやり取りしか入らない**ため、
 * 〔生徒の発言①〕→〔公式LINEが問題を配信〕→〔生徒の発言②〕という流れで、
 * AI は配信に気づかず②を①の続きと誤解していた。
 */
describe('一問一答: 直近の配信との順番', () => {
  const question = {
    id: 'q1',
    topic: '江戸幕府の成立',
    text: '江戸幕府を開いたのは？',
    choices: ['徳川家康', '織田信長', '豊臣秀吉', '足利尊氏'],
    correctChoiceId: 0,
    explanation: '1603年に徳川家康が開いた。',
  };

  it('AI の返信より後に問題が届いていたら、その順番を明示する', () => {
    const prompt = buildSystemPrompt({
      lastQuestion: { ...question, sentAtMs: 2_000 },
      aiChat: { lastChatAt: { toMillis: () => 1_000 } },
    } as never);
    expect(prompt).toContain('会話の順番');
    expect(prompt).toContain('あなたが最後に返信したあとに');
  });

  it('AI の返信のほうが後なら、順番の注意は出さない（無駄なトークンを載せない）', () => {
    const prompt = buildSystemPrompt({
      lastQuestion: { ...question, sentAtMs: 1_000 },
      aiChat: { lastChatAt: { toMillis: () => 2_000 } },
    } as never);
    expect(prompt).not.toContain('会話の順番');
  });

  it('sentAtMs が無い古いデータでは順番の注意を出さない（誤った断定をしない）', () => {
    const prompt = buildSystemPrompt({
      lastQuestion: question,
      aiChat: { lastChatAt: { toMillis: () => 1_000 } },
    } as never);
    expect(prompt).not.toContain('会話の順番');
  });

  it('AI と話したことが無い人にも出さない', () => {
    const prompt = buildSystemPrompt({
      lastQuestion: { ...question, sentAtMs: 2_000 },
    } as never);
    expect(prompt).not.toContain('会話の順番');
  });

  it('{ seconds } 形式の Timestamp でも判定できる', () => {
    const prompt = buildSystemPrompt({
      lastQuestion: { ...question, sentAtMs: 5_000 },
      aiChat: { lastChatAt: { seconds: 1 } }, // = 1,000ms
    } as never);
    expect(prompt).toContain('会話の順番');
  });

  it('決めつけないよう釘を刺している', () => {
    const prompt = buildSystemPrompt({
      lastQuestion: { ...question, sentAtMs: 2_000 },
      aiChat: { lastChatAt: { toMillis: () => 1_000 } },
    } as never);
    expect(prompt).toContain('決めつけない');
  });
});

describe('buildLastMaterialContext: 送ったイラストを文脈に入れる（2026-08-15）', () => {
  const base = {
    lastMaterial: {
      unit: '武士の成長',
      trunk: '自分の土地を守る力が、そのまま政治の力になった',
      titles: ['なんで武士が力を持ったの？', 'まずはこの3つから'],
      sentAtMs: 2_000,
    },
  } as unknown as Parameters<typeof buildLastMaterialContext>[0];

  it('単元名・幹・各枚の見出しが入る', () => {
    const ctx = buildLastMaterialContext(base);
    expect(ctx).toContain('武士の成長');
    expect(ctx).toContain('自分の土地を守る力');
    expect(ctx).toContain('1枚目「なんで武士が力を持ったの？」');
    expect(ctx).toContain('2枚目「まずはこの3つから」');
  });

  it('⚠️ 画像の中身を作って説明しないよう釘を刺す（AIは絵を見ていない）', () => {
    expect(buildLastMaterialContext(base)).toContain(
      '絵に何が描いてあるかを作って説明しない'
    );
  });

  it('最後の返信より後に送っていれば「順番」を伝える', () => {
    const ctx = buildLastMaterialContext({
      ...base,
      aiChat: { lastChatAt: { toMillis: () => 1_000 } },
    } as unknown as Parameters<typeof buildLastMaterialContext>[0]);
    expect(ctx).toContain('このイラストについての話');
  });

  it('返信のほうが後なら「順番」は入れない（別の話題の可能性が高い）', () => {
    const ctx = buildLastMaterialContext({
      ...base,
      aiChat: { lastChatAt: { toMillis: () => 9_000 } },
    } as unknown as Parameters<typeof buildLastMaterialContext>[0]);
    expect(ctx).not.toContain('このイラストについての話');
  });

  it('送っていなければ何も足さない（毎ターンのトークンを増やさない）', () => {
    expect(buildLastMaterialContext(undefined)).toBe('');
    expect(
      buildLastMaterialContext({
        lastMaterial: { unit: '武士の成長', titles: [] },
      } as unknown as Parameters<typeof buildLastMaterialContext>[0])
    ).toBe('');
  });

  it('システムプロンプトに組み込まれる', () => {
    expect(buildSystemPrompt(base as never, 'ichimon')).toContain(
      '直前に送ったイラスト'
    );
  });
});

describe('配信枠ひっ迫（2026-08後半）の案内', () => {
  const inWindow = new Date('2026-08-20T12:00:00+09:00');

  it('期間内は「自動配信が届かないかも」と「1問解く」を伝える', () => {
    const ctx = buildQuotaNoticeContext(inWindow);
    expect(ctx).toContain('配信ワク');
    expect(ctx).toContain('1問解く');
    expect(ctx).toContain('こわれてはいない');
  });

  it('⚠️ 一部有料化は「検討中」までしか言わせない', () => {
    const ctx = buildQuotaNoticeContext(inWindow);
    expect(ctx).toContain('一部を有料にすることも検討している');
    expect(ctx).toContain('値段・内容・始まる時期は答えない');
    expect(ctx).toContain('申し込みも受け付けない');
  });

  it('期間内は「毎週月曜に届く」と言い切らせない', () => {
    expect(buildQuotaNoticeContext(inWindow)).toContain(
      '「毎週月曜に届くよ」と**言い切らない**'
    );
  });

  it('期間を過ぎると自動で消える（プロンプトを膨らませ続けない）', () => {
    expect(buildQuotaNoticeContext(new Date('2026-09-01T00:00:01+09:00'))).toBe(
      ''
    );
    expect(buildQuotaNoticeContext(new Date('2026-08-16T12:00:00+09:00'))).toBe(
      ''
    );
  });

  it('つづもんBotには入れない（別サービスの話）', () => {
    expect(buildSystemPrompt(undefined, 'tsudumon')).not.toContain(
      'いまの配信のこと'
    );
  });
});

describe('配信枠おしらせ: 送ったかどうかをAIが知っている（2026-08-17）', () => {
  const inWindow = new Date('2026-08-20T12:00:00+09:00');

  it('届けた子には「もう届けてある」と伝える', () => {
    const ctx = buildQuotaNoticeContext(inWindow, true);
    expect(ctx).toContain('すでに届けてある');
    expect(ctx).toContain('さっきの長いメッセージ何？');
  });

  it('まだの子には「送ったよね」と言わせない', () => {
    const ctx = buildQuotaNoticeContext(inWindow, false);
    expect(ctx).toContain('まだこのおしらせを届けていない');
    expect(ctx).toContain('「さっき送ったよね」と言わない');
  });

  it('⚠️ 今までの機能はそのまま無料で使える、と必ず言えるようにする', () => {
    for (const sent of [true, false]) {
      const ctx = buildQuotaNoticeContext(inWindow, sent);
      expect(ctx).toContain('いま使えているものは、これからも無料のまま');
      expect(ctx).toContain('週1回の問題の配信');
      expect(ctx).toContain('じっくり学ぶ');
    }
  });

  it('⚠️ 赤字と限界は正直に、ただし子どもに払わせようとしない', () => {
    const ctx = buildQuotaNoticeContext(inWindow, true);
    expect(ctx).toContain('ずっと赤字で続けてきて');
    expect(ctx).toContain('限界');
    expect(ctx).toContain('お金を出してほしいと頼まない');
    expect(ctx).toContain('きみのせいじゃない');
  });

  it('システムプロンプトが user doc のフラグを見て出し分ける', () => {
    const sent = buildSystemPrompt({
      quotaNoticeSentAt: {},
    } as unknown as UserDoc);
    const notSent = buildSystemPrompt({} as UserDoc);
    // 期間中だけ差が出る（期間外はどちらも空なので同じになる）
    if (sent.includes('いまの配信のこと')) {
      expect(sent).toContain('すでに届けてある');
      expect(notSent).toContain('まだこのおしらせを届けていない');
    }
  });
});
