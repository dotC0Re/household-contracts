# Household Contracts – Release 0.3 specification: advance payments and forecast

| | |
|---|---|
| **Version** | 0.2 (document version) |
| **Date** | 2026-12-13 |
| **Status** | Specified; owner decisions F-31 to F-35 taken on 2026-12-13 (chapter 9). Binding for building release 0.3. It extends `docs/specification.md` version 0.4, whose conventions, identifiers and rules apply unless this document says otherwise. Once release 0.3 is built, this document is merged into `docs/specification.md` as version 0.5 and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0 (unchanged) |

**Contents:** 1 Scope · 2 Data model · 3 Calculation · 4 Deadlines · 5 Interface · 6 Configuration UI · 7 Storage, privacy, parameters · 8 Tests · 9 Decisions · 10 Facts and risks · 11 Change history

---

## 1 Scope

**In release 0.3**

- Advance payments per contract as a dated schedule (DAT-15).
- Billing periods per contract (DAT-16).
- The expected balance at the end of the current billing period: costs so far, plus the projected costs to its end, minus the advance payments of the period (CAL-12). The projection method is documented and was checked against REF (CAL-13).
- A recommended advance payment (CAL-14).
- One entity per service with the expected balance (IFC-12) and an action with the full breakdown (IFC-13).
- A deadline to check the bill after a billing period ends (DLN-09).
- Feed-in works the same way with the signs reversed: the remuneration earned against the advances received.

**Not in release 0.3**

- Actual payments, bank matching and reminders for missing payments. The owner's bank records stay authoritative (F-04, F-31).
- Tariff comparison, and price forecasts beyond the price periods entered. The projection prices future days with the prices stored for them, and otherwise with the last known price (CAL-13).

**Checked against REF (2026-12-13, aggregated statements only)**

The owner's documents show these real cases:

- Monthly advances on a fixed day of the month. A plan states the advances as gross amounts. When the tax rate changed, the plan changed the net amount and kept the gross amount (DAT-15 stores gross).
- Annual billing periods that follow the contract year. One feed-in billing period follows the calendar year, with monthly advances from the grid operator. One period was split by an interim bill.

Three projection methods were backtested against the meter statistics on REF. For each billing period, the projected consumption of the whole period was computed on the first day of each month and compared with the actual consumption.

- **Same days of the previous year:** in a year without a structural change, mean error 4 % and at most 10 % (gas).
- **Average of the last 365 days:** mean errors of 19 % to 37 %, because heating is seasonal.
- **Linear extrapolation of the period so far:** mean errors of 45 % to 57 %.
- **Scaled to the ratio against the previous year:** helped electricity in one year, but was unstable early in a gas period (errors above 100 %).
- **Years with a structural change in the household** defeat every method: the gas consumption changed by about 40 % between two years, and the grid import changed after a change of the household's installation.

## 2 Data model

**DAT-15 Advance payment (per contract):** a dated schedule, not a record of payments [F-31].

- Fields:
  - `advance_id` (UUID);
  - `valid_from` (date of the first instalment of this amount);
  - `amount` (Decimal > 0, gross as paid, in the household currency);
  - `interval_months` (1, 2, 3, 6 or 12; default 1);
  - `source_ref`.
- An instalment is due on `valid_from` and every `interval_months` months after it (CAL-06 month arithmetic). Instalments continue until the next entry's `valid_from` or the contract end, whichever comes first.
- For `electricity_feed_in` the amounts are received, not paid.
- Validation follows DAT-12: `valid_from` must be unique per contract, lie on or after the contract start and on or before the contract end, and the text limits apply.

**DAT-16 Billing period (per contract):**

- Fields:
  - `billing_first_end` (date, optional): the last day of the first billing period;
  - `billing_months` (1 to 12, default 12).
- The periods run from the contract start to `billing_first_end`. Each following period ends `billing_months` months after the previous end (CAL-06; each end is computed from `billing_first_end`). The last period ends at the contract end.
- Without `billing_first_end`, a period ends every 12 months after the contract start, minus one day.
- An interim bill is entered by editing `billing_first_end` or by splitting the contract. No separate list of period ends is kept (D-44).

## 3 Calculation

**CAL-12 Expected balance:** For the billing period P that contains today, from its start S to its end E:

- `costs_so_far`: the gross costs from S to yesterday (CAL-11 for fixed and consumption costs). Bonuses are not included (F-28).
- `costs_projected`: the gross costs from today to E (CAL-13).
- `advances`: the sum of the instalments due from S to E (DAT-15), including those still to come.
- `balance` = `advances` − (`costs_so_far` + `costs_projected`). A positive balance is a refund and a negative one is an additional payment [F-33]. For feed-in, `balance` = (`revenue_so_far` + `revenue_projected`) − `advances`, so a positive balance is again money to the household.

