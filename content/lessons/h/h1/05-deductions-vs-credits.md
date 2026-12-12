---
id: h1-deductions-vs-credits
title: Deductions vs credits
track: H
module: H1
order: 5
reading_time: 8
level: basic
objectives:
  - Explain why a dollar of credit is usually worth more than a dollar of deduction
  - Tell refundable credits from nonrefundable credits
  - Describe the child tax credit and the credit for other dependents, including the phase-out
calculators: [tax.federal.estimator]
glossary: [tax-deduction, tax-credit, refundable-credit, nonrefundable-credit, child-tax-credit, credit-for-other-dependents, phase-out, dependent]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Suppose, for round numbers, a household's marginal rate were 25%. About how much does a $1,000 deduction save compared with a $1,000 credit?
    choices: ["Both save $1,000", "The deduction saves $1,000; the credit saves about $250", "Neither saves anything", "The deduction saves about $250; the credit saves $1,000"]
    answer: 3
    explain: A deduction lowers taxable income, so it saves your marginal rate times the amount. A credit lowers the tax itself, dollar for dollar.
  - q: What makes a credit "refundable"?
    choices: ["You must pay it back later", "It can be paid to you even if it is larger than your tax", "It only applies to refunds of withholding", "It can only reduce payroll taxes"]
    answer: 1
    explain: A refundable credit can create or increase a refund beyond your tax owed. A nonrefundable credit can only bring your tax down to zero.
  - q: A 17-year-old dependent child usually counts toward which credit?
    choices: ["Child tax credit", "Neither", "Credit for other dependents", "Both"]
    answer: 2
    explain: The child tax credit is for children under 17 at the end of the year. An older dependent child, or a dependent parent, may count toward the credit for other dependents.
  - q: What happens to the child tax credit as MAGI rises above the phase-out threshold?
    choices: ["It shrinks gradually", "It disappears all at once", "It grows", "Nothing changes"]
    answer: 0
    explain: The credit is reduced step by step as MAGI goes above the threshold, so it fades out instead of ending all at once.
sources:
  - title: IRS Child Tax Credit
    url: https://www.irs.gov/credits-deductions/individuals/child-tax-credit
  - title: Instructions for Schedule 8812, Credits for Qualifying Children and Other Dependents
    url: https://www.irs.gov/instructions/i1040s8
  - title: IRS Publication 17, Your Federal Income Tax
    url: https://www.irs.gov/publications/p17
  - title: Public Law 119-21 (H.R. 1, 119th Congress)
    url: https://www.congress.gov/bill/119th-congress/house-bill/1
---

## Why it matters

Deductions and credits both lower your tax, but they work at different steps and are worth different amounts. Families with children or other dependents often get more from credits than from any deduction, so knowing how credits work, and when they shrink, helps you read your return and plan.

## Core concepts

### Deductions lower income

A **tax deduction** lowers the income that gets taxed. The standard deduction, itemized deductions and IRA contributions are examples. A deduction is worth your marginal rate times the amount. Suppose, for round numbers, your marginal rate were 25% (a made-up rate, not one of the actual brackets). A $1,000 deduction would save about $250. The higher your bracket, the more a deduction is worth.

### Credits lower the tax itself

A **tax credit** comes off the tax after it is figured. A $1,000 credit cuts the tax by $1,000, no matter your bracket. That is why a dollar of credit is usually worth more than a dollar of deduction.

### Refundable and nonrefundable

A **nonrefundable credit** can reduce your tax to zero but not below. Any unused part is lost (a few credits let you carry it forward). A **refundable credit** can go past zero: the IRS pays you the extra as part of your refund. Some credits are partly refundable.

### The child tax credit

The **child tax credit** is worth up to {{tax.credits.child_tax_credit.amount}} for each qualifying child in {{tax_year}}. To count, a child generally must:

- Be under age 17 at the end of the year
- Be your son, daughter, stepchild, foster child, sibling, or a descendant of one of them
- Live with you for more than half the year and not provide more than half of their own support
- Be claimed as your dependent and have a Social Security number valid for work

Public Law 119-21 also requires the filer (or at least one spouse on a joint return) to have a valid Social Security number.

