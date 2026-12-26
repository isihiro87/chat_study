(() => {
  const box = document.querySelector('#lookup');
  if (!box) return;
  const clean = (s) =>
    s
      .normalize('NFKC')
      .toLowerCase()
      .replace(/\s/g, '')
      .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
  const groups = [...document.querySelectorAll('.reference section')].map(
    (section) => ({
      section,
      link: document.querySelector(
        '.reference nav a[href="#' + section.id + '"]'
      ),
      rows: [...section.querySelectorAll('li')].map((row) => [
        row,
        clean(section.querySelector('h2').textContent + row.textContent),
      ]),
    })
  );
  const input = box.querySelector('input');
  input.parentElement.hidden = false;
  const print = document.createElement('button');
  print.type = 'button';
  print.textContent = '表示中の一覧を印刷';
  print.addEventListener('click', () => window.print());
  box.append(print);
  input.addEventListener('input', () => {
    const words = input.value.trim().split(/\s+/).map(clean);
    let total = 0;
    for (const { section, link, rows } of groups) {
      const before = total;
      for (const [row, text] of rows) {
        row.hidden = !words.every((word) => text.includes(word));
        if (!row.hidden) total++;
      }
      section.hidden = before === total;
      if (link) link.hidden = section.hidden;
    }
    box.querySelector('output').textContent = total
      ? total + '件'
      : '見つかりません。短い言葉で試してください。';
  });
})();
