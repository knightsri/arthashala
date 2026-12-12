---
id: j2-required-minimum-distributions
title: Required minimum distributions
track: J
module: J2
order: 6
reading_time: 8
level: intermediate
objectives:
  - Find the age when required minimum distributions begin for a given birth year
  - Compute a yearly RMD from a prior year-end balance and the Uniform Lifetime Table
  - Explain deadlines, account rules and the cost of missing an RMD
calculators: [retirement.rmd.calculator]
glossary: [required-minimum-distribution, required-beginning-date, uniform-lifetime-table, distribution-period, still-working-exception]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Which balance is used to figure this year's RMD from an IRA?
    choices: [The balance on the day you withdraw, The balance on December 31 of the prior year, The average balance this year, The amount you originally contributed]
    answer: 1
    explain: Each year's RMD uses the account value at the end of the year before.
  - q: What happens if you delay your first RMD to April 1 of the next year?
    choices: [You skip it permanently, You must take two RMDs in that next year, The amount is cut in half, Nothing changes]
    answer: 1
    explain: The delayed first RMD and the second year's RMD both fall in the same calendar year, which can raise that year's taxable income.
  - q: Does the original owner of a Roth IRA have to take RMDs?
    choices: ["Yes, starting at the same age as traditional IRAs", "No", "Only if the account is over ten years old", "Only if they are still working"]
    answer: 1
    explain: Roth IRAs have no RMDs during the original owner's lifetime.
  - q: A retiree has three traditional IRAs. How can she take her total IRA RMD?
    choices: [She must take each one's RMD from that account, She can figure each RMD and take the total from any one or more of her IRAs, She only needs to use the largest account, She can take it from her 401(k) instead]
    answer: 1
    explain: IRA RMDs are figured for each IRA, but the total may come from any mix of the owner's IRAs. Workplace plans follow different rules.
sources:
  - title: "IRS Publication 590-B: Distributions from Individual Retirement Arrangements (IRAs)"
    url: https://www.irs.gov/publications/p590b
  - title: "IRS: Retirement topics, required minimum distributions (RMDs)"
    url: https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-required-minimum-distributions-rmds
  - title: "IRS: Retirement plan and IRA required minimum distributions FAQs"
    url: https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs
---

## Why it matters

Pre-tax retirement accounts let money grow for decades without yearly tax. Eventually, the law requires you to start taking it out so it can be taxed. These yearly withdrawals affect your tax bill, your Medicare costs and how long your savings last. Missing one can be costly.

## Core concepts

### What an RMD is

A required minimum distribution, or RMD, is the smallest amount you must withdraw each year from certain retirement accounts once you reach a set age. You can always take more. RMDs apply to traditional IRAs, SEP and SIMPLE IRAs, and workplace plans such as 401(k), 403(b) and 457(b) plans.

They do not apply to Roth IRAs while the original owner is alive. Since 2024, they also do not apply to designated Roth accounts in workplace plans during the owner's life.

### When they start

The age when RMDs begin depends on your birth year. Recent laws raised it more than once. Find your row in this table:

{{table:retirement.rmd.start_age}}

### The required beginning date

Your first RMD is for the year you reach that age. You may wait until April 1 of the next year to take it. That date is your required beginning date. Every later RMD is due by December 31 of its year.

If you wait until April 1 for the first one, you will take two RMDs in that next calendar year: the delayed first one and the regular second one. That can push more income into a single tax year.

### How the amount is figured

Each year's RMD is the account's value on December 31 of the prior year divided by a distribution period. The distribution period is a number of years from an IRS life expectancy table. Most owners use the Uniform Lifetime Table. You use the period for the age you reach in the distribution year:

{{table:retirement.rmd.uniform_lifetime_table}}

The period gets shorter as you age, so the share you must withdraw grows over time. If your only beneficiary is a spouse more than 10 years younger, a different table applies, which gives a smaller RMD. Publication 590-B has that table.

### Several accounts

- **IRAs:** Figure the RMD for each traditional IRA. You may then take the total from any one or more of your IRAs.
- **403(b) accounts:** The same is true among your 403(b) accounts.
- **401(k) and 457(b) plans:** Each plan's RMD must come out of that plan.

You cannot combine IRA and workplace plan RMDs, or a husband's and wife's RMDs.

### The still-working exception

If you still work for the employer that sponsors your plan, the plan may let you delay RMDs from that plan until you retire. This still-working exception does not apply if you own more than 5% of the business. It never applies to IRAs, even while you work.

### Other rules to know

- RMDs are taxed as ordinary income, except for any after-tax basis.
- An RMD cannot be rolled over to another account or converted to a Roth.
- If you take less than required, an excise tax applies to the shortfall. It is reduced if you fix the shortfall quickly. You report it on Form 5329.
- Beneficiaries who inherit accounts follow separate rules, covered in a later module.

## Key formulas

The RMD is the prior year-end balance divided by the distribution period for your age this year.

```formula
RMD = Prior December 31 balance ÷ Distribution period for this year's age
```

You can also think of it as a percentage of the balance.

```formula
Required share = 1 ÷ Distribution period
```

## Worked example

Rosa was born in 1952 and lives in the Southwest. She is retired and has two traditional IRAs. On December 31, 2026, they were worth $412,000 together: $300,000 in one and $112,000 in the other. She wants to know her RMD for 2027. The balances are made up for this example.

**Step 1: Find when her RMDs began.** Look up the 1952 row in the start age table above. The age in that row is when her first RMD year arrived. She has already passed it, so 2027 is not her first RMD year. Her 2027 RMD is due by December 31, 2027.

**Step 2: Find her age for 2027.** Rosa reaches 75 in 2027.

**Step 3: Find the distribution period.** Look up age 75 in the Uniform Lifetime Table above.

**Step 4: Divide.** Her total IRA RMD for 2027 is $412,000 divided by that period. The RMD calculator below does this division with the current table.

**Step 5: Choose where it comes from.** Because both accounts are IRAs, she may take the whole amount from either one, or split it any way she likes.

**A second case.** Walt, born 1951, still works part time at a company he does not own any part of. His 401(k) there allows the still-working exception, so he does not need RMDs from that plan yet. He also has a traditional IRA from an old job. That IRA has RMDs every year, because the exception never covers IRAs.

## Common mistakes

- Using the current balance instead of the prior December 31 balance.
- Using last year's age instead of the age you reach this year.
- Delaying the first RMD to April 1 without planning for two taxable withdrawals in one year.
- Taking one 401(k)'s RMD out of a different plan or an IRA.
- Assuming the still-working exception applies to IRAs.

## Try it

- [Find Rosa's 2027 RMD](calc:retirement.rmd.calculator?birth_year=1952&balance=412000&distribution_year=2027)
- [See how the RMD changes for someone born in 1960](calc:retirement.rmd.calculator?birth_year=1960&balance=412000&distribution_year=2035)

Change the distribution year to watch the required share rise as the distribution period shrinks.
