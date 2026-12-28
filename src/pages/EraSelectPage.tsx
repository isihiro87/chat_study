import { MathWorkbook } from '../components/MathWorkbook';
import workbook from '../data/generated/math-workbook.json';
import {
  UnitBackground,
  UnitProgress,
  UnitList,
  unitStyle,
} from '../components/UnitList';
import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight, Shuffle } from 'lucide-react';
import { Header } from '../components/common/Header';
import { NotFoundPage } from './NotFoundPage';
import { SEOHead } from '../components/common/SEOHead';
import { getSubject } from '../data/subjects';
import { getErasBySubject, getTopicsByEra } from '../data/subjects/registry';
import { useStudyProgress } from '../hooks/useStudyProgress';
import { useAuth } from '../contexts/AuthContext';

const allGrades = [
  { value: 1, label: '中1' },
  { value: 2, label: '中2' },
  { value: 3, label: '中3' },
] as const;

export function EraSelectPage() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const subject = subjectId ? getSubject(subjectId) : undefined;
  const { userProfile } = useAuth();
  const [params, setParams] = useSearchParams();
  const progress = useStudyProgress();
  const { getEraProgress } = progress;

  const allEras = subjectId ? getErasBySubject(subjectId) : [];

  // この科目に存在する学年のみタブ表示
  const availableGradeValues = new Set(allEras.map((e) => e.grade));
  const grades = allGrades.filter((g) => availableGradeValues.has(g.value));

  const desired = Number(params.get('grade') ?? userProfile.grade);
  const selectedGrade =
    grades.find((g) => g.value === desired)?.value ?? grades[0]?.value ?? 1;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedGrade]);
  const filteredEras = allEras.filter((era) => era.grade === selectedGrade);

  // Eraが1つだけの場合（英語など）、直接トピック一覧を表示
  const singleEra = filteredEras.length === 1 ? filteredEras[0] : null;
  const directTopics = singleEra ? getTopicsByEra(singleEra.id) : [];

  if (!subject || !subjectId) return <NotFoundPage />;
  const counts = filteredEras.map((e) => getEraProgress(e.id));
  const total = counts.reduce((a, b) => a + b.total, 0);
  const completed = counts.reduce((a, b) => a + b.completed, 0);

  return (
    <div className="isolate min-h-screen bg-[#f5f8f8]">
      <UnitBackground />
      <SEOHead
        title={`中学${subject.name}の単元一覧と学習教材`}
        description={`中学${subject.name}の単元を一覧から選べます。解説で要点をつかみ、確認クイズで定期テストの復習をしましょう。`}
        path={`/subjects/${subjectId}`}
        breadcrumbs={[
          { name: 'ホーム', path: '/' },
          { name: subject.name, path: `/subjects/${subjectId}` },
        ]}
      />
      <Header title={subject.name} showBack />
      <main className="mx-auto max-w-2xl px-4 py-5 md:px-6">
        <nav
          aria-label="学年"
          className="mb-4 flex gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm"
        >
          {grades.map((g) => (
            <button
              key={g.value}
              aria-pressed={selectedGrade === g.value}
              onClick={() => {
                const next = new URLSearchParams(params);
                next.set('grade', String(g.value));
                setParams(next, { replace: true });
              }}
              className={
                'min-h-11 flex-1 rounded-xl font-bold transition-colors ' +
                (selectedGrade === g.value
                  ? 'bg-teal-700 text-white'
                  : 'text-slate-600 hover:bg-teal-50')
              }
            >
              {g.label}
            </button>
          ))}
        </nav>
        <UnitProgress
          subject={subjectId}
          title={'中' + selectedGrade + 'の' + subject.name}
          detail={
            subjectId === 'math'
              ? workbook.filter((c) => c.grade === selectedGrade).length + '章'
              : singleEra
                ? ''
                : filteredEras.length +
                  (subjectId === 'history' ? 'つの時代' : '分野')
          }
          total={total}
          completed={completed}
        />
        <div className="mb-3 flex items-center justify-between gap-1">
          <h2 className="border-l-4 border-teal-600 pl-2 text-lg font-bold text-slate-800">
            {subjectId === 'history' ? '時代をえらぶ' : '単元をえらぶ'}
          </h2>
          <Link
            to={'/subjects/' + subjectId + '/random-quiz'}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 text-sm font-bold text-amber-900 hover:bg-amber-100"
          >
            <Shuffle size={16} />
            まとめクイズ
          </Link>
        </div>
        {subjectId === 'math' ? (
          <MathWorkbook grade={selectedGrade} progress={progress} />
        ) : singleEra ? (
          <UnitList
            subject={subjectId}
            topics={directTopics}
            progress={progress}
          />
        ) : (
          <div className="grid gap-3">
            {filteredEras.map((era, i) => {
              const p = counts[i];
              const done = p.total > 0 && p.completed === p.total;
              return (
                <Link
                  key={era.id}
                  to={'/subjects/' + subjectId + '/eras/' + era.id + '/'}
                  className={unitStyle}
                >
                  <span
                    aria-hidden
                    className="grid size-12 shrink-0 place-items-center rounded-2xl bg-teal-50 text-2xl"
                  >
                    {era.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-2 text-xs font-bold text-teal-700">
                      <span>
                        {String(i + 1).padStart(2, '0')} {era.period}
                      </span>
                      <span className="shrink-0">
                        {done
                          ? 'すべて完了'
                          : p.completed || p.inProgress
                            ? '学習中 ' + p.completed + '/' + p.total
                            : p.total + '単元'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800">
                      {era.name}
                    </h3>
                    {era.subtitle && era.subtitle !== era.period && (
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                        {era.subtitle}
                      </p>
                    )}
                  </div>
                  <ChevronRight className="size-5 shrink-0 text-slate-400 group-hover:text-teal-700" />
                </Link>
              );
            })}
          </div>
        )}
        {!total && (
          <p className="py-4 text-center text-sm text-slate-500">
            この学年の教材は準備中です。
          </p>
        )}
        {subjectId === 'math' && !!total && (
          <a
            href={`/practice/qa/subject/math/chu${selectedGrade}/`}
            className="my-4 block rounded-xl bg-teal-50 p-4 text-center font-bold text-teal-800"
          >
            代数・図形・確率・データの四択クイズ ›
          </a>
        )}
      </main>
    </div>
  );
}
