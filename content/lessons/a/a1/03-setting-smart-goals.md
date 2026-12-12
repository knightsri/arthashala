---
id: a1-setting-smart-goals
title: Setting SMART goals
track: A
module: A1
order: 3
reading_time: 7
level: basic
objectives:
  - Explain each letter of a SMART goal
  - Rewrite a vague money wish as a SMART goal
  - Find the monthly amount a SMART goal needs
calculators: [planning.goals.planner]
glossary: [smart-goal, financial-goal, time-horizon, rate-of-return]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Which goal is SMART?
    choices:
      - Save for a car
      - Save as much as I can this year
      - Save $9,000 for a used car by putting $250 a month into savings for 30 months
      - Never have money problems again
    answer: 2
    explain: It has an amount, a way to track it, a monthly action that fits a budget, a reason and a deadline.
  - q: What does the "A" in SMART check?
    choices:
      - Whether the goal is achievable with your real income and spending
      - Whether the goal is approved by a bank
      - Whether the goal is about assets
      - Whether the goal is annual
    answer: 0
    explain: Achievable means the monthly amount fits your cash flow, maybe after a trade-off you are willing to make.
  - q: Kwame needs about $242 a month with a 2% return assumed, or $250 with no growth. Why is the gap so small?
    choices:
      - 2% is a high return
      - The time horizon is short and the starting balance is small, so growth adds little
      - The calculator rounds down
      - He picked a cheaper car
    answer: 1
    explain: Growth needs time and money to work on. Over 30 months with a small balance, most of the goal comes from deposits.
  - q: Why is "time-bound" important?
    choices:
      - It makes goals sound more official
      - Without a date you cannot work out a monthly amount or tell if you are behind
      - Banks require it
      - It is the least important letter
    answer: 1
    explain: The deadline turns a total into a monthly target. That is what you can act on and track.
sources:
  - title: CFPB Your Money, Your Goals toolkit
    url: https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/
  - title: Investor.gov savings goal calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/savings-goal-calculator
  - title: Investor.gov compound interest calculator
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
---

## Why it matters

"I want to save more" is something almost everyone says. Few people get there, because the wish gives no clue what to do on Monday morning. A SMART goal turns a wish into a plan you can check off.

## Core concepts

### What SMART stands for

A **SMART goal** is a goal that passes five tests. Each letter is one test.

- **Specific.** It says exactly what the money is for. "A reliable used car" beats "a car."
- **Measurable.** It has a dollar amount, so you can tell how close you are.
- **Achievable.** The monthly amount fits your real cash flow, perhaps after a trade-off you accept.
- **Relevant.** It matters to you and fits your other goals. A goal you do not care about will lose to everyday spending.
- **Time-bound.** It has a deadline. The deadline sets the **time horizon**, which is how long you have.

### From total to monthly

A total like $9,000 feels far away. A deadline lets you split it into months. Once you know the monthly number, the goal becomes a habit, such as an automatic transfer each payday.

### Where growth fits in

Money in savings may earn a **rate of return**, which is the yearly gain shown as a percent. Growth means you need to deposit a bit less. For short goals, growth helps only a little. It is also not guaranteed. A careful habit is to check the goal with no growth too. If you can afford that number, the goal does not depend on luck.

### Making a goal achievable

If the monthly number is too big, you have three levers:

1. **Lower the amount.** A less expensive car, a smaller trip.
2. **Move the date.** More months means a smaller monthly amount.
3. **Free up cash flow.** Trim another expense or add income.

Pick the lever you mind least. That choice is personal, and it is part of what makes the goal relevant.

## Key formulas

Monthly saving with no growth: subtract what you have from the target, then divide by the months.

```formula
Monthly saving = (Target − Current savings) ÷ Months
```

Monthly saving with growth: grow current savings to the deadline, find the gap, then find the deposit that fills it. Here i is the yearly return divided by 12, m is the number of months, and deposits go in at the end of each month.

```formula
Gap = Target − Current savings × (1 + i)^m
Monthly saving = Gap × i ÷ ((1 + i)^m − 1)
```

## Worked example

Kwame is 24 and lives in Minneapolis. He works as a warehouse team lead and takes the bus. His goal starts as: "I need to save for a car."

He runs it through SMART.

- **Specific:** A reliable used car, bought with cash, so he has no car loan.
- **Measurable:** $9,000, including tax and registration.
- **Time-bound:** 30 months from now, before his commute changes when his company moves.
- **Achievable:** He has $1,500 saved for it already. His take-home pay is $3,200 a month and his spending is $2,850. That leaves a $350 surplus.
- **Relevant:** A car would let him take a higher-paying shift that buses do not reach.

Now the math. With no growth: ($9,000 − $1,500) ÷ 30 = **$250 a month**.

With a 2% yearly return assumed:

1. Monthly rate: i = 2% ÷ 12, or about 0.167%.
2. His $1,500 grows to about $1,577 in 30 months.
3. The gap is $9,000 − $1,577, or about $7,423.
4. The monthly deposit is about **$242**.

Growth saves him only about $8 a month. The horizon is short and the balance is small. So Kwame plans on $250, which fits inside his $350 surplus.

His final SMART goal reads: **"Save $9,000 for a reliable used car in 30 months by moving $250 to savings every month."**

## Common mistakes

- **Skipping the dollar amount.** "Save for a car" cannot be measured. Price out the real cost, including fees.
- **Leaving off the date.** Without a deadline you cannot find a monthly number or notice when you fall behind.
- **Assuming big returns on short goals.** Over two or three years, growth adds little and can turn negative if the money is invested.
- **Setting goals that do not fit cash flow.** If the monthly number is bigger than your surplus, adjust a lever now instead of failing later.
- **Writing goals for someone else.** A goal that is not relevant to you will lose to everyday spending.

## Try it

[Open the goal planner with Kwame's car goal at 2%](calc:planning.goals.planner?target=9000&current_savings=1500&months=30&annual_return=2)

[Check Kwame's goal with no growth](calc:planning.goals.planner?target=9000&current_savings=1500&months=30&annual_return=0)

Try a lever: change the target to $7,500 or the months to 36 and compare.
