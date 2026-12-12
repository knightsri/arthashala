---
id: m1-putting-the-pieces-together
title: Putting the pieces together
track: M
module: M1
order: 1
reading_time: 8
level: basic
objectives:
  - Explain how the results of each module feed the others
  - Trace one household through goals, cash flow, debt, taxes and retirement
  - Build and read a plan report in the app
calculators: []
glossary: [comprehensive-financial-plan, plan-report, assumption, surplus]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: Why does the cash flow statement come early in a comprehensive plan?
    choices: [It sets your tax bracket, It shows how much money is free each month to fund every other goal, It replaces the need for a budget, It is required by law]
    answer: 1
    explain: Every goal, from debt payoff to retirement, is funded from the money left after spending. The cash flow statement shows how much that is.
  - q: Which piece of the tax module is most useful when comparing traditional and Roth contributions?
    choices: [Your filing deadline, Your marginal tax rate, Your refund amount, The number of dependents]
    answer: 1
    explain: The traditional vs. Roth choice turns on your tax rate now compared with later, so your marginal rate is the key input.
  - q: What should you do when two modules use different assumptions, such as two inflation rates?
    choices: [Ignore it, Pick one set of assumptions and use it across the whole plan, Average the final results, Use the higher result]
    answer: 1
    explain: A plan only hangs together if its pieces share the same assumptions. The report lists them so you can check.
  - q: What is a plan report in this app?
    choices: ["A document filed with the IRS", "A local summary of your chosen results, assumptions and rule pack year", "A credit report", "A form you send to an adviser automatically"]
    answer: 1
    explain: The report is built on your device. It gathers the results you choose along with the assumptions and rule values behind them.
sources:
  - title: "U.S. Department of Labor, EBSA: Savings Fitness, a Guide to Your Money and Your Financial Future"
    url: https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/savings-fitness
  - title: "Investor.gov: Save and invest"
    url: https://www.investor.gov/introduction-investing/investing-basics/save-and-invest
---

## Why it matters

Each module in this app looks at one part of your money. Real life does not stay in separate boxes. Paying off a loan frees cash for retirement. A tax choice changes how much you can save. A comprehensive plan connects the parts so that one decision does not quietly undo another.

## Core concepts

### What a comprehensive plan is

A comprehensive financial plan is a single picture of your goals, your current finances and the steps that link them. It covers cash flow, debt, protection, taxes, retirement and other goals together. It is not a one-time document. It is a working tool you update as life changes.

### How the modules connect

Think of the modules as a chain. Each one produces numbers the next one uses.

- **Goals (A1).** You name what you want and when. Every later step serves these goals.
- **Time value of money (A3).** You learn how money grows and how inflation shrinks it. Every projection uses these ideas.
- **Statements and ratios (B1).** Your balance sheet shows net worth. Your cash flow statement shows what is left each month.
- **Budget (B2).** You decide how to use that monthly money and how big your emergency fund should be.
- **Debt (C2).** You see what your loans cost and how fast extra payments clear them. Every dollar of interest saved can go to another goal later.
- **Taxes (H1).** You estimate your tax and your marginal rate. That rate shapes the traditional vs. Roth choice.
- **Retirement needs (J1).** You find your savings target and gap.
- **Retirement accounts (J2).** You see where to put retirement money and how much room each account gives you.

### Cash flow surplus is the engine

A cash flow surplus is the money left each month after spending and debt payments. It is what funds the emergency fund, extra debt payments, retirement and other goals. If several goals all want the same surplus dollars, the plan must decide which comes first. The next lesson covers that.

### Shared assumptions

A planning assumption is a value you choose because the future is unknown, such as an inflation rate, an investment return or a retirement age. A plan only makes sense if every part uses the same assumptions. If your retirement projection assumes 3% inflation but your college projection assumes 2%, the two do not fit together. The app's default inflation assumption is {{benchmarks.assumptions.inflation}}, a planning convention you can change.

### The plan report

The plan report is a summary the app builds on your device. It gathers the calculator results you choose, the assumptions you used, the rule pack year and its verification date, and any values you changed by hand. If you built a report before, it also shows what changed since then. Nothing leaves your device unless you choose to share the file.

## Key formulas

Net worth is what you own minus what you owe.

```formula
Net worth = Total assets − Total liabilities
```

The monthly surplus is what is left to fund goals.

```formula
Cash flow surplus = Take-home pay − Living expenses − Debt payments
```

Your savings rate is the share of gross income you save, including retirement deferrals.

```formula
Savings rate = Total yearly saving ÷ Gross yearly income
```

## Worked example

Sasha, 36, and Dev, 38, live in a growing city with two young children. Their numbers are made up for this example. Here is how one household moves through the modules.

**Goals.** They list three: build a full emergency fund, pay off a car loan, and stay on track for retirement at 65.

**Balance sheet.** They own $166,000 in assets, including Dev's 401(k), savings and a car. They owe $41,000: a $12,000 car loan and $29,000 in student loans. Their net worth is $166,000 − $41,000 = $125,000.

**Cash flow.** Their take-home pay is $8,400 a month. Living costs and minimum debt payments come to $6,900. Their surplus is $1,500 a month, or $18,000 a year.

**Savings rate.** Dev defers $9,000 a year to his 401(k). Adding the $18,000 surplus, they save $27,000 of their $132,000 gross income. That is about 20.5%. They compare it with the conventional target savings rate of {{benchmarks.savings_rate.target}}, a rule of thumb, not a rule.

**Emergency fund.** Their essential costs are $5,200 a month. A common convention is {{benchmarks.emergency_fund.months_min}} to {{benchmarks.emergency_fund.months_max}} months of essentials. They have $9,000 saved, so the budget module shows how many months of surplus it would take to reach the range.

**Debt.** The car loan has the highest rate. The debt module shows how much interest they save by adding part of the surplus to it.

**Taxes.** The tax estimator gives them a marginal rate. They use it in the traditional vs. Roth comparison for Dev's deferrals.

**Retirement.** They run the needs analysis using the same 3% inflation they used everywhere else. It shows a savings gap. Once the car loan is gone, they plan to send that payment to retirement.

**The report.** They add each result to the plan report. The report lists every assumption in one place, so they can see that all the pieces agree.

## Common mistakes

- Running each calculator once with different assumptions and never checking that they agree.
- Counting the same surplus dollars toward two goals at once.
- Building a plan around one goal and ignoring cash reserves or protection.
- Treating the plan as finished. It needs updating as income, family and laws change.
- Forgetting that rule values, such as contribution limits, change each year.

## Try it

[Build your plan report](app:/report)

Add the results you have saved so far. Then check the assumptions section and make sure inflation, return and retirement age match across every result.
