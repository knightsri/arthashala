import { Lock } from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { HeroArt } from '../components/Geometry.tsx';
import { t } from '../i18n/index.ts';
import { useStore } from '../lib/store.ts';

export function LockScreen(): ReactElement {
  const unlock = useStore((s) => s.unlock);
  const [pass, setPass] = useState('');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <div className="card w-full max-w-md overflow-hidden">
        <div className="bg-primary-soft p-6">
          <HeroArt className="mx-auto h-32" />
        </div>
        <form
          className="p-6"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setFailed(false);
            const ok = await unlock(pass, setProgress);
            setBusy(false);
            setProgress(0);
            if (!ok) setFailed(true);
          }}
        >
          <h1 className="flex items-center gap-2 text-2xl font-semibold">
            <Lock className="size-5 text-primary" aria-hidden="true" /> {t('lock.title')}
          </h1>
          <p className="mt-2 text-muted">{t('lock.body')}</p>
          <label htmlFor="pass" className="label mt-5">
            Passphrase
          </label>
          <input id="pass" type="password" className="field" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} autoFocus aria-invalid={failed || undefined} aria-describedby={failed ? 'pass-err' : undefined} />
          {failed && (
            <p id="pass-err" className="mt-2 text-sm font-medium text-concern" role="alert">
              {t('lock.wrong')}
            </p>
          )}
          <button type="submit" className="btn btn-primary mt-5 w-full" disabled={busy || !pass}>
            {busy ? `Unlocking… ${Math.round(progress * 100)}%` : t('lock.unlock')}
          </button>
          <p className="hint mt-4">There is no recovery. If the passphrase is lost, restore from an export or delete the data in your browser settings.</p>
        </form>
      </div>
    </main>
  );
}
