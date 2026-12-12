---
id: j2-the-backdoor-roth
title: The backdoor Roth
track: J
module: J2
order: 5
reading_time: 8
level: intermediate
objectives:
  - Describe the two steps people call a backdoor Roth
  - Apply the pro-rata rule to find the taxable part of a conversion
  - List the reporting and timing details that affect the result
calculators: [retirement.accounts.limit_checker]
glossary: [backdoor-roth, nondeductible-ira-contribution, roth-conversion, pro-rata-rule, ira-basis]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: What two steps make up what people call a backdoor Roth?
    choices: [A Roth contribution followed by a withdrawal, A nondeductible traditional IRA contribution followed by a Roth conversion, A 401(k) loan followed by an IRA deposit, A spousal IRA followed by a rollover]
    answer: 1
    explain: The person makes a nondeductible traditional IRA contribution, then converts that IRA money to a Roth IRA.
  - q: Under the pro-rata rule, which balances are counted when figuring the taxable part of a conversion?
    choices: ["Only the IRA being converted", "All your traditional, SEP and SIMPLE IRAs", "Your 401(k) and all IRAs", "Your spouse's IRAs too"]
    answer: 1
    explain: Form 8606 combines all of your own traditional, SEP and SIMPLE IRAs. Workplace plans and a spouse's IRAs are not included.
  - q: "A person has $10,000 of basis and $40,000 of pre-tax money across their IRAs, and converts $10,000. About how much of the conversion is taxable?"
    choices: ["$0", "$2,000", "$8,000", "$10,000"]
    answer: 2
    explain: Basis is $10,000 of $50,000 total, or 20%. So 20% of the conversion is tax-free and 80%, or $8,000, is taxable.
  - q: Which form tracks nondeductible IRA contributions and figures the taxable part of a conversion?
    choices: [Form W-2, Form 8606, Form 1099-INT, Schedule C]
    answer: 1
    explain: Form 8606 records your basis each year and works through the pro-rata calculation.
sources:
  - title: "IRS Publication 590-A: Contributions to Individual Retirement Arrangements (IRAs)"
    url: https://www.irs.gov/publications/p590a
  - title: "IRS Publication 590-B: Distributions from Individual Retirement Arrangements (IRAs)"
    url: https://www.irs.gov/publications/p590b
  - title: "IRS: About Form 8606, Nondeductible IRAs"
    url: https://www.irs.gov/forms-pubs/about-form-8606
---

## Why it matters

People whose income is above the Roth IRA limits cannot contribute to a Roth IRA directly. Some use a two-step process, often called a backdoor Roth, to move money into a Roth IRA anyway. The steps are allowed under separate tax rules, but the tax bill depends on a rule that surprises many people. This lesson explains how it works. It is not a suggestion to use it.

## Core concepts

### The term

"Backdoor Roth" is an informal name, not a term in the tax code. It describes two separate steps that the law allows:

1. Make a nondeductible contribution to a traditional IRA.
2. Convert that traditional IRA money to a Roth IRA.

### Step 1: The nondeductible contribution

Anyone with taxable compensation can contribute to a traditional IRA, up to {{retirement.ira.contribution_limit}} for {{tax_year}}, plus {{retirement.ira.catch_up_50}} if 50 or older. There is no income limit to contribute. Income only limits whether the contribution is deductible. A nondeductible IRA contribution is one you do not deduct. Because you already paid tax on that money, it becomes your IRA basis. Basis is the after-tax amount in your IRAs that will not be taxed again when it comes out.

You report nondeductible contributions on Form 8606 with your tax return. This form keeps a running total of your basis from year to year.

### Step 2: The Roth conversion

A Roth conversion moves money from a traditional IRA to a Roth IRA. There is no income limit on conversions. The pre-tax part of the amount converted is added to your taxable income for the year. Any basis that comes along is not taxed again. Once done, a conversion cannot be undone or recharacterized back to a traditional IRA.

### The pro-rata rule

