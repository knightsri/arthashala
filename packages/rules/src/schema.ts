import * as v from 'valibot';

const isoDate = v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/, 'Use an ISO date like 2027-01-01'));
const nonEmpty = v.pipe(v.string(), v.minLength(1, 'Required'));

export const SourceSchema = v.object({
  title: nonEmpty,
  issuer: nonEmpty,
  url: v.pipe(v.string(), v.url('Source url must be a full URL')),
  published: v.optional(v.string()),
  kind: v.optional(v.picklist(['primary', 'convention'])),
});

const statusMap = <T extends v.GenericSchema>(item: T) =>
  v.record(v.picklist(['single', 'mfj', 'mfs', 'hoh', 'qss']), item);

const bracket = v.object({ from: v.number(), rate: v.number() });
const range = v.object({ start: v.number(), end: v.number() });

export const RuleValueSchema = v.object({
  key: v.pipe(v.string(), v.regex(/^[a-z0-9_]+(\.[a-z0-9_]+)+$/, 'Keys are dot-namespaced lowercase identifiers')),
  value: v.union([
    v.number(),
    v.string(),
    statusMap(v.number()),
    statusMap(range),
    statusMap(v.array(bracket)),
    v.array(v.record(v.string(), v.nullable(v.union([v.number(), v.string()])))),
  ]),
  unit: v.picklist(['USD', 'percent', 'years', 'months', 'ratio', 'count']),
  applies_to: v.optional(v.string()),
  effective_from: isoDate,
  effective_to: isoDate,
  status: v.picklist(['official', 'projected', 'statutory_fixed', 'sunsetting']),
  sunset: v.optional(isoDate),
  source: v.object({ ref: nonEmpty, section: nonEmpty }),
  verified_by: nonEmpty,
  verified_on: isoDate,
  notes: v.optional(v.string()),
});

export const RulePackSchema = v.object({
  $schema: v.optional(v.string()),
  id: nonEmpty,
  jurisdiction: nonEmpty,
  kind: v.picklist(['federal', 'state', 'benchmarks']),
  tax_year: v.nullable(v.number()),
  version: v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/, 'Use a semantic version')),
  currency: v.string(),
  locale: v.string(),
  verified_on: isoDate,
  sources: v.record(v.string(), SourceSchema),
  rules: v.array(RuleValueSchema),
  enabled: v.optional(v.boolean()),
});

export type RulePack = v.InferOutput<typeof RulePackSchema>;
export type RuleValueRecord = v.InferOutput<typeof RuleValueSchema>;
export type PackSource = v.InferOutput<typeof SourceSchema>;

export interface RegistryEntry {
  key: string;
  type:
    | 'money'
    | 'percent'
    | 'number'
    | 'money_by_status'
    | 'percent_by_status'
    | 'range_by_status'
    | 'brackets_by_status'
    | 'table';
  unit: string;
  family: string;
  label: string;
  columns?: string[];
}

export interface PackIssue {
  path: string;
  message: string;
}

/** Validate a pack's shape, its sources, and each value against the registry type. */
export function validatePack(data: unknown, registry: readonly RegistryEntry[]): { pack?: RulePack; issues: PackIssue[] } {
  const parsed = v.safeParse(RulePackSchema, data);
  if (!parsed.success) {
    return {
      issues: parsed.issues.map((i) => ({
        path: v.getDotPath(i) ?? '(root)',
        message: i.message,
      })),
    };
  }
  const pack = parsed.output;
  const issues: PackIssue[] = [];
  const byKey = new Map(registry.map((r) => [r.key, r]));
  const seen = new Set<string>();
  pack.rules.forEach((rule, idx) => {
    const where = `rules[${idx}] ${rule.key}`;
    const reg = byKey.get(rule.key);
    if (!reg) issues.push({ path: where, message: 'Key is not in the registry (packages/rules/registry.json)' });
    if (seen.has(rule.key)) issues.push({ path: where, message: 'Duplicate key in this pack' });
    seen.add(rule.key);
    if (!pack.sources[rule.source.ref]) issues.push({ path: where, message: `Unknown source ref "${rule.source.ref}"` });
    if (rule.status === 'sunsetting' && !rule.sunset) issues.push({ path: where, message: 'Sunsetting values need a sunset date' });
    if (rule.effective_to < rule.effective_from) issues.push({ path: where, message: 'effective_to is before effective_from' });
    if (reg) {
      const problem = checkShape(reg, rule.value);
      if (problem) issues.push({ path: where, message: problem });
    }
  });
  if (pack.kind === 'benchmarks') {
    for (const [id, s] of Object.entries(pack.sources)) {
      if (s.kind !== 'convention' && s.kind !== 'primary') issues.push({ path: `sources.${id}`, message: 'Benchmark sources must state kind' });
    }
  }
  return { pack, issues };
}

function checkShape(reg: RegistryEntry, value: unknown): string | null {
  const isNum = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
  const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
  switch (reg.type) {
    case 'money':
    case 'percent':
    case 'number':
      return isNum(value) ? null : `Expected a number for ${reg.type}`;
    case 'money_by_status':
    case 'percent_by_status':
      return isObj(value) && Object.values(value).every(isNum) && Object.keys(value).length > 0
        ? null
        : 'Expected numbers by filing status';
    case 'range_by_status':
      return isObj(value) &&
        Object.values(value).every((r) => isObj(r) && isNum(r.start) && isNum(r.end) && (r.end as number) >= (r.start as number))
        ? null
        : 'Expected {start, end} ranges by filing status';
    case 'brackets_by_status':
      return isObj(value) &&
        Object.values(value).every(
          (rows) =>
            Array.isArray(rows) &&
            rows.length > 0 &&
            rows.every((r, i) => isObj(r) && isNum(r.from) && isNum(r.rate) && (i === 0 ? r.from === 0 : (r.from as number) > (rows[i - 1].from as number))),
        )
        ? null
        : 'Expected ascending brackets starting at 0 by filing status';
    case 'table':
      if (!Array.isArray(value) || value.length === 0) return 'Expected a non-empty table';
      if (reg.columns && !value.every((row) => isObj(row) && reg.columns!.every((c) => c in row))) {
        return `Every row needs columns: ${reg.columns.join(', ')}`;
      }
      return null;
  }
}
