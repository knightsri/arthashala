---
id: j2-roth-catch-up-for-higher-earners
title: Roth catch-up rules for higher earners
track: J
module: J2
order: 4
reading_time: 7
level: intermediate
objectives:
  - Explain when catch-up contributions must be made as Roth
  - Find the wage figure the rule uses and where it appears on a W-2
  - Describe what happens when a plan has no Roth option
calculators: [retirement.accounts.limit_checker]
glossary: [roth-catch-up-rule, fica-wages, designated-roth-account, catch-up-contribution]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Which wages decide whether your catch-ups must be Roth?
    choices: [Your household income on your tax return this year, Your prior-year wages subject to Social Security tax from the employer that sponsors the plan, Your total investment income, Your spouse's wages]
    answer: 1
    explain: The rule looks at the prior year's FICA wages from the employer sponsoring the plan, not total household income.
  - q: Does the Roth catch-up rule apply to IRA catch-up contributions?
    choices: ["Yes, all IRA catch-ups must be Roth", "No, it applies to workplace plan catch-ups only", "Only for spousal IRAs", "Only after age 60"]
    answer: 1
    explain: The rule is about catch-ups in 401(k), 403(b) and governmental 457(b) plans. IRA catch-ups are not affected.
  - q: A high earner's plan offers no Roth option. What happens to their catch-up contributions?
    choices: [They go in pre-tax as usual, They cannot be made in that plan, They are sent to an IRA, They are doubled]
    answer: 1
    explain: If catch-ups must be Roth and the plan has no Roth option, the plan cannot accept that person's catch-ups.
  - q: Someone just started a new job this year and had no wages from that employer last year. Does the rule apply to them in that plan this year?
    choices: ["Yes, always", "No, because they had no prior-year FICA wages from that employer", "Only if their old job paid a lot", "Only if they are over 60"]
    answer: 1
    explain: The test uses prior-year wages from the same employer. With none, the Roth requirement does not apply that year.
sources:
  - title: "IRS news release: Treasury, IRS issue final regulations on new Roth catch-up rule and other SECURE 2.0 Act provisions"
    url: https://www.irs.gov/newsroom/treasury-irs-issue-final-regulations-on-new-roth-catch-up-rule-other-secure-2point0-act-provisions
  - title: "IRS: Retirement topics, catch-up contributions"
    url: https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-catch-up-contributions
  - title: "IRS: Retirement plans FAQs on designated Roth accounts"
    url: https://www.irs.gov/retirement-plans/retirement-plans-faqs-on-designated-roth-accounts
---

## Why it matters

A newer federal rule changes how some workers make catch-up contributions. If you earned above a set amount last year from your employer, your catch-ups must go into a Roth account. That changes when you pay tax on that money. It can also block catch-ups entirely if your plan has no Roth option.

## Core concepts

### Designated Roth accounts

A designated Roth account is the Roth part of a 401(k), 403(b) or governmental 457(b) plan. Money goes in after tax. Qualified withdrawals later, including growth, are tax-free. Pre-tax deferrals work the other way: tax savings now, tax later. Both share the same elective deferral limit.

### The rule in one sentence

If your FICA wages from the employer sponsoring the plan were above {{retirement.401k.roth_catch_up_wage_threshold}} in the prior calendar year, any catch-up contributions you make to that plan this year must be Roth. The threshold is adjusted for inflation over time.

The rule came from the SECURE 2.0 Act. Under IRS guidance, plans must follow it starting in 2026. Final regulations, issued in 2025, explain the details.

### What "FICA wages" means

FICA wages are pay that is subject to Social Security tax. They appear in box 3 of your Form W-2. A few points matter:

- The test uses wages from the employer that sponsors the plan, not your total income from all jobs.
- It uses the prior calendar year, not the current year.
- Box 3 is capped at the Social Security wage base, {{payroll.social_security.wage_base}}, so it can be lower than your total pay.
- It is not the same as adjusted gross income or MAGI. A spouse's pay, investment income and side income do not count.

### Who is not affected

- Workers whose prior-year FICA wages from that employer were at or below the threshold.
- New hires with no wages from that employer in the prior year.
- Self-employed people, such as partners, whose earnings are not FICA wages.
- IRA catch-ups. The rule applies only to workplace plans.

### When the plan has no Roth option

If a plan has no Roth option, it cannot accept catch-ups from workers the rule covers. Those workers can still make regular deferrals up to the elective deferral limit. Workers below the threshold can still make pre-tax catch-ups. Some plans have added a Roth option for this reason.

Plans may also treat a covered worker's catch-ups as Roth automatically, without a separate election. This is sometimes called a deemed Roth election. Your plan administrator can tell you how your plan handles it.

### What changes for you

Making catch-ups as Roth means no deduction now. Your taxable pay this year is higher than it would be with pre-tax catch-ups. In return, qualified withdrawals of that money later are tax-free. The total amount you can contribute does not change.

## Key formulas

The test is a simple comparison.

```formula
Catch-ups must be Roth if: Prior-year FICA wages from this employer > Roth catch-up wage threshold
```

The catch-up amount itself does not change. Only its tax treatment does.

```formula
Taxable pay now (Roth catch-up) = Taxable pay with pre-tax catch-up + Catch-up amount
```

## Worked example

Dolores, Kwame and Ines all work for the same regional health system. Its 403(b) offers both pre-tax and Roth deferrals and allows catch-ups. Their wages are made up for this example.

**Step 1: Find each person's prior-year box 3 wages from this employer.**

- Dolores, 57: $240,000 in pay last year. Her box 3 wages are her pay up to the Social Security wage base, {{payroll.social_security.wage_base}}.
- Kwame, 61: $72,000.
- Ines, 52: joined this year, so $0 from this employer last year.

**Step 2: Compare each with the threshold of {{retirement.401k.roth_catch_up_wage_threshold}}.**

- Dolores's wages are far above it. Her catch-ups must be Roth.
- Kwame's wages are well below it. He can choose pre-tax or Roth catch-ups.
- Ines had no prior-year wages from this employer. She can choose too, at least for this year.

**Step 3: Work out each catch-up amount.** Dolores and Ines are in the age 50 band, so each may add {{retirement.401k.catch_up_50}}. Kwame is in the 60 to 63 band, so he may add {{retirement.401k.catch_up_60_63}}.

**Step 4: See the tax effect for Dolores.** Her regular deferrals can still be pre-tax. Only the catch-up part must be Roth. Her taxable pay this year will be higher by the amount of her catch-up than if it had gone in pre-tax. Later, qualified withdrawals of that Roth money will be tax-free.

**What if the plan had no Roth option?** Dolores could still defer up to {{retirement.401k.elective_deferral_limit}}, but she could not make catch-ups in this plan. Kwame and Ines could still make pre-tax catch-ups.

The limit checker below applies these steps for the current year when you enter prior-year FICA wages.

## Common mistakes

- Using total household income or AGI instead of prior-year box 3 wages from the one employer.
- Assuming the rule applies to IRA catch-ups.
- Thinking the rule lowers the catch-up amount. It changes the tax treatment only.
- Forgetting to check whether your plan offers Roth deferrals.
- Assuming the rule follows you to a new job. A new employer has no prior-year wages for you, so the rule may not apply there in your first year.

## Try it

- [Check Dolores's catch-up](calc:retirement.accounts.limit_checker?birth_year=1969&filing_status=mfj&magi=260000&prior_year_fica_wages=240000&covered_by_plan=true&spouse_covered=false&planned_deferral=28000&planned_ira=0)
- [Check Kwame's catch-up](calc:retirement.accounts.limit_checker?birth_year=1965&filing_status=single&magi=74000&prior_year_fica_wages=72000&covered_by_plan=true&spouse_covered=false&planned_deferral=20000&planned_ira=0)
- [Check Ines's catch-up](calc:retirement.accounts.limit_checker?birth_year=1974&filing_status=hoh&magi=98000&prior_year_fica_wages=0&covered_by_plan=true&spouse_covered=false&planned_deferral=25000&planned_ira=0)
