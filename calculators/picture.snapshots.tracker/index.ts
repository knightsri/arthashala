import { Trace, cents, d } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'picture.snapshots.tracker',
    title: 'Snapshot tracker',
    summary: 'Track net worth over time from saved snapshots.',
    track: 'B',
    module: 'B1',
    lesson_ids: ['b1-personal-balance-sheet', 'b1-key-ratios'],
    inputs: [
      { id: 'snapshots', label: 'Snapshots', type: 'list', profile: 'snapshots', default: [
        { date: '2025-01-01', net_worth: 18000 }, { date: '2025-07-01', net_worth: 24500 }, { date: '2026-01-01', net_worth: 31600 },
      ], fields: [ { id: 'date', label: 'Date (YYYY-MM-DD)', type: 'select', default: '' }, { id: 'net_worth', label: 'Net worth', type: 'money', default: 0 } ] },
    ],
    outputs: [
      { id: 'latest', label: 'Latest net worth', unit: 'USD' },
      { id: 'change', label: 'Change since first snapshot', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Take snapshots on a regular schedule so changes compare fairly.'],
    interpretation: 'The direction of the trend matters more than any single snapshot.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const rows = read.list(v, 'snapshots')
      .map((r) => ({ date: String(r.date ?? ''), nw: d(r.net_worth as number) }))
      .filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.date))
      .sort((a, b) => a.date.localeCompare(b.date));
    const first = rows[0];
    const last = rows[rows.length - 1];
    const change = first && last ? last.nw.minus(first.nw) : d(0);
    if (last) t.add('Latest net worth', last.nw);
    t.add('Change since first snapshot', change, 'USD', 'latest − first');
    return result(t, {
      headline: { label: 'Change since first snapshot', value: s(cents(change)), unit: 'USD' },
      meaning: rows.length < 2 ? 'Save at least two snapshots to see a trend.' : `Net worth ${change.gte(0) ? 'rose' : 'fell'} by this much from ${first!.date} to ${last!.date}.`,
      outputs: { latest: last ? s(last.nw) : '0', change: s(change) },
      charts: [{ id: 'trend', kind: 'line', title: 'Net worth over time', xLabel: 'Snapshot', yUnit: 'USD', series: [{ name: 'Net worth', points: rows.map((r, i) => [i, r.nw.toNumber()]) }], summary: `Net worth across ${rows.length} snapshots.` }],
      tables: [{ id: 'snapshots', title: 'Snapshots', csv: true, columns: [{ id: 'date', label: 'Date', unit: 'text' }, { id: 'nw', label: 'Net worth', unit: 'USD' }], rows: rows.map((r) => ({ date: r.date, nw: s(r.nw) })) }],
    });
  },
};
