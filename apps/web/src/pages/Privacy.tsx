import { Cookie, EyeOff, HardDrive, KeyRound, ShieldCheck, WifiOff } from 'lucide-react';
import { type ReactElement, useEffect } from 'react';
import { Link } from 'wouter';
import { Callout, PageHeader } from '../components/ui.tsx';
import { t } from '../i18n/index.ts';

const POINTS = [
  { icon: WifiOff, title: 'No network requests', text: 'After it loads, the app makes no requests to any server. A strict content security policy blocks connections, and automated tests fail the build if any request leaves the page.' },
  { icon: HardDrive, title: 'Data stays in this browser', text: 'Your household, scenarios and progress are stored in this browser’s IndexedDB on this device. Clearing site data or uninstalling removes them.' },
  { icon: EyeOff, title: 'No accounts, analytics or ads', text: 'There is no sign-in, no tracking script, no fingerprinting and no third-party code or fonts.' },
  { icon: Cookie, title: 'No cookies', text: 'The app writes no cookies of any kind.' },
  { icon: KeyRound, title: 'Optional app lock', text: 'Turn on a passphrase to encrypt everything at rest with AES-256-GCM, using a key derived with scrypt. Exports can be encrypted the same way.' },
  { icon: ShieldCheck, title: 'Verifiable builds', text: 'Each release publishes a hash of the exact files. The Verify page shows the hash of the build you are running.' },
];

export function Privacy(): ReactElement {
  useEffect(() => {
    if (location.hash.endsWith('#disclaimer')) document.getElementById('disclaimer')?.scrollIntoView();
  }, []);
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Private by design" lead={t('privacy.short')} />
      <div className="grid gap-4 md:grid-cols-2">
        {POINTS.map((p) => (
          <div key={p.title} className="card flex gap-4 p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft">
              <p.icon className="size-5 text-primary" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p className="mt-1 text-muted">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-muted">
        Links to official sources in lessons open in a new tab, outside the app. Arthashala never loads them itself. See <Link href="/verify">Verify this build</Link> for the build hash and
        security settings in effect.
      </p>

      <section id="disclaimer" className="mt-12" aria-labelledby="disc-h">
        <h2 id="disc-h" className="text-2xl font-semibold">
          Disclaimer
        </h2>
        <Callout tone="watch" className="mt-3" title={t('disclaimer.review')}>
          The text below is a placeholder. It has not been reviewed by an attorney and will be replaced before a stable release.
        </Callout>
        <div className="prose-lesson mt-4 max-w-3xl text-[0.98rem]">
          <p>
            Arthashala is an educational tool. It explains personal finance concepts and lets you run calculations on numbers you enter. It does not provide tax, legal,
            accounting or investment advice, and it does not recommend any product, account provider or security.
          </p>
          <p>
            Calculations are estimates based on the inputs and assumptions shown with each result and on rule values from the bundled rule packs, which may be incomplete,
            out of date or wrong. Laws change. Confirm anything you rely on with the official source or a qualified professional.
          </p>
          <p>
            The software is provided “as is”, without warranty of any kind, under the Apache License 2.0. Lesson content is licensed under CC BY-SA 4.0 and rule pack data
            is dedicated to the public domain under CC0 1.0.
          </p>
        </div>
      </section>
    </>
  );
}
