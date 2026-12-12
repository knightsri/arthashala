# ADR 0004: Rule packs

- Status: Accepted
- Date: 2026-12-11

## Context

Tax brackets, contribution limits, phase-outs and benefit parameters change every year, and some provisions sunset. If these numbers live in code or lesson text, they go stale silently, cannot be reviewed against sources, and cannot be reused by others. Users also need to test "what if" values and see exactly which numbers a result used.

## Decision

- **Rules are data.** Every law-derived number lives in a versioned JSON rule pack for one jurisdiction and one tax year (`packages/rules/packs/us-federal/<year>.json`). Planning conventions (emergency fund months, budget splits, replacement ratios) live in a separate `benchmarks` pack and are always labelled as conventions.
- **A registry defines the keys.** `packages/rules/registry.json` lists every key the app may read with its type, unit and family. Packs may omit keys; code must handle a missing value by showing it as unavailable, never by guessing.
- **Every value is cited.** Each value carries a primary-source reference (`ref` into the pack's `sources`, plus section), a status (`official`, `projected`, `statutory_fixed`, `sunsetting`), effective dates, `verified_by` and `verified_on`. Gaps and derived values are listed in a `<year>.missing.md` file next to the pack.
- **One resolver.** Calculators and lessons ask the resolver for a key. It returns the user's override if set, otherwise the pack value for the selected year; if the year has no pack, it falls back to the latest year and the app shows a stale-rules banner. Each lookup is recorded so "show the math" and the PDF report can list every value used with its source.
- **Lessons use tokens.** `{{retirement.ira.contribution_limit}}` and similar tokens are filled from the active pack. A content lint fails CI when a dollar figure appears next to a known rule term without a token.
- **Schema in CI.** Packs are validated against a schema generated from the valibot definitions (`pnpm schema`, committed). A missing source or verification field fails the build. CI also fails if the committed schema is out of date.
- **CC0 data.** Pack data is dedicated to the public domain so other tools can reuse it freely.
- **Two approvals.** Pack changes need two maintainer reviews; the reviewer opens each cited source.

## Consequences

- Updating the app for a new tax year is a data change: add `<year>.json`, cite sources, run validation and golden tests.
- Values that cannot be confirmed from a primary source stay out of the pack, which can leave some calculator outputs unavailable until a source is published.
- Some statutory ages and rules that are not yet modelled as keys appear as plain text in lessons; they are tracked in the packs README for later migration.
- State taxes use a generic user-entered rate until reviewed state packs exist.
