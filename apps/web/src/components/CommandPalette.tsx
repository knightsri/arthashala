import { calculators } from '@arthashala/calculators';
import { BookOpen, Calculator, CornerDownLeft, FileText, Search, Settings2, Sparkles } from 'lucide-react';
import { type ReactElement, useEffect, useMemo, useRef, useState } from 'react';
import { allLessons, glossaryTerms, teachingCases } from '../lib/content.ts';
import { go } from '../lib/hash.ts';

interface Item {
  kind: 'Page' | 'Lesson' | 'Calculator' | 'Glossary' | 'Case';
  title: string;
  hint: string;
  href: string;
  text: string;
}

const PAGES: Item[] = (
  [
    ['Home', '/'],
    ['Learn', '/learn'],
    ['Calculators', '/calculators'],
    ['Household profile', '/household'],
    ['Report', '/report'],
    ['Settings', '/settings'],
    ['Backup and restore', '/settings?section=data'],
    ['App lock', '/settings?section=lock'],
    ['Tax rules and overrides', '/settings?section=rules'],
    ['Glossary', '/glossary'],
    ['Teaching mode', '/teaching'],
    ['Verify this build', '/verify'],
    ['Privacy', '/privacy'],
    ['Bank CSV import', '/calculators/budget.import.bank_csv'],
  ] as const
).map(([title, href]) => ({ kind: 'Page' as const, title, hint: 'Go to page', href, text: title.toLowerCase() }));

const ICON = { Page: Settings2, Lesson: BookOpen, Calculator, Glossary: FileText, Case: Sparkles } as const;

function buildIndex(): Item[] {
  return [
    ...PAGES,
    ...calculators.map((c) => ({
      kind: 'Calculator' as const,
      title: c.manifest.title,
      hint: c.manifest.summary,
      href: `/calculators/${c.manifest.id}`,
      text: `${c.manifest.title} ${c.manifest.summary}`.toLowerCase(),
    })),
    ...allLessons.map((l) => ({
      kind: 'Lesson' as const,
      title: l.title,
      hint: `${l.module} · ${l.reading_time} min read`,
      href: `/learn/${l.id}`,
      text: `${l.title} ${l.objectives.join(' ')} ${l.module}`.toLowerCase(),
    })),
    ...glossaryTerms.map((g) => ({
      kind: 'Glossary' as const,
      title: g.term,
      hint: g.definition,
      href: `/glossary?term=${g.id}`,
      text: `${g.term} ${(g.aliases ?? []).join(' ')}`.toLowerCase(),
    })),
    ...teachingCases.map((c) => ({
      kind: 'Case' as const,
      title: c.meta.title,
      hint: c.meta.summary,
      href: `/teaching/${c.id}`,
      text: `${c.meta.title} ${c.meta.summary}`.toLowerCase(),
    })),
  ];
}

function score(item: Item, q: string): number {
  const t = item.title.toLowerCase();
  if (t === q) return 100;
  if (t.startsWith(q)) return 80;
  if (t.includes(q)) return 60;
  const words = q.split(/\s+/).filter(Boolean);
  if (words.every((w) => item.text.includes(w))) return 40 - (item.kind === 'Glossary' ? 5 : 0);
  return 0;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }): ReactElement {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const index = useMemo(buildIndex, []);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      setQ('');
      setActive(0);
      setTimeout(() => input.current?.focus(), 0);
    }
    if (!open && d.open) d.close();
  }, [open]);

  const results = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return index.filter((i) => i.kind === 'Page').slice(0, 9);
    return index
      .map((i) => ({ i, s: score(i, qq) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 30)
      .map((x) => x.i);
  }, [q, index]);

  const choose = (item: Item | undefined): void => {
    if (!item) return;
    onClose();
    go(item.href);
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onCancel={onClose}
      aria-label="Search Arthashala"
      className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl rounded-[var(--r-lg)] border border-border bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="size-5 text-muted" aria-hidden="true" />
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(results.length - 1, a + 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(0, a - 1));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              choose(results[active]);
            }
          }}
          placeholder="Search lessons, calculators, terms…"
          className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-muted"
          role="combobox"
          aria-label="Search"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={results[active] ? `pal-${active}` : undefined}
          aria-autocomplete="list"
        />
        <span className="kbd">Esc</span>
      </div>
      <ul id="palette-results" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-6 text-center text-muted">No matches. Try a different word.</li>}
        {results.map((r, i) => {
          const Icon = ICON[r.kind];
          return (
            <li
              key={`${r.kind}-${r.href}`}
              id={`pal-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(r)}
              className={`flex cursor-pointer items-center gap-3 rounded-[var(--r-sm)] px-3 py-2.5 ${i === active ? 'bg-primary-soft' : ''}`}
            >
              <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{r.title}</p>
                <p className="truncate text-xs text-muted">{r.hint}</p>
              </div>
              <span className="chip shrink-0">{r.kind}</span>
              {i === active && <CornerDownLeft className="size-4 text-muted" aria-hidden="true" />}
            </li>
          );
        })}
      </ul>
    </dialog>
  );
}
