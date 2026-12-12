---
id: a1-working-with-professionals
title: Working with financial professionals
track: A
module: A1
order: 5
reading_time: 9
level: basic
objectives:
  - Tell the difference between a fiduciary duty and a suitability standard
  - Compare the main ways financial professionals are paid
  - Check a professional's background with free public lookup tools
calculators: [tvm.core.solver]
glossary: [fiduciary, suitability-standard, regulation-best-interest, conflict-of-interest, fee-only, commission, assets-under-management, flat-fee, form-crs, form-adv]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: What does it mean for a professional to be a fiduciary?
    choices:
      - They are licensed to sell insurance
      - They must put the client's interests ahead of their own
      - They charge only by the hour
      - They guarantee investment returns
    answer: 1
    explain: A fiduciary owes the client loyalty and care. Pay method and licenses are separate questions.
  - q: A professional is "fee-only." What does that tell you?
    choices:
      - They are paid only by clients, not by commissions from selling products
      - They charge no fees
      - They are paid only through commissions
      - They mix fees and commissions
    answer: 0
    explain: Fee-only means all pay comes from clients. "Fee-based" is different. It can mean fees plus commissions.
  - q: In the worked example, a 1% yearly fee on $250,000 left Fatima with about how much less after 20 years than a no-fee path?
    choices:
      - $2,500
      - $50,000
      - About $138,000
      - About $800,000
    answer: 2
    explain: At 6% the money grows to about $801,784. At 5% it grows to about $663,324. The gap is about $138,459, far more than 20 × $2,500.
  - q: Which free public tool lets you look up a broker's licenses and customer complaints?
    choices:
      - FINRA BrokerCheck
      - A search engine ad
      - The professional's own website
      - A social media review page
    answer: 0
    explain: BrokerCheck is run by FINRA, the regulator for brokerage firms. It shows registrations, work history and disclosures.
  - q: Which document gives a short summary of a firm's services, fees and conflicts?
    choices:
      - A tax return
      - Form CRS, the client relationship summary
      - A credit report
      - A bank statement
    answer: 1
    explain: Brokers and advisers who serve everyday investors must give you Form CRS. You can also find it through Investor.gov.
sources:
  - title: FINRA BrokerCheck
    url: https://brokercheck.finra.org/
  - title: SEC Investment Adviser Public Disclosure (IAPD)
    url: https://adviserinfo.sec.gov/
  - title: CFP Board - Verify a CFP professional
    url: https://www.cfp.net/verify-a-cfp-professional
  - title: Investor.gov - Check out your investment professional
    url: https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/check-out-your-investment-professional
---

## Why it matters

Many people want help with money at some point. Titles like "advisor" or "planner" can sound the same but mean very different things. How a person is paid, and what legal duty they owe you, shapes the advice you get. A few minutes with free public tools can tell you a lot before you hand anyone your savings.

## Core concepts

### Different roles, different rules

People who give money help fall into a few groups.

- **Investment advisers** give advice about investments for pay. They register with the SEC or a state.
- **Brokers** (registered representatives) buy and sell investments for customers and work for broker-dealer firms. FINRA oversees them.
- **Insurance agents** sell insurance products and are licensed by states.
- **Financial planners** may be any of these. "Financial planner" alone is not a protected title in most places, so check what the person is actually registered or licensed to do.

Many people hold more than one role. Ask which role they are in when they give you a specific piece of advice.

### Fiduciary duty

A **fiduciary** must put your interests ahead of their own. That includes a duty of care (advice must be well researched and fit you) and a duty of loyalty (they must avoid or clearly disclose conflicts). Registered investment advisers owe this duty to their clients. CFP professionals must also act as fiduciaries when they give financial advice, under their certifying board's standards.

### Suitability and best interest

The **suitability standard** asks a narrower question: does this product fit the customer's age, goals, money and risk comfort? A product can be suitable and still not be the best or cheapest choice.

For brokers who recommend investments to everyday customers, a stronger SEC rule called **Regulation Best Interest** now applies. It requires the broker to act in your best interest when they make the recommendation and to deal with their conflicts. It is not the same as an ongoing fiduciary duty, and it does not mean the broker watches your account over time. Insurance sales follow state rules, which vary.

### Conflicts of interest

