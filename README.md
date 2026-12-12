# Arthashala - A school of Wealth

Arthashala teaches personal financial planning one topic at a time, then lets you run the same ideas on your own numbers with calculators that use current US federal rules. It is an installable web app (PWA) that runs entirely in your browser: no server, no account, no tracking. Every law-derived number comes from a versioned, source-cited rule pack, so lessons and calculators update together when the IRS or SSA publishes new figures. The code, lessons and rule data are open.

> **Education only, not advice.** Arthashala explains concepts and computes results from your inputs. It is not financial, tax, legal or investment advice, and it never recommends specific products, securities, funds, insurers or providers. Confirm important decisions with a qualified professional. *The disclaimer text is a placeholder pending attorney review.*

## Privacy promise

Privacy is enforced by the build and checked in CI, not just promised.

- **Zero network requests.** The app makes no requests beyond its own static files. A Content Security Policy with `connect-src 'none'` is set as a meta tag in every build and as an HTTP header by the Docker image.
- **No cookies, no accounts, no analytics, no third-party assets.** Fonts and icons are bundled.
- **Your data stays in your browser's IndexedDB.** Nothing is sent anywhere. "Delete everything" removes it all.
- **Optional encrypted export.** Backups are `.arthashala` files encrypted with your passphrase by default. Plain export needs an explicit acknowledgement.
- **Optional app lock** encrypts the stored data at rest with a passphrase that is never stored.
- **Verifiable.** Builds are reproducible; each release publishes the SHA-256 of its build, and the in-app "Verify this build" page shows the hash of what you are running.

Known limits: a fork can remove these protections, so only builds whose hash matches an official release carry the guarantee. Browser extensions you install can read page content; the app cannot prevent that.

## Features (0.1.0)

| Module | What you learn and compute |
|---|---|
| A1 Planning process and goals | The planning process, SMART goals, goal planner and priority matrix |
| A3 Time value of money | Future and present value, annuities, APR vs APY, inflation, NPV and IRR, rule of 72 |
| B1 Statements and ratios | Net worth and cash flow statements, ratio dashboard, snapshot tracker |
| B2 Budget and cash flow | Budget builder, emergency fund target, sinking funds, local bank CSV import |
| C2 Debt management | Amortization, payoff planner (avalanche, snowball), balance transfer, refinance break-even, consolidation |
| H1 Federal income tax | Federal estimator with a generic state rate, marginal rate explorer, standard vs itemized, capital gains, withholding check |
| J1 Retirement needs | Deterministic needs analysis, savings gap, withdrawal rate explorer |
| J2 Retirement accounts | Contribution limit checker, traditional vs Roth, RMD calculator |
| M1 Integrated plan | A local PDF plan report built from the results you choose |

Also included:

- **Household profile** with scenarios and snapshots. Labels like "Me" and "Spouse"; no real-world identifiers needed.
- **Teaching mode** with five fictional case households instructors can share by link (links carry only the case id).
- **Local PDF report** generated on the device.
- **Verify this build** page with the build hash, git tag and commit, rebuild instructions and the airplane-mode test.
- **App lock** with encryption at rest.
- **Show the math** on every calculator, listing each rule value used and its source.
- Works offline after the first load; light and dark Temple theme.

## Quick start (Docker)

Docker is the supported workflow; you need nothing else installed. Copy `.env.example` to `.env` to change ports or the base path.

