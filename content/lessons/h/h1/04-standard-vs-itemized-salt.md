---
id: h1-standard-vs-itemized-salt
title: Standard vs itemized deductions and the SALT cap
track: H
module: H1
order: 4
reading_time: 8
level: basic
objectives:
  - Decide when itemizing beats the standard deduction
  - Name the main itemized deductions
  - Apply the state and local tax (SALT) cap, including its income-based reduction and floor
  - Explain that the higher SALT cap is temporary under current law
calculators: [tax.deductions.standard_vs_itemized, tax.federal.estimator]
glossary: [standard-deduction, itemized-deductions, salt-cap, modified-adjusted-gross-income, phase-out, sunset]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: When does itemizing lower your federal income tax compared with the standard deduction?
    choices: ["When your total allowed itemized deductions are larger than your standard deduction", "Always", "Only if you own a home", "Only if you are over 65"]
    answer: 0
    explain: You pick whichever is larger. Itemizing helps only when the allowed total, after caps and limits, beats the standard deduction for your status.
  - q: A household paid more in state and local taxes than the SALT cap allows. What happens to the extra?
    choices: ["It becomes a tax credit", "It is carried forward to next year", "It is deducted from AGI instead", "It is not deductible on the federal return"]
    answer: 3
    explain: Only the capped amount counts as an itemized deduction. Anything above the cap gives no federal deduction.
  - q: How does a high MAGI affect the SALT cap under current law?
    choices: ["The cap shrinks as MAGI rises above a threshold but not below a floor", "It has no effect", "The cap doubles", "It removes the cap entirely"]
    answer: 0
    explain: Above a MAGI threshold, the cap is reduced by a set percentage of the excess, but it never falls below a floor amount.
  - q: Which statement about the higher SALT cap is accurate under current law?
    choices: ["It is permanent", "It applies only to renters", "It is temporary and scheduled to revert to a lower flat cap after 2029", "It was repealed in 2025"]
    answer: 2
    explain: Public Law 119-21 raised the cap for 2025 through 2029. Starting in 2030 it is scheduled to return to a lower flat cap unless Congress changes the law.
sources:
  - title: IRS Topic 501, Should I itemize?
    url: https://www.irs.gov/taxtopics/tc501
  - title: Instructions for Schedule A (Form 1040), Itemized Deductions
    url: https://www.irs.gov/instructions/i1040sca
  - title: IRS overview of One Big Beautiful Bill Act provisions
    url: https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions
  - title: Public Law 119-21 (H.R. 1, 119th Congress)
    url: https://www.congress.gov/bill/119th-congress/house-bill/1
---

## Why it matters

Every filer gets to subtract either a flat standard deduction or a list of actual expenses, whichever is larger. Most households take the standard deduction, but homeowners in higher-tax states, big donors and people with large medical bills may do better itemizing. The state and local tax cap is often the deciding factor.

## Core concepts

### The standard deduction

The **standard deduction** is a flat amount set by law for each filing status. For {{tax_year}} it is {{tax.income.standard_deduction|single}} for single filers, {{tax.income.standard_deduction|mfj}} for married filing jointly and {{tax.income.standard_deduction|hoh}} for head of household. Filers age 65 or older, or blind, add an extra amount for each condition. You do not need receipts to take it.

### Itemized deductions

**Itemized deductions** are specific expenses the law lets you subtract instead. You list them on Schedule A. The main ones are:

- **State and local taxes (SALT):** state and local income tax (or sales tax instead, if you choose), plus property taxes on your home and car. These are capped, as explained below.
- **Home mortgage interest:** interest on a loan to buy, build or improve your main or second home, up to a loan-size limit set by law.
- **Gifts to charity:** cash and property given to qualified charities, with limits tied to AGI.
- **Medical and dental costs:** only the part above a percentage of AGI.
- **A few others**, such as certain casualty losses from federally declared disasters.

You pick whichever total is larger: the standard deduction or your allowed itemized deductions.

### The SALT cap

The law limits how much state and local tax you can itemize. This limit is the **SALT cap**. For {{tax_year}} the cap is {{tax.income.salt_cap.amount|mfj}} for most filers, including married filing jointly, and {{tax.income.salt_cap.amount|mfs}} for married filing separately.

