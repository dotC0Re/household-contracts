# Household Contracts – Release 0.5.0 specification: household cost overview

| | |
|---|---|
| **Version** | 0.2 (document version) |
| **Date** | 2026-12-14 |
| **Status** | Specified; scope set by owner decision F-44 and owner decisions F-45 to F-49 taken on 2026-12-14 (chapter 8). Binding for building release 0.5.0. It extends `docs/specification.md` version 0.9, whose conventions, identifiers and rules apply unless this document says otherwise. Once release 0.5.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0; frontend 20261125.5 (unchanged) |

**Contents:** 1 Scope · 2 Calculation · 3 Interface · 4 Panel · 5 Privacy and security · 6 Parameters · 7 Tests · 8 Decisions · 9 Facts and risks · 10 Change history

---

## 1 Scope

The integration knows every contract's prices and, for energy and water, the metered consumption. Today it shows the costs per service only on request (`compute_costs`) or as statistics in the Energy dashboard. There is no view of what the household spends on its contracts in a year, how that compares with the year before, or where the current year is heading. Release 0.5.0 adds that view to the Contracts panel [F-44].

**In release 0.5.0**

- A cost overview per calendar year [F-45] for every service and for the household:
  - fixed costs, consumption costs and bonuses;
  - consumption and the average price per unit;
  - a split per month;
  - a comparison with the previous year (CAL-15 to CAL-18).
- For the current year, the costs so far plus a projection to 31 December, marked as such [F-46].
- Feed-in shown as income, and the household total net of it (CAL-18).
- Coverage marks wherever days lack a price, a meter reading or a contract, so incomplete figures are never shown as complete (CAL-15).
- A tab "Costs" in the panel with a table, a monthly chart and a CSV download (CFG-14, CFG-15) [F-48, F-49].
- A websocket command for the panel (IFC-19).

**Not in release 0.5.0**

- Costs outside the contracts entered (no manual expense entries) and budgets or targets.
- New entities or statistics [F-48]. The Energy dashboard and the statistics of releases 0.1 and 0.2 stay as they are.
- Billing-period views. The bill check (DLN-09) and `forecast_balance` already cover billing periods.

**Checked against REF (2026-12-14, aggregated statements only)**

- `compute_costs` for a whole calendar year takes well under 0.1 s per service on REF, so the overview can compute every year on demand without stored aggregates (D-65).
- For the two energy services, the calendar-year totals of 2024 to 2026 cover every day with a price and a meter reading. One service has no price for most of 2023, because its contract history begins in the fourth quarter. Coverage marks are therefore required, not optional.
- Annual consumption changed by up to about 40 % between years. The previous-year comparison is informative, and the projection for the current year carries the limits of R-14.

## 2 Calculation

**CAL-15 Cost overview of a year (0.5.0):**

- For a calendar year Y and each service, per month m of Y, from the first to the last day of the month (clipped to today − 1 for the current year):
  - `fixed`, `consumption_costs`: gross amounts, computed exactly as `compute_costs` (CAL-10, CAL-11), so the twelve months of a service add up to `compute_costs` for the year.
  - `consumption`: the meter total, in the unit of the service; none without a meter.
  - `bonuses`: the amounts of bonuses with `received` in the month. They are kept apart and enter only the totals "after bonuses" [F-47].
  - Coverage: `days`, `days_without_contract`, `days_without_price` and `days_without_meter` (only while a meter is bound), as in IFC-10.
- A month is *complete* when it has no day without a contract or price and, with a meter bound, no day without a reading. Otherwise it is *incomplete*, and its figures are lower bounds.
- Totals per service, per category group (energy and water; telecommunication; insurance; other) and for the household:
  - before and after bonuses;
  - the year as a whole, with the number of incomplete months.
- `average_unit_price` per service with a meter = (fixed + consumption costs) ÷ consumption over the complete months, in currency per unit. It is not available when no month is complete.

