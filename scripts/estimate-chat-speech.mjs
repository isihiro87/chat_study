// node --import tsx scripts/estimate-chat-speech.mjs
import {
  chatLoaders,
  topicMetas,
  eraMetas,
} from '../src/data/generated/topic-registry.generated.ts';
import { chatPronunciation } from '../src/utils/chatPronunciation.ts';
const stats = {};
for (const topic of topicMetas) {
  const { subjectId } = eraMetas.find((e) => e.id === topic.eraId);
  const { content } = await chatLoaders[topic.chatId]();
  const s = (stats[subjectId] ??= {
    messages: 0,
    narration: 0,
    narrators: 0,
    dialogue: 0,
    clips: 0,
    all: 0,
  });
  for (const item of content) {
    const lines =
      item.type === 'quiz'
        ? [
            item.question +
              '。' +
              item.options.map((o) => o.letter + '、' + o.text).join('。'),
            item.explanation,
          ]
        : item.type === 'whiteboard'
          ? item.steps.map((r, i) =>
              [i === 0 ? item.title : '', r.formula, r.annotation]
                .filter(Boolean)
                .join('。')
            )
          : item.type === 'comparison'
            ? [
                [item.title, ...item.rows.map((row) => row.join('、'))].join(
                  '。'
                ),
              ]
            : item.type === 'end'
              ? [item.points.join('。')]
              : item.type === 'image'
                ? [item.caption || item.alt]
                : [item.text];
    for (const line of lines) {
      const text = chatPronunciation(
        line
          .replace(/<ruby>(.*?)<rt>(.*?)<\/rt>.*?<\/ruby>/g, '$2')
          .replace(/<br\s*\/?>/gi, '。')
          .replace(/<[^>]*>|\$|\*\*/g, '')
          .replace(/\s+/g, ' ')
          .trim()
      );
      if (!text) continue;
      if (item.type === 'narrator') {
        s.narration += text.length;
        s.narrators++;
      }
      if (item.type === 'message') {
        s.dialogue += text.length;
        s.messages++;
      }
      s.all += text.length;
      s.clips++;
    }
  }
}
const total = {};
for (const s of Object.values(stats))
  for (const [k, v] of Object.entries(s)) total[k] = (total[k] || 0) + v;
console.table({ ...stats, total });
for (const mode of ['dialogue', 'all']) {
  const n = total[mode],
    clips = total[mode === 'dialogue' ? 'messages' : 'clips'];
  const tokens = n + clips * 40,
    seconds = n / 5;
  console.log(mode, {
    hours: seconds / 3600,
    elevenV4: n * 0.00008,
    elevenFlash: n * 0.00004,
    geminiFlash: tokens * 0.0000005 + seconds * 0.000225,
    geminiLite: tokens * 0.0000005 + seconds * 0.00015,
  });
}

for (const [subject, s] of Object.entries({ ...stats, total })) {
  const chars = s.dialogue + s.narration;
  const tokens = chars + 40 * (s.messages + s.narrators);
  const usd = tokens * 0.0000005 + (chars / 5) * 0.000225;
  console.log(subject, chars, usd, usd * 150, usd * 150 * 1.2, usd * 300);
}
