// Read-only GA4 report. Usage: node scripts/study-report.mjs PROPERTY_ID YYYY-MM-DD YYYY-MM-DD
import { GoogleAuth } from 'google-auth-library';
import { pathToFileURL } from 'node:url';

const day = 86400000;
const shift = (date, n) =>
  new Date(Date.parse(date) + day * n).toISOString().slice(0, 10);
const pct = (n, d) => (d ? ((100 * n) / d).toFixed(1) + '%' : '—');
const kinds = { typing: 'タイピング', quiz: '四択', chat: 'チャット資料' };
export function summary(rows, returns) {
  return Object.entries(kinds).map(([kind, label]) => {
    const get = (source, suffix) =>
      source?.find((r) => r.event === 'study_' + kind + '_' + suffix);
    const start = get(rows, 'start'),
      count = start?.count || 0,
      completed = get(rows, 'complete')?.count || 0;
    const revisit = (n) => {
      const base = returns[n];
      if (!base) return '集計待ち';
      return pct(
        get(base.after, 'd' + n)?.count || 0,
        get(base.before, 'first')?.count || 0
      );
    };
    return {
      教材: label,
      利用者: start?.users || 0,
      開始: count,
      完了: completed,
      完了率: pct(completed, count),
      平均学習秒: count
        ? Math.round((get(rows, 'active')?.value || 0) / count)
        : '—',
      翌日: revisit(1),
      '7日後': revisit(7),
    };
  });
}
export function lineSummary(rows) {
  const groups = new Map();
  for (const r of rows) {
    if (!/^(history|science|geography|english)_[ABC]_quiz$/.test(r.copy))
      continue;
    if (!groups.has(r.copy))
      groups.set(r.copy, { 案: r.copy, 到達者: 0, 開始者: 0, 完了者: 0 });
    const field = {
      study_line_open: '到達者',
      study_quiz_start: '開始者',
      study_quiz_complete: '完了者',
    }[r.event];
    if (field) groups.get(r.copy)[field] = r.users;
  }
  return [...groups.values()].sort((a, b) => a.案.localeCompare(b.案));
}

async function main([property, from, to]) {
  if (
    !/^\d+$/.test(property) ||
    ![from, to].every(
      (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && shift(d, 0) === d
    ) ||
    from > to
  )
    throw Error(
      'node scripts/study-report.mjs GA4プロパティ番号 開始日 終了日（YYYY-MM-DD）'
    );
  const auth = new GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
  });
  async function report(startDate, endDate, line = false) {
    const dimensions = [
      'eventName',
      ...(line ? ['sessionManualAdContent'] : []),
    ].map((name) => ({ name }));
    const filter = {
      filter: {
        fieldName: 'eventName',
        stringFilter: { matchType: 'BEGINS_WITH', value: 'study_' },
      },
    };
    const { data } = await auth.request({
      url:
        'https://analyticsdata.googleapis.com/v1beta/properties/' +
        property +
        ':runReport',
      method: 'POST',
      data: {
        dateRanges: [{ startDate, endDate }],
        dimensions,
        dimensionFilter: line
          ? {
              andGroup: {
                expressions: [
                  filter,
                  {
                    filter: {
                      fieldName: 'sessionManualCampaignName',
                      stringFilter: {
                        matchType: 'EXACT',
                        value: 'line_subject_copy',
                      },
                    },
                  },
                ],
              },
            }
          : filter,
        metrics: ['eventCount', 'totalUsers', 'eventValue'].map((name) => ({
          name,
        })),
      },
    });
    if (data.metadata?.subjectToThresholding)
      console.warn(
        'GA4のしきい値により一部のデータが省略される場合があります。'
      );
    return (data.rows || []).map((r) => {
      const [count, users, value] = r.metricValues.map((m) => Number(m.value));
      return {
        event: r.dimensionValues[0].value,
        copy: r.dimensionValues[1]?.value,
        count,
        users,
        value,
      };
    });
  }
  const rows = await report(from, to);
  if (!rows.length) {
    console.log(
      '計測データがありません。公開日・期間・GA4の反映状況を確認してください。'
    );
    return;
  }
  const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  const returns = {};
  for (const n of [1, 7]) {
    // Compare only whole cohorts with a full follow-up day in JST.
    if (shift(to, n) >= today) continue;
    returns[n] = {
      before: rows,
      after: await report(shift(from, n), shift(to, n)),
    };
  }
  console.log(from, '〜', to);
  console.table(summary(rows, returns));
  const line = lineSummary(await report(from, to, true));
  if (line.length) {
    console.log('LINEの案別集計（GA4のセッション帰属）');
    console.table(line);
  }
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main(process.argv.slice(2)).catch((e) => {
    console.error(e.response?.data?.error?.message || e.message);
    process.exitCode = 1;
  });
}
