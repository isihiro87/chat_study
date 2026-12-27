import { plainLabel } from './ruby';

export type Goal = 'mistake' | 'explain' | 'practice' | 'teach' | 'ask';
export interface StudyQuestion {
  question: string;
  options?: string[];
  answer?: string;
  choice?: string;
  explanation?: string;
}
export interface BuildPromptOptions {
  title: string;
  subtitle: string;
  subjectId?: string;
  points: string[];
  goal?: Goal;
  mistake?: StudyQuestion;
  question?: string;
}

export function stripHtmlTags(html: string) {
  // Keep equations such as x < 3 and drop ruby readings and presentation markup.
  return plainLabel(html)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/?[a-z][a-z0-9-]*(?:\s[^>]*)?>/gi, '')
    .replace(
      /&(?:lt|gt|amp|quot|nbsp|#39);/g,
      (s) =>
        ({
          '&lt;': '<',
          '&gt;': '>',
          '&amp;': '&',
          '&quot;': '"',
          '&nbsp;': ' ',
          '&#39;': "'",
        })[s] ?? s
    )
    .replace(/\s+/g, ' ')
    .trim();
}
const guidance: Record<string, string> = {
  science:
    '現象とその理由を分け、実験なら変えた条件とそろえた条件、観察結果から言えることを示して。',
  geography:
    '地図上の位置や地形、気候と、人々の暮らしや産業とのつながりを具体例で示して。',
  history:
    '当時の背景、出来事、その結果を順にたどり、誰に何が変わったかを示して。',
  math: '同じ考え方を使える小さな数の例で、途中式の意味を一段ずつ確かめて。',
  english:
    '中学英語の短い例文と日本語訳を使い、語順や語形の違いが意味にどう関わるかを示して。',
};
export function buildPrompt(o: BuildPromptOptions) {
  const goal = o.goal ?? 'explain',
    m = o.mistake;
  const lines = [
    '中学生です。「' + stripHtmlTags(o.title) + '」を勉強しています。',
  ];
  const point =
    o.points.map(stripHtmlTags).filter(Boolean).slice(0, 2).join(' ／ ') ||
    stripHtmlTags(o.subtitle);
  if (m && goal === 'mistake') {
    lines.push('つまずいた問題は「' + stripHtmlTags(m.question) + '」です。');
    if (m.options?.length)
      lines.push(
        '選択肢は ' +
          m.options
            .map(
              (item, i) =>
                String.fromCharCode(65 + i) + '．' + stripHtmlTags(item)
            )
            .join(' ／ ')
      );
    if (m.choice)
      lines.push('選んだ答えは「' + stripHtmlTags(m.choice) + '」です。');
    if (m.answer)
      lines.push('教材の正解は「' + stripHtmlTags(m.answer) + '」です。');
    if (m.explanation)
      lines.push('教材の解説は「' + stripHtmlTags(m.explanation) + '」です。');
  } else if (point) lines.push('学習した内容は「' + point + '」です。');
  const task = {
    mistake:
      '見分ける手がかりを問題文から一つ拾い、なぜその答えになるのか、混同しやすい点と一緒に説明して。最後に理解を確認する問題を１問出して、答えを待って。',
    explain:
      'なぜそうなるのかを身近な例で３文ほどで説明して。最後に私が自分の言葉で答えられる問いを一つだけ出して。',
    practice:
      '同じ考え方を別の場面で使う、正解が一つの四択問題を１問だけ作って。最初は問題と選択肢だけを出し、私が答えた後に正誤と理由を説明して。',
    teach:
      '私が先生役になって説明する練習をしたいです。まず、説明してほしいことを一つだけ質問して、私の返事を待って。返事の後で、正しい点と補うとよい点を一つずつ教えて。',
    ask: o.question?.trim() || 'この単元で大切なことを一つ教えて。',
  };
  lines.push(task[goal]);
  lines.push(
    '説明するときは、やさしい日本語で短く。' +
      (guidance[o.subjectId ?? ''] ?? '具体例を一つ使って。')
  );
  return lines.join('\n');
}
export function buildChatGPTUrl(o: BuildPromptOptions) {
  const url = 'https://chatgpt.com/?q=' + encodeURIComponent(buildPrompt(o));
  // Free text stays out of browser history and query strings.
  return o.question?.trim() || url.length > 4000 ? 'https://chatgpt.com/' : url;
}
