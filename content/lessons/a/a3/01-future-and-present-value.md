---
id: a3-future-and-present-value
title: Future value and present value
track: A
module: A3
order: 1
reading_time: 7
level: basic
objectives:
  - Explain why a dollar today is worth more than a dollar later
  - Compute the future value of a single sum
  - Compute the present value of a future amount
calculators: [tvm.core.solver]
glossary: [time-value-of-money, future-value, present-value, compound-interest, simple-interest, discount-rate]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Why is $1,000 today usually worth more than $1,000 five years from now?
    choices:
      - Money today can be saved or invested and grow, and prices tend to rise
      - Banks charge fees on old money
      - Paper money wears out
      - It is not; they are always worth the same
    answer: 0
    explain: Money you have now can earn a return. Waiting means giving up that growth, and inflation can also shrink what the money buys.
  - q: Deshawn's $5,000 grows to about $8,144 in 10 years at 5%. How much of that is growth?
    choices:
      - $2,500
      - About $3,144
      - $5,000
      - About $8,144
    answer: 1
    explain: $8,144.47 − $5,000 = $3,144.47. Simple interest would have given only $2,500, so compounding added about $644.
  - q: What does present value answer?
    choices:
      - How much a sum today will be worth later
      - How much you need today to reach a set amount later
      - How much interest a bank pays
      - How much inflation will be next year
    answer: 1
    explain: Present value works backward. It shrinks a future amount by the discount rate to find what it is worth now.
  - q: If the discount rate goes up, what happens to the present value of a fixed future amount?
    choices:
      - It goes up
      - It goes down
      - It stays the same
      - It doubles
    answer: 1
    explain: A higher rate means money grows faster, so you need less today to reach the same future amount.
sources:
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
  - title: Investor.gov glossary - Compound interest
    url: https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest
  - title: Investor.gov glossary - Future value
    url: https://www.investor.gov/introduction-investing/investing-basics/glossary/future-value
---

## Why it matters

Almost every money choice compares dollars at different times. Save now or spend now? Take a lump sum or wait for a bigger one? Future value and present value let you put those dollars on the same footing so the comparison is fair.

## Core concepts

### A dollar today beats a dollar tomorrow

The **time value of money** is the idea that money you have now is worth more than the same amount later. There are two reasons. Money today can be saved or invested and grow. And prices tend to rise over time, so a later dollar may buy less.

### Simple interest versus compound interest

**Simple interest** is paid only on the money you first put in. **Compound interest** is paid on the original money and on the interest it has already earned. That is "interest on interest."

Say you put $5,000 in an account that pays 5% a year, compounded once a year.

- Year 1: $5,000 × 1.05 = $5,250.
- Year 2: $5,250 × 1.05 = $5,512.50.
- Year 3: $5,512.50 × 1.05 = about $5,788.13.

Each year's growth is a little bigger than the year before. Over short periods the difference is small. Over decades it becomes huge.

### Future value

**Future value** (FV) is what a sum of money today will grow to by a later date, at a set rate of return. It answers: "If I save this now, what will I have then?"

### Present value

**Present value** (PV) works the other way. It is what a future amount is worth in today's dollars. It answers: "How much do I need to set aside now to have that amount later?"

To find present value, you shrink the future amount using a **discount rate**. That is the yearly rate you could earn on the money, or the rate you use to compare choices. Shrinking a future amount this way is called discounting.

### The four pieces

Every single-sum problem has four parts: present value, future value, the rate per period, and the number of periods. If you know any three, you can find the fourth. The time value of money solver in this app does that for you.

## Key formulas

Future value: multiply today's amount by one plus the rate, raised to the number of periods.

```formula
FV = PV × (1 + r)^n
```

Present value: divide the future amount by one plus the rate, raised to the number of periods.

```formula
PV = FV ÷ (1 + r)^n
```

Here r is the rate per period as a decimal (5% is 0.05) and n is the number of periods. In this lesson the period is one year.

For comparison, simple interest growth is the starting amount times the rate times the years.

```formula
Simple interest = PV × r × n
```

## Worked example

Deshawn is 31 and lives in Atlanta. He works as an electrician. He just finished paying off his truck and has $5,000 he does not need for 10 years.

**Future value.** He wonders what $5,000 could grow to in 10 years at 5% a year, compounded yearly. The rate is an example, not a promise.

FV = $5,000 × (1.05)^10 = $5,000 × 1.62889 = about **$8,144.47**.

The growth is $8,144.47 − $5,000 = $3,144.47. With simple interest, the growth would be $5,000 × 0.05 × 10 = $2,500. Compounding added about $644 more.

**Present value.** Deshawn's daughter is 10. He would like to give her $20,000 for training or school in 8 years. How much would he need to set aside today if the money earns 4% a year?

PV = $20,000 ÷ (1.04)^8 = $20,000 ÷ 1.36857 = about **$14,613.80**.

So $14,613.80 today, growing at 4% a year, becomes about $20,000 in 8 years. He does not have that much to spare. But now he knows his gap. A later lesson shows how monthly deposits can close it.

## Common mistakes

- **Mixing up percent and decimal.** 5% is 0.05 in the formula, not 5.
- **Matching the wrong rate and period.** A yearly rate goes with years. A monthly rate goes with months.
- **Thinking compounding is linear.** Doubling the time more than doubles the growth.
- **Treating example rates as promises.** Real returns change from year to year and can be negative.
- **Forgetting inflation.** A future value is in future dollars. A later lesson shows how to see it in today's buying power.

## Try it

[Grow Deshawn's $5,000 for 10 years at 5%](calc:tvm.core.solver?solve_for=fv&pv=5000&rate=5&n=10&pmt=0&periods_per_year=1)

[Find what Deshawn needs today for $20,000 in 8 years at 4%](calc:tvm.core.solver?solve_for=pv&fv=20000&rate=4&n=8&pmt=0&periods_per_year=1)

Try changing the rate in the second link to 6%. Notice that the present value drops.
