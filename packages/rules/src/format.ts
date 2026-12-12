import type { RegistryEntry } from './schema.ts';

export interface FormatOptions {
  locale?: string;
  currency?: string;
}

export function formatMoney(n: number, opts: FormatOptions = {}): string {
  const whole = Number.isInteger(n);
  return new Intl.NumberFormat(opts.locale ?? 'en-US', {
    style: 'currency',
    currency: opts.currency ?? 'USD',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatPercent(points: number, opts: FormatOptions = {}): string {
  return `${new Intl.NumberFormat(opts.locale ?? 'en-US', { maximumFractionDigits: 3 }).format(points)}%`;
}

export function formatNumber(n: number, opts: FormatOptions = {}): string {
  return new Intl.NumberFormat(opts.locale ?? 'en-US', { maximumFractionDigits: 4 }).format(n);
}

/** Format a scalar by unit. */
export function formatScalar(value: number, unit: string, opts: FormatOptions = {}): string {
  switch (unit) {
    case 'USD':
      return formatMoney(value, opts);
    case 'percent':
      return formatPercent(value, opts);
    case 'years':
      return `${formatNumber(value, opts)} ${value === 1 ? 'year' : 'years'}`;
    case 'months':
      return `${formatNumber(value, opts)} ${value === 1 ? 'month' : 'months'}`;
    default:
      return formatNumber(value, opts);
  }
}

export const STATUS_LABELS: Record<string, string> = {
  single: 'Single',
  mfj: 'Married filing jointly',
  mfs: 'Married filing separately',
  hoh: 'Head of household',
  qss: 'Qualifying surviving spouse',
};

/**
 * Format any rule value as short text. qualifier selects a filing status ("mfj")
 * or a range end ("single.start").
 */
export function formatRuleValue(value: unknown, entry: Pick<RegistryEntry, 'type' | 'unit'>, qualifier?: string, opts: FormatOptions = {}): string {
  const unit = entry.unit;
  if (typeof value === 'number') return formatScalar(value, unit, opts);
  if (value === null || value === undefined) return 'unavailable';
  if (qualifier) {
    const [status, part] = qualifier.split('.');
    const v = (value as Record<string, unknown>)[status ?? ''];
    if (v === undefined) return 'unavailable';
    if (part && typeof v === 'object' && v !== null) {
      const p = (v as Record<string, unknown>)[part];
      return typeof p === 'number' ? formatScalar(p, unit, opts) : 'unavailable';
    }
    return formatRuleValue(v, entry, undefined, opts);
  }
  if (Array.isArray(value)) {
    if (value.length && typeof value[0] === 'object' && value[0] !== null && 'rate' in value[0]) {
      return value.map((b: { from: number; rate: number }) => `${formatPercent(b.rate, opts)} from ${formatMoney(b.from, opts)}`).join('; ');
    }
    return `table of ${value.length} rows`;
  }
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if ('start' in obj && 'end' in obj) {
      return `${formatScalar(Number(obj.start), unit, opts)} to ${formatScalar(Number(obj.end), unit, opts)}`;
    }
    return Object.entries(obj)
      .map(([k, v]) => `${STATUS_LABELS[k] ?? k}: ${formatRuleValue(v, entry, undefined, opts)}`)
      .join('; ');
  }
  return String(value);
}
