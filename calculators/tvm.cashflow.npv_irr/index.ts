import { Trace, cents, d, irr, npv, pct } from '@arthashala/engine';
import { type Calculator, InputError, read, result, s } from '../framework.ts';

export const calculator: Calculator = {
  manifest: {
    id: 'tvm.cashflow.npv_irr',
    title: 'NPV and IRR',
    summary: 'Value a series of yearly cash flows today, and find the rate they earn.',
    track: 'A',
    module: 'A3',
    lesson_ids: ['a3-npv-and-irr'],
    inputs: [
      { id: 'rate', label: 'Discount rate', type: 'percent', default: 6, min: -99, max: 100, help: 'The return you could earn elsewhere with similar risk.' },
      {
        id: 'cashflows',
        label: 'Cash flows (year 0 first)',
        type: 'list',
        default: [{ amount: -5000 }, { amount: 1500 }, { amount: 1500 }, { amount: 1500 }, { amount: 1500 }],
        fields: [{ id: 'amount', label: 'Amount', type: 'money', default: 0 }],
        help: 'Money paid out is negative; money received is positive. The first row happens today.',
      },
    ],
    outputs: [
      { id: 'npv', label: 'Net present value', unit: 'USD' },
      { id: 'irr', label: 'Internal rate of return', unit: 'percent' },
    ],
    rule_keys: [],
    assumptions: ['Cash flows happen once a year, at year end (the first one today).', 'IRR assumes money received is reinvested at the IRR.'],
    interpretation: 'NPV above zero means the flows beat the discount rate.',
    disclaimers: [],
    tests: 'golden.json',
    version: '1.0.0',
  },
  compute(v) {
    const t = new Trace();
    const flows = read.list(v, 'cashflows').map((r) => d(r.amount as number));
    if (flows.length < 2) throw new InputError('Enter at least two cash flows.', 'cashflows');
    const rate = read.num(v, 'rate');
    const value = npv(pct(rate), flows);
    t.add('Net present value', value, 'USD', 'Σ cash flow_t ÷ (1 + rate)^t');
    let irrPct: string | null = null;
    try {
      const x = irr(flows).mul(100);
      irrPct = s(x);
      t.add('Internal rate of return', x, 'percent', 'the rate where NPV = 0');
    } catch {
      t.note('IRR needs at least one negative and one positive flow, and a rate that balances them.');
    }
    return result(t, {
      headline: { label: 'Net present value', value: s(cents(value)), unit: 'USD' },
      meaning: value.gte(0)
        ? `At a ${rate.toString()}% discount rate these flows are worth ${cents(value).toString()} dollars more than they cost, in today’s money.`
        : `At a ${rate.toString()}% discount rate these flows are worth ${cents(value.abs()).toString()} dollars less than they cost, in today’s money.`,
      outputs: { npv: s(value), irr: irrPct ?? '' },
      interpretations: irrPct ? [{ tone: 'info', text: `The flows earn about ${d(irrPct).toDecimalPlaces(2).toString()}% a year (IRR).` }] : [],
      tables: [{ id: 'flows', title: 'Discounted cash flows', csv: true, columns: [ { id: 'year', label: 'Year', unit: 'number' }, { id: 'flow', label: 'Cash flow', unit: 'USD' }, { id: 'pv', label: 'Value today', unit: 'USD' } ], rows: flows.map((f, i) => ({ year: i, flow: s(f), pv: s(cents(npv(pct(rate), flows.map((x, j) => (j === i ? x : 0))))) })) }],
    });
  },
};
