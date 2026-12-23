(() => {
  const key = 'practice:week';
  const start = $('#startDate'),
    rows = [...document.querySelectorAll('.day')];
  function render() {
    const plan = rows.map((r, i) => {
      const date = new Date(start.value + 'T12:00:00');
      date.setDate(date.getDate() + i);
      r.querySelector('strong').textContent = start.value
        ? date.toLocaleDateString('ja-JP', {
            month: 'numeric',
            day: 'numeric',
            weekday: 'short',
          })
        : i + 1 + '日目';
      const [entry, check] = r.querySelectorAll('input');
      r.classList.toggle('finished', check.checked);
      r.querySelector('span').textContent = entry.value;
      return [entry.value, check.checked];
    });
    $('#planner output').textContent =
      `${plan.filter((r) => r[1]).length} / 7日 完了`;
    try {
      localStorage.setItem(key, JSON.stringify({ date: start.value, plan }));
    } catch {
      $('#plan-note').textContent =
        'このブラウザでは保存できません。印刷してご利用ください。';
    }
  }
  function load(data) {
    start.value = data?.date || '';
    rows.forEach((r, i) => {
      const [entry, check] = r.querySelectorAll('input');
      entry.value = data?.plan?.[i]?.[0] || '';
      check.checked = !!data?.plan?.[i]?.[1];
    });
    render();
  }
  load(read(key));
  $('#planner').oninput = render;
  $('#planPrint').onclick = () => window.print();
  $('#clearPlan').onclick = () => {
    if (confirm('1週間分の予定と完了チェックを消しますか？')) load(null);
  };
})();
