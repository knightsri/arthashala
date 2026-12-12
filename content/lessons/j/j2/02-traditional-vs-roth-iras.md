---
id: j2-traditional-vs-roth-iras
title: Traditional vs. Roth IRAs
track: J
module: J2
order: 2
reading_time: 9
level: basic
objectives:
  - Explain how traditional and Roth IRAs are taxed on the way in and the way out
  - Use income phase-out ranges to check deduction and Roth eligibility
  - Compare the two account types using tax rates now and later
calculators: [retirement.accounts.traditional_vs_roth, retirement.accounts.limit_checker]
glossary: [individual-retirement-account, traditional-ira, roth-ira, taxable-compensation, modified-adjusted-gross-income, phase-out, qualified-distribution, spousal-ira]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: How is a deductible traditional IRA contribution generally taxed?
    choices: [Taxed now and tax-free later, Deducted now and taxed when withdrawn, Never taxed, Taxed twice]
    answer: 1
    explain: A deductible contribution lowers taxable income now. Withdrawals are taxed as ordinary income later.
  - q: If your tax rate is the same when you contribute and when you withdraw, how do traditional and Roth compare, all else equal?
    choices: [Roth always wins, Traditional always wins, They end up about the same after tax, Neither can be compared]
    answer: 2
    explain: Multiplying by the same tax rate before or after growth gives the same result, so the after-tax amounts match.
  - q: What happens to your ability to contribute to a Roth IRA as your MAGI rises through the phase-out range?
    choices: [It grows, It shrinks and then ends, It is not affected, It switches to a traditional IRA automatically]
    answer: 1
    explain: Within the range, the allowed Roth contribution is reduced. Above the range, direct Roth contributions are not allowed.
  - q: Can a married person with no earnings of their own contribute to an IRA?
    choices: ["Never", "Yes, through a spousal IRA if they file jointly and the couple has enough compensation", "Only after age 70", "Only to a Roth IRA"]
    answer: 1
    explain: A spousal IRA lets a married couple filing jointly use one spouse's compensation to fund IRAs for both.
sources:
  - title: "IRS Publication 590-A: Contributions to Individual Retirement Arrangements (IRAs)"
    url: https://www.irs.gov/publications/p590a
  - title: "IRS Publication 590-B: Distributions from Individual Retirement Arrangements (IRAs)"
    url: https://www.irs.gov/publications/p590b
  - title: "IRS: Roth IRAs"
    url: https://www.irs.gov/retirement-plans/roth-iras
---

## Why it matters

An individual retirement account lets almost anyone with earnings save for retirement with a tax break, even without a plan at work. The two main kinds give you the tax break at different times. Picking between them comes down to when you would rather pay the tax, and whether your income lets you use each one.

## Core concepts

### What an IRA is

An individual retirement account, or IRA, is a tax-favored account you open yourself at a bank, brokerage or other financial firm. To contribute, you need taxable compensation. That means pay from work, such as wages, tips or self-employment earnings. Interest, dividends and most other income do not count. There is no upper age limit for contributing to either kind.

For {{tax_year}}, the total you can put into all your IRAs combined is {{retirement.ira.contribution_limit}}, or your taxable compensation if that is less. If you are 50 or older by the end of the year, you can add a catch-up of {{retirement.ira.catch_up_50}}. Contributions for a year can be made up to that year's tax filing deadline, not counting extensions.

### Traditional IRA

With a traditional IRA, your contribution may be deductible. That lowers your taxable income now. The money grows without yearly tax. When you withdraw it, the deductible contributions and all earnings are taxed as ordinary income. Required minimum distributions start at a set age, covered in a later lesson.

Whether you can deduct depends on workplace plan coverage and income:

- If neither you nor your spouse is covered by a plan at work, the contribution is fully deductible.
- If you are covered, the deduction phases out as your income rises. For a single filer, the range is {{retirement.ira.deduction_phaseout.covered|single.start}} to {{retirement.ira.deduction_phaseout.covered|single.end}}. For married filing jointly, it is {{retirement.ira.deduction_phaseout.covered|mfj.start}} to {{retirement.ira.deduction_phaseout.covered|mfj.end}}.
- If only your spouse is covered and you file jointly, a higher range applies: {{retirement.ira.deduction_phaseout.spouse_covered|mfj.start}} to {{retirement.ira.deduction_phaseout.spouse_covered|mfj.end}}.

Anyone with compensation can still make a nondeductible traditional contribution. You track it on IRS Form 8606.

### Roth IRA

With a Roth IRA, you get no deduction now. In return, qualified distributions later are tax-free, including all the growth. A qualified distribution generally means the account has been open at least five years and you are 59½ or older, disabled, or using a limited first-home exception. You can take out your own contributions at any time without tax or penalty. The original owner never has to take required minimum distributions.

