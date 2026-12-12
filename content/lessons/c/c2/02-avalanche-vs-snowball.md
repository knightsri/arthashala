---
id: c2-avalanche-vs-snowball
title: Avalanche vs snowball
track: C
module: C2
order: 2
reading_time: 8
level: basic
objectives:
  - Describe the avalanche and snowball payoff methods
  - Compare total interest and payoff time for both methods
  - Explain why a method that costs a bit more can still be a good fit for some people
calculators: [debt.payoff.planner]
glossary: [debt-avalanche, debt-snowball, minimum-payment, rollover-payment, apr]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: "Under the avalanche method, which debt gets extra money first?"
    choices: ["The smallest balance", "The highest interest rate", "The newest debt", "The largest balance"]
    answer: 1
    explain: "Avalanche targets the highest rate first, which usually saves the most interest."
  - q: "Under the snowball method, which debt gets extra money first?"
    choices: ["The smallest balance", "The highest interest rate", "The oldest debt", "The one with the highest minimum"]
    answer: 0
    explain: "Snowball targets the smallest balance first to get quick wins."
  - q: "What happens to a debt's minimum payment after that debt is paid off in both methods?"
    choices: ["It is spent on wants", "It is rolled into the payment on the next target debt", "It goes back to the lender", "It is split evenly across all debts"]
    answer: 1
    explain: "Rolling the freed-up payment forward is what makes both methods speed up over time."
  - q: "When do the two methods give exactly the same order?"
    choices: ["Never", "When the smallest balances also have the highest rates", "Only when there is one debt", "When all rates are zero"]
    answer: 1
    explain: "If the ranking by balance matches the ranking by rate, both methods pick the same targets in the same order."
sources:
  - title: "CFPB: How does my credit card company calculate the amount of interest I owe?"
    url: https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/
  - title: "CFPB consumer tools: Credit cards"
    url: https://www.consumerfinance.gov/consumer-tools/credit-cards/
---

## Why it matters

When you have several debts, it is hard to know where extra money should go. Two popular methods give a clear answer. One saves the most money. The other gives the fastest wins. Knowing the trade-off helps you pick a plan you will stick with.

## Core concepts

### The shared starting point

Both methods follow the same basic steps:

1. List every debt with its balance, interest rate, and **minimum payment**, which is the smallest amount the lender requires each month.
2. Pay the minimum on every debt, every month. Missing a minimum brings late fees and credit damage.
3. Put every extra dollar toward one target debt.
4. When the target is paid off, add its old payment to the next target. This **rollover payment** grows each time a debt is gone.

The only difference is how you choose the order.

### The avalanche method

The **debt avalanche** sends extra money to the debt with the highest APR first. Interest is what makes debt grow, so attacking the most expensive debt first usually costs the least overall. The downside is that the highest-rate debt may also have a big balance, so your first win can take a while.

### The snowball method

The **debt snowball** sends extra money to the smallest balance first, no matter the rate. You close accounts quickly, which can build momentum and confidence. The downside is that a large high-rate debt may wait in line, growing interest.

### Which one is "right"?

On paper, avalanche nearly always wins or ties. But the best plan is the one you follow to the end. Some people stay motivated better by seeing debts disappear. Others are motivated by knowing they are paying the least interest. The gap between the two is often smaller than people expect. Run your own numbers and decide.

### A hybrid is fine

Some people start with snowball to knock out one or two tiny debts, then switch to avalanche. Others use avalanche but move a debt up if it has a fee or a promotional rate ending soon. A plan that fits your life is better than a perfect plan you abandon.

## Key formulas

Each month, the extra money for the target debt is your total debt budget minus all required minimums.

```formula
Extra payment = Monthly debt budget − Sum of minimum payments
```

One month's interest on each debt:

```formula
Monthly interest = Balance × (APR ÷ 12)
```

When a debt is paid off, its minimum joins the extra payment.

```formula
New extra payment = Old extra payment + Paid-off debt's minimum
```

## Worked example

Imani is 41 and manages a dental office in Sacramento. She is raising her nephew. She has four debts and can put **$700 a month** toward them in total:

| Debt | Balance | APR | Minimum |
|---|---|---|---|
| Store card | $900 | 26.99% | $35 |
| Credit card | $4,200 | 22.9% | $105 |
| Personal loan | $3,000 | 13.0% | $110 |
| Car loan | $8,500 | 6.5% | $260 |
| **Total** | **$16,600** | | **$510** |

Her extra payment starts at $700 − $510 = **$190** a month.

**Avalanche order:** store card, credit card, personal loan, car loan.
**Snowball order:** store card, personal loan, credit card, car loan.

The store card is both the smallest and the highest-rate debt, so both methods start there. After that, they split.

**Results** (with minimums held fixed and interest charged monthly):

| | Avalanche | Snowball |
|---|---|---|
| Store card paid off | Month 5 | Month 5 |
| Second debt paid off | Credit card, month 19 | Personal loan, month 13 |
| Third debt paid off | Personal loan, month 22 | Credit card, month 23 |
| Debt-free | Month 27 | Month 28 |
| Total interest | $2,294.06 | $2,495.97 |

Avalanche saves Imani about **$202** and one month. Snowball gives her a second win six months sooner, in month 13 instead of month 19.

For comparison, if she paid only $510 a month in total (still rolling each paid-off minimum forward), it would take about 42 months and roughly $4,579 in interest. The extra $190 a month is doing most of the work, whichever order she picks.

## Common mistakes

- **Skipping a minimum to pay more on the target.** Every debt needs its minimum every month, or fees and credit damage follow.
- **Spending the freed-up payment.** When a debt is gone, its payment must roll forward. Otherwise the method stalls.
- **Adding new debt while paying off old debt.** New charges on a paid-off card undo your progress.
- **Ignoring promotional rates that end.** A 0% balance that jumps to a high rate next month may need to move up the list.
- **Agonizing over the choice.** The difference between methods is usually smaller than the difference between starting now and starting later.

## Try it

Open the debt payoff planner. Enter Imani's four debts (name, balance, rate and minimum payment) from the table above, then set the monthly budget to $700. Switch the strategy between avalanche and snowball and compare the payoff dates and total interest. Your results may differ slightly from the table if the planner handles minimums or interest timing a little differently.

[Open the debt payoff planner (avalanche)](calc:debt.payoff.planner?monthly_budget=700&strategy=avalanche)

[Open the debt payoff planner (snowball)](calc:debt.payoff.planner?monthly_budget=700&strategy=snowball)
