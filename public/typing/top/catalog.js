(() => {
  const tabs = [...document.querySelectorAll('.game-tabs a')];
  const search = document.getElementById('findGame');
  const status = document.getElementById('gameMatches');
  const normalize = (text) =>
    text
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96))
      .replace(/[・\s]/g, '');
  const panels = tabs.map((tab) =>
    document.getElementById(tab.getAttribute('aria-controls'))
  );
  const words = new Map(
    [...document.querySelectorAll('[data-terms]')].map((card) => [
      card,
      normalize(card.dataset.terms + ' ' + card.textContent),
    ])
  );
  function render() {
    const q = normalize(search.value);
    const selected = tabs.find((t) => t.hash === location.hash) || tabs[0];
    let total = 0;
    tabs.forEach((tab, i) => {
      if (!q && tab === selected) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
      const panel = panels[i];
      let matches = 0;
      for (const section of panel.querySelectorAll('.game-section')) {
        let n = 0;
        for (const card of section.querySelectorAll('.game-card')) {
          card.hidden = !!q && !words.get(card).includes(q);
          if (!card.hidden) n++;
        }
        section.hidden = !n;
        matches += n;
      }
      panel.hidden = q ? !matches : tab !== selected;
      total += matches;
    });
    status.hidden = !q;
    status.textContent = q
      ? total
        ? total + '件のゲームが見つかりました'
        : '名前を短くして、もう一度検索してみよう。'
      : '';
  }
  search.hidden = false;
  search.addEventListener('input', render);
  for (const tab of tabs)
    tab.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      history.replaceState(null, '', tab.hash);
      search.value = '';
      render();
    });
  window.addEventListener('hashchange', () => {
    search.value = '';
    render();
  });
  window.addEventListener('pageshow', render);
  render();
})();
