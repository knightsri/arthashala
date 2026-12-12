---
id: c2-refinancing-and-helocs
title: Refinancing and HELOCs
track: C
module: C2
order: 4
reading_time: 10
level: intermediate
objectives:
  - Compute a refinance break-even point from closing costs and monthly savings
  - Explain how resetting the loan term changes total interest
  - Describe how a HELOC works, including the draw and repayment periods
  - Name the main risks of borrowing against your home
calculators: [debt.refinance.break_even, debt.loan.amortization]
glossary: [refinance, closing-costs, break-even-point, home-equity, heloc, draw-period, repayment-period, variable-rate, cash-out-refinance, right-of-rescission]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: "Closing costs are $4,800 and a refinance lowers your payment by $200 a month. What is the simple break-even point?"
    choices: ["12 months", "24 months", "48 months", "200 months"]
    answer: 1
    explain: "$4,800 ÷ $200 = 24 months. If you sell or refinance again before then, you lose money."
  - q: "Why can a refinance lower your payment but raise your total interest?"
    choices: ["Because closing costs are interest", "Because restarting a longer term spreads payments over more years", "Because rates always go up", "Because the balance doubles"]
    answer: 1
    explain: "Stretching what is left of the loan back out to a full new term adds years of interest, even at a lower rate."
  - q: "During a typical HELOC draw period, what might the minimum payment cover?"
    choices: ["Only interest on what you borrowed", "The full balance", "Nothing at all", "Only fees"]
    answer: 0
    explain: "Many HELOCs allow interest-only payments during the draw period, so the balance does not go down unless you pay more."
  - q: "What is the biggest risk of a HELOC compared with a credit card?"
    choices: ["It has no interest", "Your home secures the debt and can be at risk if you cannot pay", "It cannot be used for repairs", "It never has a variable rate"]
    answer: 1
    explain: "A HELOC is secured by your home. Falling behind can put the home at risk."
sources:
  - title: "CFPB: What is a home equity line of credit (HELOC)?"
    url: https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/
  - title: "CFPB: What is the difference between a home equity loan and a HELOC?"
    url: https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-home-equity-loan-and-a-home-equity-line-of-credit-heloc-en-247/
  - title: "CFPB: What is the right of rescission?"
    url: https://www.consumerfinance.gov/ask-cfpb/can-i-change-my-mind-after-i-sign-the-loan-closing-documents-for-my-second-mortgage-or-refinance-what-is-the-right-of-rescission-en-186/
  - title: "CFPB consumer tools: Mortgages"
    url: https://www.consumerfinance.gov/consumer-tools/mortgages/
---

## Why it matters

Your home loan is often your largest debt, and your home is often your largest asset. Refinancing can lower your payment or your total cost. A home equity line of credit can turn some of your home's value into cash. Both can help, and both can hurt if you skip the math.

## Core concepts

### What refinancing is

To **refinance** means to replace your current loan with a new one, usually to get a lower rate, a different term, or both. The new loan pays off the old one. Refinancing is common for mortgages, but car and student loans can be refinanced too.

### Closing costs and break-even

A mortgage refinance comes with **closing costs**: fees for the appraisal, title work, the lender, and more. These can add up to thousands of dollars. The **break-even point** is the number of months it takes for your monthly savings to pay back those costs. If you expect to move or refinance again before that point, the refinance probably costs more than it saves.

### The term reset trap

Say you have 28 years left on your mortgage and refinance into a new 30-year loan. Your payment drops partly because of the lower rate and partly because you stretched the debt out two more years. Those extra years add interest. Comparing total remaining interest, not just the monthly payment, shows the full picture. You can often choose a shorter term to avoid the reset.

### Home equity

**Home equity** is your home's market value minus what you owe on it. If your home is worth $400,000 and you owe $280,000, your equity is $120,000. Lenders let you borrow against part of that equity.

### HELOCs

A **HELOC**, or home equity line of credit, works like a credit card secured by your home. You get a credit limit and can borrow as needed. Most HELOCs have two stages:

