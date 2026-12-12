import registryJson from '../registry.json';
import type { RegistryEntry, RulePack } from './schema.ts';
import federal2026 from '../packs/us-federal/2026.json';
import federal2027 from '../packs/us-federal/2027.json';
import benchmarks from '../packs/benchmarks/default.json';

export * from './schema.ts';
export * from './resolver.ts';
export * from './format.ts';

export const registry = registryJson.keys as RegistryEntry[];
export const registryMap = new Map(registry.map((r) => [r.key, r]));

/** Packs that ship inside this release. The app never fetches packs from the network. */
export const bundledPacks: RulePack[] = [federal2026 as RulePack, federal2027 as RulePack, benchmarks as RulePack];

export const availableYears = bundledPacks
  .filter((p) => p.kind === 'federal' && p.tax_year !== null)
  .map((p) => p.tax_year as number)
  .sort((a, b) => a - b);

export const latestYear = availableYears[availableYears.length - 1] ?? new Date().getFullYear();

/** True when the calendar has moved past the newest bundled tax year. */
export function packsAreStale(today: Date = new Date()): boolean {
  return today.getFullYear() > latestYear;
}

/** Default tax year: the current calendar year if a pack exists for it, else the latest pack. */
export function defaultYear(today: Date = new Date()): number {
  const y = today.getFullYear();
  return availableYears.includes(y) ? y : latestYear;
}
