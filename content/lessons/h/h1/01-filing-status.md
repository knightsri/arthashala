---
id: h1-filing-status
title: Filing status
track: H
module: H1
order: 1
reading_time: 7
level: basic
objectives:
  - Name the five federal filing statuses and who can use each one
  - Explain how filing status changes the standard deduction and the bracket widths
  - Check the head of household tests for a single parent
calculators: [tax.federal.estimator]
glossary: [filing-status, married-filing-jointly, married-filing-separately, head-of-household, qualifying-surviving-spouse, dependent, standard-deduction]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: On what date does federal law look at your marital status to decide your filing status for the year?
    choices: ["December 31 of the tax year", "January 1", "The day you file your return", "The date of your last paycheck"]
    answer: 0
    explain: Your marital status on the last day of the tax year controls the whole year. If you are married on December 31, you are treated as married for that year.
  - q: Which of these is required to file as head of household?
    choices: ["Being married and living with your spouse", "Earning less than the standard deduction", "Paying more than half the cost of keeping up a home for a qualifying person", "Owning the home you live in"]
    answer: 2
    explain: Head of household requires being unmarried (or considered unmarried), paying more than half the cost of keeping up the home, and having a qualifying person. Renters can qualify; ownership does not matter.
  - q: Compared with filing as single, why does head of household usually lower the tax bill on the same income?
    choices: ["It is a tax credit", "It removes payroll taxes", "It lets you skip reporting some wages", "It has a larger standard deduction and wider lower brackets"]
    answer: 3
    explain: Head of household gets a bigger standard deduction and lower brackets that cover more income before the next rate starts, so less income is taxed at higher rates.
  - q: A married couple chooses to file separately. What is a common result?
    choices: ["Both spouses always pay less", "Several credits and deductions become limited or unavailable", "They can each claim head of household", "Their brackets become twice as wide"]
    answer: 1
    explain: Married filing separately is a legal choice, but many benefits shrink or disappear under it. Couples often compare both ways before deciding.
sources:
  - title: IRS Publication 501, Dependents, Standard Deduction, and Filing Information
    url: https://www.irs.gov/publications/p501
  - title: IRS Publication 17, Your Federal Income Tax
    url: https://www.irs.gov/publications/p17
  - title: Instructions for Form 1040 and 1040-SR
    url: https://www.irs.gov/instructions/i1040gi
---

## Why it matters

Your filing status is the first choice on a federal tax return, and it shapes almost everything after it. It sets your standard deduction, the income ranges for each tax rate, and which credits you can claim. Two people with the same paycheck can owe very different amounts just because their status is different.

## Core concepts

### What a filing status is

A **filing status** is the category the tax law puts you in based on your marital status and household. The IRS uses it to pick which set of numbers applies to you. There are five:

- **Single** — unmarried, and not qualifying for another status.
- **Married filing jointly** — a married couple reports all their income and deductions on one return.
- **Married filing separately** — each spouse files a separate return with their own income.
- **Head of household** — an unmarried person who pays most of the cost of a home for a qualifying person, such as a child.
- **Qualifying surviving spouse** — a person whose spouse died in one of the two prior years and who still keeps a home for a dependent child.

### The December 31 rule

Your marital status on the last day of the tax year counts for the whole year. If you married in December, you are married for the entire year. If your divorce became final by December 31, you are unmarried for that year. If a spouse died during the year, you are treated as married for that year, so you can still file jointly for it.

### Head of household tests

Head of household is often the most valuable status for single parents, but it has three tests:

1. You are unmarried, or "considered unmarried," on December 31. A married person can be considered unmarried if they lived apart from their spouse for the last six months of the year and meet the other tests.
2. You paid more than half the cost of keeping up the home for the year. Costs include rent or mortgage, utilities, repairs, property tax, home insurance and food eaten at home.
3. A qualifying person lived with you for more than half the year. This is usually your child or another **dependent** (a person you support who meets the IRS child or relative tests). A dependent parent is a special case: the parent does not have to live with you if you pay more than half the cost of the parent's home.

