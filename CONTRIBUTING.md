# Contributing to Arthashala

Thanks for helping. Lessons, calculators, rule values, bug fixes, accessibility fixes and reviews are all welcome. Read [AGENTS.md](AGENTS.md) first: it lists the rules every change must follow (no network, rules as data, cited sources, golden tests, no product recommendations).

## Setup

You only need Docker.

```sh
docker compose up --build dev              # http://localhost:5173
docker compose run --rm --build test       # must pass before a PR
docker compose run --rm --build e2e        # browser, accessibility and network-silence tests
```

Without Docker: Node 24, `corepack enable`, `pnpm install --frozen-lockfile`, then the same `pnpm` scripts listed in the README.

## Sign your commits (DCO)

We use the [Developer Certificate of Origin](https://developercertificate.org/) instead of a CLA. Sign off every commit:

```sh
git commit -s -m "feat(calculators): add sinking fund planner"
```

This adds `Signed-off-by: Your Name <you@example.com>`, certifying you have the right to submit the work under the project's licenses. Pull requests with unsigned commits cannot be merged. To fix the last commit: `git commit --amend -s`. For several: `git rebase --signoff main`.

By contributing you agree that code is licensed under Apache-2.0, content in `content/` under CC BY-SA 4.0, and rule pack data under CC0 1.0.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `build:`, `ci:`, `content:` (lessons), `rules:` (pack values). Use a scope where it helps, for example `rules(us-federal/2027): add IRA catch-up`. Keep commits focused.

## Pull requests

- Branch from `main` (`feature/...` or `fix/...`).
- Fill in the PR template checklist.
- CI must be green: lint, type check, unit, golden, content, pack validation, schema, end-to-end, accessibility, network silence, reproducible build, license check.
- Rule pack and engine changes need two maintainer approvals; other changes need one.
- Record significant design decisions as an ADR in `docs/adr/`.

## Add a calculator

1. Pick an id `track.module.name` (see `docs/guides/calculator-catalog.md`).
2. Create `calculators/<id>/index.ts` exporting `calculator` with a manifest (title, summary, module, linked lesson ids, inputs with ids, types and defaults) and a `compute` function. Use the engine for money math and the resolver (`ctx.rules`) for every rule value.
3. Create `calculators/<id>/golden.json`:
   ```json
   { "source": "Where the expected answers come from.",
     "cases": [ { "name": "Describes the case", "year": 2026, "inputs": { }, "expect": { "output_id": "123.45" } } ] }
   ```
   Use official worked examples when they exist (IRS publications, form instructions); otherwise an independent hand calculation, explained in `source`. Include edge cases and at least one case per rule year the calculator supports.
4. Register it in `calculators/index.ts` and add a row to `docs/guides/calculator-catalog.md`.
5. Run `pnpm test:golden`.

## Add or edit a lesson

1. Follow [docs/guides/lessons.md](docs/guides/lessons.md) for file location, front matter and section order.
2. Write original text at a grade 8 to 10 reading level. No copied material.
3. Use `{{rule.key}}` tokens for every law-derived number and `benchmarks.*` tokens for conventions. Illustrative household numbers are plain text.
4. Add new glossary terms to `content/glossary/glossary.json` and a quiz in front matter.
5. Run `pnpm test:content`. The token lint flags dollar figures next to rule terms without a token.

## Add or fix a rule pack value

1. Find the value in a **primary source** (IRS revenue procedure, notice or news release; U.S. Code or public law; Treasury regulations; SSA; CMS; HHS). News articles and blogs are not citations. Never fill a value from memory.
2. If the key is new, add it to `packages/rules/registry.json` with type, unit and family.
3. Add the value to `packages/rules/packs/us-federal/<year>.json` with `unit`, `status`, `effective_from`, `effective_to`, `source` (`ref` and `section`), `verified_by` and `verified_on`. Add the source to the pack's `sources` map.
4. If you derived the value or left a status out, say so in `<year>.missing.md`.
5. Run `pnpm validate:packs` and `pnpm test:golden`.

Not sure? Open a **Rule value** issue with the key and the source URL and a maintainer will help. Pack format details: [docs/guides/rule-packs.md](docs/guides/rule-packs.md).

## Reporting bugs and security issues

Use the issue templates for bugs and lesson feedback. Report security problems privately as described in [SECURITY.md](SECURITY.md).

## Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
