import { useSyncExternalStore } from 'react';
import { useHashLocation } from 'wouter/use-hash-location';

const subscribe = (cb: () => void): (() => void) => {
  addEventListener('hashchange', cb);
  return () => removeEventListener('hashchange', cb);
};

/** Query string inside the hash route, e.g. `#/calculators/x?rate=6` gives `rate=6`. */
export function useHashQuery(): string {
  return useSyncExternalStore(
    subscribe,
    () => {
      const h = location.hash;
      const i = h.indexOf('?');
      return i === -1 ? '' : h.slice(i + 1);
    },
    () => '',
  );
}

export const go = (path: string): void => {
  location.hash = path.startsWith('#') ? path : `#${path}`;
};

type HashLocationHook = typeof useHashLocation;

/** Hash routing where `#/path?query` and `#/path#anchor` match routes on `/path`; read the query with useHashQuery. */
export const useRouteLocation: HashLocationHook = (opts) => {
  const [loc, navigate] = useHashLocation(opts);
  const path = loc.split(/[?#]/, 1)[0];
  return [path || '/', navigate];
};
