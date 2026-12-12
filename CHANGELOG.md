# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/). Each release's build hash is published in its GitHub release notes and `SHA256SUMS`.

## [Unreleased]

## [0.1.0] - 2026-12-11

First public release. Education only, not advice; disclaimer text pending attorney review.

### Added

- Installable offline web app with zero network requests: CSP `connect-src 'none'` as a meta tag and, in the Docker image, an HTTP header; same-origin service worker cache.
- Local storage in IndexedDB with persistent-storage request, schema migrations, "delete everything", and an optional app lock (scrypt + AES-256-GCM).
- Encrypted-by-default `.arthashala` export and import with merge or replace, plus CSV export of tables.
- Calculation engine with exact decimal money math.
- Rule packs with key-level primary-source citations: `us-federal/2026`, `us-federal/2027` and a `benchmarks` pack of planning conventions; resolver with user overrides and a stale-rules banner.
- Phase 1 modules with lessons, quizzes, glossary terms and golden-tested calculators: A1 planning process and goals, A3 time value of money, B1 statements and ratios, B2 budgeting, emergency fund and bank CSV import, C2 debt management, H1 federal income tax (with a generic state rate), J1 retirement needs, J2 retirement accounts and RMDs, M1 integrated plan report.
- Household profile with scenarios and snapshots.
- Teaching mode with five fictional case households.
- Local PDF plan report.
- "Verify this build" page with build hash, git tag and commit, and rebuild instructions.
- Temple theme, light and dark.
- Docker workflow for dev, test, end-to-end, build, reproducibility check and serving.
- CI: lint, type check, unit, golden, content and pack tests, schema drift check, end-to-end with accessibility and network-silence tests, canary build that must fail the network test, reproducible build, SBOM and license check.
- Licensing: Apache-2.0 code, CC BY-SA 4.0 content, CC0 rule data; reserved name and logo.

[Unreleased]: ../../compare/v0.1.0...HEAD
[0.1.0]: ../../releases/tag/v0.1.0
