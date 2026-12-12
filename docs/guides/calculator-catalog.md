# Calculator catalog (Phase 1)

Ids follow `track.module.calculator`. Input ids below are the prefill parameters accepted by `calc:` links and share URLs. Money inputs are dollars, rate inputs are percent (6 means 6%), terms are as named.

| Id | Module | Title | Input ids |
|---|---|---|---|
| `planning.goals.planner` | A1 | Goal planner | `target`, `current_savings`, `months`, `annual_return` |
| `planning.goals.priority` | A1 | Goal priority matrix | `goals[]` (`name`, `amount`, `months`, `importance` 1-5, `urgency` 1-5) |
| `tvm.core.solver` | A3 | Time value of money solver | `solve_for` (`n`,`rate`,`pv`,`pmt`,`fv`), `n` (years), `rate`, `pv`, `pmt`, `fv`, `periods_per_year`, `timing` (`end`,`begin`) |
| `tvm.inflation.impact` | A3 | Inflation impact | `amount`, `years`, `inflation` |
| `tvm.inflation.real_return` | A3 | Real return | `nominal`, `inflation` |
| `tvm.cashflow.npv_irr` | A3 | NPV and IRR | `rate`, `cashflows[]` (`amount`) |
| `tvm.rules.rule_of_72` | A3 | Rule of 72 | `rate` |
| `picture.statements.net_worth` | B1 | Net worth statement | `assets[]` (`name`, `kind` liquid/invested/retirement/use, `value`), `liabilities[]` (`name`, `kind` current/long_term, `balance`) |
| `picture.statements.cash_flow` | B1 | Cash flow statement | `income[]` (`name`, `monthly`), `expenses[]` (`name`, `monthly`, `kind` fixed/variable), `savings[]` (`name`, `monthly`) |
| `picture.ratios.dashboard` | B1 | Ratio dashboard | `liquid_assets`, `monthly_expenses`, `current_liabilities`, `gross_monthly_income`, `housing_cost`, `monthly_debt_payments`, `monthly_savings`, `net_worth`, `age` |
| `picture.snapshots.tracker` | B1 | Snapshot tracker | uses saved household snapshots |
| `budget.plan.builder` | B2 | Budget builder | `method` (`zero_based`,`fifty_thirty_twenty`,`pay_yourself_first`), `take_home`, `lines[]` (`name`, `amount`, `kind` need/want/savings) |
| `budget.reserve.emergency_fund` | B2 | Emergency fund target | `monthly_essential`, `months_target`, `current_fund`, `monthly_saving` |
| `budget.reserve.sinking_funds` | B2 | Sinking fund planner | `items[]` (`name`, `amount`, `months`, `saved`) |
| `budget.import.bank_csv` | B2 | Bank CSV import | file picked by the user |
| `debt.loan.amortization` | C2 | Loan amortization | `principal`, `rate`, `term_months`, `extra_monthly` |
| `debt.payoff.planner` | C2 | Debt payoff planner | `debts[]` (`name`, `balance`, `rate`, `min_payment`), `monthly_budget`, `strategy` (`avalanche`,`snowball`,`custom`) |
| `debt.transfer.balance_transfer` | C2 | Balance transfer analyzer | `balance`, `current_rate`, `monthly_payment`, `promo_rate`, `promo_months`, `transfer_fee_pct`, `post_promo_rate` |
| `debt.refinance.break_even` | C2 | Refinance break-even | `balance`, `current_rate`, `remaining_months`, `new_rate`, `new_term_months`, `closing_costs` |
| `debt.consolidation.compare` | C2 | Consolidation comparison | `debts[]` (`name`, `balance`, `rate`, `min_payment`), `loan_rate`, `loan_term_months`, `origination_fee_pct` |
| `tax.federal.estimator` | H1 | Federal income tax estimator | `filing_status`, `wages`, `taxable_interest`, `ordinary_dividends`, `qualified_dividends`, `lt_gains`, `st_gains`, `other_income`, `pretax_retirement`, `ira_deduction`, `itemize` (`auto`,`standard`,`itemized`), `salt_paid`, `mortgage_interest`, `charity`, `other_itemized`, `age65_count`, `blind_count`, `qualified_tips`, `qualified_overtime`, `car_loan_interest`, `children`, `other_dependents`, `state_rate`, `withholding` |
| `tax.federal.marginal_explorer` | H1 | Marginal rate explorer | same as estimator plus `extra_income` |
| `tax.deductions.standard_vs_itemized` | H1 | Standard vs itemized | `filing_status`, `magi`, `salt_paid`, `mortgage_interest`, `charity`, `other_itemized`, `age65_count`, `blind_count` |
| `tax.capital_gains.estimator` | H1 | Capital gains estimator | `filing_status`, `ordinary_taxable_income`, `lt_gains`, `st_gains`, `magi` |
| `tax.withholding.check` | H1 | Withholding check | `projected_tax`, `withheld_to_date`, `per_paycheck`, `paychecks_left`, `prior_year_tax`, `prior_year_agi`, `filing_status` |
| `retirement.needs.analysis` | J1 | Retirement needs | `current_age`, `retirement_age`, `life_expectancy`, `current_income`, `method` (`replacement`,`expense`), `replacement_ratio`, `annual_expenses`, `other_income`, `inflation`, `return_pre`, `return_post`, `current_savings`, `annual_contribution` |
| `retirement.needs.savings_gap` | J1 | Savings gap | `target`, `current_savings`, `years`, `annual_return`, `annual_contribution` |
| `retirement.withdrawal.explorer` | J1 | Withdrawal rate explorer | `portfolio`, `withdrawal_rate`, `annual_return`, `inflation`, `years` |
| `retirement.accounts.limit_checker` | J2 | Contribution limit checker | `birth_year`, `filing_status`, `magi`, `prior_year_fica_wages`, `covered_by_plan`, `spouse_covered`, `planned_deferral`, `planned_ira` |
| `retirement.accounts.traditional_vs_roth` | J2 | Traditional vs Roth | `contribution`, `years`, `annual_return`, `tax_rate_now`, `tax_rate_later` |
| `retirement.rmd.calculator` | J2 | RMD calculator | `birth_year`, `balance`, `distribution_year` |