### Phase-out ranges and MAGI

A phase-out range is an income band where a tax benefit shrinks step by step until it disappears. These ranges use modified adjusted gross income, or MAGI. MAGI is your adjusted gross income with certain items added back. Publication 590-A has the worksheets.

Direct Roth contributions phase out over these ranges:

- Single: {{retirement.roth_ira.income_phaseout|single.start}} to {{retirement.roth_ira.income_phaseout|single.end}}
- Married filing jointly: {{retirement.roth_ira.income_phaseout|mfj.start}} to {{retirement.roth_ira.income_phaseout|mfj.end}}

### Spousal IRA

A spousal IRA lets a married couple filing jointly fund an IRA for a spouse with little or no pay, using the other spouse's compensation. Each spouse has their own account and their own limit.

### Choosing between them

The core question is your tax rate now versus your expected tax rate when you withdraw. If you expect a lower rate later, traditional tends to come out ahead. If you expect a higher rate later, Roth tends to. If the rates are equal, the results are about the same. Other factors matter too: Roth money has no required distributions for the owner, and having both kinds can give you choices about which to tap in retirement.

## Key formulas

A partial phase-out shrinks the benefit in proportion to how far your MAGI is into the range.

```formula
Allowed share = (Range end − MAGI) ÷ (Range end − Range start)
```

To compare the two accounts fairly, start with the same pre-tax dollars. Let t_now be your tax rate today and t_later your rate at withdrawal.

```formula
Traditional after tax = Pre-tax dollars × (1 + r)^n × (1 − t_later)
Roth after tax = Pre-tax dollars × (1 − t_now) × (1 + r)^n
```

When t_now equals t_later, the two results are equal.

## Worked example

Priya is 34, single and works for a nonprofit in a mountain state. Her employer offers a 403(b), so she is covered by a workplace plan. Her MAGI this year is $96,000. Her tax rates below are assumptions for the example.

**Step 1: Can she deduct a traditional contribution?** She is covered at work, so she compares her MAGI with the single covered range, {{retirement.ira.deduction_phaseout.covered|single.start}} to {{retirement.ira.deduction_phaseout.covered|single.end}}. Below the start, the full deduction is allowed. Inside the range, use the allowed-share formula. Above the end, no deduction. The limit checker below does this check for the current year.

**Step 2: Can she contribute to a Roth?** She compares $96,000 with the single Roth range, {{retirement.roth_ira.income_phaseout|single.start}} to {{retirement.roth_ira.income_phaseout|single.end}}. If she is below the start, she can contribute the full IRA limit, {{retirement.ira.contribution_limit}}, to a Roth.

**Step 3: Compare after-tax results.** Say Priya sets aside $5,000 of pre-tax pay. She assumes a 6% yearly return for 30 years. She estimates her combined tax rate is 20% now and will be 15% in retirement.

- Growth factor: (1.06)^30 ≈ 5.743
- Traditional: $5,000 × 5.743 ≈ $28,717 before tax. After a 15% tax, about $24,410.
- Roth: $5,000 × (1 − 0.20) = $4,000 goes in. $4,000 × 5.743 ≈ $22,974, tax-free.

With these guesses, traditional comes out about $1,436 ahead. If her rate later were 25% instead, traditional would leave about $21,538, and Roth would be ahead. At exactly 20% later, both leave about $22,974.

The answer depends on a guess about future tax rates, and nobody knows those for sure.

## Common mistakes

- Thinking you need a workplace plan to have an IRA, or that having one blocks you from an IRA. It can only limit the deduction.
- Contributing more than your taxable compensation.
- Confusing the deduction phase-out with the Roth eligibility phase-out. They are separate ranges.
- Comparing a $5,000 traditional contribution with a $5,000 Roth contribution without adjusting for the tax paid up front.
- Forgetting to file Form 8606 for nondeductible traditional contributions.

## Try it

- [Compare traditional and Roth for Priya](calc:retirement.accounts.traditional_vs_roth?contribution=5000&years=30&annual_return=6&tax_rate_now=20&tax_rate_later=15)
- [Try a higher tax rate later](calc:retirement.accounts.traditional_vs_roth?contribution=5000&years=30&annual_return=6&tax_rate_now=20&tax_rate_later=25)
- [Check Priya's IRA eligibility and deduction](calc:retirement.accounts.limit_checker?birth_year=1992&filing_status=single&magi=96000&prior_year_fica_wages=94000&covered_by_plan=true&spouse_covered=false&planned_deferral=6000&planned_ira=5000)
