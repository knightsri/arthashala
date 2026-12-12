---
id: h1-kiddie-tax
title: The kiddie tax
track: H
module: H1
order: 9
reading_time: 7
level: intermediate
objectives:
  - Explain what the kiddie tax is and why it exists
  - Identify which children it can apply to
  - Walk through the three layers of a child's unearned income
calculators: [tax.federal.marginal_explorer]
glossary: [kiddie-tax, earned-income, unearned-income, net-unearned-income, dependent, custodial-account, standard-deduction]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Which kind of income does the kiddie tax target?
    choices: ["A child's unearned income such as interest, dividends and capital gains", "A child's wages from a summer job", "A parent's wages", "Gifts the child receives"]
    answer: 0
    explain: The kiddie tax applies to a child's unearned income above a threshold. Wages from work are earned income and are taxed at the child's own rates.
  - q: Above the threshold, a child's net unearned income is generally taxed at whose rate?
    choices: ["The child's own rate", "A flat rate for all children", "No tax applies", "The parent's marginal rate"]
    answer: 3
    explain: Net unearned income is taxed as if it were added on top of the parent's income, at the parent's marginal rate.
  - q: Why does the kiddie tax exist?
    choices: ["To stop families from shifting investment income to children to use the children's lower brackets", "To tax children's summer jobs more heavily", "To fund college savings plans", "To replace the child tax credit"]
    answer: 0
    explain: Without it, parents could move investments into a child's name so the income would be taxed at the child's low rates.
  - q: A full-time college student age 21 has unearned income above the threshold and earned income that covers less than half of their support. Can the kiddie tax apply?
    choices: ["No, it stops at age 18", "Only if the student is married", "Yes, it can apply to full-time students under 24 in this situation", "Only if the parents itemize"]
    answer: 2
    explain: The rules extend to full-time students under 24 whose earned income does not cover more than half of their support, as described in IRS Publication 929.
sources:
  - title: IRS Publication 929, Tax Rules for Children and Dependents
    url: https://www.irs.gov/publications/p929
  - title: IRS Topic 553, Tax on a child's investment and other unearned income (kiddie tax)
    url: https://www.irs.gov/taxtopics/tc553
  - title: Instructions for Form 8615
    url: https://www.irs.gov/instructions/i8615
---

## Why it matters

Parents and grandparents often save for a child in the child's name, for example in a custodial account. If that account earns a lot of interest, dividends or gains, part of the income may be taxed at the parent's rate, not the child's. Knowing where that line falls helps families avoid a surprise bill and pick how to hold savings.

## Core concepts

### Earned vs unearned income

**Earned income** is pay for work, such as wages from a summer job or self-employment income. **Unearned income** is money that comes from assets, not work: interest, dividends, capital gains, rents and taxable scholarship amounts not used for tuition, among others.

### Why the kiddie tax exists

Children usually have little income, so their first dollars are taxed at low rates. Without a special rule, a family could move investments into a child's name to have the income taxed in the child's lower brackets. The **kiddie tax** stops most of that by taxing a child's larger amounts of unearned income at the parent's rate.

### Who it applies to

As described in IRS Publication 929, the kiddie tax can apply to a child whose unearned income is above {{tax.kiddie.unearned_income_threshold}} for {{tax_year}} and who is:

- Under 18 at the end of the year, or
- 18 at the end of the year, with earned income that is not more than half of their own support, or
- A full-time student who is at least 19 and under 24 at the end of the year, with earned income that is not more than half of their support.

At least one parent must be alive, and the child must be required to file a return and not file a joint return. The child's return includes Form 8615 to figure the tax.

### The three layers

A child with only unearned income gets a reduced **standard deduction**, because they are someone else's **dependent**. For a dependent, the standard deduction is the larger of {{tax.income.dependent_standard_deduction.minimum}} or earned income plus {{tax.income.dependent_standard_deduction.earned_income_addon}}, but not more than the regular single amount. For a child with no earned income, it is {{tax.income.dependent_standard_deduction.minimum}}.

That creates three layers of unearned income:

1. **First layer:** up to {{tax.income.dependent_standard_deduction.minimum}}, covered by the standard deduction, so no tax.
2. **Second layer:** the next part, up to the threshold of {{tax.kiddie.unearned_income_threshold}}, taxed at the child's own rates.
3. **Third layer:** everything above {{tax.kiddie.unearned_income_threshold}}, called **net unearned income**, taxed at the parent's marginal rate.

Long-term gains and qualified dividends in the third layer still get capital gains rates, but figured using the parent's income level.

### Reporting on the parent's return

If the child's income is only interest and dividends (including capital gain distributions) and is under a limit listed in Publication 929, parents may be able to report it on their own return using Form 8814 instead of filing a return for the child. This can be simpler, but it can raise the parents' AGI, which can affect other limits. Families often figure it both ways.

### Custodial accounts

A **custodial account** (often called UTMA or UGMA) holds assets that legally belong to the child, managed by an adult until the child reaches a set age under state law. Its income is the child's income, so the kiddie tax can apply to it.

## Key formulas

In words: subtract the threshold from unearned income to find the part taxed at the parent's rate. (This is the basic case for a child who does not itemize.)

```formula
Net unearned income = max(0, unearned income − kiddie tax threshold)
Tax on net unearned income ≈ net unearned income × parent's marginal rate
Child's taxable income = (earned income + unearned income) − child's standard deduction
```

## Worked example

Farah and Omar are married, file jointly and live in Dearborn, Michigan. Their wages total $150,000. Their daughter Zainab is 15. Her grandmother set up a custodial account for her years ago. This year it paid Zainab $6,500 in interest and nonqualified dividends. Zainab has no job.

**Step 1: Does the kiddie tax apply?** Zainab is under 18, her parents are living, and her unearned income is compared with the threshold of {{tax.kiddie.unearned_income_threshold}}. If it is above that, the kiddie tax applies.

**Step 2: First layer.** Her standard deduction as a dependent with no earned income is {{tax.income.dependent_standard_deduction.minimum}}. That part is untaxed.

**Step 3: Second layer.** The next part of her income, up to {{tax.kiddie.unearned_income_threshold}}, is taxed at Zainab's own rates, starting in the lowest bracket.

**Step 4: Third layer.**

```formula
Net unearned income = 6,500 − {{tax.kiddie.unearned_income_threshold}}
```

This slice is taxed at Farah and Omar's marginal rate.

**Step 5: Find the parents' marginal rate.** Open the marginal explorer below with the parents' numbers. It starts with `extra_income` set to Zainab's full $6,500; change it to the net unearned income from Step 4 to see the rate and tax on just that slice for {{tax_year}}. Form 8615 does the exact math, but this shows the size of the effect.

## Common mistakes

- **Thinking a child's investment income is always taxed at the child's low rate.** Above the threshold, the parent's rate generally applies.
- **Treating a summer job as subject to the kiddie tax.** Wages are earned income and are taxed at the child's own rates.
- **Forgetting about college students.** The rules can reach full-time students under 24 who do not support themselves.
- **Choosing Form 8814 without checking the side effects.** Adding the child's income to the parents' return raises their AGI.
- **Ignoring capital gain distributions from funds.** They count as unearned income even if they were reinvested.

## Try it

[Open the marginal explorer with Farah and Omar's income and Zainab's account income](calc:tax.federal.marginal_explorer?filing_status=mfj&wages=150000&children=1&extra_income=6500)
