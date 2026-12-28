import { Link } from 'react-router-dom';
import workbook from '../data/generated/math-workbook.json';
import { getTopic } from '../data/subjects/registry';
import type { useStudyProgress } from '../hooks/useStudyProgress';

export function MathWorkbook({
  grade,
  progress,
}: {
  grade: number;
  progress: ReturnType<typeof useStudyProgress>;
}) {
  const chapters = workbook.filter((c) => c.grade === grade);
  function lesson(id: string, main = false) {
    const topic = getTopic(id);
    if (!topic) return null;
    const done = progress.getTopicProgress(id).chatRead;
    return (
      <Link
        key={id}
        to={`/subjects/math/eras/${topic.eraId}/topics/${id}/`}
        className={
          main
            ? 'flex min-h-11 items-center justify-center rounded-xl bg-teal-50 px-2 text-center text-sm font-bold text-teal-800 hover:bg-teal-100'
            : 'flex min-h-11 items-center justify-between border-t border-slate-100 text-sm text-slate-700 hover:text-teal-700'
        }
      >
        {done ? '✓ ' : ''}
        {main ? 'チャットで学ぶ' : topic.name}
        <span className="ml-1">›</span>
      </Link>
    );
  }
  return (
    <div className="space-y-4" key={grade}>
      {chapters.map((c) => (
        <details
          key={c.path}
          className="rounded-2xl border border-slate-200 bg-white shadow-sm"
          open={c.chapter === 1}
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 font-bold text-slate-800">
            <span className="shrink-0 rounded-lg bg-teal-700 px-2 py-1 text-xs text-white">
              第{c.chapter}章
            </span>
            <span className="flex-1">{c.title}</span>
            <span className="text-xs text-slate-500">
              {c.sections.length}単元 ﹀
            </span>
          </summary>
          {c.sections.map((s) => (
            <section
              key={s.path}
              className="mx-4 border-t border-slate-100 py-4"
            >
              <h3 className="mb-3 flex items-baseline gap-2 text-base font-bold text-slate-800">
                <span className="font-mono text-sm text-teal-700">
                  {String(s.order).padStart(2, '0')}
                </span>
                {s.name}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {lesson(s.links[0], true)}
                <a
                  className="flex min-h-11 items-center justify-center rounded-xl bg-blue-50 px-2 text-center text-sm font-bold text-blue-800 hover:bg-blue-100"
                  href={s.path}
                >
                  四択クイズ ›
                </a>
              </div>
              {s.links.length > 1 && (
                <details className="mt-2">
                  <summary className="cursor-pointer py-1 text-xs font-semibold text-slate-500">
                    テーマ別の解説（{s.links.length - 1}）
                  </summary>
                  {s.links.slice(1).map((id) => lesson(id))}
                </details>
              )}
            </section>
          ))}
          {c.sections.length > 1 && (
            <a
              className="block rounded-b-2xl bg-slate-50 p-3 text-center text-sm font-bold text-blue-800"
              href={c.path}
            >
              章全体から出題 ›
            </a>
          )}
        </details>
      ))}
    </div>
  );
}
