/// <reference lib="webworker" />
import { type ColumnMap, DEFAULT_RULES, guessColumns, parseCsv, toTransactions } from '@arthashala/calculators';

export type CsvRequest = { type: 'parse'; text: string } | { type: 'map'; rows: string[][]; map: ColumnMap };
export type CsvResponse = { type: 'parsed'; rows: string[][]; guess: ColumnMap } | { type: 'mapped'; txns: ReturnType<typeof toTransactions> } | { type: 'error'; message: string };

const MAX_ROWS = 50_000;

self.onmessage = (e: MessageEvent<CsvRequest>) => {
  try {
    if (e.data.type === 'parse') {
      const rows = parseCsv(e.data.text).slice(0, MAX_ROWS);
      if (rows.length === 0) throw new Error('The file is empty.');
      self.postMessage({ type: 'parsed', rows, guess: guessColumns(rows[0] ?? []) } satisfies CsvResponse);
    } else {
      self.postMessage({ type: 'mapped', txns: toTransactions(e.data.rows, e.data.map, DEFAULT_RULES) } satisfies CsvResponse);
    }
  } catch (err) {
    self.postMessage({ type: 'error', message: err instanceof Error ? err.message : 'Could not read the file.' } satisfies CsvResponse);
  }
};
