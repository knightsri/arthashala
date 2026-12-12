import { Search } from 'lucide-react';
import { type ReactElement, useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../components/ui.tsx';
import { type GlossaryTerm, glossaryById, glossaryTerms } from '../lib/content.ts';
import { useHashQuery } from '../lib/hash.ts';

export function Glossary(): ReactElement {
  const focus = new URLSearchParams(useHashQuery()).get('term');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return qq ? glossaryTerms.filter((g) => `${g.term} ${(g.aliases ?? []).join(' ')} ${g.definition}`.toLowerCase().includes(qq)) : glossaryTerms;
  }, [q]);
  const groups = useMemo(() => {
    const m = new Map<string, GlossaryTerm[]>();
    for (const g of list) {
      const k = /[a-z]/i.test(g.term[0] ?? '') ? g.term[0]!.toUpperCase() : '#';
      m.set(k, [...(m.get(k) ?? []), g]);
    }
    return [...m.entries()];
  }, [list]);

  useEffect(() => {
    if (focus) setTimeout(() => document.getElementById(`term-${focus}`)?.scrollIntoView({ block: 'center' }), 50);
  }, [focus]);

  return (
    <>
      <PageHeader eyebrow="Reference" title="Glossary" lead={`${glossaryTerms.length} plain-language definitions used across the lessons.`} />
      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input className="field pl-9" placeholder="Find a term" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find a term" />
      </div>
      <nav aria-label="Jump to letter" className="mb-6 flex flex-wrap gap-1">
        {groups.map(([k]) => (
          <button key={k} type="button" onClick={() => document.getElementById(`letter-${k}`)?.scrollIntoView()} className="chip hover:bg-primary-soft">
            {k}
          </button>
        ))}
      </nav>
      {groups.map(([k, terms]) => (
        <section key={k} aria-labelledby={`letter-${k}`} className="mb-8">
          <h2 id={`letter-${k}`} className="mb-3 text-2xl font-semibold text-primary">
            {k}
          </h2>
          <dl className="grid gap-3 md:grid-cols-2">
            {terms.map((g) => (
              <div key={g.id} id={`term-${g.id}`} className={`card p-4 ${focus === g.id ? 'ring-2 ring-primary' : ''}`}>
                <dt className="font-semibold">{g.term}</dt>
                {g.aliases?.length ? <dd className="hint">Also: {g.aliases.join(', ')}</dd> : null}
                <dd className="mt-1">{g.definition}</dd>
                {g.related?.length ? (
                  <dd className="mt-2 flex flex-wrap gap-1">
                    {g.related
                      .map((r) => glossaryById.get(r))
                      .filter((r) => !!r)
                      .map((r) => (
                        <a key={r.id} href={`#/glossary?term=${r.id}`} className="chip no-underline hover:bg-primary-soft">
                          {r.term}
                        </a>
                      ))}
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
        </section>
      ))}
      {list.length === 0 && <p className="text-muted">No terms match.</p>}
    </>
  );
}
