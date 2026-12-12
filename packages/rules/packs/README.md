# Rule packs

Every law-derived or convention-derived number Arthashala uses lives here. Code and lessons refer to rule keys from [`../registry.json`](../registry.json); the resolver returns the user's override if set, otherwise the pack value. The full format is described in [docs/guides/rule-packs.md](../../../docs/guides/rule-packs.md).

**License:** the data in this folder is dedicated to the public domain under [CC0 1.0](../../../LICENSES/CC0-1.0.txt). Reuse it freely. The code around it in `packages/rules` is Apache-2.0.

## Layout

```
packs/
  us-federal/
    2026.json            federal values for tax year 2026
    2026.missing.md      gaps, partial and derived values for 2026
    2027.json
    2027.missing.md
  benchmarks/
    default.json         planning conventions (not law), user-adjustable
    README.md
  us-states/<xx>/<year>.json   contributed state packs (none yet; disabled until reviewed)
  LICENSE
```

Each pack has an envelope (`id`, `jurisdiction`, `kind`, `tax_year`, `version`, `verified_on`, `sources`) and a list of rule values. Each value has `key`, `value`, `unit`, `status`, `effective_from`, `effective_to`, `source` (`ref` and `section`), `verified_by` and `verified_on`. CI validates every pack against the schema in `../schema/` (`pnpm validate:packs`) and fails on any missing source or verification field.

## Coverage in 0.1.0

`us-federal/2026` and `us-federal/2027` cover the key families the Phase 1 modules use: `tax.income`, `tax.capital_gains`, `tax.credits`, `tax.charitable`, `tax.estimated`, `tax.kiddie`, `payroll`, `retirement` (deferral, catch-up and IRA limits, IRA and Roth phase-outs, RMD start age and Uniform Lifetime Table) and `social_security` (COLA, full retirement age table, earnings test, quarter of coverage). `benchmarks/default.json` holds conventions such as emergency fund months and budget splits.

Values that are partial, derived from a statute rather than printed in agency guidance, or left out for some filing statuses are listed in each year's `*.missing.md`. Read those first when reviewing:

- [us-federal/2026.missing.md](us-federal/2026.missing.md)
- [us-federal/2027.missing.md](us-federal/2027.missing.md)

## Deferred rule families (not yet in packs)

These are known gaps. Until they become keys, lessons describe them in words and calculators do not compute with them.

| Family or rule | Current handling |
|---|---|
| Early-withdrawal age for retirement accounts (age 59½) | Stated as text in J2 lessons; not a rule key |
| Roth IRA five-year rule | Stated as text in J2 lessons; not a rule key |
| Catch-up eligibility age (50) | Stated as text; the catch-up **amounts** are pack keys (`retirement.401k.catch_up_50`, `retirement.ira.catch_up_50`) |
| Super catch-up eligibility ages (60 to 63) | Stated as text; the amount is a pack key (`retirement.401k.catch_up_60_63`) |
| Social Security full retirement age | The table is in the packs (`social_security.full_retirement_age`, built from the Social Security Act formula; the January 1 birthday convention is not encoded). Claiming-age calculators and lessons are a later phase |
| Other Social Security parameters (bend points, benefit taxation thresholds, wage-indexing series) | Not in packs; later phase |
| Medicare (premiums, IRMAA tiers) | Not in packs; later phase |
| State income tax packs | None yet. H1 uses a generic, user-entered state rate |
| RMD start age for birth years with conflicting or split rules | See the year's `*.missing.md` |
| Statuses omitted for specific keys (for example `qss` IRA phase-out end points, `mfs` for deductions that require a joint return) | See the year's `*.missing.md` |

## Proposing a value

1. Find the value in a **primary source**: IRS revenue procedures, notices or news releases; the U.S. Code or public law; Treasury regulations (eCFR); SSA; CMS; HHS. Articles and blogs can help you find a value but are never the citation.
2. Open a **Rule value** issue (template `rule_value`) with the key, the pack and year, the value, the source URL and the section or page. Or open a pull request following [CONTRIBUTING.md](../../../CONTRIBUTING.md#add-or-fix-a-rule-pack-value).
3. A maintainer checks the source. Pack changes need two approvals.

Never fill a value from memory or carry one over from an earlier year. If no primary source exists yet, the value stays out and the app shows it as unavailable.
