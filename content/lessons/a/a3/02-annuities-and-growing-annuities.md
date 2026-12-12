---
id: a3-annuities-and-growing-annuities
title: Annuities and growing annuities
track: A
module: A3
order: 2
reading_time: 8
level: intermediate
objectives:
  - Define an annuity as a series of equal payments
  - Compute the future value of regular deposits made at the end or start of each period
  - Explain how deposits that grow each year change the result
calculators: [tvm.core.solver]
glossary: [annuity, ordinary-annuity, annuity-due, growing-annuity, compound-interest]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: In this lesson, what does "annuity" mean?
    choices:
      - An insurance contract sold by an agent
      - A series of equal payments made at regular times
      - A yearly bonus
      - A type of bank fee
    answer: 1
    explain: In time value of money math, an annuity is any stream of equal, evenly spaced payments. The insurance product shares the name but is a different thing.
  - q: Why is an annuity due worth more than an ordinary annuity with the same payments?
    choices:
      - Its payments are bigger
      - Each payment is made one period earlier, so it earns one extra period of growth
      - It has no interest
      - It lasts longer
    answer: 1
    explain: Paying at the start of each period gives every deposit one more period to grow. The result is the ordinary annuity value times (1 + r).
  - q: Rosa saves $300 a month for 20 years at 6%. About how much of her ending balance is growth rather than deposits?
    choices:
      - About $6,600
      - About $66,600
      - $72,000
      - About $138,600
    answer: 1
    explain: She deposits $72,000. The balance is about $138,612, so growth is about $66,612.
  - q: What makes a growing annuity different?
    choices:
      - Each payment rises by a set percent over the one before
      - The interest rate goes up each year
      - Payments stop halfway through
      - It only works with monthly payments
    answer: 0
    explain: A growing annuity has payments that increase at a steady rate, such as raising your deposit 3% each year.
sources:
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
  - title: Investor.gov savings goal calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/savings-goal-calculator
---

## Why it matters

Most people do not save one big lump sum. They save a little every month. Rent, car loans and paychecks also come in regular amounts. Annuity math lets you work out what a steady stream of payments adds up to, or what a stream is worth today.

## Core concepts

### What "annuity" means here

In time value of money math, an **annuity** is a series of equal payments made at regular times, such as $300 every month. The word is also used for an insurance product. That is not what this lesson is about. Here it simply means "steady payments."

### End of period or start of period

Timing matters.

- In an **ordinary annuity**, each payment comes at the end of the period. A loan payment due at month's end is an example.
- In an **annuity due**, each payment comes at the start of the period. Rent paid on the first of the month is an example.

An annuity due earns a little more, because every payment gets one extra period of growth.

### Future value of a stream

The future value of an annuity is what all the payments plus their growth add up to at the end. Each deposit grows for a different length of time. The first one grows the longest. The last one barely grows at all. The formula adds all of that up in one step.

### Present value of a stream

You can also ask what a future stream is worth today. That is how a lender decides how big a loan your monthly payment can support. It is also how you can tell how much savings would fund a set monthly income for a number of years.

### Growing annuities

A **growing annuity** is a stream where each payment rises by a set percent. Many people raise their savings each year when they get a raise. Growing payments can make a big difference over long periods.

## Key formulas

Future value of an ordinary annuity: the payment times a "growth factor" that counts each deposit's growth. Here P is the payment per period, r is the rate per period and n is the number of payments.

```formula
FV = P × ((1 + r)^n − 1) ÷ r
```

Future value of an annuity due: the same, times one more period of growth.

```formula
FV(due) = P × ((1 + r)^n − 1) ÷ r × (1 + r)
```

Present value of an ordinary annuity: what the stream is worth today.

```formula
PV = P × (1 − (1 + r)^(−n)) ÷ r
```

Future value of a growing annuity, with first payment P at the end of period one, rising by g each period. This works when r and g are different.

```formula
FV = P × ((1 + r)^n − (1 + g)^n) ÷ (r − g)
```

For monthly deposits with a yearly rate, use r = yearly rate ÷ 12 and n = years × 12.

## Worked example

Rosa is 45 and runs a food truck in San Antonio. She has no workplace plan, so she sets up her own savings. She can put away **$300 a month for 20 years.** She assumes a 6% yearly return, compounded monthly. That rate is an example, not a promise.

**Deposits at the end of each month.**

- r = 6% ÷ 12 = 0.5% per month, or 0.005.
- n = 20 × 12 = 240 deposits.
- FV = $300 × ((1.005)^240 − 1) ÷ 0.005 = about **$138,612.27**.

She deposits $300 × 240 = $72,000. Growth adds about $66,612.27.

**Deposits at the start of each month.** If she moves her transfer to the first day of each month instead, each deposit grows one extra month.

- FV = $138,612.27 × 1.005 = about **$139,305.33**.

That small timing change adds about $693.

**Growing deposits.** Rosa wonders what happens if she raises her savings 3% each year. To keep the math simple, picture yearly deposits instead of monthly. She puts in $3,600 at the end of year one, then 3% more each year after.

- Level yearly deposits of $3,600 for 20 years at 6%: $3,600 × ((1.06)^20 − 1) ÷ 0.06 = about **$132,428.13**.
- Growing deposits: $3,600 × ((1.06)^20 − (1.03)^20) ÷ (0.06 − 0.03) = about **$168,122.91**.

Her total deposits rise from $72,000 to about $96,733, and her last deposit is about $6,313. But the ending balance grows by about $35,695. Raising savings a little each year has a big effect over two decades.

## Common mistakes

- **Mixing yearly and monthly numbers.** With monthly deposits, use the monthly rate and the number of months.
- **Ignoring timing.** Start-of-period and end-of-period deposits give different results.
- **Confusing the math word with the insurance product.** An "annuity" in a formula is just a payment stream.
- **Using the growing annuity formula when r equals g.** The formula divides by r − g, which would be zero. A different formula is needed for that case.
- **Expecting smooth returns.** Real returns jump around. The formula shows a steady path for planning only.

## Try it

[Rosa's $300 a month for 20 years at 6%, end of month](calc:tvm.core.solver?solve_for=fv&pv=0&pmt=300&rate=6&n=20&periods_per_year=12&timing=end)

[The same deposits at the start of each month](calc:tvm.core.solver?solve_for=fv&pv=0&pmt=300&rate=6&n=20&periods_per_year=12&timing=begin)

[Level yearly deposits of $3,600 for 20 years at 6%](calc:tvm.core.solver?solve_for=fv&pv=0&pmt=3600&rate=6&n=20&periods_per_year=1&timing=end)

The growing deposit case is worked by hand above. The solver handles level payments only.
