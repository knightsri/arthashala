# Rule packs

Rule packs hold every law-derived or convention-derived number Arthashala uses. Code and lessons never contain these numbers; they ask for a **rule key** and the resolver returns the effective value (user override first, then state pack, then federal pack for the year, then the latest available year with a stale warning).

All keys the app may read are listed in [`packages/rules/registry.json`](../../packages/rules/registry.json). A pack may omit keys; the app shows "value unavailable" anywhere a missing key is needed and never guesses.

## File layout

```
packages/rules/packs/
  us-federal/2026.json
  us-federal/2027.json
  benchmarks/default.json
  us-states/<xx>/<year>.json   (contributed state packs, disabled until reviewed)
```

## Pack envelope

```json
{
  "id": "us-federal/2027",
  "jurisdiction": "us-federal",
  "kind": "federal",
  "tax_year": 2027,
  "version": "1.0.0",
  "currency": "USD",
  "locale": "en-US",
  "verified_on": "2026-12-11",
  "sources": {
    "rp-2026-35": {
      "title": "Revenue Procedure 2026-35",
      "issuer": "Internal Revenue Service",
      "url": "https://www.irs.gov/...",
      "published": "2026-10-xx"
    }
  },
  "rules": [ RuleValue, ... ]
}
```

`kind` is `federal`, `state` or `benchmarks`. Benchmark packs use `tax_year: null`.

## Rule value record

| Field | Required | Notes |
|---|---|---|
| `key` | yes | Must exist in the registry. |
| `value` | yes | Shape depends on the registry `type` (below). |
| `unit` | yes | `USD`, `percent`, `years`, `months`, `ratio`, `count`. |
| `applies_to` | no | Free text such as "age 50+" when not encoded in the value. |
| `effective_from`, `effective_to` | yes | ISO dates. Usually the tax year's Jan 1 and Dec 31. |
| `status` | yes | `official`, `projected`, `statutory_fixed`, `sunsetting`. (`user_override` is applied at runtime only.) |
| `sunset` | when `sunsetting` | ISO date after which the provision ends. |
| `source` | yes | `{ "ref": "<sources id>", "section": "Sec. 4.01, Table 1" }` |
| `verified_by`, `verified_on` | yes | Contributor handle and ISO date. |
| `notes` | no | Plain-English caveats. |

Values the law fixes in dollars without inflation indexing are `statutory_fixed` (or `sunsetting` if they also end) so lessons can explain they shrink in real terms.

Percent values are **percentage points**: `6.2` means 6.2%.

## Value shapes by type

| Type | Shape |
|---|---|
| `money`, `percent`, `number` | `16600` |
| `money_by_status`, `percent_by_status` | `{ "single": 0, "mfj": 0, "mfs": 0, "hoh": 0, "qss": 0 }` |
| `range_by_status` | `{ "single": { "start": 0, "end": 0 }, ... }` (omit statuses that do not apply) |
| `brackets_by_status` | `{ "single": [ { "from": 0, "rate": 10 }, { "from": 12400, "rate": 12 } ], ... }` |
| `table` | Array of row objects using the registry `columns`. Use `null` for an open end (for example `born_to: null`). |

## Sources

Every value cites a primary source (IRS revenue procedures, notices and news releases, the Internal Revenue Code or public law, Treasury regulations on eCFR, SSA, CMS, HHS, FDIC, studentaid.gov). News articles and blogs may help locate a value but are never the citation. Benchmark packs cite the convention with `"kind": "convention"` in the source and explain it in `notes`.

## Review

Pack changes need two maintainer approvals. The reviewer opens each cited source and checks every changed value. CI validates every pack against the schema and fails on a missing source or verification field.
