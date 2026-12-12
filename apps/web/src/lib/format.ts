import type { OutputUnit } from '@arthashala/calculators';

const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const usd2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

export function money(n: number, cents = false): string {
  if (!Number.isFinite(n)) return '—';
  return (cents || (Math.abs(n) < 100 && !Number.isInteger(n)) ? usd2 : usd0).format(n);
}

export function formatValue(value: string | number | null | undefined, unit: OutputUnit | string, opts: { cents?: boolean } = {}): string {
  if (value === null || value === undefined || value === '') return '—';
  if (unit === 'text') return String(value);
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return String(value);
  switch (unit) {
    case 'USD':
      return money(n, opts.cents);
    case 'percent':
      return `${num.format(n)}%`;
    case 'months':
      return `${num.format(n)} ${Math.abs(n) === 1 ? 'month' : 'months'}`;
    case 'years':
      return `${num.format(n)} ${Math.abs(n) === 1 ? 'year' : 'years'}`;
    case 'ratio':
      return num.format(n);
    default:
      return num.format(n);
  }
}

export function compactValue(n: number, unit: OutputUnit | string): string {
  if (unit === 'USD') return `$${compact.format(n)}`;
  if (unit === 'percent') return `${num.format(n)}%`;
  return compact.format(n);
}

export const monthsToText = (m: number): string => {
  const y = Math.floor(m / 12);
  const r = Math.round(m % 12);
  if (y === 0) return `${r} mo`;
  return r ? `${y} yr ${r} mo` : `${y} yr`;
};

export const dateLabel = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
