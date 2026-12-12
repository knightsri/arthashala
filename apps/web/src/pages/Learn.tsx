import { CheckCircle2, Clock } from 'lucide-react';
import type { ReactElement } from 'react';
import { Link } from 'wouter';
import { Motif } from '../components/Geometry.tsx';
import { PageHeader } from '../components/ui.tsx';
import { MODULES, TRACKS, lessonsByModule } from '../lib/content.ts';
import { useStore } from '../lib/store.ts';

export function Learn(): ReactElement {
  const done = useStore((s) => s.data.progress.completedLessons);
  return (
    <>
      <PageHeader
        eyebrow="Learn"
        title="Courses in personal finance"
        lead="Short lessons that follow a planner's training path. Every figure that comes from tax law is filled in from the rule pack for your tax year, with its source."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {MODULES.map((m, i) => {
          const lessons = lessonsByModule(m.code);
          const complete = lessons.filter((l) => done[l.id]).length;
          const pct = lessons.length ? Math.round((complete / lessons.length) * 100) : 0;
          const next = lessons.find((l) => !done[l.id]) ?? lessons[0];
          return (
            <article key={m.code} className="card group relative overflow-hidden p-6">
              <Motif kind={m.motif} seed={i} className="absolute -right-6 -top-6 size-32 opacity-70 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                {m.code} · {TRACKS[m.track]}
              </p>
              <h2 className="mt-1 max-w-[80%] text-2xl font-semibold">{m.title}</h2>
              <p className="mt-2 max-w-[85%] text-muted">{m.blurb}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface2" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${m.title} progress`}>
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                </div>
                <span className="num text-sm text-muted">
                  {complete}/{lessons.length}
                </span>
              </div>
              <ol className="mt-4 flex flex-col gap-1">
                {lessons.map((l) => (
                  <li key={l.id}>
                    <Link href={`/learn/${l.id}`} className="flex items-center gap-2 rounded-[var(--r-sm)] px-2 py-1.5 text-ink no-underline hover:bg-surface2">
                      {done[l.id] ? <CheckCircle2 className="size-4 shrink-0 text-good" aria-label="Completed" /> : <span className="size-4 shrink-0 rounded-full border-2 border-border" aria-hidden="true" />}
                      <span className="flex-1">{l.title}</span>
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <Clock className="size-3" aria-hidden="true" />
                        {l.reading_time} min
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
              {next && (
                <Link href={`/learn/${next.id}`} className="btn btn-soft btn-sm mt-4 no-underline">
                  {complete === 0 ? 'Start' : complete === lessons.length ? 'Review' : 'Continue'}
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
