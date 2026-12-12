import { Trace, doublingTime, pct } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tvm.rules.rule_of_72',
    title: 'Rule of 72',
    summary: 'How long money takes to double, by the shortcut and exactly.',
    track: 'A',
    module: 'A3',
    lesson_ids: ['a3-rule-of-72'],
    inputs: [{ id: 'rate', label: 'Yearly growth rate', type: 'percent', default: 8, min: 0.01, max: 100 }],
    outputs: [
      { id: 'rule72', label: 'Rule of 72 estimate', unit: 'years' },
      { id: 'exact', label: 'Exact doubling time', unit: 'years' },
    ],
    rule_keys: [],
    assumptions: ['Growth compounds once a year at a steady rate.'],
    interpretation: 'The shortcut is closest for rates near 8%.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const rate = read.num(v, 'rate');
    if (rate.lte(0)) throw new InputError('Enter a rate above zero.', 'rate');
    const x = doublingTime(pct(rate));
    t.add('Rule of 72', x.ruleOf72, 'years', '72 ÷ rate');
    t.add('Exact', x.exact, 'years', 'ln 2 ÷ ln(1 + rate)');
    return result(t, {
      headline: { label: 'Years to double', value: s(x.exact.toDecimalPlaces(2)), unit: 'years' },
      meaning: `At ${rate.toString()}% a year, money doubles in about ${x.exact.toDecimalPlaces(1).toString()} years. The rule of 72 says ${x.ruleOf72.toDecimalPlaces(1).toString()}.`,
      outputs: { rule72: s(x.ruleOf72), exact: s(x.exact) },
    });
  },
};
