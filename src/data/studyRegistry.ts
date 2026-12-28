import workbook from './generated/math-workbook.json';
import work from './generated/work-index.json';
import { plainLabel } from '../utils/ruby';
import * as source from './generated/topic-registry.generated';
import type { TopicMeta } from './generated/topic-registry.generated';
import type { HistoryChat, ChatContent } from './history-chat/types';
import units from './studyUnits.json';

import geometry from './generated/geometry-index.json';
import algebra from './generated/algebra-index.json';
import type { Era } from './types';
export type { TopicMeta };
export const eraMetas: Era[] = [
  ...source.eraMetas,
  ...[1, 2, 3].map((grade) => ({
    id: 'math-geometry-' + grade,
    grade,
    subjectId: 'math',
    name: '中' + grade + '・図形とデータの解き方',
    subtitle: [
      ...new Set(geometry.filter((u) => u.grade === grade).map((u) => u.field)),
    ].join('・'),
    period: '',
    icon: '📐',
    order: 110 + grade,
  })),
  ...[1, 2, 3].map((grade) => ({
    id: 'math-algebra-' + grade,
    grade,
    subjectId: 'math',
    name: '中' + grade + '・代数の解き方',
    subtitle: [
      ...new Set(algebra.filter((u) => u.grade === grade).map((u) => u.field)),
    ].join('・'),
    period: '',
    icon: '📝',
    order: 100 + grade,
  })),
];
export const algebraQuizPaths = new Map([
  ...workbook.flatMap((c) =>
    c.sections.flatMap((s) => s.links.map((id) => [id, s.path] as const))
  ),
  ...[...algebra, ...geometry].map((u) => [u.id, u.path] as const),
]);

export const topicMetas: TopicMeta[] = [];
export const contentLoaders: typeof source.contentLoaders = {};
export const chatLoaders: typeof source.chatLoaders = {};
type Unit = {
  intro?: string;
  name: string;
  start: number;
  questions: string[];
};
const plan: Record<string, Unit[]> = units;

// Preserve source indices for recordings, illustrations and experiments.
function selectChat(
  chat: HistoryChat,
  id: string,
  unit: Unit,
  stop: number | undefined
): HistoryChat {
  const start = unit.start;
  const content: ChatContent[] = chat.content.slice(start, stop ?? -1);
  for (const [i, row] of content.entries())
    if (row.type === 'date')
      content[i] = { ...row, text: row.text.replace(/^\d+日目\s*/, '') };
  const points = content.flatMap((item) =>
    item.type === 'summary-point' ? [item.text] : []
  );
  if (!points.length) {
    const quiz = content
      .slice()
      .reverse()
      .find((item) => item.type === 'quiz');
    if (quiz?.type === 'quiz') points.push(quiz.explanation);
  }
  if (!points.length) {
    const board = content.find((item) => item.type === 'whiteboard');
    points.push((board?.type === 'whiteboard' && board.title) || unit.name);
  }
  if (content[0]?.type === 'date')
    content[0] = { type: 'date', text: unit.name };
  content.push({ type: 'end', points });
  return {
    ...chat,
    id,
    title: unit.name,
    intro: unit.intro,
    subtitle: chat.title,
    content,
    source: {
      chat,
      start,
      narrators: chat.content
        .slice(0, start)
        .filter((x) => x.type === 'narrator').length,
    },
  };
}

// Keep existing links pointing at the first topic. Subsequent units have independent URLs and progress.
for (const t of source.topicMetas) {
  const list = plan[t.id],
    original = t.chatId;
  if (!list || !original) {
    topicMetas.push(t);
    contentLoaders[t.id] = source.contentLoaders[t.id];
    if (original) chatLoaders[original] = source.chatLoaders[original];
    continue;
  }
  list.forEach((unit, i) => {
    const suffix = i ? '-unit-' + (i + 1) : '';
    const id = t.id + suffix,
      chatId = original + suffix;
    topicMetas.push({
      ...t,
      id,
      chatId,
      name: unit.name,
      subtitle: t.name,
      order: t.order + i / list.length,
      hasExamples: false,
    });
    const load = async () =>
      selectChat(
        await source.chatLoaders[original](),
        chatId,
        unit,
        list[i + 1]?.start
      );
    chatLoaders[chatId] = load;
    contentLoaders[id] = async () => {
      const [raw, chat] = await Promise.all([
        source.contentLoaders[t.id](),
        load(),
      ]);
      const end = chat.content.at(-1);
      const keyPoints = end?.type === 'end' ? end.points : [];
      return {
        chatId,
        quiz: {
          ...raw.quiz,
          questions: raw.quiz.questions.filter((q) =>
            unit.questions.includes(q.id)
          ),
        },
        explanation: {
          sections: [
            {
              title: unit.name,
              content: keyPoints
                .map((p) => plainLabel(p).replace(/<[^>]*>/g, ''))
                .join(' '),
            },
          ],
        },
        videos: [],
        flashcards: [],
      };
    };
  });
}

type Lesson = {
  content: ChatContent[];
  questions: import('./types').QuizQuestion[];
};
async function algebraLesson(id: string) {
  if (id.startsWith('math-work-'))
    return (
      (await import('./generated/work-lessons.json')).default as Record<
        string,
        Lesson
      >
    )[id];
  if (id.startsWith('math-geometry-'))
    return (
      (await import('./generated/geometry-lessons.json')).default as Record<
        string,
        Lesson
      >
    )[id];
  const lessons = (await import('./generated/algebra-lessons.json'))
    .default as Record<string, Lesson>;
  return lessons[id];
}
for (const [order, u] of [...algebra, ...geometry, ...work].entries()) {
  const { id, grade, name, field } = u;
  topicMetas.push({
    id,
    chatId: id,
    eraId:
      (id.startsWith('math-geometry-') || id.startsWith('math-work-')
        ? 'math-geometry-'
        : 'math-algebra-') + grade,
    name,
    subtitle: field,
    icon: '📝',
    order,
    hasExamples: false,
  });
  chatLoaders[id] = async () => ({
    id,
    icon: '📝',
    title: name,
    subtitle: '中' + grade + '数学・' + field,
    characters: [
      {
        id: 'teacher',
        name: '先生',
        emoji: '👩‍🏫',
        colorFrom: '#2563eb',
        colorTo: '#60a5fa',
      },
      {
        id: 'student',
        name: '生徒',
        emoji: '👦',
        colorFrom: '#059669',
        colorTo: '#34d399',
      },
    ],
    content: (await algebraLesson(id)).content,
  });
  contentLoaders[id] = async () => {
    const { content, questions } = await algebraLesson(id);
    const end = content.at(-1);
    return {
      chatId: id,
      quiz: { questions },
      videos: [],
      flashcards: [],
      explanation: {
        sections: [
          {
            title: name,
            content: end?.type === 'end' ? end.points.join(' ') : field,
          },
        ],
      },
    };
  };
}
