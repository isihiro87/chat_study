import type { HistoryChat } from '../data/history-chat/types';
import { plainLabel } from './ruby';

export function chatLabel(text: string) {
  return plainLabel(text)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>|\*\*|\$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function chatSeo(
  chat: HistoryChat,
  subject: string,
  topic: string,
  subtitle: string,
  grade?: number
) {
  const label = (grade && subject !== '歴史' ? '中' + grade : '中学') + subject;
  const name = chatLabel(topic);
  const sections = chat.content.flatMap((item) =>
    item.type === 'date' ? [chatLabel(item.text)] : []
  );
  const questions = chat.content.flatMap((item) =>
    item.type === 'quiz' ? [chatLabel(item.question)] : []
  );
  const detail = chatLabel(subtitle).replace(/をマスター$|を理解しよう$/, '');
  const question = questions.find(
    (q) =>
      q.length >= 8 &&
      q.length <= 47 &&
      !/[\\{}]|図の|次の|下線/.test(q) &&
      /[?？]$/.test(q)
  );
  return {
    title: name + '｜' + label + 'のチャット解説と確認問題',
    description:
      label +
      '「' +
      name +
      '」を先生と生徒の会話で解説。' +
      detail +
      '。' +
      (question
        ? '「' +
          question.replace(/「/g, '『').replace(/」/g, '』') +
          '」など全' +
          questions.length +
          '問で復習できます。'
        : '確認問題' +
          questions.length +
          '問と要点まとめで定期テスト対策ができます。'),
    sections,
    questions,
  };
}
