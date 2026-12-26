// 復習の提案だけに使う。正解数・解放条件・ランキングとは独立。
window.reviewTiming = (() => {
  const intervals = [1, 3, 7, 14, 30];
  // 時刻ではなく端末の暦で日数を数える。
  function day(time) {
    const d = new Date(time);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  }
  function record(previous, recalled, total, now = Date.now()) {
    const last = day(now);
    let level = 0;
    if (total && recalled / total >= 0.8) {
      const old = previous?.level || 0;
      level = Math.min(
        intervals.length - 1,
        Math.max(1, old + (previous?.last === last ? 0 : 1))
      );
    }
    return { last, level };
  }
  function earliest(entries) {
    return entries
      .filter((e) => Number.isFinite(e?.last) && intervals[e.level])
      .sort(
        (a, b) => a.last + intervals[a.level] - b.last - intervals[b.level]
      )[0];
  }
  function mark(card, entry, box = card) {
    if (!entry || card.disabled) return;
    const elapsed = day(Date.now()) - entry.last;
    const left = intervals[entry.level] - elapsed;
    if (!Number.isFinite(left) || elapsed < 0) return;
    const chip = document.createElement('span');
    chip.className = 'review-chip';
    card.dataset.review = left <= 0 ? 'due' : left === 1 ? 'soon' : 'fresh';
    chip.textContent =
      left <= 0
        ? '復習どき'
        : left === 1
          ? '明日が目安'
          : '復習まで' + left + '日';
    chip.title =
      (elapsed ? elapsed + '日前' : '今日') +
      'に練習。' +
      (left < 0 ? '復習の目安から' + -left + '日経過' : chip.textContent);
    box.appendChild(chip);
  }
  function guide(grid) {
    let note = grid.parentElement.querySelector('.review-guide');
    if (!note) {
      note = document.createElement('details');
      note.className = 'review-guide';
      note.innerHTML =
        '<summary>復習の色の見方</summary><p><b>緑</b> まだ余裕あり　<b>黄</b> 明日が目安　<b>赤</b> そろそろ復習</p><p>見ずに8割以上できたら、別の日に成功するごとに3日、7日、14日、30日と間隔が延びます。見て打ったときや8割未満なら翌日が目安です。色のない範囲は記録がありません。</p>';
      grid.before(note);
    }
    note.hidden = !grid.parentElement.querySelector('[data-review]');
  }
  return { record, earliest, mark, guide };
})();
