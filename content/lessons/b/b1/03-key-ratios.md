---
id: b1-key-ratios
title: Key ratios and what the benchmarks mean
track: B
module: B1
order: 3
reading_time: 9
level: basic
objectives:
  - Compute six common personal finance ratios from your statements
  - Explain why benchmarks are conventions, not rules
  - Use ratios to spot which part of a plan needs attention first
calculators: [picture.ratios.dashboard]
glossary: [financial-ratio, benchmark, emergency-fund-ratio, current-ratio, housing-ratio, debt-to-income-ratio, savings-rate, net-worth-to-income, gross-income]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: "Liquid assets are $9,000 and monthly expenses are $4,500. What is the emergency fund ratio?"
    choices: ["0.5 months", "2 months", "4.5 months", "9 months"]
    answer: 1
    explain: "$9,000 ÷ $4,500 = 2. The cash on hand would cover about two months of spending."
  - q: "Which ratio compares all monthly debt payments, including housing, to gross monthly income?"
    choices: ["Housing ratio", "Current ratio", "Debt-to-income ratio", "Savings rate"]
    answer: 2
    explain: "Debt-to-income adds up every required debt payment, including a mortgage or rent-like loan payment, and divides by gross monthly income."
  - q: "What is the best way to think about a benchmark such as a housing ratio ceiling?"
    choices: ["A legal limit you must follow", "A widely used convention that helps you ask good questions", "A guarantee that you can afford something", "A rule that applies the same way to everyone"]
    answer: 1
    explain: "Benchmarks are conventions. They are starting points for questions, not laws, and they fit some households better than others."
  - q: "A household's net worth is $60,000 and its gross yearly income is $80,000. What is the net worth to income ratio?"
    choices: ["0.75", "1.33", "20,000", "1.75"]
    answer: 0
    explain: "$60,000 ÷ $80,000 = 0.75. The trend over time usually matters more than one reading."
  - q: "Gross monthly income is $6,000 and the household saves $540 a month. What is the savings rate?"
    choices: ["5.4%", "9%", "11%", "54%"]
    answer: 1
    explain: "$540 ÷ $6,000 = 0.09, or 9%. Always note whether you used gross or take-home income."
sources:
  - title: "CFPB: What is a debt-to-income ratio?"
    url: https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/
  - title: "CFPB: An essential guide to building an emergency fund"
    url: https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/
  - title: "CFPB Your Money, Your Goals toolkit"
    url: https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/
---

## Why it matters

Raw dollar amounts are hard to compare. Is $15,000 in savings a lot? It depends on what you spend. A **financial ratio** divides one number by another so you can see the relationship. Ratios turn your balance sheet and cash flow statement into a quick health check.

## Core concepts

### Benchmarks are conventions, not rules

A **benchmark** is a common reference point that planners and lenders use. The benchmarks in this lesson are conventions. No law says your housing ratio must be under a certain level. They are rough guides that work for many households. Your situation may call for something higher or lower. Use them to ask good questions, not to pass or fail.

### Emergency fund ratio

This shows how many months you could cover your expenses using only cash. A widely used convention is {{benchmarks.emergency_fund.months_min}} to {{benchmarks.emergency_fund.months_max}} months. People with less steady income often aim for the high end.

### Current ratio

This compares liquid assets to current liabilities, the bills and balances due soon. A result above 1 means you could pay every near-term bill with cash today. A conventional floor is {{benchmarks.current_ratio.min}}.

### Housing ratio

This compares housing costs to **gross income**, which is income before taxes and deductions. Housing cost means rent, or a mortgage payment plus property tax and home insurance. A common conventional ceiling is {{benchmarks.housing_ratio.max}} of gross income. Lenders look at this number, but they also look at much more.

### Debt-to-income ratio

Often called DTI, this adds every required monthly debt payment, including housing debt, and divides by gross monthly income. It shows how much of each paycheck is already promised to lenders. A common conventional ceiling is {{benchmarks.debt_to_income.max}}. Lenders set their own limits, which vary by loan type.

### Savings rate

This is the share of income you save each month. Count retirement contributions, emergency fund transfers, and other savings. A conventional target is {{benchmarks.savings_rate.target}}. Some people measure against take-home pay instead of gross. Either is fine. Just be consistent, because the two give different answers.