### What the status changes

Each status has its own **standard deduction**, a flat amount you subtract from income if you do not list your deductions one by one. For {{tax_year}} the amounts are:

- Single: {{tax.income.standard_deduction|single}}
- Married filing jointly: {{tax.income.standard_deduction|mfj}}
- Married filing separately: {{tax.income.standard_deduction|mfs}}
- Head of household: {{tax.income.standard_deduction|hoh}}
- Qualifying surviving spouse: {{tax.income.standard_deduction|qss}}

Each status also has its own bracket table. The rates are the same, but the income ranges are wider for joint filers and for head of household. Here are the single and head of household tables:

{{table:tax.income.brackets|single}}

{{table:tax.income.brackets|hoh}}

### Married filing separately trade-offs

Filing separately keeps each spouse's tax bill apart, which some couples want for legal or personal reasons. The cost is that many benefits shrink or disappear. For example, several of the newer deductions covered later in this module require married people to file jointly, and the state and local tax cap is split in half. Couples who are unsure often run the numbers both ways.

### Qualifying surviving spouse

This status lets a widowed parent keep the joint-filer standard deduction and brackets for the two years after the year of the spouse's death, as long as they have not remarried and they keep up a home for a dependent child. It softens the jump in tax that can follow a loss of a spouse.

## Key formulas

Taxable income starts from adjusted gross income (covered in the next lesson) and subtracts the deduction tied to your filing status.

```formula
Taxable income = AGI − standard deduction for your filing status
```

The tax itself comes from applying your status's bracket table to taxable income, one slice at a time.

```formula
Tax = Σ (taxable income inside each bracket × that bracket's rate)
```

## Worked example

Rosa is 34 and works as a dental assistant in Albuquerque. She is divorced, and her daughter Lucia, age 7, lives with her all year. Rosa pays the rent, utilities and groceries herself. Her wages for the year are $52,000, and she has no other income or adjustments, so her AGI is $52,000.

**Step 1: Check the head of household tests.** Rosa was unmarried on December 31. She paid all of the cost of keeping up the apartment. Lucia, a qualifying child, lived with her the whole year. Rosa qualifies.

**Step 2: Compare the deduction.** As single, Rosa would subtract {{tax.income.standard_deduction|single}}. As head of household, she subtracts {{tax.income.standard_deduction|hoh}}.

```formula
Taxable income (single) = 52,000 − {{tax.income.standard_deduction|single}}
Taxable income (head of household) = 52,000 − {{tax.income.standard_deduction|hoh}}
```

**Step 3: Apply the right bracket table.** The head of household table lets more of Rosa's income fall in the lowest rate before the next rate begins. So she gets two advantages at once: less taxable income, and a gentler bracket schedule on what remains.

**Step 4: See the result.** Open the estimator twice, once with each status, to see Rosa's tax for {{tax_year}} under both. The gap between the two results is the value of using the correct status. Rosa may also qualify for the child tax credit, covered in lesson 5. The links below leave `children` at 0 so you can see the effect of the status by itself.

## Common mistakes

- **Filing as single when you qualify for head of household.** This is one of the most common errors among single parents, and it usually means paying more than the law requires.
- **Claiming head of household while married and living together.** Living apart for only part of the year, or for less than the last six months, does not make you "considered unmarried."
- **Assuming married filing separately saves money.** Sometimes it does, but often it costs more because of lost credits and halved limits. Compare both.
- **Using the wrong date.** Your status depends on December 31, not on when you file or when your life changed.
- **Two parents both claiming head of household based on the same child.** Only the parent who meets the tests for that child can use the child to qualify.

## Try it

[Open the estimator with Rosa filing as single](calc:tax.federal.estimator?filing_status=single&wages=52000&children=0)

[Open the estimator with Rosa filing as head of household](calc:tax.federal.estimator?filing_status=hoh&wages=52000&children=0)
