import type { HistoryChat, ChatContent } from '../data/history-chat/types';
import { plainLabel } from './ruby';
import { experiments } from './experimentNotes';
import { chatFigures } from './chatFigures';
import times from './recordingTimes.json';

export function stripHtmlTags(text: string) {
  return plainLabel(text)
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/&\w+;/g, '字')
    .replace(/\\[a-z]+/g, '式')
    .replace(/[{}\s$]/g, '');
}
const read = (s: string) => stripHtmlTags(s).length / 6;
function seconds(item: ChatContent, audio?: number) {
  switch (item.type) {
    case 'message':
    case 'narrator':
      return (audio ? audio / 1.1 : read(item.text)) + 1;
    case 'date':
      return 2;
    case 'summary-point':
      return read(item.text) + 1;
    case 'comparison':
      return (
        read(item.title + item.rows.flat().join('')) + item.rows.length * 2
      );
    case 'quiz':
      return (
        10 +
        read(
          item.question +
            item.options.map((o) => o.text).join('') +
            item.explanation
        )
      );
    case 'whiteboard':
      return (
        read(item.title ?? '') +
        item.steps.reduce(
          (sum, s) => sum + 4 + read(s.formula + (s.annotation ?? '')),
          0
        )
      );
    case 'end':
      return read(item.points.join('')) + 3;
    case 'image':
      return 6 + read(item.caption ?? '');
  }
}
const minutes = (n: number) => Math.max(1, Math.round(n / 60));
export function estimateReadingTime(content: ChatContent[]) {
  return content.length
    ? minutes(content.reduce((n, c) => n + seconds(c), 0))
    : 0;
}
export function lessonPlan(chat: HistoryChat) {
  const visuals = chatFigures(chat);
  const audio = (times as Record<string, Record<number, number>>)[chat.id];
  const duration = chat.content.map((item, i) => {
    if (visuals.attached.has(i)) return 0;
    const f = visuals.figures.get(i),
      note = experiments[chat.id + '/' + i];
    let n = seconds(item, audio?.[i]);
    if (note)
      n +=
        7 +
        read(
          note.title +
            note.method +
            note.result +
            note.reason +
            (note.question ?? '') +
            (note.table?.flat().join('') ?? '')
        );
    else if (f) n += seconds(f);
    return n;
  });
  const sum = (a: number, b: number) =>
    duration.slice(a, b).reduce((n, v) => n + v, 0);
  const end = duration.length,
    total = sum(0, end);
  const cuts = chat.content.flatMap((v, i) =>
    i && v.type === 'date' ? [i] : []
  );
  // Use topic headings first. A long chapter without headings may break after a completed quiz.
  if (total > 315)
    chat.content.forEach((v, i) => {
      if (
        v.type === 'quiz' &&
        chat.content[i + 1]?.type === 'message' &&
        sum(0, i + 1) > 65 &&
        sum(i + 1, end) > 65 &&
        !cuts.some((k) => Math.abs(k - i) < 4)
      )
        cuts.push(i + 1);
    });
  cuts.sort((a, b) => a - b);
  const starts = [0];
  const goal =
    chat.id === 'geo2-kyushu' ? 3 : total > 315 ? Math.ceil(total / 260) : 1;
  for (let j = 1; j < goal; j++) {
    const from = starts[starts.length - 1];
    const rest = goal - j,
      ideal = sum(from, end) / (rest + 1);
    const options = cuts.filter(
      (k) => k > from && sum(from, k) >= 60 && sum(k, end) >= 60
    );
    const best = options.sort(
      (a, b) => Math.abs(sum(from, a) - ideal) - Math.abs(sum(from, b) - ideal)
    )[0];
    if (best === undefined) break;
    starts.push(best);
  }
  return {
    minutes: starts.reduce(
      (n, start, i) => n + minutes(sum(start, starts[i + 1] ?? end)),
      0
    ),
    parts: starts.map((start, i) => {
      const stop = starts[i + 1] ?? end,
        header = chat.content[start];
      return {
        start,
        stop,
        minutes: minutes(sum(start, stop)),
        title: header?.type === 'date' ? plainLabel(header.text) : '続き',
      };
    }),
  };
}
