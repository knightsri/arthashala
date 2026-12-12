## What and why

<!-- What does this change and why? Link related issues: "Closes #123". -->

## Type

- [ ] Bug fix
- [ ] Feature or calculator
- [ ] Lesson, glossary or case content
- [ ] Rule pack value (needs two maintainer approvals)
- [ ] Engine change (needs two maintainer approvals)
- [ ] Build, CI, Docker or docs

## How it was tested

<!-- Commands run, browsers checked, golden cases added. -->

## Checklist

- [ ] Every commit is signed off (`git commit -s`) and uses a conventional commit message.
- [ ] `docker compose run --rm --build test` passes.
- [ ] `docker compose run --rm --build e2e` passes (end-to-end, accessibility, network silence).
- [ ] No new network request, third-party asset, cookie, `localStorage` use or analytics.
- [ ] No law-derived number in code or lessons; rule keys and `{{rule.key}}` tokens are used instead.
- [ ] New or changed rule values cite a primary source, and gaps are listed in the pack's `*.missing.md`.
- [ ] New or changed calculators have golden tests with a cited `source`.
- [ ] No product, security, fund, insurer or provider recommendations; content is original.
- [ ] Accessibility checked (keyboard, labels, contrast).
- [ ] Significant design decisions are recorded as an ADR in `docs/adr/`.
- [ ] CHANGELOG.md updated under "Unreleased" if user-visible.
