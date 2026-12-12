import { Trace, pct, realReturn } from '@arthashala/engine';
import { type Calculator, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tvm.inflation.real_return',
    title: 'Real return',
    summary: 'Turn a nominal return into a return after inflation.',
    track: 'A',
    module: 'A3',
    lesson_ids: ['a3-nominal-vs-real-returns'],
    inputs: [
      { id: 'nominal', label: 'Nominal yearly return', type: 'percent', default: 7, min: -99, max: 200 },
      { id: 'inflation', label: 'Yearly inflation', type: 'percent', default: 3, min: -50, max: 200 },
    ],
    outputs: [
      { id: 'real', label: 'Real return (exact)', unit: 'percent' },
      { id: 'approx', label: 'Quick estimate (nominal − inflation)', unit: 'percent' },
    ],
    rule_keys: [],
    assumptions: ['Both rates are yearly and steady.'],
    interpretation: 'A negative real return means purchasing power falls.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const n = read.num(v, 'nominal');
    const i = read.num(v, 'inflation');
    const real = realReturn(pct(n), pct(i)).mul(100);
    const approx = n.minus(i);
    t.add('Real return', real, 'percent', '(1 + nominal) ÷ (1 + inflation) − 1');
    t.add('Quick estimate', approx, 'percent', 'nominal − inflation');
    return result(t, {
      headline: { label: 'Real return', value: s(real.toDecimalPlaces(3)), unit: 'percent' },
      meaning: real.lt(0)
        ? 'This return does not keep up with inflation, so the money buys less over time.'
        : `After inflation, money grows about ${real.toDecimalPlaces(2).toString()}% a year in purchasing power.`,
      outputs: { real: s(real), approx: s(approx) },
      interpretations: [{ tone: 'info', text: `The quick estimate is off by ${approx.minus(real).abs().toDecimalPlaces(3).toString()} points here; the gap grows as rates rise.` }],
    });
  },
};
