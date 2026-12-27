import { describe, expect, it } from 'vitest';
import { buildChatGPTUrl, buildPrompt, stripHtmlTags } from './chatgptPrompt';

const lesson = {
  title: '植物の分類',
  subtitle: '葉と根',
  points: ['双子葉類'],
  subjectId: 'science',
};
describe('ChatGPTの学習用質問', () => {
  it('ルビと装飾を取り除き、不等号は残す', () => {
    expect(stripHtmlTags('<ruby>葉<rt>は</rt></ruby><br>x < 3')).toBe(
      '葉 x < 3'
    );
  });
  it('選んだ問題の正答と誤答を区別する', () => {
    const text = buildPrompt({
      ...lesson,
      goal: 'mistake',
      mistake: {
        question: '子葉の枚数は？',
        options: ['1枚', '2枚'],
        choice: '1枚',
        answer: '2枚',
      },
    });
    expect(text).toContain('選んだ答えは「1枚」');
    expect(text).toContain('教材の正解は「2枚」');
    expect(text).toContain('B．2枚');
  });
  it('学習の目的ごとに違う質問をプレビューと同じ内容で渡す', () => {
    const texts = (['explain', 'practice', 'teach'] as const).map((goal) => {
      const options = { ...lesson, goal };
      const text = buildPrompt(options);
      expect(new URL(buildChatGPTUrl(options)).searchParams.get('q')).toBe(
        text
      );
      expect(text).toContain('観察結果');
      return text;
    });
    expect(new Set(texts).size).toBe(3);
  });
  it('自由記述と長い質問はURLに含めない', () => {
    const options = {
      ...lesson,
      goal: 'ask' as const,
      question: '葉脈って何？',
    };
    expect(buildPrompt(options)).toContain(options.question);
    expect(buildChatGPTUrl(options)).toBe('https://chatgpt.com/');
    expect(buildChatGPTUrl({ ...lesson, points: ['根'.repeat(500)] })).toBe(
      'https://chatgpt.com/'
    );
  });
});
