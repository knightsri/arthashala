import {
  type Bracket,
  type Dec,
  type FilingStatus,
  MissingRuleError,
  type Range,
  type RuleSource,
  type TableRow,
  d,
  pct,
} from '@arthashala/engine';
import type { PackSource, RegistryEntry, RulePack, RuleValueRecord } from './schema.ts';

export interface RuleOverride {
  key: string;
  /** Same shape as the pack value */
  value: RuleValueRecord['value'];
  /** Applies to one tax year, or every year when null */
  year: number | null;
  note?: string;
}

export interface ResolvedRule {
  key: string;
  label: string;
  value: RuleValueRecord['value'];
  unit: string;
  type: RegistryEntry['type'] | 'unknown';
  status: RuleValueRecord['status'] | 'user_override';
  packId: string;
  packYear: number | null;
  source?: PackSource & { section: string };
  sunset?: string;
  notes?: string;
  overridden: boolean;
  /** The pack value when overridden, for comparison */
  originalValue?: RuleValueRecord['value'];
}

export interface UsedRule extends ResolvedRule {
  /** Filing status or other qualifier the calculation read */
  qualifiers: string[];
}

export interface ResolverOptions {
  year: number;
  packs: readonly RulePack[];
  registry: readonly RegistryEntry[];
  overrides?: readonly RuleOverride[];
  /** Enabled state pack id, e.g. us-tx/2027 */
  statePackId?: string | null;
}

/**
 * Returns the effective value for each key: user override, then state pack, then the federal pack
 * for the requested year, then the latest federal year (marked stale). Records every value read.
 */
export class Resolver implements RuleSource {
  readonly taxYear: number;
  readonly federalPack: RulePack | null;
  readonly benchmarksPack: RulePack | null;
  readonly statePack: RulePack | null;
  readonly stale: boolean;
  readonly used = new Map<string, UsedRule>();
  private readonly registry: Map<string, RegistryEntry>;
  private readonly overrides: readonly RuleOverride[];

  constructor(opts: ResolverOptions) {
    this.taxYear = opts.year;
    this.registry = new Map(opts.registry.map((r) => [r.key, r]));
    this.overrides = opts.overrides ?? [];
    const federal = opts.packs
      .filter((p) => p.kind === 'federal' && p.tax_year !== null)
      .sort((a, b) => (a.tax_year ?? 0) - (b.tax_year ?? 0));
    const exact = federal.find((p) => p.tax_year === opts.year) ?? null;
    const latestAtOrBefore = [...federal].reverse().find((p) => (p.tax_year ?? 0) <= opts.year) ?? null;
    this.federalPack = exact ?? latestAtOrBefore ?? federal[federal.length - 1] ?? null;
    this.stale = !exact;
    this.benchmarksPack = opts.packs.find((p) => p.kind === 'benchmarks') ?? null;
    this.statePack = opts.statePackId ? opts.packs.find((p) => p.id === opts.statePackId && p.enabled !== false) ?? null : null;
  }

  get effectiveYear(): number | null {
    return this.federalPack?.tax_year ?? null;
  }

  /** Resolve without recording usage. */
  lookup(key: string): ResolvedRule | null {
    const reg = this.registry.get(key);
    const label = reg?.label ?? key;
    const type = reg?.type ?? 'unknown';
    const packs = key.startsWith('benchmarks.')
      ? [this.benchmarksPack]
      : [this.statePack, this.federalPack];
    let base: ResolvedRule | null = null;
    for (const pack of packs) {
      if (!pack) continue;
      const rec = pack.rules.find((r) => r.key === key);
      if (!rec) continue;
      const src = pack.sources[rec.source.ref];
      base = {
        key,
        label,
        value: rec.value,
        unit: rec.unit,
        type,
        status: rec.status,
        packId: pack.id,
        packYear: pack.tax_year,
        ...(src ? { source: { ...src, section: rec.source.section } } : {}),
        ...(rec.sunset ? { sunset: rec.sunset } : {}),
        ...(rec.notes ? { notes: rec.notes } : {}),
        overridden: false,
      };
      break;
    }
    const ov =
      this.overrides.find((o) => o.key === key && o.year === this.taxYear) ??
      this.overrides.find((o) => o.key === key && o.year === null);
    if (ov) {
      return {
        key,
        label,
        value: ov.value,
        unit: base?.unit ?? reg?.unit ?? '',
        type,
        status: 'user_override',
        packId: 'user',
        packYear: this.taxYear,
        overridden: true,
        ...(base ? { originalValue: base.value } : {}),
        ...(ov.note ? { notes: ov.note } : {}),
      };
    }
    return base;
  }

  private read(key: string, qualifier?: string): ResolvedRule {
    const r = this.lookup(key);
    if (!r) throw new MissingRuleError(key);
    const prev = this.used.get(key);
    const qualifiers = new Set(prev?.qualifiers ?? []);
    if (qualifier) qualifiers.add(qualifier);
    this.used.set(key, { ...r, qualifiers: [...qualifiers] });
    return r;
  }

  has(key: string): boolean {
    return this.lookup(key) !== null;
  }

  money(key: string): Dec {
    return scalar(this.read(key));
  }

  number(key: string): Dec {
    return scalar(this.read(key));
  }

  rate(key: string): Dec {
    return pct(scalar(this.read(key)));
  }

  moneyBy(key: string, status: FilingStatus): Dec {
    const r = this.read(key, status);
    const v = pickStatus(r, status) as unknown;
    if (typeof v !== 'number') throw new MissingRuleError(key, `no value for ${status}`);
    return d(v);
  }

  rangeBy(key: string, status: FilingStatus): Range {
    const r = this.read(key, status);
    const v = pickStatus(r, status) as { start?: number; end?: number } | undefined;
    if (!v || typeof v.start !== 'number' || typeof v.end !== 'number') throw new MissingRuleError(key, `no range for ${status}`);
    return { start: d(v.start), end: d(v.end) };
  }

  brackets(key: string, status: FilingStatus): Bracket[] {
    const r = this.read(key, status);
    const rows = pickStatus(r, status) as { from: number; rate: number }[] | undefined;
    if (!Array.isArray(rows) || rows.length === 0) throw new MissingRuleError(key, `no brackets for ${status}`);
    return rows.map((b) => ({ from: d(b.from), rate: pct(b.rate) }));
  }

  table(key: string): TableRow[] {
    const r = this.read(key);
    if (!Array.isArray(r.value)) throw new MissingRuleError(key, 'not a table');
    return r.value as TableRow[];
  }

  /** Usage log for "show the math", in first-read order. */
  usage(): UsedRule[] {
    return [...this.used.values()];
  }

  resetUsage(): void {
    this.used.clear();
  }
}

function scalar(r: ResolvedRule): Dec {
  if (typeof r.value === 'number') return d(r.value);
  if (typeof r.value === 'string' && r.value.trim() !== '' && !Number.isNaN(Number(r.value))) return d(r.value);
  throw new MissingRuleError(r.key, 'expected a single value');
}

function pickStatus(r: ResolvedRule, status: FilingStatus): unknown {
  const v = r.value as Record<string, unknown>;
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return undefined;
  return status in v ? v[status] : undefined;
}
