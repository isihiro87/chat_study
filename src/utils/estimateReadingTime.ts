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
  const id = chat.source?.chat.id ?? chat.id,
    offset = chat.source?.start ?? 0;
  const visuals = chatFigures(chat);
  const audio = (times as Record<string, Record<number, number>>)[id];
  const duration = chat.content.map((item, i) => {
    if (visuals.attached.has(i)) return 0;
    const f = visuals.figures.get(i),
      note = experiments[id + '/' + (i + offset)];
    let n = seconds(item, audio?.[i + offset]);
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
  return {
    minutes: minutes(duration.reduce((a, b) => a + b, read(chat.intro ?? ''))),
  };
}
