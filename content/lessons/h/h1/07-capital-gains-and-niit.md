---
id: h1-capital-gains-and-niit
title: Capital gains, qualified dividends and the net investment income tax
track: H
module: H1
order: 7
reading_time: 9
level: intermediate
objectives:
  - Tell short-term gains from long-term gains and explain why the difference matters
  - Explain how long-term gains and qualified dividends stack on top of ordinary income
  - Describe when the net investment income tax applies
calculators: [tax.capital_gains.estimator, tax.federal.estimator]
glossary: [capital-gain, cost-basis, holding-period, short-term-capital-gain, long-term-capital-gain, qualified-dividend, net-investment-income-tax, modified-adjusted-gross-income]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Shares were bought on March 10 one year and sold on March 10 the next year. How is the gain treated?
    choices: ["Long-term, because it was held a year", "Tax-free", "Short-term, because long-term requires more than one year", "It depends on the state"]
    answer: 2
    explain: Long-term treatment requires holding the asset for more than one year. Selling exactly one year later is still short-term.
  - q: How are short-term capital gains taxed?
    choices: ["At ordinary income tax rates", "At the long-term capital gains rates", "They are never taxed", "Only by the net investment income tax"]
    answer: 0
    explain: Short-term gains are taxed like wages, using the regular bracket table.
  - q: Why can two people with the same long-term gain pay different rates on it?
    choices: ["Because the gain rate depends on the stock picked", "Because rates differ by broker", "They cannot; the rate is the same for everyone", "Because the gain rate depends on where total taxable income falls in the capital gains brackets"]
    answer: 3
    explain: Long-term gains stack on top of ordinary income. Where that stack lands in the capital gains brackets sets the rate on each part of the gain.
  - q: The net investment income tax applies to...
    choices: ["The smaller of net investment income or the amount MAGI exceeds a threshold", "All wages", "Only gains on a main home", "Every taxpayer with any dividends"]
    answer: 0
    explain: The tax applies only above a MAGI threshold, and only to the smaller of net investment income or the excess MAGI.
sources:
  - title: IRS Topic 409, Capital gains and losses
    url: https://www.irs.gov/taxtopics/tc409
  - title: IRS Publication 550, Investment Income and Expenses
    url: https://www.irs.gov/publications/p550
  - title: IRS Topic 559, Net investment income tax
    url: https://www.irs.gov/taxtopics/tc559
  - title: IRS Topic 404, Dividends
    url: https://www.irs.gov/taxtopics/tc404
---

## Why it matters

When you sell an investment for more than you paid, or receive dividends, the tax can be much lower than the tax on wages, or it can be the same. The difference depends on how long you held the asset, what kind of dividend you received and how much other income you have. Higher earners may also owe an extra tax on investment income.

## Core concepts

### Capital gains and basis

A **capital gain** is the profit when you sell a capital asset, such as stocks, fund shares or real estate, for more than its **cost basis**. Basis is generally what you paid, plus certain costs like commissions. If you sell for less than basis, you have a capital loss.

```formula
Gain or loss = sale price − cost basis
```

### Short-term vs long-term

The **holding period** is how long you owned the asset. It decides the rate:

- A **short-term capital gain** comes from an asset held one year or less. It is taxed at ordinary income rates, the same brackets as wages.
- A **long-term capital gain** comes from an asset held more than one year. It gets lower rates.

Gains and losses are netted against each other each year. If losses are larger than gains, a limited amount can offset other income, and the rest carries forward.

### Qualified dividends

A **qualified dividend** is a dividend from a U.S. company or certain foreign companies, where you held the shares long enough around the dividend date. Qualified dividends get the same lower rates as long-term gains. Other dividends, called ordinary or nonqualified dividends, are taxed at ordinary rates. Form 1099-DIV shows total dividends in one box and the qualified part in another.

### The capital gains brackets

Long-term gains and qualified dividends have their own bracket table with three rates. Here is the {{tax_year}} table for single filers:

