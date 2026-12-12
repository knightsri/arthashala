import { X } from 'lucide-react';
import type { ReactElement } from 'react';
import { useToasts } from '../lib/toast.ts';

export function Toaster(): ReactElement {
  const { toasts, dismiss } = useToasts();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-4 lg:bottom-6" aria-live="polite" role="status">
      {toasts.map((t) => (
        <div key={t.id} className={`tone-${t.tone} pointer-events-auto flex items-center gap-3 rounded-full border border-border px-4 py-2 text-sm font-semibold shadow-lg`}>
          {t.text}
          <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss" className="rounded-full p-0.5 hover:bg-black/10">
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
