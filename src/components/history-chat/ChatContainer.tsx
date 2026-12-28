import { RegionalMap } from './RegionalMap';
import { experiments } from '../../utils/experimentNotes';
import { flushSync } from 'react-dom';
import { injectSpeakerIcons } from '../../utils/injectSpeakerIcons';
import { useCallback, useRef, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHistoryChat } from '../../hooks/useHistoryChat';
import type { ChatSavedState } from '../../hooks/useHistoryChat';
import { useTooltip } from '../../hooks/useTooltip';
import { Volume2, Square, ChevronLeft } from 'lucide-react';
import { chatCast } from '../../utils/chatCast';
import { useChatReader } from '../../hooks/useChatReader';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import {
  saveResumeState,
  loadResumeState,
  clearResumeState,
} from '../../utils/resumeState';
import { lessonPlan } from '../../utils/estimateReadingTime';
import { ChatHeader } from './ChatHeader';
import { DateSeparator } from './DateSeparator';
import { narratorArt } from '../../utils/narratorArt';
import { NarratorBlock } from './NarratorBlock';
import { ChatMessage } from './ChatMessage';
import { ChatQuiz } from './ChatQuiz';
import { SummaryCard } from './SummaryCard';
import { SummaryPointBlock } from './SummaryPointBlock';
import { WhiteboardBlock } from './WhiteboardBlock';
import { MathWhiteboardBlock } from './MathWhiteboardBlock';
import { ChatImageBlock } from './ChatImageBlock';
import type {
  HistoryChat,
  EndContent,
  MessageContent,
} from '../../data/history-chat/types';

interface ChatContainerProps {
  chat: HistoryChat;
  visible?: boolean;
  embedded?: boolean; // TabBar内に埋め込む場合はtrue
  typingHref?: string;
  onNavigateToQuiz?: () => void;
  onComplete?: () => void;
  onProgressChange?: (current: number, total: number) => void;
  subjectId?: string;
  topicId?: string;
  resumeMode?: boolean;
}

