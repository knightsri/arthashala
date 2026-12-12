import type { Trace} from '@arthashala/engine';
import { type Dec, type Num, type RuleSource, type Step, d } from '@arthashala/engine';

export type InputType = 'money' | 'percent' | 'number' | 'integer' | 'months' | 'years' | 'year' | 'select' | 'boolean' | 'list';

export interface Option {
  value: string;
  label: string;
}

export interface InputDef {
  id: string;
  label: string;
  type: InputType;
  default: unknown;
  help?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: Option[];
  /** Household profile field this input can be prefilled from */
  profile?: string;
  /** Item fields for list inputs */
  fields?: InputDef[];
  /** Show only when another input has one of these values */
  showIf?: { id: string; in: string[] };
  advanced?: boolean;
}

export type OutputUnit = 'USD' | 'percent' | 'number' | 'months' | 'years' | 'text' | 'ratio';

export interface OutputDef {
  id: string;
  label: string;
  unit: OutputUnit;
}

export interface CalculatorManifest {
  id: string;
  title: string;
  summary: string;
  track: string;
  module: string;
  lesson_ids: string[];
  inputs: InputDef[];
  outputs: OutputDef[];
  /** Every rule key the calculator may read */
  rule_keys: string[];
  /** Plain-language assumptions shown with every result */
  assumptions: string[];
  /** How a number is turned into meaning */
  interpretation: string;
  disclaimers: string[];
  tests: string;
  version: string;
  /** Tax-sensitive calculators show the stale-rules banner */
  tax_sensitive?: boolean;
  /** Tools that are not a single compute (for example the bank CSV importer) */
  kind?: 'calculator' | 'tool';
}

export type Values = Record<string, unknown>;

export interface TableColumn {
  id: string;
  label: string;
  unit: OutputUnit;
}

export interface ResultTable {
  id: string;
  title: string;
  columns: TableColumn[];
  rows: Record<string, string | number>[];
  /** Exportable as CSV */
  csv?: boolean;
}

export interface ChartSeries {
  name: string;
  points: [number, number][];
}

export interface ChartSpec {
  id: string;
  kind: 'line' | 'bar';
  title: string;
  xLabel: string;
  yUnit: OutputUnit;
  series: ChartSeries[];
  /** Category names for bar charts, indexed by x */
  xLabels?: string[];
  /** One-sentence text summary for screen readers */
  summary: string;
}

export type Tone = 'good' | 'watch' | 'concern' | 'info';

export interface Interpretation {
  tone: Tone;
  text: string;
}

export interface CalcResult {
  headline: { label: string; value: string; unit: OutputUnit };
  /** One or two plain sentences on what the headline means */
  meaning: string;
  outputs: Record<string, string>;
  tables: ResultTable[];
  charts: ChartSpec[];
  interpretations: Interpretation[];
  steps: Step[];
  notes: string[];
}

export interface CalcContext {
  rules: RuleSource;
  year: number;
}

export interface Calculator {
  manifest: CalculatorManifest;
  compute(values: Values, ctx: CalcContext): CalcResult;
}

/** Friendly input error shown next to the form, never a crash. */
export class InputError extends Error {
  constructor(message: string, public readonly field?: string) {
    super(message);
    this.name = 'InputError';
  }
}

/** Typed readers for raw form values. */
export const read = {
  num(v: Values, id: string): Dec {
    return d(v[id] as Num);
  },
  int(v: Values, id: string): number {
    return Math.trunc(d(v[id] as Num).toNumber());
  },
  str(v: Values, id: string, fallback = ''): string {
    const x = v[id];
    return typeof x === 'string' ? x : fallback;
  },
  bool(v: Values, id: string): boolean {
    const x = v[id];
    return x === true || x === 'true' || x === 1 || x === '1';
  },
  list(v: Values, id: string): Values[] {
    const x = v[id];
    return Array.isArray(x) ? (x.filter((r) => r && typeof r === 'object') as Values[]) : [];
  },
};

export function requirePositive(value: Dec, label: string, field: string): void {
  if (value.lte(0)) throw new InputError(`${label} must be greater than zero.`, field);
}

export function requireNonNegative(value: Dec, label: string, field: string): void {
  if (value.lt(0)) throw new InputError(`${label} cannot be negative.`, field);
}

/** Start a result with the trace's steps and notes attached at the end. */
export function result(trace: Trace, r: Omit<CalcResult, 'steps' | 'notes' | 'tables' | 'charts' | 'interpretations'> & Partial<Pick<CalcResult, 'tables' | 'charts' | 'interpretations'>>): CalcResult {
  return {
    tables: [],
    charts: [],
    interpretations: [],
    ...r,
    steps: trace.steps,
    notes: trace.notes,
  };
}

/** Default values from a manifest. */
export function defaults(manifest: CalculatorManifest): Values {
  const out: Values = {};
  for (const i of manifest.inputs) out[i.id] = structuredClone(i.default);
  return out;
}

export const FILING_STATUS_OPTIONS: Option[] = [
  { value: 'single', label: 'Single' },
  { value: 'mfj', label: 'Married filing jointly' },
  { value: 'mfs', label: 'Married filing separately' },
  { value: 'hoh', label: 'Head of household' },
  { value: 'qss', label: 'Qualifying surviving spouse' },
];

export const s = (x: Num): string => d(x).toString();
export const money2 = (x: Num): string => d(x).toDecimalPlaces(2).toString();