- The **draw period**, often several years, when you can borrow. Minimum payments may cover only interest.
- The **repayment period**, when you can no longer borrow and must pay back principal and interest. Payments can jump sharply.

Most HELOCs have a **variable rate**, meaning the rate can rise or fall with a market index. That makes future payments uncertain.

### Other ways to tap equity

A home equity loan gives you a lump sum at a fixed rate. A **cash-out refinance** replaces your mortgage with a bigger one and gives you the difference in cash. All three use your home as collateral. If you cannot pay, you could lose your home.

### A short right to cancel

For many loans secured by your main home, including refinances with a new lender and HELOCs, federal law gives you a short **right of rescission**. That is a window after closing when you can cancel without penalty. The CFPB page in the sources explains when it applies.

## Key formulas

The simple break-even point:

```formula
Break-even months = Closing costs ÷ Monthly payment savings
```

The interest still ahead on a loan:

```formula
Remaining interest = (Payment × Months left) − Balance
```

During an interest-only draw period:

```formula
Interest-only payment = Balance × (APR ÷ 12)
```

## Worked example

Thanh and Rosa are in their fifties and live in Houston. Their mortgage balance is **$280,000 at 7.25%**, with **28 years (336 months)** left. Their principal and interest payment is **$1,949.24**. A lender quotes **6.25%** with **$6,500** in closing costs.

**Option 1: a new 30-year loan**

- New payment: **$1,724.01**
- Monthly savings: $1,949.24 − $1,724.01 = **$225.23**
- Break-even: $6,500 ÷ $225.23 = **28.9**, or about **29 months**
- Interest still ahead on the current loan: about **$374,944**
- Interest on the new loan: about **$340,643**

**Option 2: a new 28-year loan (336 months)**

- New payment: **$1,766.75**
- Monthly savings: **$182.49**
- Break-even: $6,500 ÷ $182.49 = about **36 months**
- Interest on the new loan: about **$313,626**

Option 1 has the lowest payment and the fastest break-even. Option 2 keeps their payoff date the same and saves about $27,000 more in interest. They plan to stay at least ten more years, so either option passes the break-even test. The choice depends on whether a lower payment or a lower total cost matters more to them.

**A HELOC for a new roof**

Rosa also looks at a HELOC to borrow **$30,000** for a roof. The rate is variable, starting at **8.5%**.

- Draw period, interest only: $30,000 × 0.085 ÷ 12 = **$212.50** a month. The balance does not go down.
- Repayment period over 20 years at 8.5%: **$260.35** a month.
- If the rate rises to 10.5%, interest-only becomes **$262.50**, and the 20-year repayment becomes **$299.51**.

The HELOC is cheaper than a credit card, but the payment can grow, and their home secures the debt.

## Common mistakes

- **Looking only at the new payment.** A lower payment over a longer term can mean more interest overall.
- **Forgetting closing costs.** Some offers roll the costs into the loan. You still pay them, plus interest on them.
- **Moving before break-even.** If you sell soon after refinancing, the fees may never be repaid.
- **Paying only interest on a HELOC for years.** The balance stays the same, and the repayment period can bring a big payment jump.
- **Using home equity for everyday spending.** Turning short-term spending into debt secured by your home raises the stakes.

## Try it

Open the refinance break-even calculator with Option 1.

[Open the refinance calculator (new 30-year loan)](calc:debt.refinance.break_even?balance=280000&current_rate=7.25&remaining_months=336&new_rate=6.25&new_term_months=360&closing_costs=6500)

Then compare Option 2, which keeps the same payoff date.

[Open the refinance calculator (new 28-year loan)](calc:debt.refinance.break_even?balance=280000&current_rate=7.25&remaining_months=336&new_rate=6.25&new_term_months=336&closing_costs=6500)

Finally, see the HELOC repayment period as a 20-year loan.

[Open the amortization calculator for the HELOC repayment](calc:debt.loan.amortization?principal=30000&rate=8.5&term_months=240&extra_monthly=0)
