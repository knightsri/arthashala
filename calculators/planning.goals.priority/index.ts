import { Trace, prioritizeGoals } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'planning.goals.priority',
    title: 'Goal priority matrix',
    summary: 'Sort competing goals by importance and urgency, and see the monthly total they ask for.',
    track: 'A',
    module: 'A1',
    lesson_ids: ['a1-prioritizing-competing-goals'],
    inputs: [
      {
        id: 'goals',
        label: 'Goals',
        type: 'list',
        default: [
          { name: 'Emergency fund', amount: 9000, months: 18, importance: 5, urgency: 5 },
          { name: 'New laptop', amount: 1500, months: 6, importance: 3, urgency: 4 },
          { name: 'Trip to see family', amount: 3000, months: 12, importance: 4, urgency: 2 },
        ],
        fields: [
          { id: 'name', label: 'Goal', type: 'select', default: '' },
          { id: 'amount', label: 'Amount', type: 'money', default: 0, min: 0 },
          { id: 'months', label: 'Months away', type: 'months', default: 12, min: 1 },
          { id: 'importance', label: 'Importance (1-5)', type: 'integer', default: 3, min: 1, max: 5 },
          { id: 'urgency', label: 'Urgency (1-5)', type: 'integer', default: 3, min: 1, max: 5 },
        ],
      },
    ],
    outputs: [{ id: 'total_monthly', label: 'Monthly total for all goals', unit: 'USD' }],
    rule_keys: [],
    assumptions: ['Monthly amounts ignore investment growth so goals can be compared simply.', 'Importance and urgency are your own judgment from 1 (low) to 5 (high).'],
    interpretation: 'Score = importance × urgency. Goals scoring 3+ on both land in "Do first".',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const goals = read.list(v, 'goals').map((g) => ({
      name: String(g.name ?? ''),
      amount: g.amount as number,
      months: g.months as number,
      importance: g.importance as number,
      urgency: g.urgency as number,
    }));
    const p = prioritizeGoals(goals);
    for (const r of p.rows) t.add(`${r.name}: score`, r.score, 'count', 'importance × urgency');
    t.add('Monthly total', p.totalMonthly, 'USD', 'sum of amount ÷ months for each goal');
    const top = p.rows[0];
    return result(t, {
      headline: { label: 'Monthly total for all goals', value: s(p.totalMonthly.toDecimalPlaces(2)), unit: 'USD' },
      meaning: top
        ? `"${top.name}" ranks first. Funding every goal on its timeline takes about this much each month; if that is more than you can save, the lower-ranked goals are the ones to stretch or trim.`
        : 'Add a goal to see how it ranks.',
      outputs: { total_monthly: s(p.totalMonthly) },
      tables: [
        {
          id: 'ranking',
          title: 'Goals in priority order',
          csv: true,
          columns: [
            { id: 'rank', label: 'Rank', unit: 'number' },
            { id: 'name', label: 'Goal', unit: 'text' },
            { id: 'quadrant', label: 'Matrix', unit: 'text' },
            { id: 'score', label: 'Score', unit: 'number' },
            { id: 'monthly', label: 'Per month', unit: 'USD' },
          ],
          rows: p.rows.map((r, i) => ({ rank: i + 1, name: r.name, quadrant: r.quadrant, score: r.score, monthly: s(r.monthly.toDecimalPlaces(2)) })),
        },
      ],
    });
  },
};
