---
id: j2-catch-up-contributions
title: Catch-up contributions, including ages 60 to 63
track: J
module: J2
order: 3
reading_time: 7
level: basic
objectives:
  - Explain who qualifies for catch-up contributions and when
  - Tell apart the age 50 catch-up and the higher catch-up for ages 60 to 63
  - Add up the most a person can defer in a workplace plan and an IRA
calculators: [retirement.accounts.limit_checker]
glossary: [catch-up-contribution, age-60-63-catch-up, elective-deferral]
last_reviewed: 2026-12-11
reviewer: pending
quiz:
  - q: When do you first qualify for the regular workplace plan catch-up?
    choices: [The day you turn 50, Any year in which you will be 50 or older by December 31, Only after you retire, At age 55 only]
    answer: 1
    explain: Eligibility is based on the age you reach by the end of the calendar year, so you can use it all year long.
  - q: A worker turns 64 this year. Which workplace catch-up applies?
    choices: [The higher catch-up for ages 60 to 63, The regular age 50 catch-up, No catch-up, Both catch-ups added together]
    answer: 1
    explain: The higher amount applies only in years you reach 60, 61, 62 or 63. At 64, the regular catch-up applies again.
  - q: Does the higher catch-up for ages 60 to 63 apply to IRAs?
    choices: ["Yes, it doubles the IRA catch-up", "No, it applies to certain workplace plans only", "Only to Roth IRAs", "Only to spousal IRAs"]
    answer: 1
    explain: The higher catch-up is a workplace plan rule. IRAs have their own single catch-up for people 50 and older.
  - q: Can your employer's plan choose not to offer catch-up contributions?
    choices: ["No, they are required by law", "Yes, plans decide whether to allow them", "Only government plans can skip them", "Only if you are self-employed"]
    answer: 1
    explain: Catch-ups are allowed by law but are a plan feature. Check your plan's rules to see what it permits.
sources:
  - title: "IRS: Retirement topics, catch-up contributions"
    url: https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-catch-up-contributions
  - title: "IRS: COLA increases for dollar limitations on benefits and contributions"
    url: https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions
  - title: "IRS Publication 590-A: Contributions to Individual Retirement Arrangements (IRAs)"
    url: https://www.irs.gov/publications/p590a
---

## Why it matters

Many people save the most in their 50s and early 60s. Children may be grown, a mortgage may be nearly paid, and retirement suddenly feels close. Catch-up contributions let older workers put in more than the regular limit. Knowing the exact ages that unlock each amount helps you use the extra room while you have it.

## Core concepts

### What a catch-up contribution is

A catch-up contribution is an extra amount, above the regular limit, that workers 50 and older may put into a retirement account. It exists so people who saved little earlier, or who simply want to save more near retirement, have more room. It is optional. You do not have to have missed any earlier years to use it.

### The age 50 catch-up in workplace plans

If you will be 50 or older by December 31, you can defer an extra {{retirement.401k.catch_up_50}} in {{tax_year}} to a 401(k), 403(b) or governmental 457(b) plan. That is on top of the regular elective deferral limit of {{retirement.401k.elective_deferral_limit}}. You qualify for the whole year, even if your birthday is in December.

### The higher catch-up for ages 60 to 63

Starting in 2025, the law added a larger catch-up for workers who reach age 60, 61, 62 or 63 by the end of the year. For {{tax_year}}, that amount is {{retirement.401k.catch_up_60_63}}. It replaces the regular catch-up in those years; you do not get both.

The window is short. In the year you reach 64, you go back to the regular age 50 catch-up. So a worker can use the higher amount for at most four years.

### Plans decide what to offer

Catch-ups are a plan feature. Your employer's plan decides whether to allow them, and whether to allow the higher amount for ages 60 to 63. Your plan's summary plan description, or the plan administrator, can tell you.

Some plans have extra special rules. Certain long-serving 403(b) employees may have an added catch-up. A 457(b) plan may allow a larger catch-up in the last few years before normal retirement age. In a governmental 457(b), you use either that special catch-up or the age-based one in a year, whichever is larger, not both. SIMPLE plans use their own, different catch-up amounts.

