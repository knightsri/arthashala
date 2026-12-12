---
id: a3-compounding-frequency-apr-apy
title: Compounding frequency and APR vs APY
track: A
module: A3
order: 3
reading_time: 7
level: basic
objectives:
  - Explain how compounding more often changes growth
  - Tell the difference between APR and APY
  - Convert a stated yearly rate into an effective yearly rate
calculators: [tvm.core.solver]
glossary: [compounding-frequency, periodic-rate, apr, apy, effective-annual-rate]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Two savings accounts both say 6%. One compounds yearly, one monthly. Which earns more?
    choices:
      - The yearly one
      - The monthly one
      - They earn exactly the same
      - It depends on the bank's size
    answer: 1
    explain: Monthly compounding adds interest sooner, so later interest is earned on a slightly bigger balance.
  - q: What does APY show that APR does not?
    choices:
      - The effect of compounding within the year
      - The bank's fees for closing an account
      - The tax on interest
      - The inflation rate
    answer: 0
    explain: APY includes compounding. It is the yearly growth you actually get. A stated APR does not include compounding.
  - q: A card charges 24% APR, with interest added monthly. About what is the effective yearly rate if no payments were made?
    choices:
      - 24%
      - About 26.8%
      - About 30%
      - 2%
    answer: 1
    explain: (1 + 0.24 ÷ 12)^12 − 1 is about 0.2682, or 26.82%.
  - q: When comparing two savings accounts, which number is the fairer comparison?
    choices:
      - The stated rate before compounding
      - APY
      - The minimum deposit
      - The number of branches
    answer: 1
    explain: APY puts both accounts on the same yearly basis, compounding included.
sources:
  - title: CFPB - What is the difference between a loan interest rate and the APR?
    url: https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loans-interest-rate-and-its-apr-en-733/
  - title: CFPB - Truth in Savings (Regulation DD)
    url: https://www.consumerfinance.gov/rules-policy/regulations/1030/
  - title: Investor.gov glossary - Compound interest
    url: https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest
---

## Why it matters

Two accounts or loans can show the same rate and still cost or pay different amounts. The difference is how often interest is added. Knowing APR from APY helps you compare offers fairly, whether you are saving or borrowing.

## Core concepts

### Compounding frequency

**Compounding frequency** is how often interest is added to your balance. It might be once a year, four times a year (quarterly), twelve times a year (monthly) or every day. Each time interest is added, the next round of interest is figured on a slightly larger balance.

### The periodic rate

Banks usually state a yearly rate. To compound more often, they split it into a **periodic rate**, which is the rate for one compounding period. A 6% yearly rate compounded monthly means 6% ÷ 12 = 0.5% each month.

### APR: the stated yearly rate

**APR** stands for annual percentage rate. It is a yearly rate that does not include the effect of compounding within the year. For loans, the APR also folds in certain fees, so it is often a better measure of a loan's cost than the interest rate alone. Lenders must show it under federal truth in lending rules.

### APY: what you actually get in a year

**APY** stands for annual percentage yield. It shows how much an account really grows in one year, with compounding included. Banks must show APY on savings and other deposit accounts under federal truth in savings rules. APY is the same idea as the **effective annual rate**: the rate that, compounded once a year, gives the same result.

### Why the gap matters

When APR and compounding are the same, more frequent compounding always means a higher APY. The gap is small at low rates and grows at high rates. That is why the effective cost of a high-rate credit card can be noticeably higher than its APR.

## Key formulas

Effective yearly rate (APY): divide the stated rate by the number of periods, add one, raise to that many periods, then subtract one. Here m is the number of compounding periods per year.

```formula
APY = (1 + APR ÷ m)^m − 1
```

Future value with compounding more than once a year. Use the periodic rate and the total number of periods.

```formula
FV = PV × (1 + APR ÷ m)^(m × years)
```

## Worked example

Samir is 38 and lives in Portland, Oregon, with his husband, Paul. They have $10,000 saved and plan to leave it alone for 5 years. Two accounts both state 6%. One compounds yearly, the other monthly. These rates are examples only.

Samir works out the 5-year balance for several compounding choices.

| Compounding | Periods per year | Balance after 5 years | APY |
|---|---|---|---|
| Yearly | 1 | $13,382.26 | 6.00% |
| Quarterly | 4 | $13,468.55 | 6.14% |
| Monthly | 12 | $13,488.50 | 6.17% |
| Daily | 365 | $13,498.26 | 6.18% |

For monthly compounding:

- Periodic rate: 6% ÷ 12 = 0.5%.
- Periods: 12 × 5 = 60.
- FV = $10,000 × (1.005)^60 = about $13,488.50.
- APY = (1.005)^12 − 1 = about 0.0617, or 6.17%.

Monthly compounding earns about $106 more than yearly compounding over 5 years. Going from monthly to daily adds less than $10 more. So the jump from yearly to monthly matters most.

Now the flip side. Paul has a store card with a **24% APR**, and interest is added monthly. The monthly rate is 24% ÷ 12 = 2%. If a balance sat unpaid for a full year, the effective yearly rate would be (1.02)^12 − 1 = about **26.82%**. That is almost three points more than the APR on the statement.

## Common mistakes

- **Comparing APR on one account with APY on another.** Put both on the same basis first.
- **Using the yearly rate with monthly periods.** Divide the rate by the number of periods per year.
- **Thinking daily compounding is a big deal.** At normal savings rates, daily versus monthly makes little difference.
- **Ignoring compounding on debt.** On high-rate debt, compounding makes the true yearly cost higher than the APR.
- **Forgetting that a loan APR includes some fees.** Two loans with the same interest rate can have different APRs.

## Try it

[Samir's $10,000 for 5 years at 6%, compounded yearly](calc:tvm.core.solver?solve_for=fv&pv=10000&rate=6&n=5&pmt=0&periods_per_year=1)

[The same amount compounded monthly](calc:tvm.core.solver?solve_for=fv&pv=10000&rate=6&n=5&pmt=0&periods_per_year=12)

[The same amount compounded quarterly](calc:tvm.core.solver?solve_for=fv&pv=10000&rate=6&n=5&pmt=0&periods_per_year=4)
