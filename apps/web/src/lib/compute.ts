import { type CalcResult, type Calculator, InputError, type Values } from '@arthashala/calculators';
import { MissingRuleError } from '@arthashala/engine';
import { type Resolver, type UsedRule, formatRuleValue, registryMap } from '@arthashala/rules';
import type { ReportItem } from './model.ts';
import { uid } from './model.ts';

export type Outcome =
  | { ok: true; result: CalcResult; rules: UsedRule[]; stale: boolean; effectiveYear: number | null }
  | { ok: false; kind: 'input'; message: string; field?: string }
  | { ok: false; kind: 'rule'; message: string; key: string }
  | { ok: false; kind: 'error'; message: string };

export function run(calc: Calculator, values: Values, resolver: Resolver): Outcome {
  try {
    const result = calc.compute(values, { rules: resolver, year: resolver.taxYear });
    return { ok: true, result, rules: resolver.usage(), stale: resolver.stale, effectiveYear: resolver.effectiveYear };
  } catch (e) {
    if (e instanceof InputError) return { ok: false, kind: 'input', message: e.message, ...(e.field ? { field: e.field } : {}) };
    if (e instanceof MissingRuleError) {
      const label = registryMap.get(e.key)?.label ?? e.key;
      return { ok: false, kind: 'rule', key: e.key, message: `This calculation needs “${label}” for tax year ${resolver.taxYear}, and the bundled rule pack does not include it yet${e.detail ? ` (${e.detail})` : ''}.` };
    }
    return { ok: false, kind: 'error', message: e instanceof Error ? e.message : 'Something went wrong.' };
  }
}

export function ruleRows(rules: UsedRule[]): ReportItem['rules'] {
  return rules.map((r) => {
    const entry = registryMap.get(r.key) ?? { type: 'number' as const, unit: r.unit };
    const value = r.qualifiers.length ? r.qualifiers.map((q) => `${q}: ${formatRuleValue(r.value, entry, q)}`).join('; ') : formatRuleValue(r.value, entry);
    return {
      key: r.key,
      label: r.label,
      value,
      status: r.status,
      source: r.source ? `${r.source.title}, ${r.source.section}` : r.overridden ? 'Your override' : '',
      overridden: r.overridden,
    };
  });
}

export function toReportItem(calc: Calculator, values: Values, outcome: Extract<Outcome, { ok: true }>, year: number): ReportItem {
  const m = calc.manifest;
  return {
    id: uid(),
    calculatorId: m.id,
    title: m.title,
    addedAt: new Date().toISOString(),
    year,
    inputs: structuredClone(values),
    headline: outcome.result.headline,
    meaning: outcome.result.meaning,
    outputs: m.outputs.map((o) => ({ label: o.label, value: outcome.result.outputs[o.id] ?? '', unit: o.unit })),
    assumptions: [...m.assumptions, ...outcome.result.notes],
    rules: ruleRows(outcome.rules),
  };
}

export const STATUS_TEXT: Record<string, string> = {
  official: 'Official',
  projected: 'Projected, not yet official',
  statutory_fixed: 'Fixed in statute',
  sunsetting: 'Set to expire',
  user_override: 'Your override',
};
