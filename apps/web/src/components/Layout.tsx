import { BookOpen, Calculator, FileText, GraduationCap, Home, Lock, Moon, Search, Settings, ShieldCheck, Sun, Users } from 'lucide-react';
import { type ReactElement, type ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { t } from '../i18n/index.ts';
import { useStore } from '../lib/store.ts';
import { CommandPalette } from './CommandPalette.tsx';
import { Logo } from './Geometry.tsx';
import { Toaster } from './Toaster.tsx';

const NAV = [
  { href: '/', label: t('nav.home'), icon: Home, match: (p: string) => p === '/' },
  { href: '/learn', label: t('nav.learn'), icon: BookOpen, match: (p: string) => p.startsWith('/learn') },
  { href: '/calculators', label: t('nav.calculators'), icon: Calculator, match: (p: string) => p.startsWith('/calculators') },
  { href: '/household', label: t('nav.household'), icon: Users, match: (p: string) => p.startsWith('/household') },
  { href: '/report', label: t('nav.report'), icon: FileText, match: (p: string) => p.startsWith('/report') },
] as const;

const SECONDARY = [
  { href: '/teaching', label: t('nav.teaching'), icon: GraduationCap },
  { href: '/glossary', label: t('nav.glossary'), icon: BookOpen },
  { href: '/settings', label: t('nav.settings'), icon: Settings },
  { href: '/verify', label: t('nav.verify'), icon: ShieldCheck },
] as const;

export function useThemeEffect(): void {
  const theme = useStore((s) => s.data.settings.theme);
  const motion = useStore((s) => s.data.settings.reducedMotion);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    if (motion === 'reduce') root.setAttribute('data-motion', 'reduce');
    else root.removeAttribute('data-motion');
  }, [theme, motion]);
}

function ThemeToggle(): ReactElement {
  const theme = useStore((s) => s.data.settings.theme);
  const update = useStore((s) => s.update);
  const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  return (
    <button
      type="button"
      className="btn btn-ghost !px-2.5"
      onClick={() => update((d) => ({ ...d, settings: { ...d.settings, theme: dark ? 'light' : 'dark' } }), { countsAsChange: false })}
      aria-label={dark ? 'Switch to light theme' : 'Switch to Temple Night dark theme'}
      title={dark ? 'Light theme' : 'Temple Night'}
    >
      {dark ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
    </button>
  );
}

export function Layout({ children }: { children: ReactNode }): ReactElement {
  const [path] = useLocation();
  const [palette, setPalette] = useState(false);
  const locked = useStore((s) => !!s.meta?.lock);
  const lockNow = useStore((s) => s.lockNow);
  useThemeEffect();

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette(true);
      } else if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement)) {
        e.preventDefault();
        setPalette(true);
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.getElementById('main')?.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }, [path]);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[17rem_1fr]">
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>

      <aside className="no-print sticky top-0 hidden h-dvh flex-col border-r border-border bg-surface/70 px-4 py-5 backdrop-blur lg:flex" aria-label="Sidebar">
        <Link href="/" className="mb-6 flex items-center gap-3 rounded-[var(--r-md)] px-2 py-1 no-underline">
          <Logo className="size-10" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold text-ink">{t('brand.name')}</span>
            <span className="block text-xs font-medium text-muted">{t('brand.tagline')}</span>
          </span>
        </Link>
        <button type="button" onClick={() => setPalette(true)} className="field mb-5 flex items-center gap-2 text-left text-muted">
          <Search className="size-4" aria-hidden="true" />
          <span className="flex-1 text-sm">{t('nav.search')}</span>
          <span className="kbd">Ctrl K</span>
        </button>
        <nav aria-label="Main">
          <ul className="flex flex-col gap-1">
            {NAV.map((n) => {
              const active = n.match(path);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-full px-3 py-2 text-[0.95rem] font-semibold no-underline transition-colors ${active ? 'bg-primary text-primary-ink' : 'text-ink hover:bg-surface2'}`}
                  >
                    <n.icon className="size-[1.15rem]" aria-hidden="true" />
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mb-1 mt-6 px-3 text-xs font-bold uppercase tracking-[0.12em] text-muted">More</p>
          <ul className="flex flex-col gap-0.5">
            {SECONDARY.map((n) => {
              const active = path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-full px-3 py-1.5 text-sm no-underline ${active ? 'bg-primary-soft font-semibold text-ink' : 'text-muted hover:bg-surface2 hover:text-ink'}`}
                  >
                    <n.icon className="size-4" aria-hidden="true" />
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-auto rounded-[var(--r-md)] bg-surface2 p-3 text-xs text-muted">
          <p className="flex items-center gap-1.5 font-semibold text-ink">
            <ShieldCheck className="size-4 text-good" aria-hidden="true" /> Private by design
          </p>
          <p className="mt-1">No accounts, no tracking. Your data stays in this browser.</p>
          <Link href="/privacy" className="mt-1 inline-block font-semibold">
            How it works
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="no-print sticky top-0 z-30 flex items-center gap-2 border-b border-border bg-bg/85 px-4 py-2.5 backdrop-blur lg:px-8">
          <Link href="/" className="flex items-center gap-2 no-underline lg:hidden">
            <Logo className="size-8" />
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-ink">{t('brand.name')}</span>
              <span className="block text-[0.7rem] font-medium text-muted">{t('brand.tagline')}</span>
            </span>
          </Link>
          <div className="flex-1" />
          <button type="button" className="btn btn-ghost !px-2.5 lg:hidden" onClick={() => setPalette(true)} aria-label="Search">
            <Search className="size-5" aria-hidden="true" />
          </button>
          <Link href="/settings" className="btn btn-ghost !px-2.5 lg:hidden" aria-label="Settings">
            <Settings className="size-5" aria-hidden="true" />
          </Link>
          <ThemeToggle />
          {locked && (
            <button type="button" className="btn btn-ghost !px-2.5" onClick={lockNow} aria-label="Lock now" title="Lock now">
              <Lock className="size-5" aria-hidden="true" />
            </button>
          )}
        </header>

        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-8 outline-none sm:px-6 lg:px-10 lg:pb-16">
          {children}
        </main>

        <footer className="no-print mx-auto w-full max-w-6xl px-4 pb-24 text-xs text-muted sm:px-6 lg:px-10 lg:pb-8">
          <div className="flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-semibold text-ink">{t('brand.full')}</span> · {t('disclaimer.short')}{' '}
              <Link href="/privacy#disclaimer">Read the disclaimer</Link>.
            </p>
            <p className="flex gap-3">
              <Link href="/verify">Version {__APP_VERSION__}</Link>
              <Link href="/privacy">{t('nav.privacy')}</Link>
            </p>
          </div>
        </footer>
      </div>

      <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <ul className="grid grid-cols-5">
          {NAV.map((n) => {
            const active = n.match(path);
            return (
              <li key={n.href}>
                <Link href={n.href} aria-current={active ? 'page' : undefined} className={`flex flex-col items-center gap-0.5 py-2 text-[0.7rem] font-semibold no-underline ${active ? 'text-primary' : 'text-muted'}`}>
                  <span className={`rounded-full px-4 py-1 ${active ? 'bg-primary-soft' : ''}`}>
                    <n.icon className="size-5" aria-hidden="true" />
                  </span>
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <CommandPalette open={palette} onClose={() => setPalette(false)} />
      <Toaster />
    </div>
  );
}
