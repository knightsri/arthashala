import type { ReactElement } from 'react';

export type Motif = 'circle' | 'spiral' | 'square' | 'triangle' | 'petal';

const FILLS = ['var(--c-peach)', 'var(--c-lavender)', 'var(--c-ochre)', 'var(--c-sage)', 'var(--c-rose)', 'var(--c-sky)', 'var(--c-salmon)'];

/** Decorative abstract geometry. Always hidden from assistive technology. */
export function Motif({ kind, seed = 0, className = '' }: { kind: Motif; seed?: number; className?: string }): ReactElement {
  const a = FILLS[seed % FILLS.length]!;
  const b = FILLS[(seed + 2) % FILLS.length]!;
  const c = FILLS[(seed + 4) % FILLS.length]!;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      {kind === 'circle' && (
        <>
          <circle cx="60" cy="60" r="48" fill={a} />
          <path d="M60 12a48 48 0 0 1 0 96z" fill={b} />
          <circle cx="60" cy="60" r="16" fill={c} />
        </>
      )}
      {kind === 'spiral' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="18" fill={a} />
          <path d="M60 60m-6 0a6 6 0 1 1 12 0a12 12 0 1 1 -24 0a18 18 0 1 1 36 0a24 24 0 1 1 -48 0a30 30 0 1 1 60 0" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" />
        </>
      )}
      {kind === 'square' && (
        <>
          <rect x="14" y="14" width="56" height="56" rx="6" fill={a} />
          <rect x="50" y="50" width="56" height="56" rx="6" fill={b} />
          <rect x="50" y="50" width="20" height="20" fill={c} />
        </>
      )}
      {kind === 'triangle' && (
        <>
          <path d="M60 12 110 104H10z" fill={a} />
          <circle cx="60" cy="74" r="22" fill={b} />
          <path d="M60 52v44" stroke={c} strokeWidth="8" />
        </>
      )}
      {kind === 'petal' && (
        <>
          <ellipse cx="60" cy="38" rx="20" ry="30" fill={a} />
          <ellipse cx="60" cy="82" rx="20" ry="30" fill={b} />
          <ellipse cx="38" cy="60" rx="30" ry="20" fill={c} opacity=".85" />
          <ellipse cx="82" cy="60" rx="30" ry="20" fill={a} opacity=".85" />
          <circle cx="60" cy="60" r="10" fill="var(--c-surface)" />
        </>
      )}
    </svg>
  );
}

/** Large hero composition for the home and section headers. */
export function HeroArt({ className = '' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden="true" focusable="false">
      <circle cx="250" cy="150" r="120" fill="var(--c-peach)" />
      <path d="M250 30a120 120 0 0 1 0 240z" fill="var(--c-lavender)" />
      <circle cx="250" cy="150" r="46" fill="var(--c-ochre)" />
      <path d="M250 104a46 46 0 0 1 0 92z" fill="var(--c-salmon)" />
      <rect x="40" y="170" width="110" height="110" rx="14" fill="var(--c-sage)" className="geo-float" />
      <path d="M95 60 150 160H40z" fill="var(--c-rose)" />
      <path d="M250 150m-8 0a8 8 0 1 1 16 0a16 16 0 1 1 -32 0a24 24 0 1 1 48 0" fill="none" stroke="var(--c-primary)" strokeWidth="5" strokeLinecap="round" />
      <rect x="300" y="240" width="70" height="40" rx="20" fill="var(--c-sky)" />
      <path d="M24 300h352" stroke="var(--c-primary)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true" focusable="false">
      <rect width="512" height="512" rx="112" fill="var(--c-primary-soft)" />
      <circle cx="256" cy="232" r="150" fill="var(--c-peach)" />
      <path d="M256 82a150 150 0 0 1 0 300z" fill="var(--c-lavender)" />
      <path d="M96 382h320v40H96z" fill="var(--c-primary)" />
      <path d="M146 382V262h40v120zm90 0V262h40v120zm90 0V262h40v120z" fill="var(--c-primary)" />
      <path d="M120 262 256 176l136 86z" fill="var(--c-ochre)" />
    </svg>
  );
}
