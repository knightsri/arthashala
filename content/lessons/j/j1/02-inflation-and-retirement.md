---
id: j1-inflation-and-retirement
title: Inflation and retirement
track: J
module: J1
order: 2
reading_time: 7
level: basic
objectives:
  - Explain how inflation shrinks the buying power of a fixed income
  - Grow a spending target from today's dollars to future dollars
  - Compare income sources that adjust for inflation with those that do not
calculators: [retirement.needs.analysis, retirement.withdrawal.explorer]
glossary: [purchasing-power, todays-dollars, cost-of-living-adjustment, real-return]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: A pension pays the same dollar amount every year with no adjustment. What happens to its buying power when prices rise?
    choices: [It rises, It stays the same, It falls, It depends on the stock market]
    answer: 2
    explain: A fixed payment buys less each year that prices go up, so its buying power falls.
  - q: Why does a small change in the inflation assumption matter so much in retirement planning?
    choices: [Because it compounds over many years, Because inflation is set by law, Because it only affects taxes, Because it changes your Social Security start age]
    answer: 0
    explain: Inflation compounds. Over 30 or more years, a one-point change grows into a large difference in future costs.
  - q: Your savings earn 6% and prices rise 3%. Roughly what is your real return?
    choices: [9%, 6%, About 3%, 0%]
    answer: 2
    explain: The real return is roughly the nominal return minus inflation. The exact figure is a little under 3%.
  - q: What does "today's dollars" mean in a projection?
    choices: [Amounts shown after removing the effect of future inflation, Amounts shown in a foreign currency, Amounts after income taxes, Only the money in your bank account today]
    answer: 0
    explain: Today's dollars show future amounts in terms of what they would buy now, which makes them easier to compare.
sources:
  - title: "SSA: Cost-of-living adjustment (COLA) information"
    url: https://www.ssa.gov/cola/
  - title: "U.S. Department of Labor, EBSA: Taking the Mystery Out of Retirement Planning"
    url: https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/taking-the-mystery-out-of-retirement-planning
  - title: "Investor.gov: Compound interest calculator"
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
---

## Why it matters

Inflation is the general rise in prices over time. A grocery bill that costs $100 today may cost far more in 20 years. Retirement can last decades, so even modest inflation can double your costs before it ends. A plan that ignores inflation can look fine on paper and still run short.

## Core concepts

### Purchasing power

Purchasing power is how much a dollar can buy. When prices rise, each dollar buys less. A paycheck that rises with prices keeps its purchasing power. A fixed income slowly loses it. In retirement, many people stop getting raises, so this matters more than it did while they were working.

### Today's dollars vs. future dollars

Planners show numbers two ways. Today's dollars show what a future amount would buy at current prices. Future dollars, also called nominal dollars, show the actual number you will see on a statement. Both are correct. The mistake is mixing them in one calculation. If your spending target is in today's dollars, your savings target must be adjusted to match.

### Income that adjusts and income that does not

A cost-of-living adjustment, or COLA, is a yearly increase in a payment meant to keep up with prices. Social Security benefits get a COLA each year based on a price index. The most recent adjustment was {{social_security.cola}}. Many private pensions and most fixed annuities do not adjust. Some public pensions adjust only partly or up to a cap. Knowing which of your income sources adjust tells you how much of your plan is exposed to inflation.

### Real rate of return

The real rate of return is what your money earns after inflation. If your savings earn 5% and prices rise 3%, your buying power grows by only about 2%. Retirement plans that use real returns work in today's dollars from start to finish.

### The inflation assumption is a choice

No one knows future inflation. The app uses a default long-run assumption of {{benchmarks.assumptions.inflation}}, which is a planning convention, not a forecast. It is wise to test your plan at a higher rate too. Health care costs have often risen faster than general prices, so some people use a higher rate for that one line of their budget.

### One average hides real-world swings

Inflation does not arrive at a steady rate. It can spike for a few years and then calm down. The projections in this module use one steady rate. Later tools in the app will show ranges and simulations.

## Key formulas

To grow a cost by inflation, multiply by one plus the rate for each year.

```formula
Future cost = Cost today × (1 + inflation)^years
```

To find what a fixed payment will buy in the future, in today's dollars, divide by the same factor.

```formula
Buying power in today's dollars = Fixed payment ÷ (1 + inflation)^years
```

The exact real return removes inflation from the nominal return.

```formula
Real return = (1 + nominal return) ÷ (1 + inflation) − 1
```

## Worked example

Bao is 58, single and lives in a small town. Bao earns $78,000 a year and spends about $52,000 a year on living costs. Bao plans to retire at 66 and wants a plan that lasts to age 93. Every rate below is an assumption for this example.

**Step 1: Grow the spending target to retirement.** At 3% inflation for 8 years:

$52,000 × (1.03)^8 ≈ $65,900

So Bao's first year of retirement costs about $65,900 in future dollars, even though the lifestyle is the same.

**Step 2: Look further out.** By age 91, which is 33 years from now, the same lifestyle costs about $137,900 a year at 3% inflation. The table shows how much the assumption matters.

| Inflation assumption | First year of retirement (age 66) | At age 91 |
|---|---|---|
| 2% | about $60,900 | about $100,000 |
| 3% | about $65,900 | about $137,900 |
| 4% | about $71,200 | about $189,700 |

**Step 3: Check each income source.** Bao has a pension from a former employer that pays $18,000 a year with no COLA. At 3% inflation, here is what it will buy in today's dollars:

- After 10 years: $18,000 ÷ (1.03)^10 ≈ $13,400
- After 20 years: $18,000 ÷ (1.03)^20 ≈ $10,000

The check stays the same, but it buys about 45% less after 20 years. Bao's Social Security benefit, by contrast, gets a yearly COLA, so it roughly keeps pace with prices.

**Step 4: Use a real return.** If Bao's savings earn 5% and inflation is 3%, the real return is (1.05 ÷ 1.03) − 1 ≈ 1.9%. That much smaller number is what actually grows Bao's buying power.

**What this means for the plan.** The savings Bao needs must cover not just today's gap but a gap that widens each year as the pension loses value. Running the needs calculator at 3% and again at 4% shows how sensitive the plan is.

## Common mistakes

- Planning with today's spending and never growing it for inflation.
- Treating a fixed pension as if it will buy the same amount at 85 as it does at 65.
- Comparing a nominal savings projection with a spending target stated in today's dollars.
- Testing only one inflation rate. A plan that works only at a low rate is fragile.
- Assuming every pension has a COLA. Read the plan documents.

## Try it

- [Run Bao's needs analysis at 3% inflation](calc:retirement.needs.analysis?current_age=58&retirement_age=66&life_expectancy=93&current_income=78000&method=expense&annual_expenses=52000&other_income=18000&inflation=3&return_pre=5&return_post=4&current_savings=410000&annual_contribution=12000)
- [Run it again at 4% inflation](calc:retirement.needs.analysis?current_age=58&retirement_age=66&life_expectancy=93&current_income=78000&method=expense&annual_expenses=52000&other_income=18000&inflation=4&return_pre=5&return_post=4&current_savings=410000&annual_contribution=12000)
- [See how inflation changes withdrawals over 27 years](calc:retirement.withdrawal.explorer?portfolio=410000&withdrawal_rate=5&annual_return=5&inflation=3&years=27)

In these links, other income is only the pension, entered at its full amount. That is a simplification. Add Bao's Social Security estimate and see how the result changes.
