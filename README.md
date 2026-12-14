# Household Contracts

A custom integration for Home Assistant that keeps the household's supply
and service contracts (electricity, gas, water, internet, mobile and more)
with a dated price history and fixed costs, and reports the deadlines that
matter: the end of a price guarantee, the last day to
cancel and the window for a special cancellation after a price change.

**Status:** pilot. Releases up to 0.9.0 (the Contracts panel with its Costs
tab, the offer comparison, the deadline calendar, the advance check and
recorded bills, restructured in 0.8.0 and made usable on a phone in 0.9.0)
are published and run on the developer's own installation.
Not yet recommended for general use.

- Specification: [docs/specification.md](docs/specification.md)
- Roadmap: [docs/roadmap.md](docs/roadmap.md)

## Principles

- Local: all data stays in the Home Assistant configuration directory and is
  protected by the regular Home Assistant backups.
- Works with Home Assistant, not around it: unit prices are exposed as price
  entities for the Energy dashboard, which keeps calculating consumption
  costs itself; the integration adds what Home Assistant lacks, such as the
  base fee, price periods and contract deadlines.
- Open interfaces: deadlines are available as entities, events and actions,
  so any task list or automation can use them.
- Private: no personal data in this repository; test data is synthetic.

## Entities

The "Household" entry has one device; every service (a subentry such as
"Electricity") has its own device.

