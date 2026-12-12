---
id: a3-npv-and-irr
title: NPV and IRR
track: A
module: A3
order: 5
reading_time: 8
level: intermediate
objectives:
  - Lay out a choice as a series of cash flows over time
  - Compute net present value at a chosen discount rate
  - Explain what the internal rate of return tells you and where it falls short
calculators: [tvm.cashflow.npv_irr]
glossary: [cash-flow, discount-rate, net-present-value, internal-rate-of-return, hurdle-rate]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: What does a positive NPV mean?
    choices:
      - The choice loses money in every case
      - At the chosen discount rate, the future benefits are worth more today than the cost
      - The IRR is zero
      - The choice has no risk
    answer: 1
    explain: NPV adds up all cash flows in today's dollars. Above zero means the benefits beat the cost at that rate.
  - q: Kiona's NPV is about $663 at 6% and about −$75 at 10%. What can you say about her IRR?
    choices:
      - It is below 6%
      - It is between 6% and 10%
      - It is above 10%
      - It cannot be found
    answer: 1
    explain: The IRR is the rate where NPV is exactly zero. Since NPV flips from positive to negative between 6% and 10%, the IRR is in between. It is about 9.56%.
  - q: Why is Kiona's NPV much smaller than the simple total of $2,000?
    choices:
      - The calculator made an error
      - Later raises are worth less in today's dollars, so discounting shrinks them
      - Taxes were included
      - The course cost went up
    answer: 1
    explain: Adding $10,000 of raises and subtracting $8,000 ignores timing. Discounting each raise to today gives about $8,663, so NPV is about $663.
  - q: What is a weakness of IRR?
    choices:
      - It ignores the timing of cash flows
      - It cannot be compared with any rate
      - It does not show the size of the gain in dollars
      - It only works for loans
    answer: 2
    explain: A small project and a large one can have the same IRR. NPV shows the dollar size, so the two measures work best together.
sources:
  - title: Investor.gov glossary - Future value
    url: https://www.investor.gov/introduction-investing/investing-basics/glossary/future-value
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
---

## Why it matters

Some choices cost money now and pay back over several years. A training course, solar panels or a used truck for a side business are common examples. NPV and IRR help you judge whether the later payback is worth the cost today, once you count the time value of money.

## Core concepts

### Choices as cash flows

A **cash flow** is money moving in or out at a certain time. To study a choice, list every cash flow by year. Money you pay out is negative. Money you get back is positive. Year 0 means today.

### Net present value

**Net present value** (NPV) takes each future cash flow, shrinks it to today's dollars using a discount rate, and adds them all up, including today's cost.

- NPV above zero: the choice beats your discount rate.
- NPV below zero: it falls short of your discount rate.
- NPV at zero: it exactly matches your discount rate.

### Choosing a discount rate

The **discount rate** is the yearly return you could get from your next-best use of the money. It is sometimes called a **hurdle rate**, because a choice has to clear it to be worth doing. If you would otherwise pay down a 7% loan, 7% is a sensible hurdle. If you would keep the money in savings, a lower rate may fit. A choice with more risk often deserves a higher rate.

### Internal rate of return

The **internal rate of return** (IRR) is the discount rate that makes NPV exactly zero. You can think of it as the yearly return the choice earns on its own. If the IRR is above your hurdle rate, NPV at that hurdle is positive.

There is no simple formula for IRR. Calculators find it by trying rates until NPV hits zero.

### Using both together

NPV tells you how much value a choice adds, in dollars. IRR tells you the rate. A small project can have a high IRR but add only a few dollars. A big project can have a lower IRR but add much more. Also, cash flows that switch sign more than once can give more than one IRR. Look at NPV first, and use IRR as a second view.

## Key formulas

Net present value: add each cash flow divided by one plus the rate, raised to its year. Here C₀ is today's cash flow (usually negative), C₁ is the year 1 cash flow, and so on.

```formula
NPV = C₀ + C₁ ÷ (1 + r)^1 + C₂ ÷ (1 + r)^2 + … + Cₙ ÷ (1 + r)^n
```

Internal rate of return: the rate that makes NPV zero.

```formula
0 = C₀ + C₁ ÷ (1 + IRR)^1 + C₂ ÷ (1 + IRR)^2 + … + Cₙ ÷ (1 + IRR)^n
```

## Worked example

Kiona is 29 and lives in Billings, Montana. She is a medical office assistant. A certificate course in medical coding costs **$8,000** today. She expects it to raise her pay by about **$2,500 a year**. To be careful, she counts only the first 4 years of raises. She uses a **6%** discount rate, because that is about what she could earn by putting the money toward other goals. These numbers are illustrations.

Her cash flows are:

| Year | Cash flow | Divided by (1.06)^year | Value today |
|---|---|---|---|
| 0 | −$8,000 | 1.00000 | −$8,000.00 |
| 1 | +$2,500 | 1.06000 | $2,358.49 |
| 2 | +$2,500 | 1.12360 | $2,224.99 |
| 3 | +$2,500 | 1.19102 | $2,099.05 |
| 4 | +$2,500 | 1.26248 | $1,980.23 |

The four raises are worth $8,662.76 today. NPV = $8,662.76 − $8,000 = about **$662.76**. Positive, so at 6% the course pays off.

The simple total, $10,000 − $8,000 = $2,000, overstates the gain. It ignores that later raises are worth less today.

What if Kiona used a 10% hurdle instead? The raises would be worth about $7,924.66 today, and NPV would be about **−$75.34**. So the answer depends on the hurdle rate.

The IRR is the rate where NPV is zero. Here it is about **9.56%**. Any hurdle below that gives a positive NPV. If the raises last longer than 4 years, the NPV and IRR both go up.

## Common mistakes

- **Adding cash flows without discounting.** Money in year 4 is worth less than money today.
- **Picking a discount rate to get the answer you want.** Base it on your real next-best use of the money.
- **Leaving out costs.** Include fees, time off work, supplies and any other money out.
- **Ranking choices by IRR alone.** A high IRR on a small amount can add less value than a lower IRR on a large amount.
- **Trusting very exact answers.** Cash flow guesses are uncertain. Try a few versions to see how much the result moves.

## Try it

[Kiona's course at a 6% discount rate](calc:tvm.cashflow.npv_irr?rate=6&cashflows[0].amount=-8000&cashflows[1].amount=2500&cashflows[2].amount=2500&cashflows[3].amount=2500&cashflows[4].amount=2500)

[The same course at a 10% hurdle](calc:tvm.cashflow.npv_irr?rate=10&cashflows[0].amount=-8000&cashflows[1].amount=2500&cashflows[2].amount=2500&cashflows[3].amount=2500&cashflows[4].amount=2500)

Try adding a fifth year of raises and watch the IRR climb.