### Net worth to income

This compares what you have built to what you earn in a year. There is no single agreed benchmark. Some rules of thumb scale the target with age, but they disagree with each other. The most useful thing is your own trend: is this number rising over time?

## Key formulas

Months of expenses your cash could cover:

```formula
Emergency fund ratio = Liquid assets ÷ Monthly expenses
```

Cash compared with bills due soon:

```formula
Current ratio = Liquid assets ÷ Current liabilities
```

Share of gross income going to housing:

```formula
Housing ratio = Monthly housing cost ÷ Gross monthly income
```

Share of gross income going to all debt payments:

```formula
Debt-to-income ratio = Total monthly debt payments ÷ Gross monthly income
```

Share of income you keep:

```formula
Savings rate = Monthly savings ÷ Gross monthly income
```

Wealth built compared with a year of income:

```formula
Net worth to income = Net worth ÷ (Gross monthly income × 12)
```

## Worked example

Hana and Marcus are 38 and live outside Atlanta with their son. Together they earn $120,000 a year before taxes, which is **$10,000 a month gross**. They gather these numbers:

- Liquid assets (checking and savings): $18,000
- Monthly expenses: $6,000
- Current liabilities: credit card $2,100, dental bill $600, and a property tax bill of $1,800 due soon, for a total of $4,500
- Housing cost: mortgage, tax and insurance of $2,700 a month
- Debt payments: mortgage $2,700, car loan $450, student loan $320, card minimum $80, for a total of $3,550
- Savings: $800 to workplace retirement plans and $300 to savings, for a total of $1,100
- Net worth: $152,000

**Their ratios**

| Ratio | Math | Result | Convention |
|---|---|---|---|
| Emergency fund | $18,000 ÷ $6,000 | 3.0 months | {{benchmarks.emergency_fund.months_min}} to {{benchmarks.emergency_fund.months_max}} months |
| Current ratio | $18,000 ÷ $4,500 | 4.0 | at least {{benchmarks.current_ratio.min}} |
| Housing ratio | $2,700 ÷ $10,000 | 27% | at most {{benchmarks.housing_ratio.max}} |
| Debt-to-income | $3,550 ÷ $10,000 | 35.5% | at most {{benchmarks.debt_to_income.max}} |
| Savings rate | $1,100 ÷ $10,000 | 11% | about {{benchmarks.savings_rate.target}} |
| Net worth to income | $152,000 ÷ $120,000 | about 1.3 | no single convention |

**Reading the results**

Hana and Marcus compare each result with the convention in the last column. The ratios do not give orders. They point to questions. If DTI sits near or above the conventional ceiling, they might ask which debt to pay down first. If the emergency fund ratio is at the low end of the range, they might ask whether one job loss would force them onto a credit card. Their current ratio of 4.0 shows they can easily cover bills due soon. They plan to recheck all six ratios each time they save a new snapshot.

## Common mistakes

- **Treating a benchmark as a law.** These are conventions. A household with a very secure job may be fine with fewer months of cash. A freelancer may need more.
- **Mixing gross and take-home income.** Housing and DTI ratios use gross income. If you divide by take-home pay, your ratios will look worse than the convention intends.
- **Leaving housing out of DTI.** Debt-to-income includes the mortgage payment. Leaving it out makes the number look far better than it is.
- **Counting retirement accounts as liquid.** Money in a 401(k) can carry taxes and penalties if withdrawn early. It does not belong in the emergency fund ratio.
- **Checking once and forgetting.** Ratios are most useful as a trend. Recheck them a few times a year.

## Try it

Open the ratio dashboard with Hana and Marcus's numbers filled in. Enter all debt payments, including the mortgage, in the monthly debt payments field.

[Open the ratio dashboard with this example](calc:picture.ratios.dashboard?liquid_assets=18000&monthly_expenses=6000&current_liabilities=4500&gross_monthly_income=10000&housing_cost=2700&monthly_debt_payments=3550&monthly_savings=1100&net_worth=152000&age=38)

Then change one input at a time. What happens to DTI if the $450 car loan is paid off? What happens to the emergency fund ratio if they add $3,000 to savings?