**CAL-16 Current year (0.5.0) [F-46]:**

- For the current year, the months from today on are projected with CAL-13: previous-year days, falling back to the average, with the prices stored for each day or else the last known price. Fixed costs are exact.
- Each month carries `kind`: `actual` (fully before today), `mixed` (contains today) or `projected`, and its `projection` value with `basis_days` as in CAL-13. A projected month without a projection has no consumption costs and is marked incomplete.
- `expected_total` = actual so far + projected rest.
- Bonuses with an `expected` date in the rest of the year and not yet received are listed as expected. They are not added to `expected_total` (F-28).

**CAL-17 Previous-year comparison (0.5.0):**

- For every month and total: the value of the same month of Y − 1, and the differences `delta` (absolute) and `delta_percent` (relative, none when the previous value is zero).
- For the current year, the year-to-date comparison uses the same days of the previous year (1 January to yesterday, one year earlier). The annual comparison is `expected_total` against the previous year's total.
- A comparison is marked incomplete when either side is incomplete.

**CAL-18 Income (0.5.0):** For `electricity_feed_in`, the remuneration is income. It is shown with a positive sign in its own block, and the household total is costs − income. Bonuses of a feed-in contract count as income.

## 3 Interface

**IFC-19 `household_contracts/costs` (0.5.0):**

- Fields: `year` (from the year of the earliest contract start to the current year) and optional `language`.
- Admin-only. The errors and their format follow IFC-14 to IFC-18.
- Response:
  - `year`, `today`, `currency`, `current` (whether it is the current year);
  - `services`: per service, `service_id`, name, category, group, unit, `months` (CAL-15, CAL-16, CAL-17), totals, `average_unit_price`;
  - `groups` and `household` with totals before and after bonuses and `income`;
  - `previous` (the totals of Y − 1);
  - `incomplete_months` per service.
- Computed in the executor (ARC-03) with one reading of the meter per service. Past years are cached per year and per store revision of each service (D-53 hash); the cache is dropped when a meter's statistic is rewritten (ENE-08). The current year is computed on each call (D-65).
- The command is not part of interface version 1 (D-54).

## 4 Panel

**CFG-14 Tab "Costs" (0.5.0):**

- The panel gets two tabs, "Contracts" (the overview of CFG-09) and "Costs".
- The Costs tab has:
  - a year selector, from the earliest contract year to the current year, default the current year;
  - a table with one row per service, grouped with subtotals and a household total. Its columns: fixed, consumption, bonuses, total, previous year, difference. With a meter, the consumption and the average price per unit are shown in the row.
- Incomplete values carry a mark and a tooltip naming the missing days ("no price on 12 days").
- In the current year, projected amounts are shown in italics with "expected", and the total column shows "so far" and "expected by 31 December".
- Selecting a service row shows its twelve months below the table.

**CFG-15 Chart and download (0.5.0) [F-49]:**

- A monthly bar chart of the household or of the selected service, drawn as inline SVG by the panel's own element (no chart library):
  - stacked fixed and consumption costs;
  - projected months hatched;
  - the previous year as a line;
  - income below the axis;
  - a legend, the theme's colours and a text alternative listing the values.
- "Download CSV" creates the year's table in the browser (one row per service and month, with coverage and kind columns) and saves it as `household-costs-<year>.csv`. Nothing is sent or stored on the server.

**CFG-16 Texts (0.5.0):** English and German for the tab, the columns, the marks and the tooltips (CFG-13). Numbers, months and currency follow the user's locale.

## 5 Privacy and security

**SEC-09 (0.5.0):** The cost overview follows SEC-08: it is admin-only and makes no external requests, and the CSV is generated in the browser only. Logs contain the year and counts, no amounts. Diagnostics are unchanged.

## 6 Parameters

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-16 | `costs_cache_years` | 10 years held in the cache | IFC-19 |

