import { Trace, cents, growth, pct } from '@arthashala/engine';
import { type Calculator, read, requireNonNegative, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tvm.inflation.impact',
    title: 'Inflation impact',
    summary: 'What today’s price will cost later, and what today’s dollars will buy later.',
    track: 'A',
    module: 'A3',
    lesson_ids: ['a3-nominal-vs-real-returns'],
    inputs: [
      { id: 'amount', label: 'Amount in today’s dollars', type: 'money', default: 1000, min: 0 },
      { id: 'years', label: 'Years from now', type: 'years', default: 20, min: 0, max: 100 },
      { id: 'inflation', label: 'Yearly inflation', type: 'percent', default: 3, min: -20, max: 50, help: 'An assumption. The default comes from the benchmarks pack and you can change it.' },
    ],
    outputs: [
      { id: 'future_cost', label: 'Future cost of the same things', unit: 'USD' },
      { id: 'purchasing_power', label: 'What today’s amount buys then', unit: 'USD' },
    ],
    rule_keys: [],
    assumptions: ['Inflation is the same every year.'],
    interpretation: 'Shows the loss of purchasing power; no benchmark applies.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const amount = read.num(v, 'amount');
    requireNonNegative(amount, 'Amount', 'amount');
    const years = read.num(v, 'years');
    const inf = pct(read.num(v, 'inflation'));
    const g = growth(inf, years);
    const future = amount.mul(g);
    const power = amount.div(g);
    t.add('Inflation factor', g, 'ratio', '(1 + inflation)^years');
    t.add('Future cost', future, 'USD', 'amount × factor');
    t.add('Purchasing power later', power, 'USD', 'amount ÷ factor');
    const points: [number, number][] = [];
    for (let y = 0; y <= years.toNumber(); y++) points.push([y, cents(amount.div(growth(inf, y))).toNumber()]);
    return result(t, {
      headline: { label: 'Future cost', value: s(cents(future)), unit: 'USD' },
      meaning: `Things that cost ${cents(amount).toString()} dollars today would cost about ${cents(future).toString()} dollars in ${years.toString()} years. Put the other way, today’s dollars would buy only ${cents(power).toString()} dollars’ worth of today’s goods.`,
      outputs: { future_cost: s(future), purchasing_power: s(power) },
      charts: [{ id: 'power', kind: 'line', title: 'Purchasing power of today’s amount', xLabel: 'Year', yUnit: 'USD', series: [{ name: 'Buys (today’s dollars)', points }], summary: 'Purchasing power falls each year that prices rise.' }],
    });
  },
};
