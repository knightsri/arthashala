# ADR 0002: Size budget

- Status: Accepted
- Date: 2026-12-11

## Context

Arthashala is installed and used offline, often on phones and slow connections. The first load should be fast, and every byte shipped is code that must be audited for privacy. The app has many lessons and calculators, but a visitor uses only a few per session.

## Decision

- **Initial JavaScript budget: about 250 KB gzip** for the app shell (framework, router, state, storage, theme, navigation, lesson and calculator frameworks). Measured as the sum of gzip sizes of the JavaScript the entry HTML loads before any route-specific chunk.
- **Lessons load on demand.** Each lesson module is compiled at build time and code-split; opening a lesson fetches only its chunk from the same origin.
- **Calculators load on demand.** Each calculator's logic and UI is its own chunk, loaded when opened or when a lesson embeds it.
- **pdf-lib is lazy.** The PDF library loads only when the user generates a report.
- **Crypto for app lock and encrypted export loads when first needed.**
- Fonts are self-hosted variable WOFF2 files and are tracked separately from the JavaScript budget; CSS is kept small through Tailwind's build-time extraction.
- The service worker precaches the shell and, after install, all lesson and calculator chunks so the app works fully offline; precaching happens after first render and does not count toward the initial budget.

## Enforcement

The build finalize step reports the initial JavaScript size, and CI fails when it exceeds the budget. Raising the budget needs an ADR update with the reason.

## Consequences

- Heavy libraries need a strong reason and usually a lazy boundary.
- Route-level code splitting must be kept intact when adding pages.
- Offline completeness depends on the service worker precache list, which must include every lazy chunk.
