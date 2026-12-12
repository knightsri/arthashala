import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { type ReactElement, type ReactNode, useEffect, useId, useRef } from 'react';
import type { Tone } from '@arthashala/calculators';

export function PageHeader({ eyebrow, title, lead, actions, art }: { eyebrow?: string; title: string; lead?: ReactNode; actions?: ReactNode; art?: ReactNode }): ReactElement {
  return (
    <header className="relative mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>}
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {lead && <div className="mt-3 text-lg text-muted">{lead}</div>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      {art && <div className="pointer-events-none absolute -top-6 right-0 hidden w-28 opacity-80 lg:block">{art}</div>}
    </header>
  );
}

const TONE_ICON = { good: CheckCircle2, watch: AlertTriangle, concern: XCircle, info: Info } as const;

export function Callout({ tone = 'info', title, children, className = '' }: { tone?: Tone; title?: string; children: ReactNode; className?: string }): ReactElement {
  const Icon = TONE_ICON[tone];
  return (
    <div className={`tone-${tone} flex gap-3 rounded-[var(--r-md)] p-4 ${className}`} role={tone === 'concern' ? 'alert' : undefined}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 text-[0.95rem] leading-relaxed">
        {title && <p className="font-semibold">{title}</p>}
        <div className="text-ink">{children}</div>
      </div>
    </div>
  );
}

export function Badge({ tone, children }: { tone?: Tone; children: ReactNode }): ReactElement {
  return <span className={`chip ${tone ? `tone-${tone}` : ''}`}>{children}</span>;
}

export function Section({ title, description, children, actions, id }: { title: string; description?: ReactNode; children: ReactNode; actions?: ReactNode; id?: string }): ReactElement {
  return (
    <section className="card p-5 sm:p-6" aria-labelledby={id} id={id ? `${id}-section` : undefined}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={id} className="text-xl font-semibold">
            {title}
          </h2>
          {description && <p className="mt-1 text-sm text-muted">{description}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }): ReactElement {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onClose={onClose}
      onCancel={onClose}
      className={`m-auto w-[calc(100%-2rem)] ${wide ? 'max-w-3xl' : 'max-w-lg'} rounded-[var(--r-lg)] border border-border bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm`}
    >
      {open && (
        <div className="p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h2 id={id} className="text-xl font-semibold">
              {title}
            </h2>
            <button type="button" className="btn btn-ghost btn-sm -mr-2 -mt-1" onClick={onClose} aria-label="Close">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}

export function Switch({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string }): ReactElement {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {description && <p className="hint mt-0.5">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-border'}`}
      >
        <span className={`absolute top-1 size-5 rounded-full bg-surface shadow transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }): ReactElement {
  return (
    <div role="tablist" aria-label={label} className="flex gap-1 overflow-x-auto rounded-full bg-surface2 p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
          className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${value === t.id ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ title, children, action, art, level = 2 }: { title: string; children?: ReactNode; action?: ReactNode; art?: ReactNode; level?: 1 | 2 }): ReactElement {
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      {art && <div className="w-20">{art}</div>}
      <H className="text-xl font-semibold">{title}</H>
      {children && <div className="max-w-md text-muted">{children}</div>}
      {action}
    </div>
  );
}

export function Stat({ label, value, hint, tone }: { label: string; value: string; hint?: string; tone?: Tone }): ReactElement {
  return (
    <div className="rounded-[var(--r-md)] border border-border bg-surface p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className={`num mt-1 text-2xl font-semibold ${tone === 'concern' ? 'text-concern' : tone === 'good' ? 'text-good' : ''}`}>{value}</p>
      {hint && <p className="hint mt-1">{hint}</p>}
    </div>
  );
}

/** Polite live region for status messages. */
export function useAnnounce(): [string, (msg: string) => void, ReactElement] {
  const ref = useRef<HTMLDivElement>(null);
  const announce = (msg: string): void => {
    if (ref.current) {
      ref.current.textContent = '';
      setTimeout(() => {
        if (ref.current) ref.current.textContent = msg;
      }, 30);
    }
  };
  return ['', announce, <div key="live" ref={ref} className="sr-only" aria-live="polite" />];
}
