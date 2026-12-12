---
id: j1-sequence-of-returns-risk
title: Sequence of returns risk
track: J
module: J1
order: 4
reading_time: 8
level: intermediate
objectives:
  - Explain why the order of returns matters once withdrawals begin
  - Tell the difference between an average return and a compound return
  - Describe why single-path projections understate retirement risk
calculators: [retirement.withdrawal.explorer]
glossary: [sequence-of-returns-risk, arithmetic-average-return, compound-annual-growth-rate, deterministic-projection, monte-carlo-simulation]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Two investors earn the same yearly returns in opposite order and never add or withdraw money. How do their ending balances compare?
    choices: [The one with good years first ends higher, The one with bad years first ends higher, They end the same, It cannot be known]
    answer: 2
    explain: Without cash flows, multiplication order does not matter. The ending balances match.
  - q: When does sequence of returns risk matter most?
    choices: [Only while you are adding money, In the years just before and just after withdrawals begin, Only after age 90, Only when inflation is zero]
    answer: 1
    explain: Losses early in retirement force you to sell more shares at low prices, which shrinks the base that later gains can grow.
  - q: A portfolio gains 50% one year and loses 50% the next. What is true?
    choices: [The arithmetic average is 0% and the portfolio is down 25%, The portfolio is back where it started, The compound return is 50%, The arithmetic average is 25%]
    answer: 0
    explain: The simple average of +50% and -50% is 0%, but $100 becomes $150 and then $75, a 25% loss.
  - q: Why does a calculator that uses one average return understate risk?
    choices: ["It ignores taxes", "It assumes every year earns the same, so it cannot show a bad early sequence", "It uses too high an inflation rate", "It always assumes losses"]
    answer: 1
    explain: A single steady return gives one smooth path. It hides the range of outcomes that different orders of returns produce.
sources:
  - title: "Investor.gov: Asset allocation"
    url: https://www.investor.gov/introduction-investing/getting-started/asset-allocation
  - title: "U.S. Department of Labor, EBSA: Taking the Mystery Out of Retirement Planning"
    url: https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/taking-the-mystery-out-of-retirement-planning
---

## Why it matters

Two retirees can earn the same returns over ten years and end with very different amounts of money. The difference is the order the returns arrive in. A market drop right after you start withdrawals can do lasting damage, even if markets recover later. Knowing this helps you read retirement projections with the right amount of caution.

## Core concepts

### What sequence of returns risk is

Sequence of returns risk is the risk that poor investment returns come at a bad time, usually in the years just before or just after you start withdrawals. When you are only adding money, or doing nothing, a bad year early and a bad year late have the same effect on your final balance. Once you are taking money out, a bad year early hurts more.

### Why order matters with withdrawals

When the market falls and you still need to withdraw, you must sell investments at low prices. Those shares are gone. They are not there to benefit when prices recover. A smaller balance then earns returns on a smaller base for the rest of retirement. A loss late in retirement does less harm because you have fewer years left and you have already taken most of your withdrawals.

### Arithmetic average vs. compound return

The arithmetic average return is the simple average of yearly returns: add them and divide by the number of years. The compound annual growth rate, or CAGR, is the steady yearly rate that would turn your starting balance into your ending balance. Ups and downs pull the compound rate below the simple average. For example, a 50% gain followed by a 50% loss has a simple average of 0%. But $100 becomes $150 and then $75. You lost 25%.

### Deterministic projections

A deterministic projection uses one fixed return and one fixed inflation rate for every year. All the calculators in this module work this way. They are useful for learning and for comparing choices. But they show only one smooth path. They cannot show what happens if the first few years are poor.

### What simulations add

A Monte Carlo simulation runs a plan through thousands of possible return sequences. It then reports a range of outcomes, such as the share of paths where money lasts. That tool comes later in the app. Until then, test your plan at a lower return than you expect. That gives a rough feel for a bad sequence.

### Ways people manage the risk

People use several approaches. Some keep a cash reserve so they do not have to sell investments after a drop. Some adjust withdrawals, spending a little less in down years. Some hold a mix of investments that tends to fall less in a crash. Some cover basic costs with lifetime income such as Social Security. Each approach has costs and trade-offs. A later module covers withdrawal strategies.

## Key formulas

The arithmetic average adds the yearly returns and divides by the number of years.

```formula
Arithmetic average = (R1 + R2 + … + Rn) ÷ n
```

The compound annual growth rate uses the product of the yearly growth factors.

```formula
CAGR = [(1 + R1) × (1 + R2) × … × (1 + Rn)]^(1 ÷ n) − 1
```

With yearly withdrawals taken at the start of each year, the balance follows this path.

```formula
Balance next year = (Balance − Withdrawal) × (1 + this year's return)
```

## Worked example

Lin and Marisol are both 66 and live in different states. Each retires with $600,000. Each withdraws $30,000 in the first year, which is a 5% withdrawal rate, and raises the amount 3% a year for inflation. Over ten years, each withdraws about $343,900 in total.

They earn the same ten yearly returns. The simple average is 6%. Lin gets the returns in one order. Marisol gets the same returns in reverse. These returns are made up for this example.

| Year | Lin's return | Lin's balance at year end | Marisol's return | Marisol's balance at year end |
|---|---|---|---|---|
| 1 | -18% | $467,400 | 16% | $661,200 |
| 2 | -9% | $397,215 | 14% | $718,542 |
| 3 | 4% | $380,004 | 15% | $789,722 |
| 4 | 7% | $371,527 | 12% | $847,773 |
| 5 | 10% | $371,538 | 9% | $887,269 |
| 6 | 9% | $367,068 | 10% | $937,740 |
| 7 | 12% | $370,996 | 7% | $965,052 |
| 8 | 15% | $384,215 | 4% | $965,282 |
| 9 | 14% | $394,682 | -9% | $843,824 |
| 10 | 16% | $412,425 | -18% | $659,838 |

**What happened.** Lin ends with about $412,000. Marisol ends with about $660,000. That is a gap of about $247,000. They had the same returns, the same withdrawals and the same average.

**Check without withdrawals.** If neither took any money out, both would end with about $1,017,500. The order would not matter at all. Withdrawals are what turn the order into a risk.

**Average vs. compound.** The simple average of these returns is 6%. The compound annual growth rate is about 5.4%. The swings cost about 0.6 points a year, even before withdrawals.

**What a single-rate calculator shows.** If you enter $600,000, a 5% withdrawal rate, a 6% return and 3% inflation in the withdrawal explorer, you get one smooth path. It falls between Lin's and Marisol's results. It cannot warn you that a path like Lin's is possible.

## Common mistakes

- Assuming that a good long-run average protects you no matter when the bad years come.
- Using the arithmetic average as if it were the compound growth rate.
- Reading a single projection as a forecast instead of one possible path.
- Keeping withdrawals unchanged after a large early loss without checking the plan.
- Forgetting that the risk starts before retirement, when a large drop can shrink the balance you start with.

## Try it

- [See the smooth 6% path for Lin and Marisol](calc:retirement.withdrawal.explorer?portfolio=600000&withdrawal_rate=5&annual_return=6&inflation=3&years=10)
- [Approximate a weaker sequence with a lower 4% return](calc:retirement.withdrawal.explorer?portfolio=600000&withdrawal_rate=5&annual_return=4&inflation=3&years=30)

Compare the two results. The gap between them is a rough view of how much a bad sequence could matter.
