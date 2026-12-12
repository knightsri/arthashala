---
id: h1-gross-to-taxable-income
title: From gross income to AGI to taxable income
track: H
module: H1
order: 2
reading_time: 8
level: basic
objectives:
  - Trace the path from gross income to adjusted gross income to taxable income
  - Tell the difference between adjustments to income and deductions from AGI
  - Explain why AGI and MAGI matter for many limits and phase-outs
calculators: [tax.federal.estimator]
glossary: [gross-income, adjusted-gross-income, above-the-line-deduction, modified-adjusted-gross-income, standard-deduction, itemized-deductions, taxable-income]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Which of these reduces adjusted gross income (AGI)?
    choices: ["The standard deduction", "The child tax credit", "A deductible traditional IRA contribution", "Federal tax withheld from pay"]
    answer: 2
    explain: A deductible IRA contribution is an adjustment to income, so it lowers AGI. The standard deduction comes after AGI, and credits reduce tax, not income.
  - q: Why does a lower AGI matter beyond the income tax it saves directly?
    choices: ["Many credits and deductions phase out based on AGI or MAGI", "It raises your Social Security benefit", "It changes your filing status", "It lowers payroll taxes on every dollar"]
    answer: 0
    explain: Many tax benefits shrink as AGI or MAGI rises. Lowering AGI can keep you under those thresholds.
  - q: Money a worker puts into a traditional 401(k) through payroll usually...
    choices: ["Is added back to income at year end", "Is a tax credit", "Is taxed twice", "Is left out of taxable wages on the W-2"]
    answer: 3
    explain: Pretax 401(k) deferrals are left out of the wages reported for income tax, so they never enter gross income for that year. They are taxed later when withdrawn.
  - q: What is subtracted from AGI to reach taxable income?
    choices: ["The larger of the standard deduction or itemized deductions, plus certain other deductions", "Only federal tax withheld", "All payroll taxes", "Nothing; AGI and taxable income are the same"]
    answer: 0
    explain: You take the standard deduction or your itemized deductions, whichever is larger, plus a few deductions allowed to everyone, such as the newer deductions in lesson 6.
sources:
  - title: IRS Publication 17, Your Federal Income Tax
    url: https://www.irs.gov/publications/p17
  - title: Instructions for Form 1040 and 1040-SR
    url: https://www.irs.gov/instructions/i1040gi
  - title: IRS definition of adjusted gross income
    url: https://www.irs.gov/filing/adjusted-gross-income
---

## Why it matters

Your tax is not figured on every dollar you earn. The law walks your income down in steps, and each step has its own rules. Knowing the steps helps you read a tax return, see where a deduction actually helps, and understand why so many limits are tied to "AGI."

## Core concepts

### Gross income

**Gross income** is all the income the law counts, unless a rule leaves it out. It includes wages, tips, interest, dividends, business profit, capital gains, rental income, most retirement withdrawals and some Social Security benefits. Some money is left out entirely, such as gifts you receive, most life insurance payouts and interest on many municipal bonds.

One detail trips people up. Money you put into a traditional 401(k) or similar plan through payroll is usually left out of the wages your employer reports for income tax. So it never shows up in gross income for that year. It is taxed later, when you take it out.

### Adjustments and AGI

Next come **adjustments to income**, sometimes called **above-the-line deductions** because they sit above the AGI line on Form 1040. Examples include deductible contributions to a traditional IRA, health savings account contributions made outside payroll, student loan interest, educator expenses and half of self-employment tax.

What is left is **adjusted gross income (AGI)**. AGI is one of the most important numbers on the return because many other rules use it as a yardstick.

### MAGI

Many benefits use **modified adjusted gross income (MAGI)**. MAGI is AGI with certain items added back. The add-backs differ from rule to rule, which is why the same household can have slightly different MAGIs for different purposes. For many people with only wages and bank interest, MAGI equals AGI.

### Deductions from AGI

From AGI you subtract the larger of two choices:

- The **standard deduction**, a flat amount set by filing status. For {{tax_year}} it is {{tax.income.standard_deduction|mfj}} for married filing jointly and {{tax.income.standard_deduction|single}} for single filers. People age 65 or older or blind add {{tax.income.additional_standard_deduction.married}} each if married, or {{tax.income.additional_standard_deduction.unmarried}} if unmarried.
- **Itemized deductions**, a list of specific expenses such as state and local taxes, mortgage interest and gifts to charity. Lesson 4 compares the two.

A few deductions come after AGI but are allowed whether or not you itemize. The qualified business income deduction is one. The newer senior, tips, overtime and car loan interest deductions (lesson 6) are others. These lower taxable income but do not lower AGI.

### Taxable income

What is left is **taxable income**. This is the number the bracket table is applied to. After the tax is figured, credits reduce it further (lesson 5).

## Key formulas

In words: start with everything that counts, subtract adjustments to get AGI, then subtract deductions to get taxable income.

```formula
Gross income = wages + interest + dividends + capital gains + other income
AGI = gross income − adjustments to income
Taxable income = AGI − max(standard deduction, itemized deductions) − other deductions allowed to all filers
```

## Worked example

Kwame and Abena are married and live in Columbus, Ohio, with no children. Kwame is a lab technician with gross pay of $64,000. Abena is a city planner with gross pay of $58,000. Abena puts $6,000 into her 401(k) through payroll. They also earn $450 in savings account interest. Kwame makes a $3,000 deductible contribution to a traditional IRA. Both are under 65.

**Step 1: Gross income.** Abena's 401(k) deferral is left out of her taxable wages, so her W-2 shows $52,000.

```formula
Gross income = 64,000 + 52,000 + 450 = 116,450
```

**Step 2: AGI.** Kwame's IRA contribution is an adjustment.

```formula
AGI = 116,450 − 3,000 = 113,450
```

**Step 3: Deductions.** Their itemized deductions (state income tax and some donations) are small, so they take the standard deduction for married filing jointly, {{tax.income.standard_deduction|mfj}}.

```formula
Taxable income = 113,450 − {{tax.income.standard_deduction|mfj}}
```

**Step 4: Tax.** The {{tax_year}} married filing jointly bracket table is applied to that taxable income. Open the estimator to see the taxable income and tax for {{tax_year}}. The link enters gross wages and the 401(k) deferral separately, so you can watch the calculator take the deferral out.

Notice what the IRA and 401(k) did. Each dollar they put in lowered taxable income by a dollar, and it also lowered AGI. A lower AGI can matter later when they check limits for credits or other deductions.

## Common mistakes

- **Treating gross pay as taxable income.** Pretax deferrals, adjustments and deductions all come out first. Taxable income is often much lower than salary.
- **Counting the 401(k) deferral twice.** If your W-2 already leaves it out, do not subtract it again on the return.
- **Thinking the standard deduction lowers AGI.** It comes after AGI. Rules based on AGI are not helped by it.
- **Assuming AGI and MAGI are always the same.** Check the add-backs for each rule. Tax-exempt interest, foreign income and some other items can make them differ.
- **Forgetting income that does not come on a W-2.** Interest, side-job income and investment gains are part of gross income even when no tax was withheld.

## Try it

[Open the estimator with Kwame and Abena's numbers](calc:tax.federal.estimator?filing_status=mfj&wages=122000&pretax_retirement=6000&taxable_interest=450&ira_deduction=3000&itemize=auto)
