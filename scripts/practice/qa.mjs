export function buildQA({ page, topics, names, url, esc, choices }) {
  const list = topics.filter((t) => t.cards.length);
  const groups = ['history', 'geography', 'science'];
  const total = list.reduce((n, t) => n + t.cards.length, 0);
  const block = (s) => {
    const units = list.filter((t) => t.subject === s);
    return `<section id="${s}"><h2>中学${names[s]}の一問一答</h2>${[
      ...new Set(units.map((t) => t.group)),
    ]
      .map(
        (g) =>
          `<h3>${g}</h3><div class="rows math-list">${units
            .filter((t) => t.group === g)
            .map(
              (t) =>
                `<a class="row ${s}" href="${url(t)}#cards"><strong>${esc(t.title)}</strong><span>${t.cards.length}問　›</span></a>`
            )
            .join('')}</div>`
      )
      .join('')}</section>`;
  };
  page(
    '/practice/qa/',
    '中学生の一問一答｜地理・歴史・英語・理科の4択クイズ',
    `地理・歴史・英語・理科の一問一答を単元別の4択クイズで練習。社会と理科は暗記カードも全${total.toLocaleString('ja-JP')}問収録。時代や学年、単元を選んで答えを隠して復習できます。`,
    `<h1>中学生の一問一答</h1><p>単元を選んで4択クイズに挑戦。間違えた問題だけ、もう一度解けます。</p><h2>教科別の4択クイズ</h2>${choices}<h2>社会・理科の暗記カード</h2><p>全${total.toLocaleString('ja-JP')}問。単元を選んで、問題をタップすると答えが開きます。</p><div class="shortcuts">${groups.map((s) => `<a href="#${s}">${names[s]}　↓</a>`).join('')}</div>
 <h2>まずは1問</h2><div class="rows">${groups
   .map((s) => {
     const t =
       list.find(
         (t) =>
           t.subject === s &&
           ['03-yayoi-era', 'geo1-earth-shape', 'sci1-flower-seed'].includes(
             t.slug
           )
       ) || list.find((t) => t.subject === s);
     const [q, a] = t.cards[0];
     return `<div class="qa-example ${s}"><small>${names[s]}・${esc(t.title)}</small><details><summary>${q}</summary><strong>${a}</strong></details><a href="${url(t)}#cards">この単元を続ける →</a></div>`;
   })
   .join('')}</div>${groups.map(block).join('')}`
  );
}