A **conflict of interest** is any situation where the professional earns more if you choose one option over another. Conflicts are not always wrong, but you should know about them. Pay method is the biggest source.

### How professionals are paid

- **Fee-only.** All pay comes from clients. No commissions from selling products. This removes one major conflict, though fees still create others.
- **Commission.** The professional is paid by the company whose product you buy. You may not see a bill, but the cost is built into the product.
- **Assets under management (AUM).** A yearly percent of the money they manage for you, such as 1%. The fee rises as your account grows.
- **Flat fee or retainer.** A set price per year or per project, no matter how much money you have.
- **Hourly.** You pay for time, like a lawyer.
- **Fee-based.** Watch this one. It sounds like fee-only but usually means fees plus commissions.

### Paperwork that helps you

**Form CRS** is a short relationship summary. Brokers and advisers who work with everyday investors must give it to you. It lists services, fees and conflicts in plain words. **Form ADV** is the longer filing that investment advisers make. Part 2 is a brochure about the firm's services, fees and disciplinary history.

### Free public lookup tools

Before you work with anyone, look them up.

- **FINRA BrokerCheck** shows a broker's registrations, past firms, exams passed and disclosures such as customer complaints or regulatory actions.
- **SEC Investment Adviser Public Disclosure (IAPD)** shows adviser firms and their representatives, plus their Form ADV.
- **CFP Board's verify tool** confirms whether someone holds the CFP certification and shows any public discipline.

Your state securities regulator can also answer questions about people registered in your state.

## Key formulas

An AUM fee is the account value times the fee rate.

```formula
Yearly AUM fee = Account value × Fee rate
```

To see the long-run cost of a yearly percent fee, compare growth with and without it. Here r is the yearly return, f is the yearly fee rate, and n is the number of years.

```formula
Value without fee = PV × (1 + r)^n
Value with fee ≈ PV × (1 + r − f)^n
```

## Worked example

Fatima is 41 and lives in Detroit. She is a nurse and a single mom of a teenage son. She has $250,000 in savings and old workplace retirement money. She wants help building a full plan. She talks with three professionals and writes down how each one is paid.

| Pay method | How it works | First-year cost |
|---|---|---|
| AUM | 1% of $250,000 each year | $2,500 |
| Flat fee | $2,000 a year retainer | $2,000 |
| Hourly | 8 hours at $200 for a one-time plan | $1,600 |

The AUM fee grows as her account grows. To see the long-run effect, she assumes a 6% yearly return before fees and no new deposits. This is a simple model. Real returns go up and down.

- Without a fee: $250,000 × 1.06^20 = about **$801,784**.
- With a 1% yearly fee, she treats it as a 5% net return: $250,000 × 1.05^20 = about **$663,324**.
- The difference after 20 years is about **$138,459**.

That is much more than 20 × $2,500 = $50,000. The fee is charged on a bigger balance each year, and the money paid in fees no longer grows for her.

This does not mean one pay method is always better. A professional who manages money each year does ongoing work. A one-time hourly plan leaves the follow-through to her. Fatima's real question is what she is getting for each dollar.

Next, she looks each person up. She enters their names in FINRA BrokerCheck and the SEC IAPD site. For the one who says she is a CFP professional, Fatima also checks the CFP Board's verify tool. She reads each Form CRS and asks each person one direct question: "Will you act as a fiduciary for all the advice you give me, in writing?"

## Common mistakes

- **Assuming every "advisor" is a fiduciary.** Ask directly, and ask for it in writing.
- **Confusing "fee-only" with "fee-based."** Fee-based often includes commissions.
- **Looking only at the yearly percent.** A small percent on a large, growing balance adds up to a large number over decades.
- **Skipping the background check.** BrokerCheck, IAPD and the CFP Board's tool are free and take minutes.
- **Not reading Form CRS.** It is short on purpose. It tells you how the firm is paid and where its conflicts are.

## Try it

[Grow Fatima's $250,000 for 20 years at 6% with no fee](calc:tvm.core.solver?solve_for=fv&pv=250000&rate=6&n=20&pmt=0&periods_per_year=1)

[Grow the same amount at 5% to model a 1% yearly fee](calc:tvm.core.solver?solve_for=fv&pv=250000&rate=5&n=20&pmt=0&periods_per_year=1)

Compare the two results. Then try a 0.5% fee by setting the rate to 5.5.