Higher-income households get a smaller cap. When **modified adjusted gross income (MAGI)** is above {{tax.income.salt_cap.phaseout_threshold|mfj}} (or {{tax.income.salt_cap.phaseout_threshold|mfs}} if married filing separately), the cap is reduced by {{tax.income.salt_cap.phaseout_rate}} of the amount over that line. This gradual reduction is called a **phase-out**. The cap never drops below a floor of {{tax.income.salt_cap.floor|mfj}} ({{tax.income.salt_cap.floor|mfs}} if married filing separately).

### A temporary rule

The higher cap and its phase-out come from Public Law 119-21, signed in July 2025. Under current law it covers tax years 2025 through 2029, with the cap and threshold rising a little each year. Starting in 2030, the cap is scheduled to return to a flat amount equal to the floor, with no income-based phase-out. A provision with a built-in end date like this is said to **sunset**. Congress can change it before then.

### Other recent changes to itemizing

The same law made the limit on the mortgage loan size permanent. Starting in 2026, it also lets people who take the standard deduction subtract a limited amount of cash gifts to charity, and it adds a small AGI-based floor before itemized charitable gifts count. The Schedule A instructions explain these limits for the current year.

## Key formulas

In words: first find your allowed SALT, then add the other itemized deductions, then compare with the standard deduction.

```formula
SALT cap = max(cap − phase-out rate × max(0, MAGI − threshold), floor)
Allowed SALT = min(SALT paid, SALT cap)
Itemized total = allowed SALT + mortgage interest + charity + other itemized deductions
Deduction used = max(standard deduction, itemized total)
```

## Worked example

Daniel and Mei are married, file jointly, and live in Montclair, New Jersey, with two teenagers. Their combined wages are $230,000, and their MAGI is the same. This year they paid:

- State income tax: $11,000
- Property tax on their home: $13,500
- Mortgage interest: $16,000
- Gifts to charity: $4,000

**Step 1: Total SALT paid.**

```formula
SALT paid = 11,000 + 13,500 = 24,500
```

**Step 2: Find their SALT cap.** Compare their $230,000 MAGI with the threshold of {{tax.income.salt_cap.phaseout_threshold|mfj}}. If MAGI is at or below the threshold, the cap is the full {{tax.income.salt_cap.amount|mfj}}. If it is above, reduce the cap by {{tax.income.salt_cap.phaseout_rate}} of the excess, but not below {{tax.income.salt_cap.floor|mfj}}.

**Step 3: Allowed SALT.** They can deduct the smaller of $24,500 or their cap.

**Step 4: Itemized total.**

```formula
Itemized total = allowed SALT + 16,000 + 4,000
```

**Step 5: Compare.** Set that total against the standard deduction of {{tax.income.standard_deduction|mfj}}. They use whichever is larger.

Open the standard vs itemized calculator to see their cap, their allowed SALT and which choice wins for {{tax_year}}. Then try changing `magi` to 650000 to see how the phase-out shrinks the cap for a higher-income household with the same bills.

## Common mistakes

- **Itemizing when the standard deduction is larger.** Itemizing is a choice, not a requirement. Compare the totals every year.
- **Adding up all state and local taxes without the cap.** Only the capped amount counts.
- **Forgetting the phase-out.** High earners may get a smaller cap than the headline amount, down to the floor.
- **Counting both state income tax and sales tax.** You choose one or the other, not both.
- **Treating the higher cap as permanent.** Under current law it is scheduled to drop after 2029.

## Try it

[Open standard vs itemized with Daniel and Mei's numbers](calc:tax.deductions.standard_vs_itemized?filing_status=mfj&magi=230000&salt_paid=24500&mortgage_interest=16000&charity=4000)

[Open the same example at a higher income](calc:tax.deductions.standard_vs_itemized?filing_status=mfj&magi=650000&salt_paid=24500&mortgage_interest=16000&charity=4000)

[See the full return in the estimator](calc:tax.federal.estimator?filing_status=mfj&wages=230000&itemize=auto&salt_paid=24500&mortgage_interest=16000&charity=4000)
