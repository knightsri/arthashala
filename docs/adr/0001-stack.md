# ADR 0001: Application stack

- Status: Accepted
- Date: 2026-12-11

## Context

Arthashala is a static, installable web app that must work offline, make no network requests, keep all data in the browser, and build reproducibly. It needs a statically typed language, minimal runtime dependencies, exact money math, and must run on current Chrome, Edge, Firefox and Safari, desktop and mobile. Contributors include people who write lessons and rule data rather than code, so the toolchain should be common and easy to run in Docker.

## Decision

| Concern | Choice |
|---|---|
| Language | TypeScript, `strict` mode |
| Build tool and dev server | Vite |
| UI | React 19 |
| Styling | Tailwind CSS v4 with theme tokens from `themes/` |
| Monorepo | pnpm workspaces (`apps/*`, `packages/*`, `calculators`), exact versions, frozen lockfile |
| Money math | `decimal.js` behind the engine's own money type; no floating-point arithmetic on currency |
| Runtime validation | valibot (small, tree-shakable); also emits the rule pack JSON Schema |
| Routing | wouter with hash-based routing, so any static host and any base path works without server rewrites |
| State | zustand for UI state |
| Persistence | IndexedDB through a single storage module |
| Crypto | WebCrypto AES-GCM; scrypt from a small audited hashing library |
| PDF | pdf-lib, loaded on demand |
| Tests | Vitest (unit, golden, content, packs), Playwright with axe for end-to-end and accessibility |
| Lint and format | ESLint (flat config, typescript-eslint) and Prettier |

Lessons are Markdown compiled at build time by a Vite plugin, so no Markdown parser ships to the browser.

## Why not Next.js or another server framework

The product has no server by design. Next.js and similar frameworks are built around server rendering, server actions and route handlers; their static export mode works but brings features we must disable and more output to audit. Vite produces a plain static bundle that any host (GitHub Pages, nginx, a file server) can serve, is simple to make reproducible, and keeps the privacy audit surface small.

## Consequences

- One static output directory, served identically by GitHub Pages and the Docker image.
- Hash routing means URLs look like `/#/calculators/...`; acceptable for an offline app and required for header-less hosts.
- React and the chosen libraries count against the size budget (ADR 0002).
- Changing any of these choices needs a new ADR.
