// Build the sheet in a separate document so game controls never enter the PDF.
export async function preview(title, rows) {
  if (document.getElementById('review-print')) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'review-print';
  dialog.setAttribute('aria-label', '復習プリント');
  dialog.innerHTML = `
    <style>
      #review-print{margin:auto;padding:0;width:min(920px,96vw);height:94dvh;max-height:96dvh;max-width:96vw;border:none;border-radius:16px;color:#1b3555;background:white}
      #review-print[open]{display:flex;flex-direction:column}
      #review-print::backdrop{background:#102540ad}
      #review-print header,#review-print footer{display:flex;align-items:center;flex-wrap:wrap;gap:9px;padding:12px 16px;font:600 14px/1.5 sans-serif}
      #review-print header strong{font-size:17px;margin-right:auto}
      #review-print button,#review-print select{cursor:pointer;background:white;border:1px solid #b6c9dc;border-radius:9px;color:inherit;font:inherit;padding:7px 10px}
      #review-print footer span{margin-right:auto}
      #review-print footer button:last-child{background:#165abe;color:white;padding:9px 14px;border:none}
      #review-print button:disabled{opacity:.5}
      #review-print iframe{display:block;border:none;flex:1;min-height:0;width:100%}
      html:has(#review-print[open]){overflow:hidden}
    </style>
    <header><strong>復習プリント</strong><select aria-label="印刷形式"><option>答えつき</option><option>書き込み用</option></select><button type="button">閉じる</button></header>
    <iframe title="A4 印刷プレビュー"></iframe>
    <footer><span aria-live="polite"></span><button type="button" disabled>印刷</button><button type="button" disabled>PDFを保存</button></footer>`;
  const frame = dialog.querySelector('iframe');
  const [print, save] = dialog.querySelectorAll('footer button');
  const select = dialog.querySelector('select');
  dialog.querySelector('header button').onclick = () => dialog.close();
  dialog.onkeydown = (event) => event.stopPropagation();
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  try {
    const doc = frame.contentDocument;
    doc.documentElement.lang = 'ja';
    doc.title = title + ' 復習プリント';
    const link = doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/typing/worksheet.css';
    await new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = reject;
      doc.head.append(link);
    });
    if (!dialog.open) return;
    const flags = !!rows[0].closest('table.flags');
    const make = (tag, parent, text = '') => {
      const el = doc.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    };
    const cards = rows.map((row, i) => {
      const card = doc.createElement('article');
      make('aside', card, String(i + 1).padStart(2, '0'));
      const q = make('div', card);
      const question = row.querySelector('.term-question') || row.cells[0];
      for (const node of question.childNodes)
        q.append(doc.importNode(node, true));
      for (const img of q.querySelectorAll('img')) {
        img.loading = 'eager';
        img.alt = '';
        img.src = new URL(img.getAttribute('src'), document.baseURI).href;
      }
      const answer = row.querySelector('.term-answer b') || row.cells[1];
      const value = answer.cloneNode(true);
      value.querySelectorAll('small').forEach((el) => el.remove());
      const a = make('strong', card, value.textContent.trim());
      const reading = row
        .querySelector('.term-answer span,td.a small')
        ?.textContent.trim();
      if (reading && reading !== a.textContent) make('small', a, reading);
      return card;
    });
    const layout = () => {
      doc.body.replaceChildren();
      doc.body.classList.toggle('blank', select.selectedIndex === 1);
      const pages = [];
      let grid;
      function newPage() {
        const page = make('section', doc.body);
        pages.push(page);
        const header = make('header', page);
        make('b', header, '復習プリント　 /　全' + rows.length + '問');
        make(
          'span',
          header,
          '日付　　　 月　　 日　　 名前　　　　　　　　　　　'
        );
        make('h1', page, title);
        make(
          'p',
          page,
          select.selectedIndex
            ? '答えを書き込もう。覚えたら □ にチェック！'
            : '覚えたら □ にチェックしよう。'
        );
        grid = make('main', page);
        if (flags) grid.className = 'flags';
        const footer = make('footer', page);
        make('b', footer, 'チャットでスタディ　｜　タイプでスタディ');
        make('span', footer, 'https://www.chatstudy.jp/typing/');
        make('span', footer);
      }
      newPage();
      for (const card of cards) {
        grid.append(card);
        if (
          grid.scrollHeight > grid.clientHeight + 1 &&
          grid.children.length > 1
        ) {
          newPage();
          grid.append(card);
        }
      }
      pages.forEach(
        (page, i) =>
          (page.querySelector('footer span:last-child').textContent =
            i + 1 + ' / ' + pages.length)
      );
      dialog.querySelector('footer span').textContent =
        'A4 縦　' + pages.length + '枚　全' + rows.length + '問';
      frame.contentWindow.scrollTo(0, 0);
    };
    layout();
    const scale = () => {
      doc.body.style.zoom = Math.min(
        1,
        (doc.documentElement.clientWidth - 16) / 794
      );
    };
    const observer = new ResizeObserver(scale);
    observer.observe(frame);
    dialog.addEventListener('close', () => observer.disconnect());
    select.onchange = () => {
      doc.body.style.zoom = 1;
      layout();
      scale();
    };
    await Promise.all([...doc.images].map((img) => img.decode()));
    if (!dialog.open) return;
    print.disabled = false;
    print.onclick = () => frame.contentWindow.print();
    save.disabled = false;
    save.onclick = async () => {
      const status = dialog.querySelector('footer span');
      const summary = status.textContent;
      save.disabled = select.disabled = print.disabled = true;
      try {
        const { savePdf } = await import('./worksheet-pdf.js');
        await savePdf(doc, title + '・' + select.value, (i, total) => {
          if (!dialog.open) throw Error('closed');
          status.textContent = '作成中 ' + i + ' / ' + total;
        });
      } catch (error) {
        if (dialog.open) {
          console.error(error);
          alert(
            'PDFを作成できませんでした。「印刷」からPDF保存をお試しください。'
          );
        }
      } finally {
        status.textContent = summary;
        save.disabled = select.disabled = print.disabled = false;
      }
    };
  } catch (error) {
    if (!dialog.open) return;
    dialog.close();
    throw error;
  }
}
