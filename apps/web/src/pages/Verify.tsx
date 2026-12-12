import { availableYears, bundledPacks } from '@arthashala/rules';
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import type { ReactElement } from 'react';
import { Badge, PageHeader, Section } from '../components/ui.tsx';
import { dateLabel } from '../lib/format.ts';
import { rulesStale } from '../lib/rules.ts';

function Row({ ok, label, detail }: { ok: boolean; label: string; detail: string }): ReactElement {
  return (
    <li className="flex gap-3 py-2">
      {ok ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-good" aria-label="Pass" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-concern" aria-label="Not in effect" />}
      <div>
        <p className="font-medium">{label}</p>
        <p className="hint">{detail}</p>
      </div>
    </li>
  );
}

export function Verify(): ReactElement {
  const b = window.__ARTHASHALA_BUILD__;
  const csp = document.querySelector<HTMLMetaElement>('meta[http-equiv="Content-Security-Policy"]')?.content ?? '';
  // eslint-disable-next-line no-restricted-properties -- read-only check shown on the Verify page
  const cookies = document.cookie === '';
  const sw = 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;
  return (
    <>
      <PageHeader eyebrow="Trust" title="Verify this build" lead="Check that the app you are running is the one that was published, and that its privacy protections are switched on." art={<ShieldCheck className="size-20 text-primary" />} />
      <div className="flex flex-col gap-6">
        <Section title="Build identity" id="build">
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[12rem_1fr]">
            <dt className="text-muted">Version</dt>
            <dd className="font-semibold">{__APP_VERSION__}</dd>
            <dt className="text-muted">Release tag</dt>
            <dd>{b?.tag ?? __GIT_TAG__}</dd>
            <dt className="text-muted">Source commit</dt>
            <dd className="break-all font-mono text-sm">{b?.commit ?? __GIT_COMMIT__}</dd>
            <dt className="text-muted">Content hash ({b?.algorithm ?? 'SHA-256'})</dt>
            <dd className="break-all font-mono text-sm" data-testid="build-hash">
              {b?.hash ?? 'unavailable'}
            </dd>
            <dt className="text-muted">Files covered</dt>
            <dd>{b?.files ?? 0}</dd>
            <dt className="text-muted">Channel</dt>
            <dd>{__BUILD_CHANNEL__}</dd>
          </dl>
          <div className="mt-5 rounded-[var(--r-md)] bg-surface2 p-4 text-sm">
            <p className="font-semibold">How to check it</p>
            <ol className="mt-2 list-decimal pl-5 text-muted">
              <li>Open the release page for this version and find its published content hash.</li>
              <li>Compare it with the content hash above. They must match exactly.</li>
              <li>To rebuild from source yourself, check out the commit above and run the reproducible build. It produces the same hash.</li>
            </ol>
            <pre tabIndex={0} className="mt-3 overflow-x-auto rounded-[var(--r-sm)] bg-surface p-3 font-mono text-xs">docker compose run --rm --build repro</pre>
          </div>
        </Section>

        <Section title="Protections in effect" id="checks">
          <ul className="divide-y divide-border">
            <Row ok={/connect-src 'none'/.test(csp)} label="Network connections blocked" detail={csp ? 'Content security policy sets connect-src to none.' : 'No policy found. This is expected only in the development server.'} />
            <Row ok={/script-src 'self'/.test(csp)} label="Only this app's own scripts can run" detail="script-src is limited to this origin; no inline or third-party scripts." />
            <Row ok={cookies} label="No cookies" detail={cookies ? 'This page has no cookies.' : 'Cookies are present from another app on this origin.'} />
            <Row ok={sw || !import.meta.env.PROD} label="Works offline" detail={sw ? 'The offline cache is active.' : 'The offline cache activates after the first full load.'} />
          </ul>
        </Section>

        <Section title="Rule packs in this build" id="packs" description={rulesStale() ? 'The calendar has passed the newest tax year in this build. Install an update for current figures.' : undefined}>
          <ul className="divide-y divide-border">
            {bundledPacks.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <span>
                  <span className="font-medium">{p.jurisdiction} · {p.kind}</span> <span className="hint">({p.rules.length} values)</span>
                </span>
                <span className="flex gap-2">
                  {p.tax_year && <Badge>Tax year {p.tax_year}</Badge>}
                  <Badge tone="info">Verified {dateLabel(p.verified_on)} · v{p.version}</Badge>
                </span>
              </li>
            ))}
          </ul>
          <p className="hint mt-2">Federal tax years available: {availableYears.join(', ')}.</p>
        </Section>
      </div>
    </>
  );
}