### The IRA catch-up

IRAs have one catch-up for anyone 50 or older by the end of the year. For {{tax_year}}, it is {{retirement.ira.catch_up_50}}, on top of the regular IRA limit of {{retirement.ira.contribution_limit}}. There is no larger IRA amount for ages 60 to 63.

### Catch-ups and the overall plan limit

Catch-up contributions do not count against the annual additions limit of {{retirement.415c.annual_additions_limit}}. That means the total going into your plan account in a year, from you and your employer, can be higher than that limit by the amount of your catch-up.

### High earners and Roth catch-ups

If your wages from your employer were high in the prior year, your catch-up contributions may have to go in as Roth. The next lesson explains that rule.

## Key formulas

Your most allowed workplace deferral is the regular limit plus the catch-up for your age band.

```formula
Max deferral = Elective deferral limit + Catch-up for your age band
```

The age band depends on the age you reach by December 31.

```formula
Age band = Under 50 → no catch-up
           50 to 59 → age 50 catch-up
           60 to 63 → higher catch-up
           64 and up → age 50 catch-up
```

Your most allowed IRA contribution works the same way.

```formula
Max IRA contribution = IRA limit + IRA catch-up (if 50 or older)
```

## Worked example

Hector, Wanda and Joon work at the same manufacturing company in the Midwest. The company's 401(k) allows catch-ups, including the higher amount for ages 60 to 63. Their birth years are below. The steps work for any year; the limit checker shows the dollar results for {{tax_year}}.

**Hector, born 1965.** Find the age he reaches by December 31 of {{tax_year}}. It falls between 60 and 63, so he is in the higher band.

- Workplace plan: {{retirement.401k.elective_deferral_limit}} + {{retirement.401k.catch_up_60_63}}
- IRA: {{retirement.ira.contribution_limit}} + {{retirement.ira.catch_up_50}}

**Wanda, born 1962.** By December 31 she is 64 or older, so she is past the higher band. She uses the regular catch-up.

- Workplace plan: {{retirement.401k.elective_deferral_limit}} + {{retirement.401k.catch_up_50}}
- IRA: {{retirement.ira.contribution_limit}} + {{retirement.ira.catch_up_50}}

Wanda is older than Hector, yet her workplace limit is lower. That surprises many people.

**Joon, born 1978.** Joon is still under 50, so no catch-up applies yet.

- Workplace plan: {{retirement.401k.elective_deferral_limit}}
- IRA: {{retirement.ira.contribution_limit}}

**Planning the window.** Hector plans to use the higher catch-up for each year it is open to him. He also knows that high prior-year wages from the company would force his catch-ups into Roth. He checks that rule in the next lesson.

His pay from the company last year was $88,000.

## Common mistakes

- Waiting until your birthday to start catch-ups. You qualify for the whole year you reach the age.
- Assuming the higher catch-up lasts until retirement. It ends in the year you reach 64.
- Adding the age 50 catch-up and the higher catch-up together.
- Assuming every plan offers catch-ups, or the higher amount, without checking.
- Expecting the higher catch-up to apply to IRAs.

## Try it

- [Check Hector's limits](calc:retirement.accounts.limit_checker?birth_year=1965&filing_status=single&magi=90000&prior_year_fica_wages=88000&covered_by_plan=true&spouse_covered=false&planned_deferral=30000&planned_ira=0)
- [Check Wanda's limits](calc:retirement.accounts.limit_checker?birth_year=1962&filing_status=mfj&magi=120000&prior_year_fica_wages=74000&covered_by_plan=true&spouse_covered=false&planned_deferral=30000&planned_ira=0)
- [Check Joon's limits](calc:retirement.accounts.limit_checker?birth_year=1978&filing_status=single&magi=70000&prior_year_fica_wages=69000&covered_by_plan=true&spouse_covered=false&planned_deferral=15000&planned_ira=0)

Try changing the birth year to see when each band begins and ends.
