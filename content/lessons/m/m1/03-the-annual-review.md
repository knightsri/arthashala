---
id: m1-the-annual-review
title: The annual review
track: M
module: M1
order: 3
reading_time: 8
level: basic
objectives:
  - List what to check in a yearly review of your plan
  - Separate progress from your own saving and progress from markets
  - Spot yearly rule changes and life events that call for an update
calculators: []
glossary: [annual-review, asset-allocation, rebalancing, beneficiary-designation]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Why is it useful to split your net worth change into new saving and everything else?
    choices: [It lowers your taxes, It shows whether progress came from your own actions or from markets, It is required for the plan report, It changes your credit score]
    answer: 1
    explain: A good market year can hide low saving, and a bad one can hide strong saving. Splitting the change shows which is which.
  - q: Which of these changes every year and can affect your plan even if your life does not change?
    choices: [Your birth date, Contribution limits and other rule values, The name of your bank, Your Social Security number]
    answer: 1
    explain: Many limits and thresholds are adjusted each year for inflation, so last year's numbers may be out of date.
  - q: Why do beneficiary designations matter so much?
    choices: ["They set your tax bracket", "They usually decide who receives an account at death, even over what a will says", "They choose your investments", "They set your RMD"]
    answer: 1
    explain: Retirement accounts and life insurance generally pass by beneficiary form, not by will, so an outdated form can send money to the wrong person.
  - q: Your target mix is 60% stocks and 40% bonds, and it has drifted to 66% and 34%. What does rebalancing mean here?
    choices: [Selling everything, Moving money so the mix returns to about 60% and 40%, Buying more stocks, Changing the target to 66%]
    answer: 1
    explain: Rebalancing brings the mix back to the target you chose, which keeps your risk where you meant it to be.
sources:
  - title: "IRS: COLA increases for dollar limitations on benefits and contributions"
    url: https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions
  - title: "SSA: my Social Security (personal benefit estimates)"
    url: https://www.ssa.gov/myaccount/
  - title: "Investor.gov: Asset allocation"
    url: https://www.investor.gov/introduction-investing/getting-started/asset-allocation
  - title: "CFPB: How do I get a free copy of my credit reports?"
    url: https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-free-copy-of-my-credit-reports-en-5/
---

## Why it matters

A plan is built on a snapshot, and snapshots go out of date. Income changes, prices rise, laws adjust limits, and families grow or shrink. An annual review keeps your plan honest. It takes an afternoon once a year and can catch small problems before they grow.

## Core concepts

### What an annual review is

An annual review is a once-a-year check of your whole plan. You update your numbers, compare them with last year, check that your assumptions still make sense and adjust your action list. Many people pick the same month each year, such as their birthday month or the start of the year. You should also review after a big life event, such as a new job, a move, a marriage, a divorce, a birth or a death.

### Step 1: Update the numbers

Take a new snapshot of your balance sheet and cash flow. Then compare it with last year. The key question is not just "did net worth go up?" but "why?" Split the change into the money you saved and everything else, such as market gains or losses and changes in debt.

### Step 2: Check the rules that changed

Many rule values change every year, often with inflation. The IRS usually announces retirement plan limits in the fall for the next year. For {{tax_year}}, the 401(k) elective deferral limit is {{retirement.401k.elective_deferral_limit}} and the IRA contribution limit is {{retirement.ira.contribution_limit}}. Social Security benefits rose by {{social_security.cola}} with the latest adjustment. The app updates its rule pack each year, and the plan report shows which pack year your results use.

Also check age-based changes. Turning 50 opens catch-up contributions. Reaching 60 to 63 opens a higher workplace catch-up, which ends the year you reach 64. RMDs start at the age set for your birth year.

### Step 3: Revisit assumptions

Ask whether your inflation, return and retirement age assumptions still fit. If prices rose fast this year, test a higher inflation rate. If you now plan to work longer, update your retirement age. Keep assumptions the same across every calculator.

### Step 4: Review your investment mix

Asset allocation is how your investments are split among types, such as stocks, bonds and cash. Different types rise and fall at different times, so your mix drifts. Rebalancing means moving money so your mix returns to the target you chose. Rebalancing inside retirement accounts usually has no tax effect. In a taxable account, selling can create a taxable gain.

### Step 5: Check protection and paperwork

- **Insurance.** Does your coverage still fit your income, home and family?
- **Beneficiary designations.** A beneficiary designation is the form that names who receives an account or insurance policy when you die. It usually overrides a will. Check every account after any family change.
- **Credit reports.** You can get your credit reports free through the official site the Consumer Financial Protection Bureau describes.
- **Social Security statement.** Check that your earnings record is correct.
- **Withholding.** Check whether your tax withholding still fits your income.

### Step 6: Update the action plan

End the review with a short list of changes and dates. Then rebuild your plan report so you have a record for next year.

## Key formulas

The yearly change in net worth can be split into your saving and everything else.

```formula
Net worth change = This year's net worth − Last year's net worth
Change from other sources = Net worth change − New saving
```

Allocation drift compares your actual mix with your target.

```formula
Drift = Current share − Target share
Amount to move = Drift × Total invested
```

Progress toward a goal is the share already reached.

```formula
Progress = Amount saved so far ÷ Goal amount
```

## Worked example

Ruth, 63, and Ana, 61, are a married couple in a coastal town. Ruth works at a hospital. Ana is self-employed. Their numbers are made up for this example.

**Step 1: Numbers.** Last year their net worth was $820,000. This year it is $868,000, a change of $48,000, or about 5.9%. They saved $30,000 during the year. So $48,000 − $30,000 = $18,000 came from other sources, mostly investment growth after a new roof they paid for in cash.

**Step 2: Rules.** They look up this year's limits. Ruth turned 63 this year, which is the last year of the higher catch-up for ages 60 to 63. Next year she moves back to the regular age 50 catch-up of {{retirement.401k.catch_up_50}}. They also check whether Ruth's prior-year wages were above the Roth catch-up threshold of {{retirement.401k.roth_catch_up_wage_threshold}}.

**Step 3: Assumptions.** Ruth now plans to retire at 66 instead of 65. They update the retirement age in every calculator and re-run the needs analysis.

**Step 4: Mix.** Their target is 60% stocks and 40% bonds. After a strong year for stocks, their $700,000 in investments is now 66% stocks.

- Drift: 66% − 60% = 6 points
- Amount to move: 6% × $700,000 = $42,000

Moving about $42,000 from stocks to bonds inside their retirement accounts brings them back to target without creating a tax bill.

**Step 5: Paperwork.** Ana's old SEP-IRA still lists her late brother as beneficiary. She updates the form.

**Step 6: Action plan.** They write three dated steps: rebalance this month, adjust Ruth's catch-up next January, and review Ana's quarterly tax payments. Then they rebuild their plan report.

## Common mistakes

- Celebrating a higher net worth without checking whether you actually saved more.
- Using last year's limits after they have changed.
- Never updating beneficiary forms after a marriage, divorce or death.
- Letting your investment mix drift for years until your risk is far from what you chose.
- Reviewing only when markets are bad, instead of on a steady schedule.

## Try it

[Build your plan report](app:/report)

If you built a report last year, the new one shows what changed since then. Use that section as the starting point for your review.