| Entity | Device | State and attributes |
|---|---|---|
| Open deadlines, `sensor.household_contracts_open_deadlines` in every language | Household | Number of open deadlines; `deadlines` (the records below, sorted by `date`, then `key`; not recorded in the history) and `interface_version` |
| Deadlines, `calendar.household_contracts_deadlines` in every language | Household | Read-only calendar: one all-day event per open deadline and per completed one (its title followed by "done"), with the kind, dates, contract and decision in the description and no amounts; on during a deadline's day. The event texts are not recorded in the history |
| Price | Electricity, feed-in, gas and water services | Gross unit price in force today, e.g. `EUR/kWh` or `EUR/m³`, `unknown` without one; `valid_from`, `contract_key`, `net`, `tax_rate`, `factor` (gas in m³). Select it in the Energy dashboard as the price of grid import, grid export, gas or water; it stays the same across supplier switches |
| Contract | Every service | Supplier and tariff of the contract in force; `contract_key`, `start`, `end`, `next_possible_end`, `notice_period`, `guarantee_type`, `guarantee_until`, `outcome`, `source_ref` |
| Next deadline | Every service | Date of the service's earliest open deadline; `key`, `kind` |
| Expected balance | Every service | The expected balance of the current billing period in the household currency, positive for a refund; `unknown` without advance payments or billing periods. Attributes: see [Expected balance](#expected-balance) |

The fixed costs of each service (base fee, metering and other fixed
components) are a long-term statistic, `household_contracts:fixed_costs_<id>`,
for the statistics card.

## Meter and consumption costs

An electricity, feed-in, gas or water service can have a meter: in the
service's settings, "Meter" takes a long-term statistic with a sum, such as
the energy or volume total the Energy dashboard uses, and shows the first
date with meter data. Its unit must fit the service: energy for electricity,
feed-in and gas in kWh, volume for gas in m³ and water.

With a meter, the consumption of every hour with a meter row is priced with
the gross unit price of its local date and written as a second statistic,
`household_contracts:consumption_costs_<id>` (feed-in:
`household_contracts:feed_in_revenue_<id>`), from the first contract start
on. A corrected price rewrites it from the affected day; an hourly job at
minute 15 picks up meter rows that arrive late. In the Energy dashboard it
can be chosen as the statistic tracking the total costs of grid import, gas
or water, or as the compensation of grid export; choose the same meter there
as in the service. A repair issue reports a meter that is gone or no longer
fits; the statistic then stays as it is. The meter is not part of the history
export.

## Advance payments and billing periods

In the service's settings, "Advance payments of a contract" holds the
contract's advance payment schedule: the planned instalments, not the
payments made. Each entry has the due date of its first instalment, the
gross amount as paid (received for feed-in) and the interval (monthly, every
2 months, quarterly, half-yearly or yearly); it applies until the next entry
or the contract end. "Paid in arrears" marks a supplier that collects each
instalment for the interval before its due date: such an instalment counts
for the billing period of the day one interval before it, so the instalment
due just after a period still counts for that period. The contract step
holds the billing periods: the end of the first billing period (such as 31
December for calendar-year billing) and their length in months (12 by
default). Without the first end, a period ends every length months after the
contract start, minus one day; the last period ends at the contract end.

## Expected balance

Every service has an entity "Expected balance": the advance payments of the
current billing period minus its costs, those so far plus those projected to
the period end. A positive value is a refund, a negative one a back-payment
(for feed-in, money still to come or to pay back). The projection takes the
consumption of the same days of the previous year from the meter, or the
average of the last 365 days where those days have no data, and the prices
stored for each day, else the last known price. The state is `unknown` while
the service has no contract today, or its contract has neither an advance
payment nor a first billing period end. Its attributes, none of which is
recorded in the history:

- `period_start`, `period_end`; `advances` (all instalments of the period)
  and `advances_due_so_far`;
- `costs_so_far`, `costs_projected` (feed-in: `revenue_so_far`,
  `revenue_projected`);
- `projection` (`previous_year`, `average`, `fixed_only` without a meter or
  unit prices, `unavailable`), `basis_days` and `assumed_prices`;
- `recommended_advance` (for the 12 months after the period),
  `balance_neutral_advance` (the instalment that brings this period to zero)
  and `interval_months`;
- from release 0.7.0: `balance_low` and `balance_high`, the range of the
  balance from the uncertainty of the projected consumption, which narrows as
  the period elapses (none for a service with unit prices and no meter);
  `consumption_drift`, the consumption so far in per cent above or below the
  same days of the previous year, which widens the range; `warning`
  (`shortfall`, `surplus` or none) and `warning_threshold`.

The warning is set when the whole range lies beyond the threshold: the
larger of a percentage of the period's advances (10 % by default) and a
minimum amount (50 by default), set in the hub options "Advance warning",
where it can also be switched off. A warning raises the deadline
`advance_check` (see below); the integration sends no notification.

`forecast_balance` returns the same figures for a service with its
instalments (`due`, the attributed day `covers`, `amount`) and a split per
month (`month`, `actual`, `projected`, `total`). With an optional past
`date` it computes the balance as of that day from the data before it, which
allows checking the projection against a bill.

## The "Contracts" panel

From release 0.4.0 the sidebar has a "Contracts" panel for viewing and
editing the contract data; the integration's "Open" button leads there too.
It is for administrators only; other users do not see it. The overview shows
one card per service with the contract in force, the price today, the next
deadline and the expected balance, and marks services without a contract,
with gaps or with repair issues. A service's page shows its contracts as a
timeline with gaps and deadlines, and tables of price periods, notices,
bonuses, advance payments, billing, tax periods and conversion periods.
Each entry is added, edited or deleted in a form; "Follow-up contract"
starts the next contract the day after the selected one ends, and a price
period can be copied to a new start date. Price components can be entered
with or without tax.

From release 0.9.0 the panel also works on a phone: below 600 px dialogs
fill the screen with their buttons always in view, lists become cards, and
every row has one ⋮ menu for its actions. Forms show the essential fields
first and the rest in collapsible groups with a summary; help texts sit
behind an ⓘ button. The bill form shows its key figures first and its
comparison as one line that expands. Closing a form with changes asks
first, also on Escape or a phone's back gesture.

Changes collect in a draft of the service and are checked while you type;
nothing is stored until "Save" (from 0.9.0 in a bar at the bottom of
the page while there are changes), which first shows the changes and the
deadlines that will be added, changed or removed. A save stores exactly what
the history import would store. If the service was changed elsewhere
meanwhile (in its settings, by an action or in another browser), the panel
offers to reload instead of saving over it; leaving with unsaved changes
asks first. Deadlines are listed read-only: completing them stays with the
task list and `complete_deadline`.

From release 0.5.0 the panel's start page has a second tab, "Costs": what
the household spends on its contracts in a calendar year. A table lists
every service with fixed costs, consumption costs, bonuses, the total, the
previous year and the difference, grouped with subtotals and a household
total net of feed-in income; a switch shows the totals before or after
bonuses. Services with a meter also show their consumption and the average
price per unit. For the current year the panel shows the costs so far and,
in italics, the expected costs by 31 December, projected as for the expected
balance. Figures with days lacking a price, a meter reading or a contract
are marked as incomplete. Selecting a service shows its twelve months; a
monthly bar chart and "Download CSV" (made in the browser, nothing is sent
or stored) complete the tab.

From release 0.6.0 a service's page has "Compare an offer" (not for water
and feed-in): type in another supplier's offer with its prices, bonuses,
minimum term, price guarantee and notice period. The panel prices it with
the household's consumption of the last 365 days, or an annual consumption
you type in, and compares it with the current contract continued at its
prices: the saving per year without bonuses, the saving over the minimum
term with bonuses, the month the offer breaks even and a chart of the
cumulative saving. It also shows the last day to cancel the current
contract, its end, the earliest start of the offer and any gap or overlap.
Nothing is stored; "Take as follow-up contract" puts the offer into the
draft, saved only through "Save". The comparison is not advice: prices after
a guarantee and conditions not entered are unknown.