{{table:tax.capital_gains.brackets|single}}

The key idea is **stacking**. Your ordinary taxable income fills the brackets first. Long-term gains and qualified dividends sit on top. Whatever part of that top layer falls in the lowest range gets the lowest rate, the next part gets the middle rate, and so on. Some special assets, such as collectibles, have different rates; see Publication 550.

### The net investment income tax

The **net investment income tax (NIIT)** is an extra {{tax.capital_gains.niit_rate}} tax for higher-income households. It applies when MAGI is above {{tax.capital_gains.niit_threshold|single}} for single filers or {{tax.capital_gains.niit_threshold|mfj}} for joint filers. These thresholds are set in the law and are not adjusted for inflation, so more people cross them over time.

Net investment income includes interest, dividends, capital gains, rents and royalties, minus related expenses. Wages and payouts from retirement plans are not included, though they can raise MAGI.

## Key formulas

In words: ordinary income fills the brackets first; preferential income (long-term gains plus qualified dividends) stacks on top.

```formula
Preferential income = net long-term gains + qualified dividends
Ordinary taxable income = taxable income − preferential income
```

The NIIT uses the smaller of two amounts.

```formula
NIIT = NIIT rate × min(net investment income, max(0, MAGI − NIIT threshold))
```

## Worked example

Ngozi is 58, single, and works as a hospital pharmacist in Atlanta, earning $95,000. This year she sold fund shares she had held for six years, for a long-term gain of $20,000. She also sold shares she had held for five months, for a short-term gain of $2,000. Her taxable account paid $3,000 in dividends, all qualified. She takes the standard deduction.

**Step 1: Total income and AGI.**

```formula
AGI = 95,000 + 20,000 + 2,000 + 3,000 = 120,000
```

**Step 2: Taxable income.**

```formula
Taxable income = 120,000 − {{tax.income.standard_deduction|single}}
```

**Step 3: Split it.** Her preferential income is $20,000 + $3,000 = $23,000. The rest, including the $2,000 short-term gain, is ordinary.

```formula
Ordinary taxable income = taxable income − 23,000
```

**Step 4: Tax each layer.** The ordinary layer uses the regular single brackets. The $23,000 layer sits on top and uses the capital gains table above, starting where the ordinary layer ends.

**Step 5: Check the NIIT.** Her MAGI is $120,000. Compare it with {{tax.capital_gains.niit_threshold|single}}. If MAGI is not above the threshold, no NIIT is due.

Open the estimator to see Ngozi's full {{tax_year}} tax with each layer.

**A higher-income variation.** Suppose in a later year Ngozi's ordinary taxable income is $150,000, she has a $90,000 long-term gain, and her MAGI is $260,000. More of the gain lands in higher capital gains ranges, and now MAGI may be above the NIIT threshold. The NIIT would apply to the smaller of her $90,000 of investment income or her MAGI above {{tax.capital_gains.niit_threshold|single}}. The capital gains estimator link below shows both effects.

## Common mistakes

- **Selling one day too early.** Long-term status needs more than one year. Exactly one year is still short-term.
- **Assuming all dividends get the lower rate.** Only qualified dividends do. Check the qualified box on Form 1099-DIV.
- **Forgetting basis.** Without the right basis, you may report the whole sale price as gain. Reinvested dividends add to basis.
- **Thinking a gain is taxed at one flat rate.** Gains stack on other income and can be split across more than one rate.
- **Overlooking the NIIT.** Its thresholds are fixed in the law, so rising incomes can cross them.

## Try it

[Open the estimator with Ngozi's year](calc:tax.federal.estimator?filing_status=single&wages=95000&lt_gains=20000&st_gains=2000&ordinary_dividends=3000&qualified_dividends=3000)

[Open the capital gains estimator with the higher-income variation](calc:tax.capital_gains.estimator?filing_status=single&ordinary_taxable_income=150000&lt_gains=90000&st_gains=0&magi=260000)
