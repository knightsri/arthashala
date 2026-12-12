import { calculators } from '@arthashala/calculators';
import { ArrowRight, Search } from 'lucide-react';
import { type ReactElement, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { Motif } from '../components/Geometry.tsx';
import { PageHeader } from '../components/ui.tsx';
import { MODULES, TRACKS } from '../lib/content.ts';

export function Calculators(): ReactElement {
  const [q, setQ] = useState('');
  const [track, setTrack] = useState<string>('all');
  const list = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return calculators.filter((c) => (track === 'all' || c.manifest.track === track) && (!qq || `${c.manifest.title} ${c.manifest.summary}`.toLowerCase().includes(qq)));
  }, [q, track]);
  const tracks = [...new Set(calculators.map((c) => c.manifest.track))];
  return (
    <>
      <PageHeader eyebrow="Calculators" title="Run the numbers" lead="Every calculator shows its math, the rule values it used and where they came from. Nothing you type leaves this device." />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input className="field pl-9" placeholder="Filter calculators" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter calculators" />
        </div>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by track">
          {['all', ...tracks].map((tk) => (
            <button key={tk} type="button" aria-pressed={track === tk} onClick={() => setTrack(tk)} className={`btn btn-sm ${track === tk ? 'btn-primary' : 'btn-ghost'}`}>
              {tk === 'all' ? 'All' : TRACKS[tk] ?? tk}
            </button>
          ))}
        </div>
      </div>
      {MODULES.filter((m) => list.some((c) => c.manifest.module === m.code)).map((m, mi) => (
        <section key={m.code} className="mb-8" aria-labelledby={`mod-${m.code}`}>
          <h2 id={`mod-${m.code}`} className="mb-3 flex items-center gap-2 text-xl font-semibold">
            <Motif kind={m.motif} seed={mi} className="size-7" />
            {m.title}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {list
              .filter((c) => c.manifest.module === m.code)
              .map((c) => (
                <li key={c.manifest.id}>
                  <Link href={`/calculators/${c.manifest.id}`} className="card group flex h-full flex-col p-4 text-ink no-underline transition-shadow hover:shadow-lg">
                    <span className="font-semibold">{c.manifest.title}</span>
                    <span className="mt-1 flex-1 text-sm text-muted">{c.manifest.summary}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-link">
                      Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
      {list.length === 0 && <p className="text-muted">No calculators match that filter.</p>}
    </>
  );
}
