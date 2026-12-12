---
id: h1-newer-deductions
title: The newer deductions - senior, tips, overtime and car loan interest
track: H
module: H1
order: 6
reading_time: 9
level: intermediate
objectives:
  - Describe the senior, qualified tips, qualified overtime and car loan interest deductions
  - Apply each deduction's cap and income phase-out
  - Explain that these deductions are temporary under current law and end after tax year 2028
calculators: [tax.federal.estimator, tax.federal.marginal_explorer]
glossary: [senior-deduction, qualified-tips, qualified-overtime, car-loan-interest-deduction, phase-out, modified-adjusted-gross-income, sunset]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Can someone who takes the standard deduction also claim the qualified tips deduction?
    choices: ["No, only itemizers can claim it", "Only if they are over 65", "Only if they are self-employed", "Yes, it is allowed whether or not you itemize"]
    answer: 3
    explain: The four newer deductions are taken after AGI and are available to both itemizers and non-itemizers.
  - q: Which part of overtime pay counts as qualified overtime?
    choices: ["Only the premium above the regular rate that federal labor law requires", "All pay for hours over 40", "Only overtime paid in cash", "Any bonus paid at year end"]
    answer: 0
    explain: Only the extra amount above the regular rate (the "half" in time-and-a-half) required under the Fair Labor Standards Act counts. The regular-rate part of overtime hours is still fully taxed.
  - q: Under current law, what is the last tax year these four deductions are available?
    choices: ["2025", "2026", "2028", "They are permanent"]
    answer: 2
    explain: Public Law 119-21 allows them for tax years 2025 through 2028. They are scheduled to end after that unless Congress acts.
  - q: Do the tips and overtime deductions remove those earnings from Social Security and Medicare tax?
    choices: ["Yes, both taxes are removed", "Only Medicare tax is removed", "Only for workers under 30", "No, they reduce federal income tax only"]
    answer: 3
    explain: These deductions lower taxable income for federal income tax. Payroll taxes still apply to the tips and overtime pay.
  - q: Which loan can qualify for the car loan interest deduction?
    choices: ["A loan on a used car bought last year", "A loan taken after 2024 on a new personal-use vehicle with final assembly in the United States", "A lease on any vehicle", "A loan on a work truck used only for business"]
    answer: 1
    explain: The loan must be for a new vehicle for personal use, secured by the vehicle, taken after 2024, and the vehicle must have final assembly in the United States. Leases do not qualify.
sources:
  - title: IRS, One Big Beautiful Bill Act tax deductions for working Americans and seniors
    url: https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors
  - title: IRS overview of One Big Beautiful Bill Act provisions
    url: https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions
  - title: Public Law 119-21 (H.R. 1, 119th Congress)
    url: https://www.congress.gov/bill/119th-congress/house-bill/1
  - title: Instructions for Form 1040 and 1040-SR
    url: https://www.irs.gov/instructions/i1040gi
---

## Why it matters

Public Law 119-21, signed in July 2025, added four new federal deductions aimed at older adults, tipped workers, hourly workers who earn overtime, and buyers of new cars. Each has a cap, an income phase-out and an end date. They can lower the tax bill for many working households, but only if you know the rules.

## Core concepts

### What they have in common

All four deductions are taken after AGI, like the standard deduction. You can claim them whether you take the standard deduction or itemize. They lower taxable income, but they do not lower AGI. Each one shrinks for higher earners through a **phase-out** based on **modified adjusted gross income (MAGI)**.

They are temporary. Under current law, each applies to tax years 2025 through 2028 only. A rule with a built-in end date is said to **sunset**. Congress could extend, change or end them sooner.

They lower federal income tax only. Social Security and Medicare taxes still apply to tips and overtime pay.

### The senior deduction

The **senior deduction** gives each person who is age 65 or older by the end of the year an extra deduction of up to {{tax.income.senior_deduction.amount}}. A married couple where both spouses are 65 or older can claim it twice. It is in addition to the extra standard deduction older filers already get.

- Phase-out: reduced by {{tax.income.senior_deduction.phaseout_rate}} of MAGI above {{tax.income.senior_deduction.phaseout_threshold|single}} for single filers, or {{tax.income.senior_deduction.phaseout_threshold|mfj}} for joint filers.
- The person needs a valid Social Security number, and married people must file jointly.

### The qualified tips deduction

**Qualified tips** are voluntary cash or card tips received in a job that customarily received tips before 2025. The Treasury Department publishes the list of such jobs. Tips must be reported to the IRS, for example on a W-2 or 1099. Mandatory service charges do not count.

- Cap: {{tax.income.tips_deduction.cap}} per return.
- Phase-out: reduced by {{tax.income.tips_deduction.phaseout_rate}} of MAGI above {{tax.income.tips_deduction.phaseout_threshold|single}} for single filers, or {{tax.income.tips_deduction.phaseout_threshold|mfj}} for joint filers.
- A valid Social Security number is required, married people must file jointly, and some self-employed service businesses are excluded.

