---
id: b2-emergency-fund
title: Sizing an emergency fund
track: B
module: B2
order: 4
reading_time: 9
level: basic
objectives:
  - Estimate essential monthly expenses from real spending
  - Choose a target number of months and explain the trade-offs
  - Compute the gap and how long it takes to close it
  - Import a bank CSV on your own device to check your estimates
calculators: [budget.reserve.emergency_fund, budget.import.bank_csv]
glossary: [emergency-fund, essential-expenses, deposit-insurance, csv-file]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: "Which expenses should an emergency fund target be based on?"
    choices: ["Total spending including vacations", "Essential expenses you must keep paying in a crisis", "Gross income", "Only rent"]
    answer: 1
    explain: "In a crisis you would cut wants. The fund needs to cover the essentials: housing, food, utilities, insurance, transportation and minimum debt payments."
  - q: "Essential expenses are $3,000 a month and the household picks a 4-month target. They have $5,000 saved. What is the gap?"
    choices: ["$5,000", "$7,000", "$12,000", "$17,000"]
    answer: 1
    explain: "Target = $3,000 × 4 = $12,000. Gap = $12,000 − $5,000 = $7,000."
  - q: "Who might reasonably choose a target near the high end of the conventional range?"
    choices: ["A two-income household with very stable jobs", "A single earner paid mostly by commission", "Someone with no expenses", "Someone with a large credit limit"]
    answer: 1
    explain: "One income that changes a lot means a higher chance of a long gap, so more months of cushion can make sense."
  - q: "When you import a bank CSV in this app, where is the data processed?"
    choices: ["On a remote server", "On your own device", "At your bank", "By a credit bureau"]
    answer: 1
    explain: "Arthashala is fully local. The file is read on your device and is not uploaded anywhere."
  - q: "Why is a credit card not a good replacement for an emergency fund?"
    choices: ["Cards cannot be used for emergencies", "Borrowing in a crisis adds interest and debt when income may already be down", "Cards are illegal for medical bills", "Card limits never change"]
    answer: 1
    explain: "A card can help in a pinch, but it turns an emergency into a debt, and the lender can lower your limit when you need it most."
sources:
  - title: "CFPB: An essential guide to building an emergency fund"
    url: https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/
  - title: "Federal Reserve Survey of Household Economics and Decisionmaking"
    url: https://www.federalreserve.gov/consumerscommunities/shed.htm
  - title: "FDIC: Deposit insurance"
    url: https://www.fdic.gov/resources/deposit-insurance/
---

## Why it matters

Cars break. Jobs end. People get sick. An **emergency fund** is cash set aside only for real surprises like these. Without one, a single bad week can turn into months of high-interest debt. With one, a crisis is still stressful, but it is not a financial disaster.

## Core concepts

### Start from essential expenses

Your target is built on **essential expenses**. These are the costs you would keep paying even in a crisis: housing, utilities, groceries, insurance, transportation, phone, and minimum debt payments. In a hard month you would cut eating out, travel, and most shopping, so leave those out.

### Choose a number of months

A widely used convention is {{benchmarks.emergency_fund.months_min}} to {{benchmarks.emergency_fund.months_max}} months of essential expenses. This is a convention, not a rule. Think about your own risks:

- **Lean toward fewer months** if you have two steady incomes, strong job demand in your field, or good disability coverage.
- **Lean toward more months** if you are the only earner, are paid by commission or gig work, own a home or an older car, support others, or work in a field with frequent layoffs.

### Keep it safe and reachable

Emergency money should not swing with the stock market, and you should be able to reach it in a day or two. Many people use a savings account at a bank or credit union. Bank deposits are protected by **deposit insurance** from the FDIC up to a legal limit per depositor, per bank, per ownership category. Credit union deposits have similar protection through the NCUA. Keeping the fund in a separate account from checking also makes it less tempting to spend.

### Build it in steps

A large target can feel out of reach. Break it into milestones: first one month of essentials, then the low end of your range, then your full target. Each step makes you safer than the one before.

### Check your numbers with real data

Most people guess their spending too low. A **CSV file** is a plain spreadsheet file that many banks let you download, with one row per transaction. Arthashala can import that file **on your own device**. Nothing is uploaded. You can tag each transaction and see your real average spending by category. That turns a guess into an estimate you can trust.

## Key formulas

The target is essential monthly expenses times the number of months you choose.

```formula
Target = Essential monthly expenses × Months
```

The gap is how far you are from the target.

```formula
Gap = Target − Current fund
```

Months to reach the target, ignoring interest:

```formula
Months to goal = Gap ÷ Monthly saving
```

## Worked example

Aiyana is 45 and works as a hospital nurse in Tulsa. She owns a small house and has a dog. She is the only earner in her home. Her first guess at essential costs looked like this:

| Essential | Guess |
|---|---|
| Mortgage, tax and insurance | $1,150 |
| Utilities | $220 |
| Groceries | $450 |
| Health and life insurance | $260 |
| Car insurance, gas and upkeep | $300 |
| Phone | $70 |
| Minimum debt payment | $150 |
| Dog food and vet | $80 |
| **Total** | **$2,680** |

**Checking with real data.** She downloads three months of transactions from her bank as a CSV file and imports it into the app on her laptop. After tagging grocery store purchases, she finds her real grocery average is **$520**, not $450. Her corrected essential total is **$2,750** a month.

**Choosing months.** She is the only earner and owns a home that will need repairs. She picks **6 months**. She compares that with the conventional range of {{benchmarks.emergency_fund.months_min}} to {{benchmarks.emergency_fund.months_max}} months and is comfortable with her choice.

**The math**

- Target: $2,750 × 6 = **$16,500**
- Current fund: **$4,000**
- Gap: $16,500 − $4,000 = **$12,500**
- Saving $500 a month: $12,500 ÷ $500 = **25 months**

Had she used her first guess, her target would have been $16,080. The CSV check added $420 to the target, but it means the fund will match how she really lives. Her first milestone, one month of essentials, is already covered by the $4,000 she has.

## Common mistakes

- **Basing the target on a guess.** Look at real statements. Small categories like groceries and gas are often underestimated.
- **Counting investments or retirement accounts.** They can drop in value or carry penalties right when you need them.
- **Using the fund for known costs.** Car registration and holidays belong in sinking funds, not the emergency fund.
- **Stopping after one emergency.** When you use the fund, make refilling it a top priority in your budget.
- **Thinking a credit limit is a fund.** A lender can lower a limit at any time, and borrowing adds interest when money is already tight.

## Try it

Open the emergency fund calculator with Aiyana's numbers. You should see a target of $16,500, a gap of $12,500, and about 25 months to reach it at $500 a month.

[Open the emergency fund calculator with this example](calc:budget.reserve.emergency_fund?monthly_essential=2750&months_target=6&current_fund=4000&monthly_saving=500)

To check your own essentials, download a CSV of the last three months from your bank's website and open it in the import tool. The file is read on your device only.

[Open the bank CSV import tool](calc:budget.import.bank_csv)
