import { Check, ChevronRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { chatCast } from '../utils/chatCast';
import { plainLabel } from '../utils/ruby';
import type { useStudyProgress } from '../hooks/useStudyProgress';
import type { getTopicsByEra } from '../data/subjects/registry';

export function UnitBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 top-20 -z-10 hidden bg-[url('/images/home-stationery.webp')] bg-[length:100%_auto] bg-center bg-no-repeat min-[960px]:block"
    />
  );
}
export function UnitProgress({
  subject,
  title,
  detail,
  completed,
  total,
}: {
  subject: string;
  title: string;
  detail: string;
  completed: number;
  total: number;
}) {
  const cast = chatCast(subject);
  return (
    <section className="mb-5 flex items-center gap-3 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm">
      <div
        aria-hidden
        className="size-14 shrink-0 rounded-full ring-1 ring-black/5"
        style={{
          backgroundColor: cast.color,
          backgroundImage: 'url(/images/chat-avatars.webp)',
          backgroundPosition: cast.column * 25 + '% top',
          backgroundSize: '500% 200%',
        }}
      />
      <div className="min-w-0 flex-1">
        <h2 className="font-bold text-slate-800">{title}</h2>
        {detail && (
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {detail}
          </p>
        )}
        <div className="mt-2 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-teal-500"
              style={{ width: (total ? (100 * completed) / total : 0) + '%' }}
            />
          </div>
          <span className="text-xs font-bold tabular-nums text-teal-800">
            {total && total === completed
              ? 'すべて完了'
              : completed + ' / ' + total + ' 単元完了'}
          </span>
        </div>
      </div>
    </section>
  );
}
export const unitStyle =
  'group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm transition hover:border-teal-400 hover:shadow-md active:scale-[.99]';
export function UnitList({
  subject,
  topics,
  progress,
}: {
  subject: string;
  topics: ReturnType<typeof getTopicsByEra>;
  progress: ReturnType<typeof useStudyProgress>;
}) {
  return (
    <div className="grid gap-2.5">
      {topics.map((topic, index) => {
        const status = progress.getCompletionStatus(topic.id),
          tp = progress.getTopicProgress(topic.id);
        return (
          <Link
            className={unitStyle}
            key={topic.id}
            to={`/subjects/${subject}/eras/${topic.eraId}/topics/${topic.id}/`}
          >
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-xl text-2xl"
              style={{ backgroundColor: chatCast(subject).color }}
            >
              {topic.icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-teal-700">
                <span>単元 {String(index + 1).padStart(2, '0')}</span>
                {status === 'completed' ? (
                  <span className="inline-flex items-center gap-1">
                    <Check size={13} />
                    完了
                  </span>
                ) : status === 'in-progress' ? (
                  <span className="inline-flex items-center gap-1 text-amber-700">
                    <Clock size={12} />
                    学習中
                  </span>
                ) : null}
                {tp.quizBestScore !== null &&
                  tp.quizTotalQuestions !== null && (
                    <span>
                      クイズ {tp.quizBestScore}/{tp.quizTotalQuestions}
                    </span>
                  )}
              </div>
              <h3 className="mt-0.5 font-bold leading-snug text-slate-800">
                {plainLabel(topic.name)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {plainLabel(topic.subtitle)}
              </p>
            </div>
            <ChevronRight className="size-5 shrink-0 text-slate-400 group-hover:text-teal-700" />
          </Link>
        );
      })}
    </div>
  );
}
