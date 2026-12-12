---
id: h1-marginal-vs-effective-rates
title: Marginal vs effective tax rates
track: H
module: H1
order: 3
reading_time: 7
level: basic
objectives:
  - Explain how a progressive bracket system taxes income in slices
  - Tell the difference between a marginal rate and an effective rate
  - Use the marginal rate to judge the tax on extra income or an extra deduction
calculators: [tax.federal.marginal_explorer, tax.federal.estimator]
glossary: [progressive-tax, tax-bracket, marginal-tax-rate, effective-tax-rate, payroll-tax, taxable-income]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: A raise pushes part of Priya's taxable income into a higher bracket. What happens?
    choices: ["All of her income is now taxed at the higher rate", "Her take-home pay always falls", "Only the dollars above the bracket line are taxed at the higher rate", "Her effective rate becomes equal to the new marginal rate"]
    answer: 2
    explain: Brackets tax income in slices. Only the dollars inside the higher bracket pay the higher rate, so a raise in income tax alone never lowers take-home pay.
  - q: Which rate tells you the tax on your next dollar of income?
    choices: ["Effective rate", "Average state rate", "Capital gains rate", "Marginal rate"]
    answer: 3
    explain: The marginal rate is the rate on the next dollar. The effective rate is total tax divided by total income.
  - q: Why is the effective rate almost always lower than the top marginal rate a person reaches?
    choices: ["Because of tax credits only", "Because lower slices of income are taxed at lower rates and some income is not taxed at all", "Because effective rates ignore wages", "It is not lower; they are always equal"]
    answer: 1
    explain: The standard deduction shelters some income, and the lower brackets tax early dollars at lower rates. Averaging all of that pulls the effective rate below the top marginal rate.
  - q: When judging how much a new deduction will save, which rate is usually the right one to use?
    choices: ["Effective rate", "Zero", "Marginal rate", "The highest rate in the table"]
    answer: 2
    explain: A deduction removes dollars from the top of your taxable income, so it saves roughly your marginal rate on each dollar, as long as it does not cross a bracket line.
sources:
  - title: IRS federal income tax rates and brackets
    url: https://www.irs.gov/filing/federal-income-tax-rates-and-brackets
  - title: IRS Publication 17, Your Federal Income Tax
    url: https://www.irs.gov/publications/p17
  - title: IRS Publication 15, Employer's Tax Guide (Social Security and Medicare tax rates)
    url: https://www.irs.gov/publications/p15
---

## Why it matters

People often fear a raise will "push them into a higher bracket" and leave them worse off. That is not how federal income tax brackets work. Knowing your marginal and effective rates helps you judge a raise, a side job, a retirement contribution or a deduction with clear eyes.

## Core concepts

### Progressive tax and brackets

The federal income tax is a **progressive tax**: the rate rises as taxable income rises. The law splits taxable income into ranges called **tax brackets**. Each bracket has its own rate. Here is the {{tax_year}} table for single filers:

{{table:tax.income.brackets|single}}

Your income fills the brackets from the bottom up, like water filling stacked buckets. The first bucket is taxed at the lowest rate. Only after it is full does income spill into the next bucket at the next rate.

### Marginal rate

Your **marginal tax rate** is the rate on your next dollar of taxable income. It is the rate of the highest bracket your income reaches. If you earned one more dollar, this is the rate that dollar would pay. It is also roughly the rate a new deduction would save you.

### Effective rate

Your **effective tax rate** is your total income tax divided by your income. It is an average across all your dollars, including the ones taxed at low rates and the ones sheltered by the standard deduction. It is almost always lower than your marginal rate. Some people divide by taxable income and some by total income, so always say which one you used.

### A raise never shrinks income-tax take-home by itself

Because only the dollars inside a higher bracket pay the higher rate, crossing a bracket line never raises the tax on dollars below it. A raise of one dollar adds tax on that one dollar only.

There is one caveat. Some benefits shrink as income rises. These **phase-outs** can make the true cost of an extra dollar higher than the bracket rate for a stretch of income. The marginal explorer shows these effects when they apply.

### Payroll taxes ride on top

Wages also pay **payroll taxes** for Social Security and Medicare. The employee share is {{payroll.social_security.employee_rate}} for Social Security, on wages up to {{payroll.social_security.wage_base}}, plus {{payroll.medicare.employee_rate}} for Medicare on all wages. Higher earners pay an extra {{payroll.additional_medicare.rate}} Medicare tax on wages above {{payroll.additional_medicare.threshold|single}} for single filers. These are separate from the income tax brackets, but they add to the tax on each extra dollar of wages.

## Key formulas

The tax on income is the sum of each slice times its rate.

```formula
Income tax = Σ (taxable income inside each bracket × that bracket's rate)
```

The marginal rate is the change in tax divided by the change in income.

```formula
Marginal rate = (tax with extra income − tax without it) ÷ extra income
```

The effective rate is an average.

```formula
Effective rate = total income tax ÷ total income
```

## Worked example

Priya is 29, single, and works as a software tester in Raleigh. Her salary is $72,000 and she has no other income or adjustments. She takes the standard deduction of {{tax.income.standard_deduction|single}}. She has been offered weekend contract work that would add about $6,000 in wages this year, and she wants to know how much of it she would keep after federal income tax.

**Step 1: Find taxable income.**

```formula
Taxable income = 72,000 − {{tax.income.standard_deduction|single}}
```

**Step 2: Fill the brackets.** Use the single table above. Her taxable income fills the lowest bracket, then the next, until it runs out. The bracket where it stops is her marginal bracket.

**Step 3: Add the extra $6,000.** The new dollars stack on top. If all $6,000 fits inside her current bracket, the added tax is about $6,000 times her marginal rate. If part of it crosses into the next bracket, only that part pays the higher rate.

**Step 4: Compare rates.** Her effective rate is her total income tax divided by $72,000. It will be well below her marginal rate, because her first dollars were sheltered by the standard deduction and taxed in the lowest brackets.

Open the marginal explorer to see Priya's marginal rate, effective rate, and the added tax on the $6,000 for {{tax_year}}. Remember that payroll taxes also apply to the extra wages, at the rates listed above.

## Common mistakes

- **Believing a raise can cut your income-tax take-home.** Brackets tax only the dollars above each line at the higher rate.
- **Using the effective rate to judge a deduction or extra income.** The marginal rate is the one that applies to the next dollar in or out.
- **Forgetting payroll taxes.** Wages pay Social Security and Medicare on top of income tax, so the full cost of extra wages is higher than the bracket rate alone.
- **Ignoring phase-outs.** A credit or deduction that shrinks as income rises can raise the true marginal rate in some income ranges.
- **Mixing up taxable income and salary.** Brackets apply to taxable income, after deductions, not to gross pay.

## Try it

[Open the marginal explorer with Priya's salary and the $6,000 contract](calc:tax.federal.marginal_explorer?filing_status=single&wages=72000&extra_income=6000)

[Open the estimator with Priya's salary alone](calc:tax.federal.estimator?filing_status=single&wages=72000)
