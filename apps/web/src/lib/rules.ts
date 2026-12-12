import { Resolver, availableYears, bundledPacks, defaultYear, latestYear, packsAreStale, registry } from '@arthashala/rules';
import { useMemo } from 'react';
import { useStore } from './store.ts';

export { availableYears, latestYear, registry };

export function useTaxYear(): number {
  return useStore((s) => s.data.settings.taxYear) ?? defaultYear();
}

/** A fresh resolver for the chosen tax year, with the user's overrides and imported packs applied. */
export function useResolverFactory(): () => Resolver {
  const year = useTaxYear();
  const overrides = useStore((s) => s.data.overrides);
  const customPacks = useStore((s) => s.data.customPacks);
  const statePackId = useStore((s) => s.data.settings.statePackId);
  return useMemo(() => {
    const packs = [...bundledPacks, ...customPacks];
    return () => new Resolver({ year, packs, registry, overrides, statePackId });
  }, [year, overrides, customPacks, statePackId]);
}

export function useResolver(): Resolver {
  const make = useResolverFactory();
  return useMemo(() => make(), [make]);
}

/** Calendar year is past the newest bundled pack. */
export const rulesStale = (): boolean => packsAreStale();
