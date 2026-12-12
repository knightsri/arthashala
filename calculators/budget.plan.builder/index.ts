import { Trace, ZERO, cents, d, sum, totalsByKind } from '@arthashala/engine';
import { type Calculator, type Interpretation, read, result, s } from '../framework.ts';

const KINDS = [ { value: 'need', label: 'Need' }, { value: 'want', label: 'Want' }, { value: 'savings', label: 'Saving or extra debt payment' } ];

export const calculator: Calculator = {
  manifest: {
    id: 'budget.plan.builder',
    title: 'Budget builder',
    summary: 'Build a monthly budget with zero-based, 50/30/20 or pay-yourself-first.',
    track: 'B',
    module: 'B2',
    lesson_ids: ['b2-budget-methods', 'b2-irregular-income'],
    inputs: [
      { id: 'method', label: 'Method', type: 'select', default: 'fifty_thirty_twenty', options: [
        { value: 'zero_based', label: 'Zero-based (every dollar gets a job)' },
        { value: 'fifty_thirty_twenty', label: '50/30/20 split' },
        { value: 'pay_yourself_first', label: 'Pay yourself first' },
      ] },
      { id: 'take_home', label: 'Monthly take-home pay', type: 'money', default: 5200, min: 0, profile: 'take_home' },
      { id: 'lines', label: 'Budget lines', type: 'list', default: [
        { name: 'Rent', amount: 1650, kind: 'need' }, { name: 'Groceries', amount: 620, kind: 'need' }, { name: 'Utilities and phone', amount: 260, kind: 'need' },
        { name: 'Car payment and gas', amount: 480, kind: 'need' }, { name: 'Eating out', amount: 300, kind: 'want' }, { name: 'Streaming and hobbies', amount: 150, kind: 'want' },
        { name: 'Emergency fund', amount: 400, kind: 'savings' }, { name: 'Retirement (IRA)', amount: 300, kind: 'savings' },
      ], fields: [ { id: 'name', label: 'Line', type: 'select', default: '' }, { id: 'amount', label: 'Per month', type: 'money', default: 0, min: 0 }, { id: 'kind', label: 'Type', type: 'select', default: 'need', options: KINDS } ] },
    ],
    outputs: [
      { id: 'needs', label: 'Needs', unit: 'USD' },
      { id: 'wants', label: 'Wants', unit: 'USD' },
      { id: 'savings', label: 'Saving', unit: 'USD' },
      { id: 'unassigned', label: 'Not yet assigned', unit: 'USD' },
    ],
    rule_keys: ['benchmarks.budget.needs', 'benchmarks.budget.wants', 'benchmarks.budget.savings'],
    assumptions: ['The 50/30/20 shares are a convention from the benchmarks pack; you can change them.'],
    interpretation: 'Compares each category share with the method’s targets.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v, { rules }) {
    const t = new Trace();
    const method = read.str(v, 'method', 'fifty_thirty_twenty');
    const pay = read.num(v, 'take_home');
    const lines = read.list(v, 'lines').map((l) => ({ name: String(l.name ?? ''), amount: d(l.amount as number), kind: String(l.kind ?? 'need') }));
    const tot = totalsByKind(lines);
    const needs = tot.need ?? ZERO;
    const wants = tot.want ?? ZERO;
    const savings = tot.savings ?? ZERO;
    const assigned = sum([needs, wants, savings]);
    const unassigned = pay.minus(assigned);
    t.add('Needs', needs);
    t.add('Wants', wants);
    t.add('Saving', savings);
    t.add('Not yet assigned', unassigned, 'USD', 'take-home − all lines');
    const ints: Interpretation[] = [];
    const share = (x: ReturnType<typeof d>) => (pay.gt(0) ? x.div(pay).mul(100) : ZERO);
    if (method === 'fifty_thirty_twenty') {
      const targets = { need: rules.number('benchmarks.budget.needs'), want: rules.number('benchmarks.budget.wants'), savings: rules.number('benchmarks.budget.savings') };
      const rows: [string, ReturnType<typeof d>, ReturnType<typeof d>, boolean][] = [
        ['Needs', needs, targets.need, true], ['Wants', wants, targets.want, true], ['Saving', savings, targets.savings, false],
      ];
      for (const [label, amt, target, isCeiling] of rows) {
        const sh = share(amt);
        t.add(`${label} share`, sh, 'percent', `${label.toLowerCase()} ÷ take-home`);
        const ok = isCeiling ? sh.lte(target) : sh.gte(target);
        ints.push({ tone: ok ? 'good' : 'watch', text: `${label}: ${sh.toDecimalPlaces(1).toString()}% of take-home (convention: ${isCeiling ? 'about' : 'at least'} ${target.toString()}%, or ${cents(pay.mul(target).div(100)).toString()} dollars).` });
      }
    } else if (method === 'zero_based') {
      ints.push({ tone: unassigned.isZero() ? 'good' : 'watch', text: unassigned.isZero() ? 'Every dollar has a job.' : unassigned.gt(0) ? `${cents(unassigned).toString()} dollars still need a job.` : `Lines exceed take-home by ${cents(unassigned.abs()).toString()} dollars.` });
    } else {
      ints.push({ tone: savings.gt(0) ? 'good' : 'watch', text: `Saving comes off the top: ${share(savings).toDecimalPlaces(1).toString()}% of take-home. The rest, ${cents(pay.minus(savings)).toString()} dollars, is for spending.` });
    }
    return result(t, {
      headline: { label: unassigned.gte(0) ? 'Not yet assigned' : 'Over budget by', value: s(cents(unassigned.abs())), unit: 'USD' },
      meaning: unassigned.gte(0) ? 'This is take-home pay not yet given to a line in the budget.' : 'The lines add up to more than take-home pay.',
      outputs: { needs: s(needs), wants: s(wants), savings: s(savings), unassigned: s(unassigned) },
      interpretations: ints,
      charts: [{ id: 'split', kind: 'bar', title: 'Where the money goes', xLabel: 'Category', yUnit: 'USD', xLabels: ['Needs', 'Wants', 'Saving', 'Not yet assigned'], series: [{ name: 'Per month', points: [[0, needs.toNumber()], [1, wants.toNumber()], [2, savings.toNumber()], [3, Math.max(0, unassigned.toNumber())]] }], summary: `Needs ${needs.toString()}, wants ${wants.toString()}, saving ${savings.toString()} dollars a month.` }],
    });
  },
};
