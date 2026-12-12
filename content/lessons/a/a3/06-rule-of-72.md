---
id: a3-rule-of-72
title: The rule of 72
track: A
module: A3
order: 6
reading_time: 6
level: basic
objectives:
  - Use the rule of 72 to estimate doubling time in your head
  - Apply it to savings, debt and inflation
  - Know when the shortcut is close and when it drifts
calculators: [tvm.rules.rule_of_72, tvm.core.solver]
glossary: [rule-of-72, doubling-time, compound-interest]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Using the rule of 72, about how long does money take to double at 6% a year?
    choices:
      - 6 years
      - 12 years
      - 72 years
      - 18 years
    answer: 1
    explain: 72 ÷ 6 = 12. The exact answer is about 11.9 years, so the shortcut is very close.
  - q: A card balance grows at 24% a year with no payments. About how fast does it double?
    choices:
      - In about 3 years
      - In about 10 years
      - In about 24 years
      - It never doubles
    answer: 0
    explain: 72 ÷ 24 = 3. The exact answer is about 3.2 years. Debt compounds against you just as savings compound for you.
  - q: If prices rise 3% a year, about how long until they double?
    choices:
      - 3 years
      - 12 years
      - About 24 years
      - 72 years
    answer: 2
    explain: 72 ÷ 3 = 24. The exact answer is about 23.4 years. Half of a dollar's buying power is gone in that time.
  - q: Tomás's $1,000 at 8% for 36 years doubles about how many times?
    choices:
      - Twice
      - Three times
      - Four times
      - Eight times
    answer: 2
    explain: Each doubling takes about 9 years, and 36 ÷ 9 = 4. $1,000 becomes about $16,000. The exact figure is about $15,968.
sources:
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
  - title: Investor.gov glossary - Compound interest
    url: https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest
  - title: CFPB - What is the difference between a loan interest rate and the APR?
    url: https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loans-interest-rate-and-its-apr-en-733/
---

## Why it matters

You will not always have a calculator handy when someone quotes a rate. The rule of 72 lets you size up growth, debt and inflation in a few seconds. It turns a percent into a time frame you can feel.

## Core concepts

### The shortcut

The **rule of 72** says: divide 72 by a yearly rate, and you get roughly how many years it takes for an amount to double. The answer is the **doubling time**.

- At 4%, money doubles in about 72 ÷ 4 = 18 years.
- At 9%, it doubles in about 72 ÷ 9 = 8 years.

Use the rate as a plain number. For 8%, divide by 8, not by 0.08.

### Why it works

Compound interest grows by a percent of a growing balance. The math behind doubling uses logarithms. It happens that 72 divided by the rate lands very close to the exact answer for common rates. 72 is also handy because it divides evenly by 2, 3, 4, 6, 8, 9 and 12.

### Doubling stacks up

Once you know the doubling time, you can count doublings. At 8%, money doubles about every 9 years. Over 36 years, that is 4 doublings: 1, 2, 4, 8, 16. So $1,000 becomes about $16,000. This is why starting early matters so much. An extra doubling at the end is worth as much as everything before it.

### It works on debt and prices too

The rule works on anything that compounds.

- **Debt.** A balance at 24% doubles in about 3 years if nothing is paid.
- **Inflation.** At 3% inflation, prices double in about 24 years. A dollar then buys about half of what it buys now.

### Where it drifts

The shortcut is close for rates from about 4% to 12%. At very low or very high rates it drifts a little. It also assumes the rate stays the same, and real returns rarely do. Use it for quick estimates, not final numbers.

## Key formulas

Rule of 72: divide 72 by the yearly rate in percent.

```formula
Years to double ≈ 72 ÷ Rate
```

Turn it around to find the rate needed to double in a set number of years.

```formula
Rate needed ≈ 72 ÷ Years
```

Exact doubling time, for checking. Here r is the yearly rate as a decimal and ln is the natural log.

```formula
Years to double = ln(2) ÷ ln(1 + r)
```

## Worked example

Tomás is 19 and studies at a community college in Fresno. He works part time and has $1,000 from a summer job. He is curious what time can do with it.

**At 8% a year.** 72 ÷ 8 = **9 years** to double. The exact answer is about 9.01 years. Over 36 years, until he is 55, that is about 4 doublings. $1,000 × 2 × 2 × 2 × 2 = about **$16,000**. The exact figure at a steady 8% is $1,000 × (1.08)^36 = about **$15,968**. The shortcut is off by about $32. The 8% is an example rate, not a promise.

Tomás compares a few rates.

| Rate | Rule of 72 | Exact | What it describes |
|---|---|---|---|
| 2% | 36 years | 35.0 years | Low-rate savings |
| 8% | 9 years | 9.0 years | Example long-term growth |
| 12% | 6 years | 6.1 years | A high example rate |
| 24% | 3 years | 3.2 years | Card debt with no payments |

**The debt side.** Tomás's friend has a $1,000 card balance at 24%. If no payments were made, it would grow to about $2,000 in a little over 3 years. The same math that helps savers hurts borrowers.

**The inflation side.** At 3% inflation, prices double in about 72 ÷ 3 = 24 years. The exact answer is about 23.4 years. A meal that costs $15 today would cost about $30 when Tomás is in his early forties.

## Common mistakes

- **Dividing by the decimal.** Use 72 ÷ 8, not 72 ÷ 0.08.
- **Forgetting it is an estimate.** For exact planning numbers, use the time value of money solver.
- **Assuming steady returns.** Real investment returns go up and down. Doubling can take longer or shorter.
- **Ignoring fees and inflation.** A 7% return with a 1% fee doubles in about 12 years, not about 10.
- **Only using it for savings.** It is just as useful for seeing how fast debt and prices grow.

## Try it

[Rule of 72 at 8%](calc:tvm.rules.rule_of_72?rate=8)

[Check the exact doubling time for $1,000 at 8%](calc:tvm.core.solver?solve_for=n&pv=1000&fv=2000&rate=8&pmt=0&periods_per_year=1)

[Grow Tomás's $1,000 for 36 years at 8%](calc:tvm.core.solver?solve_for=fv&pv=1000&rate=8&n=36&pmt=0&periods_per_year=1)

Try the rule at 24% to see how fast unpaid card debt doubles.