From release 0.7.0 the billing section of a contract shows the expected
balance with its range, the threshold, the consumption drift and a warning,
and the overview card shows the range and "Back-payment expected" or
"Refund expected". The section also lists the closed billing periods with their bill
check and bill. "Record bill" (on a period, on a bill check in the deadlines
or at the head of the section) takes a bill's key figures as billed, gross:
the billed consumption (for gas in m³ also in kWh), the total of all cost
lines including reductions and fees, credits such as bonuses, the advances
credited, the balance as a refund or back-payment, the new advance and its
first due date, and optionally the billed dates. While you type, and on
"Compare" for a recorded bill, a comparison sets the bill against the
integration's own figures for the period: consumption, total, the costs at
the billed consumption, credits, advances and balance, with the deviation
split into a consumption effect and a price effect. A recorded bill settles
its period, so its bill check is removed when the bill is saved. It is no
payment record and changes no other figure; "Take new advance" puts the
bill's new advance into the draft as an advance payment entry on the usual
due day, saved only through "Save". Bills cannot be entered in the
service's settings.

Creating, renaming and deleting services, the meter and the hub options stay
on the integration page, which the panel links to, and the menus of a
service's settings ("Reconfigure") remain and edit the same data. The
sidebar entry is called "Contracts" in every language; the panel itself
follows the user's language.

## Deadlines and the event

A deadline is a last day to act: `cancel_by`, `special_cancel_by` (after a
price or terms notice), `price_guarantee_end`, `term_end`, `bonus_check`
(check on the expected day that a bonus of the contract was received) or
`bill_check` (check the bill of a billing period: 6 weeks after the period
end, 3 weeks with monthly billing, and a set number of days, 42 by default,
for services without unit prices; only for contracts with an advance payment
or a first billing period end; none for a period with a recorded bill) or
`advance_check` (from release 0.7.0: the expected balance of the current
billing period heads for a back-payment or a refund beyond the threshold
of the hub options "Advance warning", in per cent of the period's advances
and at least a minimum amount; dated on the next instalment due, and
withdrawn once the expected balance is back within half the threshold).
Each has a stable key that never changes
when its dates change, such as `electricity_1.cancel_by.1`,
`electricity_1.special_cancel_by.1a2b3c4d`, `gas_2.price_guarantee_end`,
`gas_2.term_end`, `electricity_1.bonus_check.5e6f7a8b` or
`electricity_1.bill_check.20271231` (the period end; an `advance_check`
key has the same form). Consumers must accept
kinds they do not know yet.

Every change fires the event `household_contracts_deadline` with
`{"change": …, "deadline": <record>, "interface_version": 1}` (and
`decision` for `completed`). `change` is `added`, `due` (the reminder day is
reached, once per key), `updated` (dates or title changed), `completed` or
`removed`. Events from the start of Home Assistant are fired once it has
started, so automations receive them.

The record holds `key`, `kind`, `title` ("<service>: <kind> (<supplier>)"
in the system language), `date`, `remind_on`, `effective`, `service`,
`service_id`, `contract`, `contract_key`, `contract_id`, `guarantee_type`,
`notice_id` or `bonus_id` where they apply, `balance_direction` (`shortfall`
or `surplus`) for an `advance_check`, `source_ref` if set, and the flags `due`
and `overdue`. Dates are `YYYY-MM-DD`; event records never contain amounts.

A `special_cancel_by` record in the sensor's `deadlines` attribute and in
action responses additionally holds `annual_cost_change`: the gross cost
per year of the new prices minus the old ones, with the base fee and, for
categories with a unit price, the meter's consumption of the 365 days
ending yesterday. It is recomputed daily and is left out when it cannot be
computed (no period before or after the change, or no meter covering the
whole year). Events never contain it.

A task list can create one task per record with `key` as task key, `title`
and `remind_on`, and call `complete_deadline` when the task is ticked.

## Actions