Values are exact (CAL-01) and floats at output. The balance is not available when the service has no contract today, or no billing period can be derived.

**CAL-13 Projection method [F-32]:**

- *Fixed costs* of a future day are computed exactly from the stored periods (CAL-07).
- *Consumption* of a future day d is the meter's consumption on the same calendar day one year earlier. For 29 February with no counterpart, the average of 28 February and 1 March of that year is used.
- Fallback when that day has no meter data: the average daily consumption of the available days within the last 365, provided there are at least 30. Below 30 days the projection is not available, and the balance is reported without it, with `projection` = `unavailable`.
- *Price* of a future day: the unit price stored for that day (CAL-04, CAL-05). Without one, the last price in force before it is used, and `assumed_prices` is set.
- Without a meter, consumption costs are not projected, and categories with unit prices report `projection` = `fixed_only`.
- The method is reported with every result: `projection` is one of `previous_year`, `average`, `fixed_only` or `unavailable`, together with `basis_days`, the number of days projected from each source.

**CAL-14 Recommended advance:**

- The projected gross costs of the 12 months after the end of the current period (CAL-13 applied one period ahead) ÷ the number of instalments in those 12 months at the current interval.
- The result is rounded up to a whole currency unit; for feed-in it is rounded down. It is not available when the projection is not available [F-34].
- `balance_neutral_advance` adds `−balance` spread over the instalments still due in the current period. It is the instalment that would bring the current period to zero.

## 4 Deadlines

**DLN-09 Bill check [F-35]:** a deadline of the new kind `bill_check` for each billing period of a contract.

- Key: `<contract_key>.bill_check.<period end, YYYYMMDD>`. The period end identifies a period. If an edit moves the end, the old key is removed and a new one is added.
- `date`: period end + 6 weeks, by when the supplier must have sent the bill (§ 40c Abs. 2 S. 1 EnWG, also for the final bill after the contract end); with `billing_months` = 1 it is period end + 3 weeks (§ 40c Abs. 2 S. 2). For categories without unit prices, the date is the period end + PAR-14.
- `effective`: the period end.
- Lead days: PAR-13, with the hub option and a contract override as in DLN-05.
- Completion with `keep` means "bill checked". `switched` and `cancelled` are rejected.
- As with every kind, a deadline already past when it is first computed is skipped (DLN-04).
- Only contracts with at least one advance payment or a `billing_first_end` have bill checks. A contract without billing data gets no flood of deadlines.

## 5 Interface

**IFC-12 Entity "Expected balance" (per service with a contract):**

- State: `balance` (CAL-12), in the household currency, with device class `monetary` and state class `total`.
- `unknown` when the balance is not available.
- Attributes:
  - `period_start`, `period_end`;
  - `advances`, `advances_due_so_far`;
  - `costs_so_far`, `costs_projected` (for feed-in `revenue_so_far`, `revenue_projected`);
  - `projection`, `basis_days`, `assumed_prices`;
  - `recommended_advance`, `balance_neutral_advance`, `interval_months`.
- The entity is recomputed at the daily tick and after store changes. The attributes are not recorded (D-12), so no daily history of amounts builds up.

**IFC-13 Action `household_contracts.forecast_balance`:**

- Fields: `service`, and optional `date` (a day inside the billing period to evaluate; default today). With a past date, the projection uses only data from before that date, which allows a backtest.
- The response carries the IFC-12 figures, plus each instalment (`due`, `amount`) and a per-month split of costs (actual or projected). The response flag `interface_version` is 1.
- Not admin-only (D-32 applies).

**Changes to 0.2 requirements:**

- IFC-04 gains the row `bill_check`.
- IFC-06: export and import include `advances`, `billing_first_end` and `billing_months` (additive, `format_version` 1).
- IFC-09: `bill_check` is a compatible addition.

## 6 Configuration UI

**CFG-07 Reconfigure additions:**

- *Advance payments of a contract*: add, edit and delete.
- In the contract step: `billing_first_end` and `billing_months`.
- Hub options gain PAR-13 and PAR-14.
- Texts in English and German, including the kind label `bill_check`.

## 7 Storage, privacy, parameters

**STO-06 Store version 1.3:** contracts gain `advances`, `billing_first_end` and `billing_months` (additive; STO-02, STO-05 apply).