Part of the credit is refundable. This part is called the additional child tax credit. It is limited to {{tax.credits.child_tax_credit.refundable_max}} per child and depends on having earned income, so a family with little or no tax can still receive some of the credit as a refund.

### The credit for other dependents

The **credit for other dependents** is worth up to {{tax.credits.other_dependent_credit.amount}} per dependent who does not qualify for the child tax credit. Examples include a child age 17 or older, a college student you support, or a parent who lives with you and whom you support. This credit is nonrefundable.

### The phase-out

Both credits shrink for higher-income households. When MAGI is above {{tax.credits.child_tax_credit.phaseout_threshold|mfj}} for married filing jointly, or {{tax.credits.child_tax_credit.phaseout_threshold|single}} for most other filers, the combined credit is cut by {{tax.credits.child_tax_credit.phaseout_rate}} of the excess. The law counts the excess in $1,000 steps, rounding up. This gradual cut is a **phase-out**.

Under Public Law 119-21 the higher child tax credit amount is permanent and is adjusted for inflation each year.

## Key formulas

In words: a deduction saves your rate times the amount; a credit saves the amount.

```formula
Tax saved by a deduction ≈ deduction × marginal rate
Tax saved by a credit = credit amount (limited by tax owed if nonrefundable)
```

The credits before the phase-out:

```formula
Credits before phase-out = (qualifying children × child tax credit amount) + (other dependents × other dependent credit amount)
Phase-out reduction = phase-out rate × (MAGI − threshold, rounded up to the next 1,000)
Credits allowed = max(0, credits before phase-out − phase-out reduction)
```

## Worked example

Jamal and Leilani are married and live in Phoenix. They have two children, Kai (4) and Amina (10). Leilani's mother, Mele, lives with them, has very little income, and they pay more than half of her support, so she is their dependent. Jamal is an HVAC technician and Leilani is a medical billing specialist. Their combined wages are $96,000, and they take the standard deduction.

**Step 1: Count qualifying people.** Kai and Amina are under 17, so each counts for the child tax credit. Mele does not qualify for that credit, but she counts for the credit for other dependents.

```formula
Credits before phase-out = 2 × {{tax.credits.child_tax_credit.amount}} + 1 × {{tax.credits.other_dependent_credit.amount}}
```

**Step 2: Check the phase-out.** Compare their $96,000 MAGI with {{tax.credits.child_tax_credit.phaseout_threshold|mfj}}. If MAGI is at or below that line, nothing is cut.

**Step 3: Apply credits to the tax.** Their income tax is figured on taxable income first:

```formula
Taxable income = 96,000 − {{tax.income.standard_deduction|mfj}}
```

The credits then come off that tax. If the credits are bigger than the tax, the nonrefundable parts stop at zero, and the refundable part of the child tax credit (up to {{tax.credits.child_tax_credit.refundable_max}} per child) can still be paid out.

**Step 4: Compare with a deduction.** Imagine instead the family got a deduction of the same dollar size as the credits. It would save only their marginal rate times that amount, much less than the credits.

Open the estimator to see their tax before and after credits for {{tax_year}}. Then set `children` to 0 and `other_dependents` to 0 to see how much the credits are worth to them.

## Common mistakes

- **Treating a deduction and a credit of the same size as equal.** A credit usually saves far more.
- **Claiming the child tax credit for a 17-year-old.** The age limit is under 17 at year end; older dependents may count for the smaller credit for other dependents instead.
- **Missing the credit for other dependents.** Parents, adult children and other relatives you support often qualify.
- **Forgetting the Social Security number rules.** A child without a valid work-eligible number cannot be counted for the child tax credit.
- **Assuming the whole child tax credit is refundable.** Only part of it can be paid out beyond your tax, and that part depends on earned income.

## Try it

[Open the estimator with Jamal and Leilani's family](calc:tax.federal.estimator?filing_status=mfj&wages=96000&children=2&other_dependents=1)

[Open the same household with no dependents, to compare](calc:tax.federal.estimator?filing_status=mfj&wages=96000&children=0&other_dependents=0)
