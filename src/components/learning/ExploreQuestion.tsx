import { useRef, useState } from 'react';
import { ChevronDown, Copy, ExternalLink, MessagesSquare } from 'lucide-react';
import {
  buildPrompt,
  buildChatGPTUrl,
  stripHtmlTags,
  type Goal,
  type StudyQuestion,
} from '../../utils/chatgptPrompt';

interface Props {
  title: string;
  subtitle: string;
  subjectId?: string;
  points: string[];
  mistakes: StudyQuestion[];
}
export function ExploreQuestion({
  title,
  subtitle,
  subjectId,
  points,
  mistakes,
}: Props) {
  const choices = points.map(stripHtmlTags).filter(Boolean);
  const [goal, setGoal] = useState<Goal>(
    mistakes.length ? 'mistake' : 'explain'
  );
  const [index, setIndex] = useState(0);
  const [miss, setMiss] = useState(0);
  const [question, setQuestion] = useState('');
  const [feedback, setFeedback] = useState('');
  const preview = useRef<HTMLTextAreaElement>(null);
  const options = {
    title,
    subtitle,
    subjectId,
    points: choices[index] ? [choices[index]] : [],
    goal,
    mistake: mistakes[miss],
    question: goal === 'ask' ? question : '',
  };
  const text = buildPrompt(options),
    href = buildChatGPTUrl(options);
  const copyOnly = href === 'https://chatgpt.com/';
  const ready = goal !== 'ask' || !!question.trim();
  const goals: [Goal, string][] = [
    ['explain', '理由を知る'],
    ['practice', '類題を解く'],
    ['teach', '自分で説明する'],
    ['ask', '自由に質問する'],
  ];
  if (mistakes.length) goals.unshift(['mistake', '間違いを見直す']);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('コピーしました。');
    } catch {
      preview.current?.focus();
      preview.current?.select();
      setFeedback('質問文を選択しました。端末のコピー機能を使ってください。');
    }
  }
  const labels =
    goal === 'mistake'
      ? mistakes.map((m) => stripHtmlTags(m.question))
      : choices;
  return (
    <details
      className="group my-4 w-full min-w-0 rounded-2xl border border-teal-200 bg-white text-left text-slate-800"
      onClick={(e) => e.stopPropagation()}
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-4 text-sm font-bold text-teal-800 [&::-webkit-details-marker]:hidden">
        <MessagesSquare className="size-5 shrink-0" />
        ChatGPTでもっと深く知る
        <ChevronDown className="ml-auto size-4 shrink-0 group-open:rotate-180" />
      </summary>
      <div
        className="space-y-3 px-3 pb-4 text-sm"
        onChange={() => setFeedback('')}
      >
        <p className="font-bold">どんな練習をする？</p>
        <div className="grid grid-cols-2 gap-1.5">
          {goals.map(([g, label]) => (
            <button
              className="min-h-10 rounded-lg border border-slate-200 px-1 py-2 text-xs font-bold aria-pressed:border-teal-700 aria-pressed:bg-teal-700 aria-pressed:text-white"
              type="button"
              key={g}
              onClick={() => {
                setGoal(g);
                setFeedback('');
              }}
              aria-pressed={goal === g}
            >
              {label}
            </button>
          ))}
        </div>
        {labels.length > 1 && (
          <label className="block font-bold">
            {goal === 'mistake' ? '見直す問題' : '学習ポイント'}
            <select
              className="mt-1 block w-full min-w-0 rounded-lg border border-slate-200 bg-white p-2 text-sm font-normal"
              value={goal === 'mistake' ? miss : index}
              onChange={(e) =>
                (goal === 'mistake' ? setMiss : setIndex)(
                  Number(e.target.value)
                )
              }
            >
              {labels.map((v, i) => (
                <option key={i} value={i}>
                  {i + 1}. {v}
                </option>
              ))}
            </select>
          </label>
        )}
        {goal === 'ask' && (
          <label className="block font-bold">
            質問を書こう
            <textarea
              className="mt-1 w-full rounded-lg border border-slate-300 p-2 font-normal"
              value={question}
              rows={3}
              maxLength={300}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="どこまでわかって、どこで迷った？"
            />
            <span className="text-xs font-normal text-slate-600">
              名前や学校名などの個人情報は書かないでね。
            </span>
          </label>
        )}
        {ready && (
          <>
            <label className="block text-xs font-bold">
              質問文のプレビュー
              <textarea
                ref={preview}
                className="mt-1 block w-full resize-y rounded-lg bg-slate-50 p-3 text-sm font-normal leading-relaxed text-slate-700"
                rows={7}
                value={text}
                readOnly
              />
            </label>
            <p className="text-xs leading-relaxed text-slate-600">
              {copyOnly
                ? '質問文をコピーして、ChatGPTに貼り付けてね。'
                : '「ChatGPTを開く」を押すと上の質問文を外部サイトに渡します。表示されないときはコピーして貼り付けてね。'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-teal-600 px-2 text-xs font-bold text-teal-800"
              >
                <Copy size={14} />
                コピー
              </button>
              <a
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl bg-teal-700 px-2 text-xs font-bold text-white"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                ChatGPTを開く
                <ExternalLink size={14} />
              </a>
            </div>
            <span role="status" className="block text-xs text-teal-800">
              {feedback}
            </span>
          </>
        )}
      </div>
    </details>
  );
}