export function ChatContainer({
  chat,
  embedded = false,
  visible = true,
  typingHref,
  onNavigateToQuiz,
  onComplete,
  onProgressChange,
  subjectId,
  topicId,
  resumeMode,
}: ChatContainerProps) {
  // 復元状態の読み込み
  const [resumeData] = useState<ChatSavedState | null>(() => {
    if (resumeMode && topicId) {
      const saved = loadResumeState<ChatSavedState>(topicId, 'chat');
      if (
        saved &&
        saved.shownIndex < chat.content.length &&
        Object.keys(saved.quizAnswers).every(
          (i) => chat.content[Number(i)]?.type === 'quiz'
        )
      )
        return saved;
      return null;
    }
    return null;
  });

  const {
    shownIndex,
    visuals,
    visibleContent,
    totalContent,
    isComplete,
    hasTapped,
    isWaitingForQuiz,
    quizAnswers,
    quizResults,
    score,
    totalQuizzes,
    isWaitingForWhiteboard,
    getWhiteboardRevealedSteps,
    next: advance,
    selectAnswer: answer,
    stepBack,
    previous,
    canGoBack,
    reset,
  } = useHistoryChat(chat, resumeData ?? undefined);

  const activity = useRef<StudyActivity | undefined>(undefined);
  const unit = topicId ?? chat.id;
  useEffect(
    () => () => {
      activity.current?.stop();
      activity.current = undefined;
    },
    [unit]
  );
  useEffect(() => {
    activity.current?.pause(!visible);
  }, [visible]);
  const recordStep = useCallback(() => {
    if (!visible || isComplete) return;
    activity.current ??= window.studyMetrics?.begin(
      'chat',
      unit,
      resumeData ? 'resume' : 'standard'
    );
    activity.current?.touch();
  }, [visible, isComplete, unit, resumeData]);
  const next = useCallback(() => {
    if (!isWaitingForQuiz) recordStep();
    advance();
  }, [advance, recordStep, isWaitingForQuiz]);
  useEffect(() => {
    const row = chat.content[shownIndex - 1];
    if (visible && row)
      activity.current?.step(
        shownIndex,
        totalContent,
        row.type === 'quiz' && isWaitingForQuiz
          ? 'step-' + shownIndex
          : undefined
      );
  }, [visible, chat, shownIndex, totalContent, isWaitingForQuiz]);
  const selectAnswer = (choice: number) => {
    recordStep();
    const row = chat.content[shownIndex - 1];
    if (row?.type === 'quiz' && isWaitingForQuiz) {
      activity.current?.step(shownIndex, totalContent, 'step-' + shownIndex);
      activity.current?.answer(
        choice,
        row.options.findIndex((o) => o.correct)
      );
    }
    answer(choice);
  };
  useEffect(() => {
    if (isComplete && !isWaitingForQuiz && !isWaitingForWhiteboard)
      activity.current?.stop(true);
  }, [isComplete, isWaitingForQuiz, isWaitingForWhiteboard]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // ツールチップ機能（data-tooltip属性をハンドリング）
  useTooltip(scrollRef);

  // 音声再生機能
  const cast = chatCast(subjectId);
  const sourceId = chat.source?.chat.id ?? chat.id,
    offset = chat.source?.start ?? 0;
  const artwork = useMemo(() => {
    let sequence = chat.source?.narrators ?? 0;
    return chat.content.map((item) =>
      item.type === 'narrator' && /^(eng-|math-)/.test(chat.id)
        ? narratorArt(sourceId, sequence++)
        : undefined
    );
  }, [chat, sourceId]);
  const { minutes: estimatedMinutes } = useMemo(() => lessonPlan(chat), [chat]);
  const material = experiments[sourceId + '/' + (offset + shownIndex - 1)];
  const readingDelay = material
    ? Math.round(
        (material.method + material.result + material.reason).length * 145
      ) + 4500
    : visuals.figures.has(shownIndex - 1)
      ? 5500
      : 0;
  const reader = useChatReader(
    cast,
    sourceId,
    chat.content,
    shownIndex,
    getWhiteboardRevealedSteps(shownIndex - 1),
    isWaitingForQuiz,
    next,
    offset,
    readingDelay,
    visible
  );
  const {
    speak,
    stop,
    isSpeaking,
    speakingText,
    isSupported: isSpeechSupported,
  } = useSpeechSynthesis(reader.rate);
  const english = subjectId === 'english' && isSpeechSupported;
  const display = useMemo(
    () =>
      english
        ? chat.content.map((item) => {
            switch (item.type) {
              case 'message':
                return {
                  ...item,
                  text: injectSpeakerIcons(item.text, item.speakable),
                };
              case 'narrator':
              case 'summary-point':
              case 'date':
                return { ...item, text: injectSpeakerIcons(item.text) };
              case 'quiz':
                return {
                  ...item,
                  question: /[（(]\s*[_＿]*\s*[)）]|[_＿]{2,}|空欄|穴埋め/.test(
                    item.question
                  )
                    ? item.question
                    : injectSpeakerIcons(item.question),
                  explanation: injectSpeakerIcons(item.explanation),
                };
              case 'end':
                return {
                  ...item,
                  points: item.points.map((p) => injectSpeakerIcons(p)),
                };
              default:
                return item;
            }
          })
        : chat.content,
    [english, chat.content]
  );

  useEffect(() => {
    for (const el of scrollRef.current?.querySelectorAll<HTMLElement>(
      '[data-speak-text]'
    ) ?? []) {
      const playing = isSpeaking && speakingText === el.dataset.speakText;
      el.classList.toggle('speaking', playing);
      el.setAttribute('aria-pressed', String(playing));
    }
  }, [isSpeaking, speakingText, shownIndex]);

  // 数学科目かどうかの判定
  const isMathChat = subjectId === 'math' || chat.id.startsWith('math-');

  // キャラクターマップを作成
  const characterMap = useMemo(() => {
    const map: Record<string, (typeof chat.characters)[0]> = {};
    chat.characters.forEach((char) => {
      map[char.id] = char;
    });
    return map;
  }, [chat]);

  // 進捗率を計算
  const progress = Math.round((shownIndex / totalContent) * 100);

  // 進捗変化を親に通知
  useEffect(() => {
    onProgressChange?.(shownIndex, totalContent);
  }, [shownIndex, totalContent, onProgressChange]);

  // チャット完了時のコールバック（一度だけ呼ぶ）
  const completeCalled = useRef(false);
  useEffect(() => {
    if (isComplete && !completeCalled.current) {
      completeCalled.current = true;
      onComplete?.();
      if (topicId) clearResumeState(topicId, 'chat');
    }
  }, [isComplete, onComplete, topicId]);

  // 自動保存: 進行ごとにsessionStorageに保存
  useEffect(() => {
    if (!topicId || isComplete) return;
    const initIndex = chat.content.findIndex(
      (c) => c.type === 'message' || c.type === 'quiz'
    );
    if (
      shownIndex <= (initIndex >= 0 ? initIndex : 1) &&
      !Object.keys(quizAnswers).length
    ) {
      clearResumeState(topicId, 'chat');
      return;
    }
    saveResumeState<ChatSavedState>(topicId, 'chat', {
      shownIndex,
      quizAnswers,
      quizResults,
    });
  }, [topicId, isComplete, shownIndex, quizAnswers, quizResults, chat.content]);

  // 新しい要素が表示されたら自動スクロール
  // 結果画面（end）表示時はカード上端が見えるようにスクロール
  useEffect(() => {
    if (isComplete && summaryRef.current) {
      summaryRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [shownIndex, isComplete]);

  // タップハンドラ
  const handleTap = () => {
    if (!isWaitingForQuiz && !isComplete) {
      next();
    }
  };

  // ホワイトボード展開中もタップ可能にする（nextが内部で処理する）

  // クイズ回答直後の状態（最後の表示コンテンツがクイズで回答済み）
  const isPostQuiz = useMemo(() => {
    if (isWaitingForQuiz || isComplete || shownIndex === 0) return false;
    const lastIndex = shownIndex - 1;
    return (
      chat.content[lastIndex].type === 'quiz' &&
      quizAnswers[lastIndex] !== undefined
    );
  }, [isWaitingForQuiz, isComplete, shownIndex, chat.content, quizAnswers]);

  // プロンプトメッセージ
  // クイズ待ち状態: 選択肢をタップ、ホワイトボード展開中: タップして次のステップ、初回またはクイズ回答後: タップして次へ
  const promptMessage = isWaitingForQuiz
    ? '❓ 選択肢をタップ！'
    : isComplete || reader.auto
      ? ''
      : isWaitingForWhiteboard
        ? '▼ タップして次のステップ'
        : !hasTapped || isPostQuiz
          ? '▼ タップして次へ'
          : '';

  return (
    <div
      className={
        embedded
          ? "flex-1 min-h-0 overflow-hidden md:bg-[url('/images/chat-desk.webp')] md:bg-cover md:bg-center"
          : "min-h-screen md:bg-[url('/images/chat-desk.webp')] md:bg-cover md:bg-center"
      }
      style={{ backgroundColor: '#faf4e8' }}
    >
      <div
        className={`mx-auto flex max-w-md flex-col bg-[#ebe8df] shadow-[0_0_26px_rgba(87,68,38,0.08)] ${embedded ? 'h-full' : 'h-dvh'}`}
      >
        {/* ヘッダー（埋め込みモードでは非表示） */}
        {!embedded && (
          <ChatHeader
            icon={chat.icon}
            title={chat.title}
            subtitle={chat.subtitle}
            progress={progress}
            estimatedMinutes={estimatedMinutes}
          />
        )}

        {/* チャットエリア */}
        <div
          ref={scrollRef}
          onClickCapture={(event) => {
            if (isMathChat) return;
            const line = (event.target as Element).closest<HTMLElement>(
              '[data-speak-text]'
            )?.dataset.speakText;
            if (!line) return;
            event.stopPropagation();
            if (reader.active || reader.auto) flushSync(reader.stop);
            speak(line);
          }}
          className="min-h-0 flex-1 select-none overflow-y-auto"
          onClick={handleTap}
          style={{
            cursor: isWaitingForQuiz || isComplete ? 'default' : 'pointer',
          }}
        >
          <div className="px-0 py-5">
            {chat.intro && <NarratorBlock text={chat.intro} />}
            <AnimatePresence>
              {visibleContent.map((_, index) => {
                if (visuals.attached.has(index)) return null;
                const figure = visuals.figures.get(index);
                const content = display[index];
                const key = `content-${index}`;

                switch (content.type) {
                  case 'date':
                    return (
                      <div key={key}>
                        <DateSeparator text={content.text} />
                        {figure && (
                          <RegionalMap id={sourceId} location={figure} />
                        )}
                      </div>
                    );

                  case 'narrator':
                    return (
                      <NarratorBlock
                        art={artwork[index]}
                        key={key}
                        text={content.text}
                      />
                    );

                  case 'message': {
                    const character = characterMap[content.characterId];
                    if (!character) return null;
                    const messageContent = content as MessageContent;
                    return (
                      <div key={key}>
                        <ChatMessage
                          side={content.side}
                          character={character}
                          column={cast.column}
                          text={content.text}
                          expression={messageContent.expression}
                        />
                        {figure && (
                          <ChatImageBlock
                            {...figure}
                            experiment={
                              experiments[sourceId + '/' + (offset + index)]
                            }
                          />
                        )}
                      </div>
                    );
                  }

                  case 'quiz':
                    return (
                      <ChatQuiz
                        key={key}
                        quiz={content}
                        selectedAnswer={quizAnswers[index] ?? null}
                        isAnswered={quizAnswers[index] !== undefined}
                        onSelectAnswer={selectAnswer}
                      />
                    );

                  case 'summary-point':
                    return <SummaryPointBlock key={key} text={content.text} />;

                  case 'whiteboard':
                    if (isMathChat) {
                      return (
                        <MathWhiteboardBlock
                          key={key}
                          title={content.title}
                          steps={content.steps}
                          revealedSteps={getWhiteboardRevealedSteps(index)}
                          onStepBack={stepBack}
                        />
                      );
                    }
                    return (
                      <WhiteboardBlock
                        key={key}
                        title={content.title}
                        steps={content.steps}
                      />
                    );

                  case 'comparison':
                    return (
                      <figure
                        key={key}
                        className="mx-3 my-3 rounded-xl bg-white p-4 text-sm text-slate-800 shadow-sm"
                      >
                        <table className="w-full text-left">
                          <caption className="pb-2 text-left font-bold text-teal-800">
                            {content.title}
                          </caption>
                          <tbody>
                            {content.rows.map(([label, value]) => (
                              <tr
                                key={label}
                                className="border-t border-slate-200"
                              >
                                <th
                                  scope="row"
                                  className="w-1/3 bg-teal-50 p-2"
                                >
                                  {label}
                                </th>
                                <td className="p-2">
                                  {english ? (
                                    <span
                                      dangerouslySetInnerHTML={{
                                        __html: injectSpeakerIcons(value),
                                      }}
                                    />
                                  ) : (
                                    value
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </figure>
                    );
                  case 'image':
                    return (
                      <ChatImageBlock
                        key={key}
                        src={content.src}
                        alt={content.alt}
                        caption={content.caption}
                      />
                    );

                  case 'end':
                    return (
                      <div key={key} ref={summaryRef}>
                        <SummaryCard
                          points={(chat.content[index] as EndContent).points}
                          mistakes={chat.content.flatMap((q, i) => {
                            if (q.type !== 'quiz' || quizResults[i] !== false)
                              return [];
                            const answer = quizAnswers[i];
                            return [
                              {
                                question: q.question,
                                options: q.options.map((o) => o.text),
                                choice:
                                  answer == null
                                    ? undefined
                                    : q.options[answer]?.text,
                                answer: q.options.find((o) => o.correct)?.text,
                                explanation: q.explanation,
                              },
                            ];
                          })}
                          score={score}
                          totalQuizzes={totalQuizzes}
                          onReplay={() => {
                            reader.stop();
                            activity.current = undefined;
                            completeCalled.current = false;
                            reset();
                          }}
                          typingHref={typingHref}
                          onNavigateToQuiz={onNavigateToQuiz}
                          chatTitle={chat.title}
                          chatSubtitle={chat.subtitle}
                          subjectId={subjectId}
                        />
                      </div>
                    );

                  default:
                    return null;
                }
              })}
            </AnimatePresence>

            {/* スクロール用アンカー */}
            <div ref={endRef} />
          </div>
        </div>

        {/* タップ促進プロンプト */}
        {promptMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={handleTap}
            className="shrink-0 px-2 pt-1 pb-3 text-center"
            style={{ cursor: isWaitingForQuiz ? 'default' : 'pointer' }}
          >
            <span
              className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm"
              style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
            >
              {promptMessage}
            </span>
          </motion.div>
        )}
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-1 sm:gap-x-3 border-t border-stone-200 bg-[#FAF9F6] px-1 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] text-xs text-stone-600">
          <button
            type="button"
            aria-label="ひとつ前に戻る"
            title="ひとつ前に戻る"
            disabled={!canGoBack}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone-500 hover:bg-stone-200 disabled:opacity-30"
            onClick={() => {
              stop();
              reader.stop();
              activity.current?.action('back');
              previous();
            }}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          {!isMathChat && (isSpeechSupported || reader.recorded) && (
            <>
              <button
                type="button"
                aria-pressed={reader.active}
                title={
                  reader.recorded
                    ? 'ナレーションと会話を再生します'
                    : '端末の音声で読み上げます'
                }
                className="flex min-h-8 items-center gap-1 rounded-lg px-1.5 font-semibold hover:bg-stone-200 aria-pressed:bg-teal-50 aria-pressed:text-teal-800"
                onClick={() => {
                  if (isSpeaking) stop();
                  activity.current?.action('audio', !reader.active);
                  reader.toggle();
                }}
              >
                {reader.active ? <Square size={13} /> : <Volume2 size={15} />}
                {reader.active ? '停止' : '読み上げ'}
              </button>
              <select
                aria-label="読み上げ速度"
                className="min-h-8 bg-transparent"
                value={reader.rate}
                onChange={(e) => {
                  activity.current?.action('speed', Number(e.target.value));
                  reader.setRate(Number(e.target.value));
                }}
              >
                {[0.8, 1, 1.1, 1.2, 1.5].map((rate) => (
                  <option key={rate} value={rate}>
                    {rate}倍
                  </option>
                ))}
              </select>
            </>
          )}
          <label className="flex min-h-8 cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              className="size-4 accent-teal-700"
              checked={reader.auto}
              onChange={(e) => {
                activity.current?.action('auto', e.target.checked);
                reader.setAuto(e.target.checked);
              }}
            />
            自動で進む
          </label>
          <span className="text-[11px] tabular-nums text-stone-500">
            {progress}%
          </span>
          {!isMathChat && reader.error && (
            <span className="w-full text-center" role="alert">
              {reader.recorded
                ? '音声を再生できません。通信状態をご確認ください。'
                : '端末の音声を再生できません。音声設定をご確認ください。'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