| Action | Who | Fields | Response |
|---|---|---|---|
| `household_contracts.complete_deadline` | Every user | `key`, `decision` (`keep`, `switched`, `cancelled`), `end` (optional: the contract's last day) | Optional: the completed record, `decision`, the contract's `end` and `outcome` |
| `household_contracts.compute_costs` | Every user | `service`, `start`, `end` (inclusive, at most 3660 days), `consumption` (optional) | Always: the costs of the range (see below) |
| `household_contracts.forecast_balance` | Every user | `service`, `date` (optional, today or earlier) | Always: the expected balance of the billing period containing `date` with its breakdown (see [Expected balance](#expected-balance)) |
| `household_contracts.reopen_deadline` | Administrators | `key` | Optional: whether the contract's `end` and `outcome` were restored |
| `household_contracts.import_history` | Administrators | `service`, `data`, `dry_run` | Optional: the changes; for a dry run also all findings, gaps and the deadlines that would be listed or skipped |
| `household_contracts.export_history` | Administrators | `service` | Always: the history in the import format |

`switched` and `cancelled` set the contract's end (by default the term end,
or the day before a price change takes effect) and outcome; a later price
period becomes inactive, not deleted. Completing the same key again with the
same decision returns the stored result. A `bonus_check` is completed with
`keep` only, which records the bonus as received today; a `bill_check` with
`keep` only, meaning the bill was checked, and an `advance_check` with `keep`
only, meaning the advance was checked or adjusted. `reopen_deadline`
undoes a completion, including the end or the receipt it set. Because
every user may complete a deadline, any household member who completes a
`cancel_by` deadline with `switched` or `cancelled` changes the contract's
end, and with it its deadlines and statistics; only an administrator can
undo that with `reopen_deadline`. `service` is the service's device (or
its `service_id`).

`compute_costs` prices the range with the dated prices and the meter's
hourly consumption. The response holds per range and per contract segment
the consumption, consumption costs, fixed costs, the tax per rate, the net,
tax and gross total, bonuses received and pending, `total_after_bonuses`,
and the days without price or without meter data. A given `consumption`
scales the meter's consumption of the range to that amount (a what-if); it
needs a bound meter with consumption in the range. Nothing is stored and
no event is fired. `forecast_balance` likewise changes nothing; it fails with
`no_billing_period` when the service has no balance on that day.

## History import and export

`export_history` returns one service's tax periods, conversion periods and
contracts with their price periods, components, notices, bonuses, advance
payments, billing period fields, bills (from release 0.7.0: the key
figures of a billing period's bill, amounts as strings), `outcome` and
deadline states:

```yaml
format_version: 1
service_id: 00000000-0000-4000-8000-000000000001
category: electricity
tax_periods:
  - valid_from: "2022-01-01"
    rate: "19"
conversion_periods: []
contracts:
  - contract_id: 00000001-0000-4000-8000-000000000001
    contract_key: electricity_1
    supplier: Example Energy
    start: "2022-01-01"
    renewal: indefinite
    price_periods:
      - period_id: 00000002-0000-4000-8000-000000000001
        valid_from: "2022-01-01"
        components:
          - {kind: unit_price, net: "0.25", basis: per_unit}
          - {kind: base_fee, net: "10.00", basis: per_month}
    notices: []
    deadline_states: {}
```

`import_history` replaces this data of a service as a whole after checking
it completely; run it with `dry_run: true` first. Entries with IDs keep them
and their deadline states; entries without get new IDs and contracts a new
key. Deadlines already past are stored as skipped and fire no event. An
export imported unchanged changes nothing. Limits per service: 100
contracts, 500 price periods, 100 notices, 100 bills. Amounts are net strings; field
names are those of the specification, chapter 3.

## Removal

Removing the "Household" entry deletes all of its stored data
(`.storage/household_contracts`) and clears its fixed-cost and consumption
cost statistics.

## Development

- `scripts/check.ps1` (Windows) or `scripts/check.sh` runs Ruff, the
  private-data check and pytest in a throwaway `python:3.14` container;
  `scripts/check.ps1` then runs the panel's unit tests and build in a
  `node:26` container; the Python check includes mypy (strict for `core/`).
- The package is layered: `core/` is pure Python without Home Assistant
  imports (a test enforces it), `infra/` holds the store, recorder and
  runtime, `api/` the one write path and the action and websocket handlers,
  `flows/` the service flow; the platforms stay at the package root.
- The panel's sources are in `frontend-src/` (TypeScript, Lit 3, esbuild);
  see [frontend-src/README.md](frontend-src/README.md). The built bundle is
  committed and must equal the build, which CI checks.
- Install the pre-commit hook once per clone:
  `pre-commit install`.
- An optional `.private-denylist` in the repository root lists your own
  identifiers, one per line. It is ignored by git, never leaves your
  machine and is checked only locally; CI checks generic patterns only.

## License

MIT, see [LICENSE](LICENSE).
