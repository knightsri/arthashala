import { type Num, d } from './money.ts';

export type Unit = 'USD' | 'percent' | 'years' | 'months' | 'ratio' | 'count' | 'text' | 'rate';

export interface Step {
  label: string;
  value: string;
  unit: Unit;
  formula?: string;
}

/** Records the steps of a computation for the "show the math" panel. */
export class Trace {
  readonly steps: Step[] = [];
  readonly notes: string[] = [];

  add(label: string, value: Num | string, unit: Unit = 'USD', formula?: string): void {
    const v = unit === 'text' ? String(value) : d(value as Num).toString();
    this.steps.push(formula ? { label, value: v, unit, formula } : { label, value: v, unit });
  }

  note(text: string): void {
    if (!this.notes.includes(text)) this.notes.push(text);
  }
}
