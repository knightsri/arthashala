import type { ResultTable } from '@arthashala/calculators';
import { ChevronDown, Download } from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { downloadText, stamp, toCsv } from '../lib/exporter.ts';
import { formatValue } from '../lib/format.ts';

const PREVIEW = 24;

export function DataTable({ table, name }: { table: ResultTable; name: string }): ReactElement {
  const [all, setAll] = useState(false);
  const rows = all ? table.rows : table.rows.slice(0, PREVIEW);
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h3 className="font-semibold">{table.title}</h3>
        {table.csv !== false && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => downloadText(`${name}-${table.id}-${stamp()}.csv`, toCsv(table.columns, table.rows), 'text/csv')}
          >
            <Download className="size-4" aria-hidden="true" />
            CSV
          </button>
        )}
      </div>
      <div className="max-h-[28rem] overflow-auto" tabIndex={0} role="region" aria-label={table.title}>
        <table className="num w-full text-sm">
          <thead className="sticky top-0 z-10 bg-surface2">
            <tr>
              {table.columns.map((c) => (
                <th key={c.id} scope="col" className={`whitespace-nowrap px-4 py-2 font-semibold ${c.unit === 'text' ? 'text-left' : 'text-right'}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border hover:bg-surface2">
                {table.columns.map((c) => (
                  <td key={c.id} className={`whitespace-nowrap px-4 py-1.5 ${c.unit === 'text' ? 'text-left' : 'text-right'}`}>
                    {formatValue(r[c.id], c.unit, { cents: c.unit === 'USD' })}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.rows.length > PREVIEW && (
        <button
          type="button"
          className="flex w-full items-center justify-center gap-1 border-t border-border py-2 text-sm font-semibold text-link hover:bg-surface2"
          onClick={() => setAll((v) => !v)}
        >
          <ChevronDown className={`size-4 transition-transform ${all ? 'rotate-180' : ''}`} aria-hidden="true" />
          {all ? 'Show fewer rows' : `Show all ${table.rows.length} rows`}
        </button>
      )}
    </div>
  );
}
