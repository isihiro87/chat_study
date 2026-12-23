import fs from 'node:fs';
export function buildReview({
  topics,
  subjects,
  names,
  url,
  esc,
  page,
  renderQuestion,
}) {
  const groups = [];
  fs.mkdirSync('dist/practice/test', { recursive: true });
  for (const s of subjects) {
    const bySubject = topics.filter((t) => t.subject === s);
    for (const group of new Set(bySubject.map((t) => t.group))) {
      const rows = bySubject.filter((t) => t.group === group);
      const key = s + '-' + groups.length;
      const title = names[s] + '・' + group;
      const bank = rows.map((t) => ({
        title: t.title,
        url: url(t),
        questions: t.qs.map((q) => ({
          level: q[5] || 'standard',
          html: renderQuestion(q, 0),
        })),
      }));
      fs.writeFileSync(
        'dist/practice/test/' + key + '.json',
        JSON.stringify(bank)
      );
      groups.push({ key, title, rows });
    }
  }
  page(
    '/practice/test/',
    '中学生の定期テスト対策｜範囲を選んで確認テストを作成',
    '数学・英語・理科・歴史・地理の単元を組み合わせて、基礎から発展まで5問・10問・20問のテストを作成。その場で採点でき、解説付きで印刷できます。',
    `
 <article id="custom">
 <h1>定期テストの確認問題</h1>
 <div id="config">
 <p>単元を組み合わせて、自分のテスト範囲だけを練習できます。</p>
 <div class="controls"><label>教科と範囲<select id="range">${groups.map((g) => `<option value="${g.key}">${g.title}</option>`).join('')}</select></label>
 <label>難易度<select id="level"><option value="">すべて</option><option value="basic">基礎</option><option value="standard">標準</option><option value="advanced">発展</option></select></label>
 <label>問題数<select id="size"><option value="5">5問</option><option value="10" selected>10問</option><option value="20">20問</option></select></label></div>
 <details id="units"><summary>単元を選ぶ <span></span></summary>
 <button id="toggle">すべて外す</button>
 <div id="checks"></div></details>
 <div class="actions"><button id="make">ランダムに出題</button><output id="status" aria-live="polite"></output></div></div>
 <div id="paper" hidden><h2 id="test-title"></h2><div class="actions"><button data-print="sheet">問題を印刷</button><button data-print="key">解答を印刷</button><button id="change">範囲を変える</button></div>
 <div class="studybar"><h2 id="quiz">確認テスト</h2><button id="mode">1問ずつ解く</button></div>
 <div class="score"><output aria-live="polite"></output><button id="retry">間違いを解き直す</button><button id="reset">最初から</button></div>
 <div id="items"></div><div id="step" hidden><button id="prev">前の問題</button><span></span><button id="next">次の問題</button></div><div id="done" hidden></div></div>
 <section class="related"><h2>出題範囲から単元を復習</h2>
 ${groups.map((g) => `<details data-range="${g.key}"><summary>${g.title}</summary><div class="linklist">${g.rows.map((t) => `<a href="${url(t)}">${esc(t.title)}</a>`).join('')}</div></details>`).join('')}</section></article><script defer src="/practice/test.js"></script>`
  );
  page(
    '/practice/plan/',
    '中学生の学習計画表｜定期テスト前の1週間',
    '1週間分の勉強の予定と達成状況をこの端末に記録。空欄のままでも記入後でも印刷できる無料の週間学習計画表です。',
    `<article id="planner"><h1>1週間の学習計画表</h1><p>テスト範囲を7日間に分けて、最後の2日間は解き直しにあてよう。</p>
 <div class="actions"><label>開始日 <input type="date" id="startDate"></label><button id="planPrint">印刷する</button><button id="clearPlan">記入を消す</button></div>
 <output aria-live="polite"></output>
 ${Array.from({ length: 7 }, (_, i) => `<div class="day"><strong>${i + 1}日目</strong><input maxlength="48" placeholder="${['例　数学の正負の数を10問', '例　英語のbe動詞を復習', '例　歴史の一問一答', '例　水溶液の計算練習', '例　苦手な単元を確認', '例　確認テストを解く', '例　間違いだけ解き直す'][i]}" aria-label="${i + 1}日目の予定"><span></span><label><input type="checkbox">完了</label></div>`).join('')}
 <p id="plan-note">記入した内容はこのブラウザに保存されます。</p><div class="actions"><a href="/practice/test/">確認テストを作る</a><a href="/practice/">単元を探す</a></div></article><script defer src="/practice/plan.js"></script>`
  );
}
