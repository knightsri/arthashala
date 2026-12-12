---
id: a3-nominal-vs-real-returns
title: Nominal vs real returns and inflation
track: A
module: A3
order: 4
reading_time: 8
level: basic
objectives:
  - Explain how inflation shrinks buying power over time
  - Tell the difference between a nominal return and a real return
  - Convert future dollars into today's dollars
calculators: [tvm.inflation.impact, tvm.inflation.real_return]
glossary: [inflation, purchasing-power, consumer-price-index, nominal-return, real-return]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: What is a real return?
    choices:
      - The return before any fees
      - The return after removing the effect of inflation
      - The return shown on a statement
      - A return that is guaranteed
    answer: 1
    explain: A real return tells you how much your buying power grew, not just your dollar balance.
  - q: Eleanor and Ruth spend $50,000 a year now. At 3% inflation, about what will the same lifestyle cost in 20 years?
    choices:
      - $50,000
      - $80,000
      - About $90,306
      - About $150,000
    answer: 2
    explain: $50,000 × (1.03)^20 is about $90,306. Prices compound just like interest.
  - q: A savings account pays 0.5% while inflation runs 3%. What is happening to buying power?
    choices:
      - It is growing about 3.5% a year
      - It is shrinking about 2.4% a year
      - It is unchanged
      - It is growing about 0.5% a year
    answer: 1
    explain: (1.005 ÷ 1.03) − 1 is about −0.0243. The balance grows, but what it buys shrinks.
  - q: Which agency publishes the Consumer Price Index?
    choices:
      - The Bureau of Labor Statistics
      - The SEC
      - FINRA
      - The CFPB
    answer: 0
    explain: The Bureau of Labor Statistics tracks prices across many goods and services and publishes the CPI each month.
sources:
  - title: BLS Consumer Price Index
    url: https://www.bls.gov/cpi/
  - title: BLS CPI inflation calculator
    url: https://www.bls.gov/data/inflation_calculator.htm
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
---

## Why it matters

A balance that doubles sounds great. But if prices also doubled, you can buy no more than before. Inflation is the quiet cost in every long-range plan. Thinking in real terms keeps your goals honest.

## Core concepts

### Inflation and buying power

**Inflation** is the general rise in prices over time. When prices rise, each dollar buys less. What a dollar can buy is called its **purchasing power**. Inflation shrinks purchasing power a little every year, and like interest, the effect compounds.

### How inflation is measured

The most widely used measure in the United States is the **Consumer Price Index** (CPI). The Bureau of Labor Statistics tracks the prices of a large basket of goods and services, such as food, rent, gas and medical care. It publishes the CPI each month. The change in the CPI over a year is the inflation rate people usually quote. Your own inflation can differ, depending on what you buy.

### Nominal versus real

A **nominal return** is the growth you see in dollars, such as the rate on a statement. A **real return** is that growth after removing inflation. It shows how much more you can actually buy.

- If you earn 7% and prices rise 3%, your buying power grows by about 3.9%.
- If you earn 0.5% and prices rise 3%, your buying power shrinks.

### Today's dollars versus future dollars

Future amounts can be shown two ways. Future dollars are the actual number on a future statement. Today's dollars show what that amount would buy at today's prices. Plans are easier to judge in today's dollars, because you know what today's prices feel like.

### Picking an inflation assumption

No one knows future inflation. Planners pick an assumption and test others. This app's default long-run inflation assumption is {{benchmarks.assumptions.inflation}}. That is a planning assumption, not a forecast. The example below uses 3% to keep the math easy to follow.

## Key formulas

Future cost of something: today's price grown by inflation. Here i is the yearly inflation rate and n is the number of years.

```formula
Future cost = Today's cost × (1 + i)^n
```

Today's value of a future amount: shrink it by inflation.

```formula
Today's dollars = Future dollars ÷ (1 + i)^n
```

Exact real return: one plus the nominal return, divided by one plus inflation, minus one.

```formula
Real return = (1 + nominal) ÷ (1 + inflation) − 1
```

A quick estimate is nominal minus inflation. It is close at low rates but a little too high.

```formula
Real return ≈ nominal − inflation
```

## Worked example

Eleanor is 52 and Ruth is 55. They live in Tucson and plan to retire in about 20 years. Today they spend about **$50,000 a year**. They assume 3% inflation for planning.

**What will their lifestyle cost later?**

Future cost = $50,000 × (1.03)^20 = $50,000 × 1.80611 = about **$90,305.56** a year.

The same groceries, utilities and trips will cost about $90,306 in 20 years.

**What will a future $50,000 be worth?**

Today's dollars = $50,000 ÷ (1.03)^20 = about **$27,683.79**.

A fixed $50,000 a year in 20 years would buy only about what $27,684 buys today.

**What is their real return?**

Their savings of $100,000 are assumed to earn 7% a year. That is an example rate, not a promise.

- Exact real return: (1.07 ÷ 1.03) − 1 = about **3.88%**.
- Quick estimate: 7% − 3% = 4%. Close, but a bit high.

In 20 years, $100,000 at 7% grows to about **$386,968** in future dollars. In today's dollars, that is $386,968 ÷ (1.03)^20 = about **$214,255**. That smaller number is what matters for their plan. It is the same result as growing $100,000 at the 3.88% real return.

## Common mistakes

- **Planning in future dollars without saying so.** A big future balance can look like enough when it is not.
- **Forgetting that costs grow too.** A goal priced at today's cost will be short later.
- **Using nominal minus inflation at high rates.** The shortcut drifts further from the exact answer as rates rise.
- **Assuming one inflation rate fits everyone.** Health care, rent and tuition can rise faster than the CPI as a whole.
- **Treating cash as risk-free over long periods.** If the rate is below inflation, buying power shrinks every year.

## Try it

[See what $50,000 of spending costs in 20 years at 3% inflation](calc:tvm.inflation.impact?amount=50000&years=20&inflation=3)

[Find the real return on 7% with 3% inflation](calc:tvm.inflation.real_return?nominal=7&inflation=3)

[Check a 0.5% savings rate against 3% inflation](calc:tvm.inflation.real_return?nominal=0.5&inflation=3)
