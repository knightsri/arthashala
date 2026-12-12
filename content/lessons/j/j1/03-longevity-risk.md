---
id: j1-longevity-risk
title: Longevity risk
track: J
module: J1
order: 3
reading_time: 7
level: basic
objectives:
  - Define longevity risk and explain why life expectancy is a poor planning age
  - Choose a planning horizon for a single person or a couple
  - Test how long savings last at different withdrawal amounts
calculators: [retirement.withdrawal.explorer, retirement.needs.analysis]
glossary: [longevity-risk, life-expectancy, planning-horizon, withdrawal-rate, lifetime-income]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: If your life expectancy is 86, about how likely are you to live past 86?
    choices: [Almost no chance, Roughly half, Certain, Exactly 10%]
    answer: 1
    explain: Life expectancy is an average. Roughly half of people in the group live longer than it, which is why it is a risky planning age.
  - q: Why do couples often use a longer planning horizon than single people?
    choices: [Couples spend less, The chance that at least one partner lives a long time is higher than for either person alone, Couples get a larger tax deduction, Couples cannot outlive their savings]
    answer: 1
    explain: With two people, the plan must last until the second death. The odds that one of the two reaches an advanced age are higher.
  - q: Which income source is designed to continue for as long as you live?
    choices: [A savings account, A brokerage account, Social Security retirement benefits, A certificate of deposit]
    answer: 2
    explain: Social Security retirement benefits are paid for life. Savings accounts and investments last only as long as the balance does.
  - q: What usually happens to how long savings last when you raise the yearly withdrawal?
    choices: [They last longer, They last the same, They run out sooner, It has no effect if returns are positive]
    answer: 2
    explain: Larger withdrawals drain the balance faster, so the money runs out at a younger age.
sources:
  - title: "SSA: Life expectancy calculator"
    url: https://www.ssa.gov/OACT/population/longevity.html
  - title: "SSA: my Social Security (personal benefit estimates)"
    url: https://www.ssa.gov/myaccount/
  - title: "U.S. Department of Labor, EBSA: Top 10 Ways to Prepare for Retirement"
    url: https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/top-10-ways-to-prepare-for-retirement
---

## Why it matters

No one knows how long they will live. If you plan for too short a retirement, you may run out of savings in your late 80s or 90s, when going back to work is hard or impossible. Planning for a long life costs more today but protects you later.

## Core concepts

### Longevity risk

Longevity risk is the chance that you live longer than your money lasts. It is a strange kind of risk because it comes from good news: a long, healthy life. The longer you live, the more years of spending your savings must cover.

### Life expectancy is an average

Life expectancy is the average number of years people of a given age and sex are expected to live. Because it is an average, roughly half of people outlive it. Some outlive it by 10 years or more. If you plan to run out of money right at your life expectancy, you have about a coin-flip chance of running short. The Social Security Administration has a free calculator that shows average life expectancy by birth date.

Your own outlook may differ from the average. Health, family history and habits all play a part. Still, no one can know their own lifespan, so planners build in a cushion.

### The planning horizon

The planning horizon is the age your plan is built to reach. Many planners use an age well past average life expectancy, such as 95 or even 100. That is a planning choice, not a rule. Couples have a special issue. The plan must last until the second partner dies. The chance that at least one of two people reaches an advanced age is higher than for either one alone. So couples often plan for a longer horizon.

### Withdrawal rate

Your withdrawal rate is the share of your savings you take out in the first year of retirement. For example, taking $40,000 from $1,000,000 is a 4% withdrawal rate. In many studies, that first-year amount then rises with inflation each year. A commonly cited research reference is {{benchmarks.retirement.withdrawal_rate_reference}}. It came from studies of past market returns. It is a reference point, not a rule or a guarantee. A lower rate generally makes savings last longer.

### Lifetime income

Lifetime income is income that keeps coming as long as you live, no matter how long that is. Social Security retirement benefits are paid for life and adjust for inflation. Some pensions pay for life too. Lifetime income is a natural hedge against longevity risk because it does not run out. Social Security pays a larger monthly benefit the longer you wait to claim, up to a set age. A later module covers claiming choices and other income options.

### Deterministic tools have limits

The calculators here use one steady return and one steady inflation rate. Real returns jump around, and a bad stretch early in retirement can shorten how long money lasts. The next lesson covers that risk. Later tools in the app show ranges and simulations.

## Key formulas

The withdrawal rate is the first-year withdrawal divided by the starting balance.

```formula
Withdrawal rate = First-year withdrawal ÷ Starting balance
```

Each year, the balance falls by the withdrawal, then grows by the return. The withdrawal then rises with inflation.

```formula
Balance next year = (Balance − Withdrawal) × (1 + return)
Next withdrawal = Withdrawal × (1 + inflation)
```

The largest first-year withdrawal that lasts exactly n years (rising with inflation g, earning return r, taken at the start of each year) is the savings target formula from Lesson 1, solved the other way.

```formula
Sustainable first withdrawal = Balance ÷ ([1 − ((1 + g) ÷ (1 + r))^n] ÷ (r − g) × (1 + r))
```

## Worked example

Grace and Femi are both 64 and live in a suburb. They have $750,000 saved and want to start withdrawals this year. Every rate below is an assumption for this example: a 5% return and 3% inflation each year.

**Plan A: $37,500 a year.** That is a 5% withdrawal rate. The amount rises 3% each year. Following the balance year by year, the money lasts through age 87. In the year they turn 88, the account cannot cover the full withdrawal. If either of them lives into their 90s, that is a problem.

**Plan B: $33,000 a year.** That is a 4.4% withdrawal rate. The money now lasts through age 92 and runs short at 93. That is better, but it still falls short of a horizon of 95.

**Plan C: plan to age 95.** They want the money to cover 31 withdrawals, from age 64 through age 94. Using the sustainable withdrawal formula with r = 5%, g = 3% and n = 31, the first-year amount is about $31,800. That is a withdrawal rate of about 4.2%.

| Plan | First-year withdrawal | Rate | Money lasts through about age |
|---|---|---|---|
| A | $37,500 | 5.0% | 87 |
| B | $33,000 | 4.4% | 92 |
| C | $31,800 | 4.2% | 94 |

The gap between Plan A and Plan C is only $5,700 a year at the start. Over a long life, it buys seven more years of income.

**Other levers.** Grace and Femi could also delay one or both Social Security claims to get larger lifetime checks. They could plan to spend more early and less later, or keep some part-time work. Each option shifts how much of their spending depends on savings that can run out.

## Common mistakes

- Using average life expectancy as the planning age.
- Planning a couple's horizon around only one partner.
- Treating a commonly cited withdrawal rate as a guarantee.
- Forgetting that a deterministic projection assumes every year earns the same return.
- Ignoring lifetime income sources, which reduce how much must come from savings.

## Try it

- [Plan A: $37,500 a year from $750,000](calc:retirement.withdrawal.explorer?portfolio=750000&withdrawal_rate=5&annual_return=5&inflation=3&years=31)
- [Plan C: about $31,800 a year from $750,000](calc:retirement.withdrawal.explorer?portfolio=750000&withdrawal_rate=4.24&annual_return=5&inflation=3&years=31)
- [Test a longer horizon in the needs analysis](calc:retirement.needs.analysis?current_age=64&retirement_age=64&life_expectancy=95&current_income=90000&method=expense&annual_expenses=62000&other_income=30200&inflation=3&return_pre=5&return_post=5&current_savings=750000&annual_contribution=0)

Change the years or the planning age and watch when the money runs out.
