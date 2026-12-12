# Writing lessons

Lessons live in `content/lessons/<track>/<module>/<order>-<slug>.md` (for example `content/lessons/a/a3/01-future-and-present-value.md`). Translations go in a locale subfolder later (`content/lessons/a/a3/es/...`).

## Front matter

```yaml
---
id: a3-future-and-present-value      # <module>-<slug>, stable, used in URLs
title: Future value and present value
track: A
module: A3
order: 1
reading_time: 7                       # minutes
level: basic                          # basic | intermediate
objectives:
  - Explain why a dollar today is worth more than a dollar later
  - Compute future value and present value of a single sum
calculators: [tvm.core.solver]
glossary: [future-value, present-value, compounding]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Question text?
    choices: [First, Second, Third, Fourth]
    answer: 1                         # zero-based index
    explain: Why the answer is right, in one or two sentences.
sources:
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
---
```

## Body sections (in this order)

1. `## Why it matters` — two or three sentences tying the topic to real life.
2. `## Core concepts` — short `###` subsections, one idea each.
3. `## Key formulas` — each formula in plain words first, then as a formula in a fenced block with language `formula`, for example:
   ````
   ```formula
   FV = PV × (1 + r)^n
   ```
   ````
4. `## Worked example` — uses a fictional household and live rule tokens.
5. `## Common mistakes` — three to five bullets.
6. `## Try it` — one or more calculator links (see below).

The quiz and "Go deeper" sources come from front matter; do not repeat them in the body.

## Rule tokens (mandatory for law-derived numbers)

Never type a number that comes from law, regulation or an agency announcement (limits, brackets, deductions, thresholds, rates set by statute). Use a token; the renderer fills it from the active rule pack and formats it.

| Token | Renders |
|---|---|
| `{{tax_year}}` | Active tax year, e.g. 2027 |
| `{{retirement.ira.contribution_limit}}` | A single value, formatted by unit ($7,500 or 6.2%) |
| `{{tax.income.standard_deduction\|mfj}}` | One filing status from a by-status value |
| `{{tax.income.salt_cap.phaseout_threshold\|single}}` | Same |
| `{{retirement.roth_ira.income_phaseout\|single.start}}` | Start or end of a range |
| `{{table:tax.income.brackets\|single}}` | A full bracket table, as a block on its own line |
| `{{table:retirement.rmd.uniform_lifetime_table}}` | Any table key, as a block |

Valid keys are in `packages/rules/registry.json`. Filing statuses: `single`, `mfj`, `mfs`, `hoh`, `qss`. CI fails when a lesson uses an unknown key or puts a dollar figure next to a known rule term (such as "standard deduction", "contribution limit", "wage base") without a token.

Planning conventions (emergency fund months, 50/30/20, debt-to-income) also use tokens from the `benchmarks.*` keys, and the text must call them conventions, not rules.

Illustrative numbers that are not law (a household's salary, an example interest rate, a sample loan) are plain text.

## Glossary links

List term ids in front matter `glossary`. The renderer links the first occurrence of each term in the body. New terms go in the glossary file with an `id`, `term`, `aliases`, `definition` (one or two plain sentences) and `related`.

## Calculator links

Use the `calc:` scheme with prefill parameters matching the calculator's input ids (see `docs/guides/calculator-catalog.md`):

```markdown
[Open the TVM solver with this example](calc:tvm.core.solver?solve_for=fv&pv=10000&rate=6&n=10&pmt=0)
```

## Standards

- Original writing only. Never copy text, examples, problems or tables from a textbook or paid course.
- Grade 8 to 10 reading level. Short sentences. Define every term on first use.
- Neutral on contested policy. Describe rules, not opinions about them.
- Education, not advice: never recommend a product, security, fund, insurer or provider. Allowed: "This plan leaves a gap of $X." Not allowed: "You should buy X."
- Sample households are fictional and diverse in income, age, family shape and location. Use labels and first names only, never real people.
- Every changeable fact (law, limits, program rules) is backed by a primary source in `sources` (IRS, SSA, CFPB, FTC, SEC, FINRA, studentaid.gov, Medicare.gov, investor.gov, consumerfinance.gov).