**SEC-07:** advance amounts, balances, projections and recommendations follow SEC-03. They never appear in logs, diagnostics or events. Diagnostics may count advances and report the `projection` value.

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-13 | `lead_bill_check` | 0 days | DLN-09 |
| PAR-14 | `bill_check_days_other` | 42 days | DLN-09 |

## 8 Tests

All tests run in place P with synthetic data unless a REF part is named.

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-04 | DAT-15, DAT-16, DAT-12 | P | Advance and billing fields, limits, overlaps, dates outside the contract | Rejected with translated field errors; nothing stored |
| T-CAL-10 | CAL-12, DAT-15, DAT-16 | P | Monthly and quarterly instalments across a contract end, a tax change and a contract switch; first period shorter; feed-in | Instalments, period bounds and balance as computed by hand; signs as specified |
| T-CAL-11 | CAL-13 | P | Previous-year projection incl. 29 February, the fallback average, fewer than 30 days, no meter, a future price period and an assumed price | Projected values and `projection`/`basis_days` as specified |
| T-CAL-12 | CAL-14 | P | Recommended and balance-neutral advance for monthly and quarterly intervals and for feed-in | Rounded as specified |
| T-DLN-07 | DLN-09 | P | Bill checks for several periods, an edited period end, a contract without billing data, past periods on import, completion and rejection | Keys, dates and lifecycle as specified |
| T-IFC-11 | IFC-12, IFC-13 | P | Entity state and attributes, recomputation at midnight, action with a past date, non-admin call, attributes not recorded | As specified; no amount in events |
| T-STO-04 | STO-06, IFC-06 | P | 1.2 file migrated; export and import round trip with advances | Data intact; store unchanged by the round trip |
| T-SEC-05 | SEC-07 | P, REF | Diagnostics and debug logs with advances; REF: downloaded diagnostics | No amount, date or label |
| T-CAL-13 | CAL-12, CAL-13 | REF | `forecast_balance` with a past date inside a closed billing period, compared with the actual bill | Error within that of the backtest (chapter 1); aggregated statement only |

## 9 Decisions

### 9.1 Owner decisions

F-31 to F-35 were decided by the owner on 2026-12-13, each presented on its own with a recommendation; every recommendation was accepted.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-31 | Planned schedule or actual payments? | Planned schedule only | The bank records are authoritative (F-04); suppliers collect the planned amounts; a payment ledger would duplicate them | DAT-15 |
| F-32 | Projection method | Same calendar days of the previous year, falling back to the average of the last 365 days | Best result in the backtest on REF, robust from the first day of a period; scaling variants were unstable | CAL-13 |
| F-33 | Sign and form of the balance | An entity per service; positive = refund (or money received for feed-in) | Readable on a dashboard and usable in automations; "plus means money for the household" holds for both directions | CAL-12, IFC-12 |
| F-34 | Recommended advance | Projected 12 months after the current period ÷ instalments, rounded to whole currency, plus the balance-neutral value for the current period | Suppliers set the new advance with the annual bill; the balance-neutral value answers "what to change now" | CAL-14 |
| F-35 | Bill-check deadline | Yes: period end + 6 weeks, 3 weeks for monthly billing (§ 40c Abs. 2 EnWG) | Turns the bill reconciliation of 0.2 (`compute_costs`) into a task at the right time | DLN-09 |

### 9.2 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-44 | Billing periods by first end and length, no list of ends | Covers contract-year and calendar-year billing; an interim bill is rare and representable by editing |
| D-45 | The forecast is computed in the executor, reading the meter once per evaluation (as D-43) | Up to two years of hourly data |

## 10 Facts and risks

### 10.1 Verified facts

- § 40c Abs. 2 S. 1 EnWG (gesetze-im-internet.de, read on 2026-12-13): the bill is due no later than six weeks after the end of the billing period; a final bill is due six weeks after the end of supply. § 40c Abs. 2 S. 2: three weeks for monthly billing. § 40b Abs. 1: the billing period is at most one year, and monthly, quarterly or half-yearly billing must be offered. §§ 40b and 40c contain no rule on the amount of advance payments.
- Core: `monetary` allows state class `total` (18.1 of the specification).

### 10.2 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-14 | A structural change in the household (new generator, heat pump, vehicle) makes every history-based projection wrong for up to a year | Documented, with the method and basis reported in each result; the balance-neutral advance updates daily as actual consumption arrives | Accepted |

## 11 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-13 | Draft, checked against REF; owner decisions F-31 to F-35 proposed |
| 0.2 | 2026-12-13 | Owner decisions F-31 to F-35 taken as recommended |