### The qualified overtime deduction

**Qualified overtime** is only the premium part of overtime pay required by the Fair Labor Standards Act. If you earn time-and-a-half, the "half" is qualified; the regular-rate part is not. Overtime paid only because of a union contract or state law, beyond what federal law requires, does not count.

- Cap: {{tax.income.overtime_deduction.cap|single}} for single filers, {{tax.income.overtime_deduction.cap|mfj}} for joint filers.
- Phase-out: reduced by {{tax.income.overtime_deduction.phaseout_rate}} of MAGI above {{tax.income.overtime_deduction.phaseout_threshold|single}} for single filers, or {{tax.income.overtime_deduction.phaseout_threshold|mfj}} for joint filers.
- A valid Social Security number is required, and married people must file jointly.

### The car loan interest deduction

The **car loan interest deduction** lets you deduct interest on a loan for a new car, minivan, van, SUV, pickup or motorcycle that you use for personal travel. The loan must be taken out after 2024 and secured by the vehicle. The vehicle must have its final assembly in the United States, and you report its vehicle identification number on your return. Used vehicles and leases do not qualify.

- Cap: {{tax.income.car_loan_interest.cap}} of interest per year.
- Phase-out: reduced by {{tax.income.car_loan_interest.phaseout_rate}} of MAGI above {{tax.income.car_loan_interest.phaseout_threshold|single}} for single filers, or {{tax.income.car_loan_interest.phaseout_threshold|mfj}} for joint filers.

## Key formulas

Each deduction follows the same pattern: start with the smaller of what you had and the cap, then subtract the phase-out.

```formula
Phase-out reduction = phase-out rate × max(0, MAGI − threshold)
Deduction = max(0, min(amount you had, cap) − phase-out reduction)
```

For overtime, "amount you had" is only the premium:

```formula
Qualified overtime = overtime hours × (overtime rate − regular rate)
```

## Worked example

Marcus and Hana are married, file jointly and live in Las Vegas. Marcus is a restaurant server; his W-2 shows $18,000 in reported tips. Hana is a warehouse shift lead paid $30 an hour. This year she worked 300 overtime hours at $45 an hour. In March they bought a new pickup assembled in the United States with a loan, and they paid $2,400 in interest this year. Their combined wages, including tips and all overtime pay, are $104,000. They take the standard deduction, and MAGI equals AGI.

**Step 1: Qualified overtime.** Only the premium counts.

```formula
Qualified overtime = 300 × (45 − 30) = 4,500
```

**Step 2: Apply the caps.** Tips: the smaller of $18,000 or {{tax.income.tips_deduction.cap}}. Overtime: the smaller of $4,500 or {{tax.income.overtime_deduction.cap|mfj}}. Car loan interest: the smaller of $2,400 or {{tax.income.car_loan_interest.cap}}.

**Step 3: Check each phase-out.** Compare their $104,000 MAGI with each joint threshold: {{tax.income.tips_deduction.phaseout_threshold|mfj}} for tips, {{tax.income.overtime_deduction.phaseout_threshold|mfj}} for overtime and {{tax.income.car_loan_interest.phaseout_threshold|mfj}} for car loan interest. Where MAGI is below the line, there is no reduction.

**Step 4: Taxable income.**

```formula
Taxable income = 104,000 − {{tax.income.standard_deduction|mfj}} − tips deduction − overtime deduction − car loan interest deduction
```

Their AGI stays at $104,000. Open the estimator to see their {{tax_year}} tax with and without these deductions. If you want to see the value of the deductions alone, open the second link, which sets them to zero.

Hana's father, Ray, is 70, single and lives in Reno. His pension and other taxable income come to $58,000. He gets the extra standard deduction for age plus the senior deduction of up to {{tax.income.senior_deduction.amount}}, reduced by {{tax.income.senior_deduction.phaseout_rate}} of any MAGI above {{tax.income.senior_deduction.phaseout_threshold|single}}. The third link reproduces his case.

## Common mistakes

- **Deducting all overtime pay.** Only the premium above the regular rate, as required by federal labor law, counts.
- **Assuming tips are free of all tax.** Social Security, Medicare and most state income taxes still apply.
- **Claiming car loan interest on a used car, a lease or a vehicle assembled abroad.** None qualify.
- **Filing separately while married.** The senior, tips and overtime deductions require a joint return for married filers.
- **Planning on these deductions past 2028.** Under current law they end after tax year 2028.

## Try it

[Open the estimator with Marcus and Hana's deductions](calc:tax.federal.estimator?filing_status=mfj&wages=104000&qualified_tips=18000&qualified_overtime=4500&car_loan_interest=2400)

[Open the same household without the newer deductions](calc:tax.federal.estimator?filing_status=mfj&wages=104000&qualified_tips=0&qualified_overtime=0&car_loan_interest=0)

[Open the estimator with Ray's numbers](calc:tax.federal.estimator?filing_status=single&other_income=58000&age65_count=1)
