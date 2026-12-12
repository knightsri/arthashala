import { calculatorMap } from '@arthashala/calculators';
import { ArrowRight, BookOpen, Calculator, Download, GraduationCap, HardDriveDownload, ShieldCheck, Users } from 'lucide-react';
import { type ReactElement, useEffect, useState } from 'react';
import { Link } from 'wouter';
import { HeroArt, Motif } from '../components/Geometry.tsx';
import { Callout, Stat } from '../components/ui.tsx';
import { t } from '../i18n/index.ts';
import { MODULES, allLessons } from '../lib/content.ts';
import { money } from '../lib/format.ts';
import { monthly } from '../lib/prefill.ts';
import { canInstall, onInstallable, promptInstall } from '../lib/sw.ts';
import { isSafariBrowserTab } from '../lib/storage.ts';
import { useActiveProfile, useStore } from '../lib/store.ts';

const FEATURED = ['debt.payoff.planner', 'budget.reserve.emergency_fund', 'tax.federal.estimator', 'retirement.needs.savings_gap'];

function BackupNudge(): ReactElement | null {
  const s = useStore((x) => x.data.settings);
  const has = useStore((x) => x.data.profiles.length > 0);
  if (!has) return null;
  const days = s.lastBackupAt ? (Date.now() - Date.parse(s.lastBackupAt)) / 864e5 : Infinity;
  if (days < s.backupReminderDays || s.changesSinceBackup < 5) return null;
  return (
    <Callout tone="watch" title="Time for a backup" className="mb-6">
      Your data lives only in this browser. {s.lastBackupAt ? `Last backup ${Math.floor(days)} days ago.` : 'You have not made a backup yet.'}{' '}
      <Link href="/settings?section=data" className="font-semibold">
        Export an encrypted backup
      </Link>
      .
    </Callout>
  );
}

export function Home(): ReactElement {
  const profile = useActiveProfile();
  const progress = useStore((s) => s.data.progress.completedLessons);
  const noticeSeen = useStore((s) => s.data.settings.dismissedSafariNotice);
  const update = useStore((s) => s.update);
  const [installable, setInstallable] = useState(canInstall());
  useEffect(() => onInstallable(() => setInstallable(true)), []);

  const next = allLessons.find((l) => !progress[l.id]);
  const doneCount = Object.keys(progress).length;

  const totals = profile
    ? (() => {
        const assets = profile.accounts.reduce((s, a) => s + a.balance, 0) + profile.assets.reduce((s, a) => s + a.value, 0);
        const debts = profile.debts.reduce((s, d) => s + d.balance, 0);
        const income = profile.income.reduce((s, i) => s + monthly(i.amount, i.frequency), 0);
        const spend = profile.expenses.reduce((s, e) => s + monthly(e.amount, e.frequency), 0);
        return { nw: assets - debts, assets, debts, income, spend };
      })()
    : null;

  return (
    <>
      <BackupNudge />
      {isSafariBrowserTab() && !noticeSeen && (
        <Callout tone="info" title="Using Safari?" className="mb-6">
          Safari may clear website data after seven days without a visit. Add Arthashala to your Home Screen or Dock to keep it, and export a backup.{' '}
          <button type="button" className="font-semibold text-link underline" onClick={() => update((d) => ({ ...d, settings: { ...d.settings, dismissedSafariNotice: true } }), { countsAsChange: false })}>
            Got it
          </button>
        </Callout>
      )}

      <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-10 sm:px-10 sm:py-14">
        <div className="relative z-10 max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{t('brand.full')}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Learn money the way planners do. <span className="text-primary">Keep it to yourself.</span>
          </h1>
          <p className="mt-4 text-lg text-muted">Lessons, calculators and a household plan that run entirely on this device. No account, no tracking, no uploads.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={next ? `/learn/${next.id}` : '/learn'} className="btn btn-primary no-underline">
              <BookOpen className="size-4" aria-hidden="true" />
              {doneCount ? 'Continue learning' : 'Start the first lesson'}
            </Link>
            <Link href="/household" className="btn btn-soft no-underline">
              <Users className="size-4" aria-hidden="true" />
              {profile ? 'Open your household' : 'Set up your household'}
            </Link>
            {installable && (
              <button type="button" className="btn btn-ghost" onClick={() => void promptInstall().then(() => setInstallable(false))}>
                <Download className="size-4" aria-hidden="true" /> Install app
              </button>
            )}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="size-4 text-good" aria-hidden="true" /> {t('privacy.short')}
          </p>
        </div>
        <HeroArt className="pointer-events-none absolute -right-10 bottom-0 hidden h-[115%] opacity-90 md:block lg:-right-4" />
      </section>

      {profile && totals && (
        <section className="mb-10" aria-labelledby="snap-h">
          <div className="mb-3 flex items-end justify-between">
            <h2 id="snap-h" className="text-2xl font-semibold">
              {profile.name}
            </h2>
            <Link href="/household" className="text-sm font-semibold">
              Edit household
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Net worth" value={money(totals.nw)} tone={totals.nw < 0 ? 'concern' : undefined} />
            <Stat label="What you own" value={money(totals.assets)} />
            <Stat label="What you owe" value={money(totals.debts)} />
            <Stat label="Monthly cash left over" value={money(totals.income - totals.spend)} hint="Income listed minus expenses listed" tone={totals.income - totals.spend < 0 ? 'concern' : 'good'} />
          </div>
        </section>
      )}

      <section className="mb-10" aria-labelledby="paths-h">
        <h2 id="paths-h" className="mb-4 text-2xl font-semibold">
          Where would you like to start?
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: '/learn', icon: BookOpen, title: 'Take a course', text: `${allLessons.length} lessons across ${MODULES.length} modules, each with a short quiz.`, motif: 'spiral' as const },
            { href: '/calculators', icon: Calculator, title: 'Run the numbers', text: 'Debt payoff, emergency fund, taxes, retirement and more, each showing its math.', motif: 'square' as const },
            { href: '/teaching', icon: GraduationCap, title: 'Teaching mode', text: 'Five fictional households to practice on, ready for a classroom.', motif: 'petal' as const },
          ].map((c, i) => (
            <Link key={c.href} href={c.href} className="card group relative overflow-hidden p-6 text-ink no-underline transition-shadow hover:shadow-lg">
              <Motif kind={c.motif} seed={i + 2} className="absolute -bottom-6 -right-6 size-28 opacity-60 transition-transform duration-500 group-hover:-rotate-6" />
              <c.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
              <p className="mt-1 max-w-[85%] text-muted">{c.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-semibold text-link">
                Go <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-6" aria-labelledby="pop-h">
        <h2 id="pop-h" className="mb-4 text-2xl font-semibold">
          Popular calculators
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {FEATURED.map((id) => calculatorMap.get(id))
            .filter((c) => !!c)
            .map((c) => (
              <li key={c.manifest.id}>
                <Link href={`/calculators/${c.manifest.id}`} className="flex items-center gap-4 rounded-[var(--r-md)] border border-border bg-surface p-4 text-ink no-underline hover:bg-surface2">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft">
                    <Calculator className="size-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{c.manifest.title}</span>
                    <span className="block truncate text-sm text-muted">{c.manifest.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <p className="hint flex items-center gap-2">
        <HardDriveDownload className="size-4" aria-hidden="true" /> Everything is saved in this browser. Back it up from Settings.
      </p>
    </>
  );
}
