import { UnitBackground, UnitProgress, UnitList } from '../components/UnitList';
import { useParams } from 'react-router-dom';

import { Header } from '../components/common/Header';
import { NotFoundPage } from './NotFoundPage';
import { SEOHead } from '../components/common/SEOHead';
import { getEra, getTopicsByEra } from '../data/subjects/registry';
import { getSubject } from '../data/subjects';
import { useStudyProgress } from '../hooks/useStudyProgress';

export function TopicSelectPage() {
  const { subjectId, eraId } = useParams<{
    subjectId: string;
    eraId: string;
  }>();
  const era = eraId ? getEra(eraId) : undefined;
  const subject = subjectId ? getSubject(subjectId) : undefined;
  const topics = eraId ? getTopicsByEra(eraId) : [];
  const progress = useStudyProgress();
  const { getEraProgress } = progress;

  if (!era || !subjectId || era.subjectId !== subjectId)
    return <NotFoundPage />;

  const eraProgress = eraId ? getEraProgress(eraId) : null;

  return (
    <div className="isolate min-h-screen bg-[#f5f8f8]">
      <UnitBackground />
      <SEOHead
        title={`${era.name}の単元一覧 - ${subject?.name ?? '学習'}`}
        description={`${era.name}（${era.period}）の単元一覧。学習したいテーマを選んで、解説とクイズで復習できます。`}
        path={`/subjects/${subjectId}/eras/${eraId}`}
        breadcrumbs={[
          { name: 'ホーム', path: '/' },
          { name: subject?.name ?? '', path: `/subjects/${subjectId}` },
          { name: era.name, path: `/subjects/${subjectId}/eras/${eraId}` },
        ]}
      />
      <Header title={era.name} showBack />
      <main className="mx-auto max-w-2xl px-4 py-5 md:px-6">
        <UnitProgress
          subject={subjectId}
          title={
            '中' + era.grade + ' ' + (subject?.name ?? '') + ' ' + era.period
          }
          detail={era.subtitle}
          total={topics.length}
          completed={eraProgress?.completed ?? 0}
        />
        <h2 className="mb-4 border-l-4 border-teal-600 pl-2 text-lg font-bold text-slate-800">
          学びたい単元をえらぼう
        </h2>
        <UnitList subject={subjectId} topics={topics} progress={progress} />
        {!topics.length && <p>この単元は準備中です。</p>}
      </main>
    </div>
  );
}
