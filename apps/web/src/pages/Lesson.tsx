import { calculatorMap } from '@arthashala/calculators';
import { ArrowLeft, ArrowRight, BookMarked, CheckCircle2, Clock, ExternalLink, X } from 'lucide-react';
import { type ReactElement, useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Motif } from '../components/Geometry.tsx';
import { Badge, Callout } from '../components/ui.tsx';
import { MODULES, type GlossaryTerm, allLessons, lessonById, loadLessonHtml } from '../lib/content.ts';
import { dateLabel } from '../lib/format.ts';
import { fillRules, linkGlossary } from '../lib/lessonDom.ts';
import { rulesStale, useResolver } from '../lib/rules.ts';
import { useStore } from '../lib/store.ts';
import { toast } from '../lib/toast.ts';
import { NotFound } from './NotFound.tsx';

function Quiz({ lessonId }: { lessonId: string }): ReactElement | null {
  const lesson = lessonById.get(lessonId)!;
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const update = useStore((s) => s.update);
  if (!lesson.quiz.length) return null;
  const correct = lesson.quiz.filter((q, i) => answers[i] === q.answer).length;
  const all = Object.keys(answers).length === lesson.quiz.length;
  return (
    <section className="card mt-10 p-6" aria-labelledby="quiz-h">
      <h2 id="quiz-h" className="text-2xl font-semibold">
        Check your understanding
      </h2>
      <p className="hint mt-1">Answers stay on this device. Nothing is graded or shared.</p>
      <ol className="mt-5 flex flex-col gap-6">
        {lesson.quiz.map((q, i) => (
          <li key={i}>
            <fieldset>
              <legend className="mb-2 font-semibold">
                {i + 1}. {q.q}
              </legend>
              <div className="flex flex-col gap-1.5">
                {q.choices.map((c, j) => {
                  const picked = answers[i] === j;
                  const state = checked && picked ? (j === q.answer ? 'good' : 'concern') : checked && j === q.answer ? 'good' : null;
                  return (
                    <label key={j} className={`flex cursor-pointer items-start gap-3 rounded-[var(--r-sm)] border px-3 py-2 ${state ? `tone-${state} border-transparent` : picked ? 'border-primary bg-primary-soft' : 'border-border hover:bg-surface2'}`}>
                      <input type="radio" name={`q${i}`} className="mt-1 accent-[var(--c-primary)]" checked={picked} onChange={() => { setAnswers({ ...answers, [i]: j }); setChecked(false); }} />
                      <span className="text-ink">{c}</span>
                    </label>
                  );
                })}
              </div>
              {checked && answers[i] !== undefined && <p className="mt-2 text-sm text-muted">{q.explain}</p>}
            </fieldset>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="btn btn-primary"
          disabled={!all}
          onClick={() => {
            setChecked(true);
            update((d) => ({ ...d, progress: { ...d.progress, quizResults: { ...d.progress.quizResults, [lessonId]: { correct, total: lesson.quiz.length, at: new Date().toISOString() } } } }), { countsAsChange: false });
          }}
        >
          Check answers
        </button>
        {checked && (
          <p role="status" className="font-semibold">
            {correct} of {lesson.quiz.length} correct{correct === lesson.quiz.length ? ' — nicely done.' : '. Review the explanations above.'}
          </p>
        )}
      </div>
    </section>
  );
}

export function Lesson({ id }: { id: string }): ReactElement {
  const lesson = lessonById.get(id);
  const [html, setHtml] = useState<string | null>(null);
  const [term, setTerm] = useState<GlossaryTerm | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const resolver = useResolver();
  const done = useStore((s) => !!s.data.progress.completedLessons[id]);
  const update = useStore((s) => s.update);

  useEffect(() => {
    setHtml(null);
    setTerm(null);
    if (lesson) void loadLessonHtml(id).then(setHtml);
  }, [id, lesson]);

  useEffect(() => {
    const root = ref.current;
    if (!root || html === null || !lesson) return;
    root.innerHTML = html;
    fillRules(root, resolver);
    linkGlossary(root, lesson.glossary, (t) => setTerm(t));
    for (const a of root.querySelectorAll<HTMLAnchorElement>('a[data-calc]')) {
      if (!calculatorMap.has(a.dataset.calc!)) a.removeAttribute('href');
    }
  }, [html, resolver, lesson]);

  if (!lesson) return <NotFound />;
  const mod = MODULES.find((m) => m.code === lesson.module);
  const siblings = allLessons.filter((l) => l.module === lesson.module).sort((a, b) => a.order - b.order);
  const idx = allLessons.findIndex((l) => l.id === id);
  const prev = allLessons[idx - 1];
  const next = allLessons[idx + 1];
  const usesRules = lesson.tokens.length > 0;

  return (
    <div className="lg:grid lg:grid-cols-[1fr_16rem] lg:gap-10">
      <article className="min-w-0">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link href="/learn" className="inline-flex items-center gap-1 font-semibold">
            <ArrowLeft className="size-4" aria-hidden="true" /> Learn
          </Link>
          <span className="text-muted"> / {mod?.code} {mod?.title}</span>
        </nav>
        <header className="relative mb-8 overflow-hidden rounded-[var(--r-lg)] bg-primary-soft p-6 sm:p-8">
          <Motif kind={mod?.motif ?? 'circle'} seed={idx} className="absolute -right-8 -top-8 size-44 opacity-80" />
          <div className="relative max-w-[78%]">
            <div className="flex flex-wrap gap-2">
              <Badge>{lesson.module}</Badge>
              <Badge>
                <Clock className="size-3" aria-hidden="true" /> {lesson.reading_time} min read
              </Badge>
              <Badge>{lesson.level === 'basic' ? 'Basic' : 'Intermediate'}</Badge>
              {done && (
                <Badge tone="good">
                  <CheckCircle2 className="size-3" aria-hidden="true" /> Completed
                </Badge>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{lesson.title}</h1>
          </div>
        </header>

        {lesson.objectives.length > 0 && (
          <div className="card mb-8 p-5">
            <p className="font-semibold">After this lesson you can:</p>
            <ul className="mt-2 list-disc pl-5 text-muted">
              {lesson.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        )}

        {usesRules && (resolver.stale || rulesStale()) && (
          <Callout tone="watch" title="Tax figures may be out of date" className="mb-6">
            This lesson shows values from the {resolver.effectiveYear} rule pack. Check for an updated build before relying on them.
          </Callout>
        )}

        {html === null ? (
          <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading lesson">
            {[90, 75, 82, 60].map((w) => (
              <div key={w} className="h-4 animate-pulse rounded bg-surface2" style={{ width: `${w}%` }} />
            ))}
          </div>
        ) : (
          <div ref={ref} className="prose-lesson" />
        )}

        <Quiz key={id} lessonId={id} />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            className={`btn ${done ? 'btn-soft' : 'btn-primary'}`}
            onClick={() => {
              update(
                (d) => {
                  const c = { ...d.progress.completedLessons };
                  if (done) delete c[id];
                  else c[id] = new Date().toISOString();
                  return { ...d, progress: { ...d.progress, completedLessons: c } };
                },
                { countsAsChange: false },
              );
              if (!done) toast('Lesson marked complete');
            }}
          >
            <CheckCircle2 className="size-4" aria-hidden="true" />
            {done ? 'Completed — mark as not done' : 'Mark lesson complete'}
          </button>
          <div className="flex gap-2">
            {prev && (
              <Link href={`/learn/${prev.id}`} className="btn btn-ghost no-underline">
                <ArrowLeft className="size-4" aria-hidden="true" /> Previous
              </Link>
            )}
            {next && (
              <Link href={`/learn/${next.id}`} className="btn btn-soft no-underline">
                Next <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {lesson.sources.length > 0 && (
          <section className="mt-10 border-t border-border pt-6" aria-labelledby="src-h">
            <h2 id="src-h" className="text-lg font-semibold">
              Sources
            </h2>
            <ul className="mt-2 flex flex-col gap-1 text-sm">
              {lesson.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1">
                    {s.title} <ExternalLink className="size-3" aria-label="(opens in a new tab)" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="hint mt-3">
              Last reviewed {lesson.last_reviewed ? dateLabel(lesson.last_reviewed) : 'not yet'} · Reviewer: {lesson.reviewer === 'pending' ? 'review pending' : lesson.reviewer}. Links open outside the app; Arthashala itself never loads them.
            </p>
          </section>
        )}
      </article>

      <aside className="mt-10 lg:mt-0" aria-label="Lesson tools">
        <div className="sticky top-20 flex flex-col gap-4">
          {lesson.calculators.length > 0 && (
            <div className="card p-4">
              <p className="mb-2 text-sm font-semibold">Try it</p>
              <ul className="flex flex-col gap-1">
                {lesson.calculators
                  .map((c) => calculatorMap.get(c))
                  .filter((c) => !!c)
                  .map((c) => (
                    <li key={c.manifest.id}>
                      <Link href={`/calculators/${c.manifest.id}`} className="block rounded-[var(--r-sm)] px-2 py-1.5 text-sm no-underline hover:bg-surface2">
                        {c.manifest.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}
          <div className="card p-4">
            <p className="mb-2 text-sm font-semibold">In this module</p>
            <ol className="flex flex-col gap-0.5">
              {siblings.map((l) => (
                <li key={l.id}>
                  <Link href={`/learn/${l.id}`} aria-current={l.id === id ? 'page' : undefined} className={`block rounded-[var(--r-sm)] px-2 py-1 text-sm no-underline ${l.id === id ? 'bg-primary-soft font-semibold text-ink' : 'text-muted hover:text-ink'}`}>
                    {l.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          {term && (
            <div className="card border-primary p-4" role="dialog" aria-labelledby="term-h" aria-live="polite">
              <div className="flex items-start justify-between gap-2">
                <p id="term-h" className="flex items-center gap-2 font-semibold">
                  <BookMarked className="size-4 text-primary" aria-hidden="true" />
                  {term.term}
                </p>
                <button type="button" className="btn btn-ghost btn-sm !px-1.5" onClick={() => setTerm(null)} aria-label="Close definition">
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-sm">{term.definition}</p>
              <Link href={`/glossary?term=${term.id}`} className="mt-2 inline-block text-sm font-semibold">
                Open in glossary
              </Link>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
