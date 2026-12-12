---
id: c2-how-amortization-works
title: How amortization works
track: C
module: C2
order: 1
reading_time: 8
level: basic
objectives:
  - Explain how each loan payment splits between interest and principal
  - Read an amortization schedule
  - Show how extra payments shorten a loan and cut interest
calculators: [debt.loan.amortization]
glossary: [amortization, principal, interest, apr, amortization-schedule, loan-term, prepayment]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: "On a standard fixed-rate loan, when is the interest part of each payment the largest?"
    choices: ["In the last months", "In the first months", "In the middle of the term", "It is the same every month"]
    answer: 1
    explain: "Interest is charged on the balance, and the balance is highest at the start, so early payments carry the most interest."
  - q: "A loan balance is $10,000 and the monthly rate is 0.5%. How much interest is charged this month?"
    choices: ["$5", "$50", "$500", "$100"]
    answer: 1
    explain: "$10,000 × 0.005 = $50 of interest this month."
  - q: "What usually happens when you add an extra $100 to each payment and the lender applies it to principal?"
    choices: ["The payment stays the same and nothing changes", "The loan ends sooner and total interest goes down", "The interest rate goes up", "The term gets longer"]
    answer: 1
    explain: "Extra principal lowers the balance faster, so less interest builds up and the loan ends earlier."
  - q: "Your monthly payment is $400 and this month's interest is $120. How much goes to principal?"
    choices: ["$120", "$280", "$400", "$520"]
    answer: 1
    explain: "Principal = payment − interest = $400 − $120 = $280."
sources:
  - title: "CFPB: What is amortization and how could it affect my auto loan?"
    url: https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/
  - title: "CFPB: How does paying down a mortgage work?"
    url: https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/
  - title: "CFPB: Can I prepay my loan at any time without penalty?"
    url: https://www.consumerfinance.gov/ask-cfpb/can-i-prepay-my-loan-at-any-time-without-penalty-en-843/
---

## Why it matters

Car loans, mortgages, student loans and most personal loans are paid off in equal monthly payments. But what each payment does changes over time. Knowing how that works helps you see the true cost of a loan and how much you can save by paying a little extra.

## Core concepts

### Principal and interest

The **principal** is the amount you borrowed, or what is left of it. **Interest** is what the lender charges you for using their money. Each monthly payment covers that month's interest first. Whatever is left pays down the principal.

### The rate you see is yearly

Loans usually list an **APR**, or annual percentage rate. It is the yearly cost of borrowing, including some fees. To find one month's interest on a simple installment loan, divide the yearly rate by 12 and multiply by the balance.

### What amortization means

**Amortization** is the process of paying off a loan with regular, equal payments over a set time. That set time is the **loan term**. The payment is calculated so the balance reaches exactly zero with the last payment.

### Interest is front-loaded

Interest is charged on the current balance. At the start, the balance is high, so the interest part is large and only a small slice pays down principal. As the balance falls, interest shrinks and more of each payment goes to principal. The payment stays the same, but the mix flips over time.

### The amortization schedule

An **amortization schedule** is a table showing every payment: how much went to interest, how much to principal, and the balance after. Lenders can give you one, and the calculator in this lesson builds one for you.

### Paying extra

**Prepayment** means paying more than the required amount. If the extra goes to principal, the balance drops faster. A lower balance means less interest next month, which means even more of the regular payment goes to principal. The loan ends early and costs less. Most auto and personal loans allow this, but check your contract for a prepayment penalty, and ask the lender to apply extra money to principal.

## Key formulas

One month's interest is the balance times the monthly rate.

```formula
Monthly interest = Balance × (APR ÷ 12)
```

The rest of the payment reduces principal.

```formula
Principal paid = Payment − Monthly interest
New balance = Old balance − Principal paid
```

The fixed monthly payment for a loan of P dollars, at monthly rate i, over n months:

```formula
Payment = P × i ÷ (1 − (1 + i)^−n)
```

## Worked example

Kwame is 29 and teaches middle school science in Raleigh. He is buying a used car and borrows **$24,000 at 7.2% APR for 60 months**.

**The payment**

- Monthly rate: 7.2% ÷ 12 = 0.6% = 0.006
- Payment: $24,000 × 0.006 ÷ (1 − 1.006^−60) = **$477.50** (rounded)

**The first month**

- Interest: $24,000 × 0.006 = **$144.00**
- Principal: $477.50 − $144.00 = **$333.50**
- New balance: $24,000 − $333.50 = **$23,666.50**

**Later in the loan**

| Payment number | Interest | Principal | Balance after |
|---|---|---|---|
| 1 | $144.00 | $333.50 | $23,666.50 |
| 12 | $121.32 | $356.18 | $19,863.25 |
| 24 | $94.81 | $382.69 | $15,418.63 |
| 36 | $66.33 | $411.17 | $10,643.23 |
| 48 | $35.73 | $441.77 | $5,512.42 |
| 60 | $2.85 | $474.41 | $0 |

The final payment is a few cents smaller ($477.26) so the balance lands at exactly zero.

In the first year, Kwame pays **$1,593.25** in interest. In the last year, he pays only **$217.34**. Over the whole loan, interest totals about **$4,650**.

**Paying $100 extra each month**

If Kwame pays $577.50 instead and the extra goes to principal, the loan is paid off in **48 months** instead of 60. Total interest falls to about **$3,689**. That saves about **$961** and frees up his car payment a full year sooner.

## Common mistakes

- **Looking only at the monthly payment.** A longer term lowers the payment but raises total interest. Compare the total cost.
- **Assuming extra money goes to principal.** Some lenders apply extra payments to next month's bill instead. Ask, and check your statement.
- **Forgetting about prepayment penalties.** Most auto and personal loans do not have them, but some loans do. Read the contract.
- **Confusing the interest rate with the APR.** The APR includes some fees, so it is the better number for comparing loans.
- **Expecting equal principal each month.** The payment is equal. The principal part grows over time.

## Try it

Open the amortization calculator with Kwame's loan. Scroll the schedule to see the interest share shrink each month.

[Open the amortization calculator with this example](calc:debt.loan.amortization?principal=24000&rate=7.2&term_months=60&extra_monthly=0)

Now add $100 a month in extra payments and compare the payoff date and total interest.

[Open it with $100 extra each month](calc:debt.loan.amortization?principal=24000&rate=7.2&term_months=60&extra_monthly=100)
