# AGENTS.md

Read this before changing anything. It applies to every contributor, human or automated. If a request conflicts with these rules, stop and ask in the issue or pull request instead of working around them.

## Architecture invariants (changes that break these are rejected)

1. **No network.** The app makes no request beyond its own static files. Do not add `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `navigator.sendBeacon`, remote images, fonts, scripts or styles, analytics, error reporting, or anything that phones home. The CSP (`connect-src 'none'`) and the network-silence end-to-end test enforce this. Never loosen the CSP to make something work.
2. **One storage module.** Only the storage module in `apps/web` persists data, and only to IndexedDB. No cookies, `localStorage` or `sessionStorage` elsewhere; the lint rule fails the build.
3. **Rules are data.** Never write a law-derived number (bracket, limit, threshold, phase-out, rate set by statute or agency) in code, tests' expected logic, or lessons. Add or use a key in `packages/rules/registry.json` and read it through the resolver.
4. **Never estimate law values from memory.** Every pack value cites a primary source (IRS, Treasury/eCFR, U.S. Code or public law, SSA, CMS, HHS and similar). If you cannot find a primary source, leave the value out, record it in the pack's `*.missing.md` file, and make the calculator show "value unavailable". Do not carry a value over from an earlier year.
5. **Every calculator has golden tests** in `calculators/<id>/golden.json` with a `source` explaining where the expected answers come from (official worked examples where they exist, otherwise an independent hand calculation).
6. **Every lesson uses rule tokens** such as `{{retirement.ira.contribution_limit}}` or `{{tax.income.standard_deduction|mfj}}` for law-derived numbers. Conventions use `benchmarks.*` tokens and are called conventions in the text.
7. **Money math uses the engine's decimal type**, never floating-point arithmetic on currency.
8. **Education, not advice.** No recommendations of products, securities, funds, insurers or providers in lessons, calculators, case files or prompts. No affiliate links.
9. **Original content only.** Do not copy text, examples, problems or tables from textbooks or courses.
10. **Code comments describe the code.** They never name the tools or assistants used to write it.
11. **Significant design choices get an ADR** in `docs/adr/` (next number, short, with context, decision and consequences).

## Commands

All work runs through Docker; the pnpm forms are equivalent inside the container.

| Task | Docker | pnpm |
|---|---|---|
| Dev server | `docker compose up --build dev` | `pnpm dev` |
| Type check, lint, all tests | `docker compose run --rm --build test` | `pnpm typecheck && pnpm lint && pnpm test` |
| Calculator golden tests | | `pnpm test:golden` |
| Lesson and content checks | | `pnpm test:content` |
| Rule pack validation | | `pnpm validate:packs` |
| Regenerate pack JSON Schema (commit the result) | | `pnpm schema` |
| Browser tests incl. accessibility and network silence | `docker compose run --rm --build e2e` | `pnpm build && pnpm test:e2e` |
| Release build | `docker compose run --rm --build build` | `pnpm build` |
| Reproducibility check | `docker compose run --rm --build repro` | `pnpm repro` |
| SBOM and license check | | `pnpm run sbom && pnpm run licenses` |

Before opening a pull request, the `test` and `e2e` services must pass.

## Where things live

| Path | What |
|---|---|
| `apps/web/src` | App shell, pages, storage module, lesson renderer, calculator UI |
| `apps/web/plugins` | Vite plugins that compile lessons and content at build time |
| `packages/engine` | Decimal money math and finance primitives; no UI, storage or network |
| `packages/rules/registry.json` | Every rule key the app may read, with type and unit |
| `packages/rules/packs/` | Rule packs (CC0): `us-federal/<year>.json`, `benchmarks/`, `us-states/` |
| `packages/rules/packs/**/*.missing.md` | Known gaps and derived values per pack |
| `packages/rules/src` | Pack schema, resolver, formatting |
| `calculators/<id>/` | `index.ts` (manifest + compute) and `golden.json` |
| `calculators/index.ts` | Calculator registry |
| `content/lessons/<track>/<module>/` | Lesson Markdown (CC BY-SA) |
| `content/glossary`, `content/cases` | Glossary and fictional teaching households |
| `content/lint-terms.json` | Terms the token lint watches for |
| `themes/temple` | Theme tokens |
| `tests/content`, `tests/e2e` | Content tests and Playwright tests |
| `scripts/` | Build finalizer, schema emitter, repro check, SBOM, license check, release hashing |
| `docs/guides` | How to write lessons, calculators and rule packs |
| `docs/adr` | Architecture decision records |

## Checklists

**New calculator:** folder `calculators/<track.module.name>/`, manifest with input ids, units and lesson links, compute through the engine, rule values only through the resolver, `golden.json` with a cited `source`, registered in `calculators/index.ts`, listed in `docs/guides/calculator-catalog.md`, show-the-math lists every rule value used.

**New or edited lesson:** follow `docs/guides/lessons.md`; front matter complete; tokens for every law-derived number; glossary terms added; quiz included; `pnpm test:content` passes.

**Rule value:** key exists in the registry (add it there first if new), value with `unit`, `status`, `effective_from`/`effective_to`, `source` (`ref` + `section`), `verified_by`, `verified_on`; source added to the pack's `sources`; gaps recorded in `*.missing.md`; `pnpm validate:packs` passes. Rule pack and engine changes need two maintainer approvals.
