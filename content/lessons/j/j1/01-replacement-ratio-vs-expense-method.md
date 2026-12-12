---
id: j1-replacement-ratio-vs-expense-method
title: Replacement ratio vs. the expense method
track: J
module: J1
order: 1
reading_time: 8
level: basic
objectives:
  - Explain what a retirement needs analysis estimates
  - Compare the replacement ratio method with the expense method
  - Turn a yearly spending target into a savings target and a savings gap
calculators: [retirement.needs.analysis, retirement.needs.savings_gap]
glossary: [retirement-needs-analysis, replacement-ratio, expense-method, nest-egg, savings-gap]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: What does the replacement ratio method use as its starting point?
    choices: [Your current spending list, Your income before retirement, Your Social Security estimate, Your account balance]
    answer: 1
    explain: The replacement ratio method takes a share of your pre-retirement income. The expense method starts from a spending list instead.
  - q: Why might a household's own expense estimate come out lower than the conventional replacement range?
    choices: [Because inflation stops at retirement, "Because costs like a mortgage, commuting and retirement saving may end", Because Social Security replaces all income, Because taxes always disappear in retirement]
    answer: 1
    explain: Some costs end when work ends or a loan is paid off. A detailed list catches that, while a single ratio cannot.
  - q: A household needs $60,000 a year and expects $35,000 from Social Security and a pension. How much must come from savings each year?
    choices: ["$95,000", "$60,000", "$35,000", "$25,000"]
    answer: 3
    explain: Subtract other income from total need. $60,000 minus $35,000 leaves $25,000 a year to draw from savings.
  - q: What is a savings gap?
    choices: [The difference between what you will likely have and what you need at retirement, The gap between two paychecks, The amount your employer adds to your plan, The yearly change in prices]
    answer: 0
    explain: The savings gap compares the projected value of your savings with the savings target your plan needs.
sources:
  - title: "U.S. Department of Labor, EBSA: Top 10 Ways to Prepare for Retirement"
    url: https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/top-10-ways-to-prepare-for-retirement
  - title: "SSA: my Social Security (personal benefit estimates)"
    url: https://www.ssa.gov/myaccount/
  - title: "Investor.gov: Compound interest calculator"
    url: https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
---

## Why it matters

Retirement can last 25 years or more, and you fund much of it from what you set aside while working. Before you can judge whether you are saving enough, you need a target. Two common ways to set that target can give very different answers, so it helps to know how each one works.

## Core concepts

### What a needs analysis does

A retirement needs analysis is an estimate of how much money you will want each year in retirement, how much of it other income will cover, and how big your savings must be to cover the rest. It is a planning estimate, not a promise. Every answer rests on assumptions you choose.

### The replacement ratio method

A replacement ratio is the share of your pre-retirement income you expect to need each year after you stop working. If you earn $100,000 and pick a ratio of 72%, your target is $72,000 a year in today's dollars.

Planners often quote a conventional range of {{benchmarks.retirement.replacement_ratio_min}} to {{benchmarks.retirement.replacement_ratio_max}}. That range is a rule of thumb, not a rule. It assumes some costs drop in retirement. For example, you stop paying payroll taxes and stop saving for retirement. The method is quick. It works best when you are far from retirement and your future spending is hard to picture.

### The expense method

The expense method builds the target from the bottom up. You list what you spend today, then adjust each line for retirement. Some costs end, such as a mortgage that will be paid off or the cost of commuting. Some costs rise, such as health care, travel or paying for help around the house. The total is your yearly spending target.

This method takes more work. It tends to be more accurate when you are within about 10 to 15 years of retiring and can picture your likely lifestyle.

### Other income comes first

Most retirees have some income that does not come from their own savings. Social Security, a pension, rental income or part-time work all count. Your savings only need to fill the gap between your spending target and that other income. Your personal Social Security estimate is on your statement at the Social Security Administration website.

### From yearly need to a savings target

Your nest egg is the pool of savings you will draw from in retirement. To size it, first grow the yearly amount you need from savings by inflation until your retirement date. Then ask: how much money, invested at an assumed return, can pay that amount, rising with inflation, for every year of retirement? The difference between that target and what your current savings will likely grow to is your savings gap.