## 7 Tests

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-CAL-14 | CAL-15, CAL-18 | P | Synthetic household with energy services with and without meters, a telecommunication and an insurance contract, feed-in, a contract switch mid-month, a tax change, a gap without price, a bonus | Months add up to `compute_costs` of the year to the cent; coverage and completeness as specified; groups and the household total net of income |
| T-CAL-15 | CAL-16, CAL-17 | P | Current year with a fixed clock on several dates (January, mid-year, December), with and without previous-year data, a bonus expected later in the year | `kind`, projection values, `expected_total` and comparisons as specified; expected bonuses listed, not added |
| T-IFC-15 | IFC-19, SEC-09 | P | Command for past, current and out-of-range years; non-admin; cache hit and invalidation by a store change and by a meter rewrite; logs with debug on | As specified; `unauthorized`; recomputed after the change; no amounts in logs |
| T-CFG-06 | CFG-14 to CFG-16 | P (frontend unit tests) | Table and grouping, marks and tooltips, current-year labels, month view, SVG chart data, CSV content and file name, en/de keys | As specified |
| T-CFG-07 | CFG-14, CFG-15 | REF | The Costs tab for a past year and the current year, in the light and dark theme and in the narrow layout; the CSV against `compute_costs` for one service and year | Figures equal `compute_costs`; marks shown where days are missing; readable in both themes |

Required for release 0.5.0: all tests above in places P and CI. T-CFG-07 runs after an installation approved by the owner.

## 8 Decisions

### 8.1 Owner decisions

F-44 to F-49 were decided by the owner on 2026-12-14, each presented on its own with a recommendation; F-44 chose one of three proposals, F-45 to F-49 accepted the recommendation.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-44 | Scope of release 0.5.0 | A household cost overview in the panel | Chosen by the owner from three proposals (bill reconciliation, cost overview, readiness for general use) | This document |
| F-45 | Time basis | Calendar years | A household budget runs by calendar year; billing periods differ per supplier and are already covered by `forecast_balance` and the bill check | CAL-15 |
| F-46 | Current year | Costs so far plus a marked projection to 31 December | Answers "where is this year heading"; the projection method is the one already checked (CAL-13), and projected values are always marked | CAL-16 |
| F-47 | Bonuses | A separate column; totals before and after bonuses | Bonuses distort a year (one-off, often paid with the bill); showing both keeps the comparison honest and matches F-28 | CAL-15, CAL-17 |
| F-48 | Where the figures appear | Only in the panel, with a CSV download; no new entities or statistics | The yearly view is a report, not a state; entities would add recorder history of amounts (D-12) | IFC-19, CFG-14 |
| F-49 | Chart | A simple monthly bar chart as own SVG, no chart library | The months are easier to read as a chart; own SVG keeps the bundle small and avoids another JavaScript dependency (R-15) | CFG-15 |

### 8.2 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-65 | No stored aggregates; years are computed on demand, with past years cached in memory | A year per service is computed in well under 0.1 s on REF; stored aggregates would need their own invalidation and migration |
| D-66 | The months of a year reuse the CAL-10/CAL-11 code of `compute_costs` per month segment | One cost implementation; the sum of the months equals the year by construction (T-CAL-14) |

## 9 Facts and risks

### 9.1 Verified facts

- REF, 2026-12-14: `compute_costs` for a calendar year returns in about 0.04 to 0.09 s beyond the websocket round trip per service. Two energy services have complete calendar years from 2024 on; one has no prices for most of its earliest year.

### 9.2 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-17 | A year comparison is read as a trend although the household changed (R-14) | Marks for incomplete and projected values; the consumption and the average price per unit are shown next to the costs, so a cost change can be told from a consumption change | Accepted |

## 10 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-14 | Draft after owner decision F-44; checked against REF; owner decisions F-45 to F-49 proposed |
| 0.2 | 2026-12-14 | Owner decisions F-45 to F-49 taken as recommended |
