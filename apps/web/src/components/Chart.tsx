import type { ChartSpec } from '@arthashala/calculators';
import { BarChart3, Table2 } from 'lucide-react';
import { type PointerEvent, type ReactElement, useId, useMemo, useState } from 'react';
import { compactValue, formatValue } from '../lib/format.ts';

const W = 640;
const H = 300;
const PAD = { l: 64, r: 16, t: 16, b: 44 };

function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) return [min];
  const span = max - min;
  const mag = 10 ** Math.floor(Math.log10(span / count));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= count) ?? mag * 10;
  const out: number[] = [];
  for (let v = Math.floor(min / step) * step; v <= max + step * 0.001; v += step) out.push(Number(v.toFixed(10)));
  return out;
}

const truncate = (s: string, n: number): string => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export function Chart({ spec }: { spec: ChartSpec }): ReactElement {
  const [asTable, setAsTable] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const titleId = useId();
  const descId = useId();

  const { xs, yMin, yMax, yTicks, xTicks } = useMemo(() => {
    const all = spec.series.flatMap((s) => s.points);
    const xsAll = [...new Set(all.map((p) => p[0]))].sort((a, b) => a - b);
    let lo = Math.min(0, ...all.map((p) => p[1]));
    let hi = Math.max(0, ...all.map((p) => p[1]));
    if (lo === hi) hi = lo + 1;
    const ticks = niceTicks(lo, hi);
    lo = Math.min(lo, ticks[0]!);
    hi = Math.max(hi, ticks[ticks.length - 1]!);
    const step = Math.max(1, Math.ceil(xsAll.length / 8));
    return { xs: xsAll, yMin: lo, yMax: hi, yTicks: ticks, xTicks: xsAll.filter((_, i) => i % step === 0) };
  }, [spec]);

  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const xMin = xs[0] ?? 0;
  const xMax = xs[xs.length - 1] ?? 1;
  const bar = spec.kind === 'bar';
  const slot = bar ? iw / Math.max(1, xs.length) : 0;
  const sx = (x: number): number =>
    bar ? PAD.l + slot * xs.indexOf(x) + slot / 2 : PAD.l + (xMax === xMin ? iw / 2 : ((x - xMin) / (xMax - xMin)) * iw);
  const sy = (y: number): number => PAD.t + ih - ((y - yMin) / (yMax - yMin)) * ih;
  const xName = (x: number): string => spec.xLabels?.[x] ?? String(x);
  const colors = spec.series.map((_, i) => `var(--c-chart-${(i % 6) + 1})`);
  const nSeries = spec.series.length;

  const onMove = (e: PointerEvent<SVGSVGElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    let best = 0;
    let dist = Infinity;
    xs.forEach((x, i) => {
      const dd = Math.abs(sx(x) - px);
      if (dd < dist) {
        dist = dd;
        best = i;
      }
    });
    setHover(best);
  };

  const hx = hover !== null ? xs[hover] : undefined;

  return (
    <figure className="card overflow-hidden p-4" aria-labelledby={titleId} aria-describedby={descId}>
      <div className="mb-2 flex items-start justify-between gap-3">
        <figcaption>
          <p id={titleId} className="font-semibold">
            {spec.title}
          </p>
          <p id={descId} className="hint">
            {spec.summary}
          </p>
        </figcaption>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAsTable((v) => !v)} aria-pressed={asTable}>
          {asTable ? <BarChart3 className="size-4" aria-hidden="true" /> : <Table2 className="size-4" aria-hidden="true" />}
          {asTable ? 'Chart' : 'Table'}
        </button>
      </div>
      {nSeries > 1 && !asTable && (
        <ul className="mb-2 flex flex-wrap gap-4 text-sm" aria-label="Legend">
          {spec.series.map((s, i) => (
            <li key={s.name} className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-5 rounded-full" style={{ background: colors[i] }} aria-hidden="true" />
              {s.name}
            </li>
          ))}
        </ul>
      )}
      {asTable ? (
        <div className="max-h-80 overflow-auto" tabIndex={0} role="region" aria-label="Chart data table">
          <table className="num w-full text-sm">
            <thead className="sticky top-0 bg-surface2">
              <tr>
                <th scope="col" className="px-3 py-2 text-left">
                  {spec.xLabel}
                </th>
                {spec.series.map((s) => (
                  <th key={s.name} scope="col" className="px-3 py-2 text-right">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {xs.map((x) => (
                <tr key={x} className="border-t border-border">
                  <th scope="row" className="px-3 py-1.5 text-left font-normal">
                    {xName(x)}
                  </th>
                  {spec.series.map((s) => {
                    const p = s.points.find((q) => q[0] === x);
                    return (
                      <td key={s.name} className="px-3 py-1.5 text-right">
                        {p ? formatValue(p[1], spec.yUnit) : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="relative">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full touch-pan-y select-none"
            role="img"
            aria-label={`${spec.title}. ${spec.summary}`}
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          >
            {yTicks.map((t) => (
              <g key={t}>
                <line x1={PAD.l} x2={W - PAD.r} y1={sy(t)} y2={sy(t)} stroke="var(--c-border)" strokeDasharray={t === 0 ? undefined : '3 4'} />
                <text x={PAD.l - 8} y={sy(t)} dy="0.32em" textAnchor="end" fontSize="11" fill="var(--c-muted)">
                  {compactValue(t, spec.yUnit)}
                </text>
              </g>
            ))}
            {xTicks.map((x) => (
              <text key={x} x={sx(x)} y={H - PAD.b + 18} textAnchor="middle" fontSize="11" fill="var(--c-muted)">
                {bar ? truncate(xName(x), Math.max(6, Math.floor(slot / 7))) : xName(x)}
              </text>
            ))}
            <text x={PAD.l + iw / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--c-muted)">
              {spec.xLabel}
            </text>
            {bar
              ? spec.series.map((s, si) =>
                  s.points.map(([x, y]) => {
                    const bw = Math.min(56, (slot * 0.7) / nSeries);
                    const cx = sx(x) - (bw * nSeries) / 2 + bw * si;
                    const top = Math.min(sy(y), sy(0));
                    return (
                      <rect
                        key={`${s.name}-${x}`}
                        x={cx}
                        y={top}
                        width={Math.max(2, bw - 2)}
                        height={Math.max(1, Math.abs(sy(y) - sy(0)))}
                        rx="5"
                        fill={colors[si]}
                        opacity={hx === undefined || hx === x ? 1 : 0.55}
                      />
                    );
                  }),
                )
              : spec.series.map((s, si) => (
                  <path
                    key={s.name}
                    d={s.points.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}
                    fill="none"
                    stroke={colors[si]}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeDasharray={si % 2 === 1 ? '7 4' : undefined}
                  />
                ))}
            {hx !== undefined && !bar && (
              <g>
                <line x1={sx(hx)} x2={sx(hx)} y1={PAD.t} y2={PAD.t + ih} stroke="var(--c-muted)" strokeWidth="1" />
                {spec.series.map((s, si) => {
                  const p = s.points.find((q) => q[0] === hx);
                  return p ? <circle key={s.name} cx={sx(hx)} cy={sy(p[1])} r="4.5" fill={colors[si]} stroke="var(--c-surface)" strokeWidth="2" /> : null;
                })}
              </g>
            )}
          </svg>
          {hx !== undefined && (
            <div
              className="pointer-events-none absolute top-2 rounded-[var(--r-sm)] border border-border bg-surface px-3 py-2 text-xs shadow-lg"
              style={{ left: `${Math.min(70, Math.max(2, (sx(hx) / W) * 100))}%` }}
              aria-hidden="true"
            >
              <p className="font-semibold">
                {spec.xLabel}: {xName(hx)}
              </p>
              {spec.series.map((s) => {
                const p = s.points.find((q) => q[0] === hx);
                return p ? (
                  <p key={s.name} className="num">
                    {s.name}: {formatValue(p[1], spec.yUnit)}
                  </p>
                ) : null;
              })}
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