### One average return hides risk

The projections in this module are deterministic. That means each one uses a single average return and a single inflation rate, every year. Real markets do not move in a straight line. Later tools in the app show ranges and simulations. For now, treat any single answer as one possible path, not a forecast.

## Key formulas

The yearly need from savings is your spending target minus other income.

```formula
Need from savings = Spending target − Other income
```

To turn today's dollars into dollars at retirement, grow the amount by inflation for each year until retirement.

```formula
Future need = Need today × (1 + inflation)^years
```

The savings target is the value, at retirement, of withdrawals that rise with inflation. Here r is the return in retirement, g is inflation and n is the number of years in retirement. This version assumes each withdrawal happens at the start of the year.

```formula
Target = Future need × [1 − ((1 + g) ÷ (1 + r))^n] ÷ (r − g) × (1 + r)
```

The savings gap compares that target with what your savings will likely grow to, using the return before retirement (r_pre).

```formula
Savings gap = Target − [Current savings × (1 + r_pre)^years + Yearly saving × ((1 + r_pre)^years − 1) ÷ r_pre]
```

## Worked example

Imani and Rafael are both 45. They live in a mid-sized city and earn $118,000 a year together. They plan to retire at 67 and want to plan to age 92, which is 25 years of retirement. Every rate below is an assumption chosen for this example.

**Replacement ratio method.** They multiply $118,000 by a ratio from the conventional range of {{benchmarks.retirement.replacement_ratio_min}} to {{benchmarks.retirement.replacement_ratio_max}}. That gives a quick target in today's dollars. The calculator below shows this version if you switch the method to replacement.

**Expense method.** Today they spend $70,000 a year on living costs. That does not count taxes taken from their paychecks or the money they save. They adjust each line:

- Mortgage ends before retirement: minus $15,600
- Commuting and work clothes: minus $3,000
- Higher health care costs: plus $6,000
- More travel in early retirement: plus $4,000
- Income taxes in retirement: plus $3,600

Their target is $65,000 a year in today's dollars. That is about 55% of their current income. It is lower than many ratio estimates because their mortgage ends and they no longer save from a paycheck.

**Need from savings.** Their Social Security statements estimate about $40,000 a year combined, in today's dollars. So they need $65,000 − $40,000 = $25,000 a year from savings.

**Grow it to retirement.** At an assumed 3% inflation for 22 years, $25,000 today becomes about $47,900 in their first year of retirement.

**Size the nest egg.** Assume a 5% return in retirement and withdrawals that rise 3% a year for 25 years. The target formula gives about $960,000 at age 67.

**Project their savings.** They have $95,000 saved and add $9,000 a year. At an assumed 6% return before retirement, that grows to about $733,000 by age 67.

**Find the gap.** $960,000 − $733,000 leaves a gap of about $227,000. Closing it by saving alone would take roughly $5,200 more per year at the same 6% return. They could also retire later, plan for lower spending or count on more other income. Each choice changes the result.

A calculator may differ by a small amount if it assumes withdrawals happen at the end of each year instead of the start.

## Common mistakes

- Treating the conventional replacement range as a rule. It is a starting point for people who do not yet know their retirement budget.
- Forgetting costs that rise in retirement, especially health care and home repairs.
- Mixing today's dollars and future dollars in the same calculation.
- Leaving out other income, or counting a pension or Social Security amount you have not checked against a statement.
- Trusting a single projection. One average return hides the risk of a bad stretch in the markets.

## Try it

- [Run the expense method for Imani and Rafael](calc:retirement.needs.analysis?current_age=45&retirement_age=67&life_expectancy=92&current_income=118000&method=expense&annual_expenses=65000&other_income=40000&inflation=3&return_pre=6&return_post=5&current_savings=95000&annual_contribution=9000)
- [Check their savings gap](calc:retirement.needs.savings_gap?target=960000&current_savings=95000&years=22&annual_return=6&annual_contribution=9000)

Then switch the needs calculator to the replacement method and compare the two targets.
