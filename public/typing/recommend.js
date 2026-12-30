// Keep the keyboard game available. On touch devices, offer a separate quiz.
(() => {
  if (!window.typingStudyOnly) return;
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const link = document.createElement('a');
  link.style.cssText =
    'display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:center;align-items:center;max-width:610px;margin:12px auto;padding:12px 8px;border-radius:14px;background:#e6f6f3;color:#095e58;text-decoration:none;font:700 15px/1.5 sans-serif;border:1px solid #b8e4df';
  link.innerHTML =
    '<small>スマホにおすすめ</small><strong>一問一答を4択で解く →</strong>';
  header.after(link);
  window.updateQuizLink = () => {
    const mixed = new URLSearchParams(location.search).has('mix');
    link.style.display = mixed ? 'none' : 'flex';
    if (mixed) return;
    const path = location.pathname
      .replace(/^\/typing\//, '')
      .replace(/index\.html$/, '')
      .replace(/\/$/, '');
    let to = path;
    if (document.body.matches('.atlas-game,.mania-game')) to = '';
    else if (
      ['top', 'chizu', 'records', 'random', 'review', 'time-travel'].includes(
        path
      )
    )
      to = '';
    else if (!path) to = 'history';
    else if (/^eitango\/chu[123]$/.test(path) && !window.qaSet)
      to = path;
    else if (!document.getElementById('drillData')) to = 'history/' + path;
    else if (window.qaSet) to += '/' + window.qaSet;
    const part = new URLSearchParams(location.search).get('part');
    if (to.startsWith('history/') && part) to += '#part-' + part;
    const [slug, anchor] = to.split('#');
    link.href =
      '/practice/qa/' + (slug ? slug + '/' : '') + (anchor ? '#' + anchor : '');
  };
  window.updateQuizLink();
})();