| Task | Command |
|---|---|
| Start the dev server (http://localhost:5173) | `docker compose up --build dev` |
| Run all tests (type check, lint, unit, golden, content, packs) | `docker compose run --rm --build test` |
| Run browser tests (end-to-end, accessibility, network silence) | `docker compose run --rm --build e2e` |
| Build the release bundle into `apps/web/dist` | `docker compose run --rm --build build` |
| Verify the build is reproducible | `docker compose run --rm --build repro` |
| Serve the release build (http://localhost:8080) | `docker compose up --build preview` |

Notes:

- The build is stamped with `SOURCE_DATE_EPOCH`, `GIT_COMMIT` and `GIT_TAG` when they are set in your shell, for example `GIT_COMMIT=$(git rev-parse HEAD) docker compose run --rm --build build`.
- On Linux, set `HOST_UID` and `HOST_GID` if your user id is not 1000 so the files written to `apps/web/dist` are owned by you.
- The dev service keeps `node_modules` in named volumes. After a dependency change, run `docker compose down -v` and start again.

## Without Docker

Requires Node 24 and pnpm 11.1.2 (`corepack enable`).

```sh
pnpm install --frozen-lockfile
pnpm dev               # dev server
pnpm typecheck && pnpm lint && pnpm test
pnpm test:unit         # engine, rules, web
pnpm test:golden       # calculator golden tests
pnpm test:content      # lesson token lint, glossary, theme
pnpm validate:packs    # rule pack schema and citation checks
pnpm schema            # regenerate the rule pack JSON Schema
pnpm build             # static build in apps/web/dist
pnpm preview           # serve the build locally
pnpm exec playwright install chromium && pnpm test:e2e
pnpm repro             # build twice and compare hashes
pnpm run sbom && pnpm run licenses
```

## Repository layout

| Path | Contents |
|---|---|
| `apps/web` | The PWA: app shell, pages, storage, lesson renderer, calculator framework UI |
| `apps/ai-bridge` | Placeholder for a future, optional local AI tutor bridge (not built) |
| `packages/engine` | Calculation engine with exact decimal money math; no UI, storage or network |
| `packages/rules` | Rule pack schema, resolver, key registry and the packs in `packs/` |
| `calculators/<id>/` | One folder per calculator: logic, manifest and `golden.json` tests |
| `content/lessons/<track>/<module>/` | Lesson Markdown with rule tokens |
| `content/glossary`, `content/cases` | Shared glossary and fictional teaching cases |
| `themes/temple` | Theme tokens (light and dark) |
| `tests/` | Content tests and Playwright end-to-end tests |
| `scripts/` | Build finalizer, schema emitter, reproducibility check, SBOM, license check, release hashing |
| `docs/guides`, `docs/adr` | Contributor guides and architecture decision records |
| `docker/` | nginx configuration for the serve image |

## Architecture

```mermaid
flowchart TB
    subgraph Browser["Your browser (CSP: connect-src 'none')"]
        UI["App shell<br/>React, hash routing"]
        Lessons["Lesson renderer<br/>{{rule.key}} tokens, glossary, quizzes"]
        Calcs["Calculators<br/>manifests + golden-tested logic"]
        Engine["Engine<br/>decimal money math"]
        Resolver["Rule resolver<br/>user override, then pack"]
        Packs[("Rule packs<br/>us-federal 2026, 2027<br/>benchmarks")]
        Store[("IndexedDB<br/>optional app lock<br/>AES-256-GCM")]
        Report["PDF report<br/>generated locally"]
        SW["Service worker<br/>same-origin cache only"]
    end
    File["Encrypted .arthashala<br/>export file"]

    UI --> Lessons
    UI --> Calcs
    Lessons --> Resolver
    Calcs --> Engine
    Calcs --> Resolver
    Resolver --> Packs
    UI --> Store
    UI --> Report
    Store <--> File
    SW -. caches .-> UI
```

## Rule packs

Every number that comes from law, regulation or an agency announcement (brackets, limits, thresholds, rates) lives in a rule pack under `packages/rules/packs/`, with a primary-source citation and a verification date on each value. Code and lessons refer to rule keys such as `retirement.ira.contribution_limit`; the resolver returns the user's override if one is set, otherwise the pack value. A missing value is shown as unavailable, never guessed. Planning conventions such as emergency fund months are kept separately in a `benchmarks` pack and labelled as conventions.

See [docs/guides/rule-packs.md](docs/guides/rule-packs.md) for the format and [packages/rules/packs/README.md](packages/rules/packs/README.md) for coverage and known gaps. To report a missing or wrong value, open a "Rule value" issue with the primary source URL.

## Verifying a release

Each GitHub release attaches `arthashala-<tag>.tar.gz`, `SHA256SUMS` and an SBOM (`sbom.cdx.json`), and the release notes list the hash.

1. Download the release archive and `SHA256SUMS`, then check the archive: `sha256sum -c SHA256SUMS`.
2. Rebuild from source and compare:
   ```sh
   git clone <repository-url> arthashala && cd arthashala
   git checkout <tag>
   GIT_TAG=<tag> GIT_COMMIT=$(git rev-parse HEAD) SOURCE_DATE_EPOCH=$(git log -1 --format=%ct) \
     docker compose run --rm --build build
   ```
   Then package and hash the output with `GIT_TAG=<tag> node scripts/hash-dist.mjs` (or `pnpm repro` inside the `repro` service) and compare `release/SHA256SUMS` with the published file. The build hash on the app's "Verify this build" page must also match the release notes.
3. Airplane-mode test: load the app once, turn off networking, reload, and use it. Everything still works because nothing needs the network.

## Licensing

| Part | License |
|---|---|
| Code (apps, engine, calculators, rules code, tooling) | [Apache-2.0](LICENSE) |
| Lessons, glossary and teaching cases in `content/` | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Rule pack data in `packages/rules/packs/` | [CC0 1.0](LICENSES/CC0-1.0.txt) |
| Name and logo | Reserved; see [TRADEMARKS.md](TRADEMARKS.md) |

Contributions are accepted under the Developer Certificate of Origin (`git commit -s`). See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), [SECURITY.md](SECURITY.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Disclaimer

Arthashala is an educational tool. It is not financial, tax, legal or investment advice. Results depend on your inputs, the assumptions you choose and the rule values in the active pack, which may contain errors or be out of date; each value links to its source so you can check it. The project does not recommend specific securities, funds, insurers or providers and has no affiliate relationships. Confirm important decisions with a qualified professional.

*This disclaimer is a placeholder pending review by an attorney.*