The pro-rata rule decides how much of a conversion is basis and how much is pre-tax money. You cannot pick and choose which dollars you convert. Instead, the IRS treats every dollar converted as a mix, in the same proportion as all your IRA money.

To find the mix, Form 8606 adds up the value of all your traditional, SEP and SIMPLE IRAs as of December 31 of the year of the conversion. It then adds back the amounts you converted or withdrew during the year. Balances in 401(k), 403(b) and 457(b) plans are not counted. Your spouse's IRAs are not counted either.

So if you have a large pre-tax IRA from an old job, most of any conversion will be taxable, even if you just added after-tax money. Some workplace plans accept rollovers of pre-tax IRA money. If that money moves into such a plan before December 31, it is no longer counted in the pro-rata math. Whether a plan accepts those rollovers is up to the plan.

### Other details

- **Earnings in between.** If the money earns interest or gains before you convert, those earnings are pre-tax and taxable on conversion.
- **Five-year periods.** Each conversion starts its own five-year period. If you are under 59½ and withdraw converted pre-tax amounts within five years, an additional tax can apply.
- **Records.** Keep every Form 8606. Without them, you may have trouble proving your basis decades later.
- **Views differ.** Some tax professionals raise questions about doing the two steps close together. Others see no issue. The IRS publications describe each step's rules separately.

## Key formulas

The tax-free share of a conversion is your total basis divided by the total of all your IRA values, as Form 8606 defines them.

```formula
Tax-free share = Total basis ÷ (Year-end value of all traditional, SEP and SIMPLE IRAs + Amounts converted or withdrawn during the year)
```

Then split the conversion.

```formula
Tax-free part = Amount converted × Tax-free share
Taxable part = Amount converted − Tax-free part
```

Any basis not used carries forward to later years.

```formula
Basis carried forward = Total basis − Tax-free part
```

## Worked example

Mei is 39, single and lives on the West Coast. Her MAGI is above the end of the single Roth phase-out range, {{retirement.roth_ira.income_phaseout|single.end}}, so she cannot contribute to a Roth IRA directly. She has a rollover IRA from a former job worth $45,000, all pre-tax. The amounts below are made up, and to keep the math simple, her accounts earn nothing during the year.

**Step 1.** Mei contributes $5,000 to a new traditional IRA and does not deduct it. She may put in less than the maximum if she wants. Her basis is now $5,000. She records it on Form 8606.

**Step 2.** A few weeks later, she converts the $5,000 to a Roth IRA.

**Step 3: Apply the pro-rata rule.** On December 31, her traditional IRAs hold $45,000, the old rollover IRA. She converted $5,000 during the year.

- Total for the formula: $45,000 + $5,000 = $50,000
- Tax-free share: $5,000 ÷ $50,000 = 10%
- Tax-free part: $5,000 × 10% = $500
- Taxable part: $5,000 − $500 = $4,500

Mei adds $4,500 to her taxable income for the year. Her remaining basis of $4,500 stays with her traditional IRAs for later years.

**A different version.** Suppose Mei had moved the $45,000 rollover IRA into her current employer's 401(k) before December 31, and the plan accepted it. Her year-end traditional IRA total would be $0. The tax-free share would be $5,000 ÷ $5,000 = 100%. None of the conversion would be taxable.

The same steps produce very different tax results depending on what else is in your IRAs at year-end.

## Common mistakes

- Looking only at the IRA being converted and ignoring other traditional, SEP and SIMPLE IRAs.
- Using the balance on the conversion date instead of the December 31 value.
- Not filing Form 8606, which can lead to paying tax twice on the same money.
- Forgetting that earnings before the conversion are taxable.
- Assuming a conversion can be undone later if the tax bill is a surprise.

## Try it

- [See Mei's IRA limits and Roth eligibility](calc:retirement.accounts.limit_checker?birth_year=1987&filing_status=single&magi=210000&prior_year_fica_wages=205000&covered_by_plan=true&spouse_covered=false&planned_deferral=20000&planned_ira=5000)

The checker shows whether a direct Roth contribution is allowed at Mei's income and whether a traditional contribution would be deductible.
