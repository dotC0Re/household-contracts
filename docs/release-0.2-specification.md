# Household Contracts – Release 0.2 specification: costs from meters

| | |
|---|---|
| **Version** | 0.2 (document version) |
| **Date** | 2026-12-13 |
| **Status** | Specified; owner decisions F-26 to F-30 taken on 2026-12-13 (chapter 10). Binding for building release 0.2. Extends `docs/specification.md` version 0.3, whose conventions, identifiers and rules apply unchanged unless this document says otherwise. When release 0.2 is built, this document is merged into `docs/specification.md` (version 0.4) and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0 (unchanged) |

**Contents:** 1 Scope · 2 Data model · 3 Calculation · 4 Statistics and Energy dashboard · 5 Deadlines · 6 Interface · 7 Configuration UI · 8 Storage, privacy, parameters · 9 Tests · 10 Decisions · 11 Facts and risks · 12 Change history

---

## 1 Scope

**In release 0.2**

- Bind a meter statistic to a service with unit prices (DAT-13).
- Consumption costs per hour from the meter's long-term statistics, priced with the unit price of the day, as a second rewritable statistic per service; for feed-in the revenue (ENE-07).
- The consumption cost statistic can serve as the Energy dashboard's cost statistic, so the dashboard shows costs that follow corrections and cover the history (ENE-09).
- The annual cost change of a price notice, from real consumption (CAL-10).
- Bonuses with an expected date and a deadline to check receipt (DAT-14, DLN-07).
- An action returning computed costs for a date range, to compare with a bill (IFC-10).

**Not in release 0.2** [F-30]

| Outline item (roadmap) | Reason |
|---|---|
| Price entity for heat | Core 2026.12 has no heat source in the Energy dashboard (11.1), and there is no real case on REF. Revisit when Core ships a heat source |
| Percentage or time-variable grid-fee reductions (§ 14a EnWG modules 2 and 3) | The only real case on REF is a flat reduction, which 0.1 already covers; the roadmap made these conditional on a real case |
| Advance payments, forecast | Release 0.3 |

**Checked against REF (2026-12-13, aggregated statements only):** the meters the categories above need are recorder statistics with a sum. Their daily values cover the whole contract history without gaps; hourly rows in older, imported years are sparse. Two comparisons with bills show that the meter statistics are good enough to price consumption. For gas over eight months, HA and the bill differ by 0.2 % in total and by up to 1.7 % per quarter; the supplier split the consumption between price periods differently. For electricity over one year the difference is 1.5 %; the household's statistics come from a different meter than the billing meter.

## 2 Data model

**DAT-13 Meter binding:** A service of category `electricity`, `electricity_feed_in`, `gas` or `water` may have a `meter`: the ID of a long-term statistic, either an entity's or an external one, with `has_sum` true. Its unit class must match the service: `energy` for electricity, feed-in and gas in kWh; `volume` for gas in m³ and water. The meter is service master data in the subentry (DAT-02), set and cleared through "Reconfigure" (CFG-06). It is not part of the history export (IFC-06), because it names an installation's statistic. A change reloads the hub (ARC-02) and rewrites the consumption cost statistic in full (ENE-08).

**DAT-14 Bonus (per contract):** `bonus_id` (UUID), `label` (≤ PAR-09), `amount` (Decimal > 0, ≤ PAR-10 decimal places, in the household currency, as paid: no tax is added), `expected` (date, on or after the contract start), `received` (date, optional), `source_ref`. A bonus may be expected or received after the contract end. Validation is the same as DAT-12, plus: `received` not before `expected` minus 366 days (a bonus paid early is allowed, a typo of the year is not).

## 3 Calculation

**CAL-08 Consumption per hour:** The consumption of hour h is the change of the meter statistic in h, converted by the recorder's unit converter to the service unit: kWh for electricity, feed-in and gas in kWh; m³ for gas in m³ and water. An hour without a meter row has no consumption. A negative change, such as a meter correction, is kept.

**CAL-09 Consumption cost of an hour:** The hour's consumption × the gross unit price (CAL-04, CAL-05, with the factor for gas in m³) of the local date on which h starts. Prices change only at local midnight (ARC-06), so the 23- and 25-hour days of daylight saving time need no special rule. With no price on that date the cost is zero and the hour counts as unpriced (IFC-10); the gap repair of 0.1 already reports the cause (IFC-07). The recorder's float is converted exactly (`Fraction`) before multiplication (CAL-01).

**CAL-10 Annual cost change of a price notice:** For a notice whose contract has an active period starting on the notice `effective` (the new period) and one active the day before (the old period):

Δ = (new − old gross unit price) × C + (new − old daily fixed costs) × 365

- Unit prices and fixed costs are taken on `effective` and on the day before it.
- Both sides use the tax rate and conversion factor in force on `effective`, so a tax change counts for nothing (DAT-04).
- C is the consumption of the 365 local days ending yesterday.

Without a meter, or when the meter's first row is later than that window, only categories without unit prices have a Δ (their fixed part is complete); otherwise Δ is not available. Δ is recomputed daily and is a value, not a date: it changes no deadline and fires no event.

**CAL-11 Costs for a date range:** For each local day of the range:

- fixed costs (CAL-07), per component kind;
- consumption (the sum of CAL-08 over the day's hours) and consumption costs (CAL-09);
- net amounts and tax per rate.

Bonuses whose `received` lies in the range are listed and subtracted in a separate total. With a given `consumption` for the range, every day's consumption is scaled by consumption ÷ meter total. This prices a bill's consumption with the household's own load profile, where the billing meter differs from the household's meter (chapter 1). The scaling is refused when the meter total is not positive.

## 4 Statistics and Energy dashboard

**ENE-07 Consumption cost statistic [F-26]:** For each service with a meter, written with `async_add_external_statistics`:

| Metadata | Value |
|---|---|
| `statistic_id` | `household_contracts:consumption_costs_<service_uuid hex>`; for `electricity_feed_in` `household_contracts:feed_in_revenue_<service_uuid hex>` |
| `source` | `household_contracts` |
| `name` | "<service name>" + translated "consumption costs" or "feed-in revenue" in the system language; updated on rename |
| `unit_of_measurement` / `unit_class` | Household currency / `None` |
| `mean_type` / `has_sum` | `StatisticMeanType.NONE` / true |

One row for each hour with a meter row, from local midnight of the first contract start to the last complete hour: `start` = the meter row's `start`, and `sum` = `state` = cumulative gross consumption costs from the first contract start through that hour. Revenue is positive. Hours before the first contract start, and hours without a meter row, have no row. No future rows.

**ENE-08 Rewrite and hourly update:**

- A change that affects date d rewrites the rows from local midnight of d. Such changes are a price period, tax rate, conversion value, contract date or price notice. A meter change, or a change of the Home Assistant time zone, rewrites in full.
- An hourly job at minute 15 rewrites the rows from local midnight of the previous day up to the last complete hour. This picks up meter rows that arrive late.
- At setup the last stored row is compared with the computed value, as in ENE-05; if it is missing or different, the statistic is rewritten in full.
- Writes go in imports of at most 10,000 rows. Meter reads run in the recorder's executor after waiting for its queue (D-30).

**ENE-09 Use in the Energy dashboard (informative, tested by T-ENE-07):** The Energy dashboard accepts any statistic with a sum as the "statistic tracking the total costs" (`stat_cost`) of grid import, gas or water, and as the compensation (`stat_compensation`) of grid export (11.1). With the consumption cost statistic chosen there instead of the price entity, the dashboard shows the costs from the first contract start, and a corrected price corrects past costs (R-01 no longer applies to that source). The Energy source and DAT-13 must then use the same meter statistic, or costs and consumption do not match. The price entity stays for automations and for users who keep the Energy dashboard's own calculation.

**ENE-10 Removal:** Clearing the meter, removing the service (STO-04) or removing the hub clears the consumption cost statistic.

## 5 Deadlines

**DLN-07 Bonus check [F-27]:** Each bonus without `received` has a deadline of the new kind `bonus_check`:

- key `<contract_key>.bonus_check.<bonus short ID>` (short ID as for notices, ARC-05);
- `date` = `effective` = `expected`;
- lead days PAR-11, hub option and contract override as in DLN-05.

It stays listed, `overdue` after its `date`, until it is completed or `received` is set; deleting the bonus removes it. As with every kind, one already past when first computed is skipped (DLN-04). Completion: decision `keep` means "received" and sets `received` to today; `switched` and `cancelled` are rejected. `reopen_deadline` clears `received` again (IFC-08). The record has the additional field `bonus_id`.

**DLN-08 Cost change in the record [F-29]:** A listed `special_cancel_by` record carries `annual_cost_change` (CAL-10, gross, float, currency per year; absent when not available) in the open-deadlines attribute and in action responses only. Events never carry it (IFC-02: events carry no amounts and are recorded).

## 6 Interface

**IFC-09 Interface version:** Release 0.2 keeps interface version 1. The new kind `bonus_check`, its field `bonus_id` and the field `annual_cost_change` are compatible additions. IFC-05 is clarified: consumers must accept deadline kinds they do not know; a new kind is a compatible addition [D-31].

**IFC-10 Action `household_contracts.compute_costs`:**

- Fields: `service`, `start` and `end` (local dates, inclusive, at most PAR-12 days apart) and `consumption` (optional, a number > 0 in the service unit, CAL-11).
- Response only; not admin-only, because it changes nothing [D-32].
- The response carries `interface_version`, `service_id`, `start`, `end`, `currency` and `unit` (the consumption unit, or null), and these blocks:
  - for the range as a whole:
    - day counts: `days`, `days_without_price`, `days_without_meter` (only while a meter is bound);
    - consumption: `consumption` (meter total) and `scale` (only when `consumption` was given);
    - costs: `consumption_costs` and `fixed_costs` per component kind, each `{net, gross}`;
    - `tax`: a list of `{rate, net, tax}`;
    - totals: `total` `{net, tax, gross}`, `bonuses_received` (list of `{bonus_id, label, amount, received}`), `bonuses_pending` (list of `{bonus_id, label, amount, expected}` with `expected` in the range) and `total_after_bonuses`;
  - `contracts`: the same figures for each contract segment inside the range, with `contract_key`, `from` and `to`.
- Amounts are floats of the exact values (CAL-01).
- Without a meter, consumption and its costs are null and fixed costs are still computed.

**IFC-11 Repair issue `meter_missing_<service_id>`:** Raised when the bound meter statistic does not exist or its unit class no longer matches (DAT-13). The consumption cost statistic then stays unchanged. The issue is removed when the cause is gone or the meter is cleared.

**Changes to 0.1 requirements:**

- IFC-04 gains the row `bonus_check`: `keep` sets `received`; `switched` and `cancelled` are rejected.
- IFC-06: the export and import include `bonuses` with `format_version` 1 (an additive key; a 0.1 release keeps it as an unknown key).
- IFC-08: restores an unset `received`.
- DAT-12: the validation includes DAT-13 and DAT-14.

## 7 Configuration UI

**CFG-06 Reconfigure additions:**

- *Meter* is offered for the categories of DAT-13. It uses a statistic selector, offers a "no meter" choice, checks DAT-13 and shows the first date with meter data.
- *Bonuses of a contract* can be added, edited and deleted. The amount is entered as paid (CFG-04 without the tax conversion).
- Hub options gain PAR-11.
- The texts of CFG-05 cover the new steps, errors, the kind label `bonus_check`, the statistic names and the repair issue.

## 8 Storage, privacy, parameters

**STO-05 Store version 1.2:** Contracts gain `bonuses`. This is an additive change (STO-02). A missing collection is empty (STO-01), so the migration from 1.1 only raises the minor version. Release 0.1 reads a 1.2 file and keeps the unknown key on save.

**SEC-06 Outputs:** Consumption, costs, Δ and bonus amounts follow SEC-03. They never appear in logs or diagnostics, and Δ never appears in events. Diagnostics may report for each service whether a meter is bound, its unit class, row counts and the time of the last write. They never contain the meter's statistic ID, because entity IDs can carry names of the home.

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-11 | `lead_bonus_check` | 0 days | DLN-07 |
| PAR-12 | `cost_range_max` | 3660 days | IFC-10 |

## 9 Tests

All in place P with synthetic data unless a REF part is named; REF parts after an approved installation of 0.2 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-03 | DAT-13, DAT-14, DAT-12 | P | Meter with wrong unit class, without sum, unknown; bonus field and date limits | Rejected with field-specific translated errors; nothing stored |
| T-CAL-06 | CAL-08, CAL-09 | P | Meter in Wh and kWh, gas in m³ with a factor change, a price change at local midnight, both daylight saving days in `Europe/Berlin`, a gap without price, a negative change | Hand-computed hourly costs; unit conversion applied; unpriced hours cost zero |
| T-CAL-07 | CAL-10, DLN-08 | P | Notice with old and new period, with and without enough meter data, a tax change on `effective`, an insurance without meter | Δ as computed by hand; absent when not available; no event carries it |
| T-CAL-08 | CAL-11, IFC-10 | P | Range over a contract switch and a tax change, with bonuses, with and without `consumption`; no meter | Totals, tax split, segments and scale as computed by hand |
| T-ENE-06 | ENE-07, ENE-08, ENE-10 | P | Setup with a long meter history; past price corrected; meter changed and cleared; late meter rows; restart; time zone change; more than 10,000 rows | Rows per meter hour; sums equal the exact value; rewrite from the affected day; chunked imports; cleared on removal |
| T-ENE-07 | ENE-09 | P, REF | P: Energy preferences with the cost statistic as `stat_cost` for grid import, gas and water and as `stat_compensation` for export; Energy validation. REF: the owner's choice, validation, the Energy dashboard's cost for a closed month | No validation issue; the dashboard's cost equals the statistic's change |
| T-DLN-06 | DLN-07, IFC-04, IFC-08 | P | Bonus listed, due, overdue; completed with `keep`; `switched` rejected; reopened; bonus deleted; imported history with a past bonus | Lifecycle and events as specified; `received` set and cleared |
| T-IFC-09 | IFC-09, IFC-10 | P | `compute_costs` as a non-admin; limits; unknown service; event and attribute records with the new fields | Allowed; limits enforced; `interface_version` 1; no amount in events |
| T-IFC-10 | IFC-11 | P | Meter statistic deleted, unit class changed, restored | Issue raised and removed; statistic unchanged meanwhile |
| T-STO-03 | STO-05, IFC-06 | P | 1.1 file migrated; 1.2 file read and saved by the 0.1 code path; export and import round trip with bonuses | Data intact; round trip leaves the store unchanged |
| T-SEC-04 | SEC-06 | P, REF | Diagnostics and debug logs with meters and bonuses; REF: downloaded diagnostics | No consumption, amount, label, date or statistic ID |
| T-CAL-09 | CAL-11 | REF | `compute_costs` for a closed billing period with the billed consumption given | Consumption costs equal the bill's within its rounding; recorded as an aggregated statement |

## 10 Decisions

### 10.1 Owner decisions

F-26 to F-30 were decided by the owner on 2026-12-13, each presented on its own with a recommendation; every recommendation was accepted.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-26 | Rows of the consumption cost statistic: hourly or daily? | Hourly, aligned with the meter's rows | Only hourly rows look right as the Energy dashboard's cost statistic in its day view; the meter defines which hours exist | ENE-07, ENE-08, ENE-09, R-13 |
| F-27 | How is a bonus check completed? | `keep` means "received" and sets `received` to today; no new decision values | Every existing consumer that ticks with `keep`, including the owner's to-do list, works unchanged | DLN-07, IFC-04 |
| F-28 | Do bonuses enter the statistics? | No; they appear in `compute_costs` only | A lump credit on one day distorts the cost series; bills show the bonus as a separate credit too | CAL-11; ENE-02 and ENE-07 unchanged |
| F-29 | Where does the annual cost change of a price notice appear? | In the `special_cancel_by` record of the open-deadlines attribute and in action responses, never in events | It is needed when deciding on the special cancellation, which is where the task shows the record | DLN-08 |
| F-30 | Cut the heat price entity and § 14a modules 2 and 3 from 0.2? | Yes | No Core support for heat in 2026.12 and no real case on REF | Chapter 1; heat revisited under R-11 |

### 10.2 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-31 | New deadline kinds are compatible additions; consumers must accept unknown kinds (IFC-09) | A version bump for each new kind would break every consumer without need; consumers key tasks by `key` and show `title` |
| D-32 | `compute_costs` is not admin-only | It changes nothing; every household member can already see prices and statistics |
| D-33 | The meter is subentry master data and not exported | It names a statistic of one installation; an export moved to another installation must not carry it |
| D-34 | The cost statistic has rows only for hours in which the meter has a row | Fewer rows for sparse imported history; the sum changes only there |

## 11 Facts and risks

### 11.1 Verified facts

Home Assistant Core 2026.12.2 (tag `2026.12.2`), source read on 2026-12-13; `HA/` = `homeassistant/`.

| Fact | Source |
|---|---|
| `statistics_during_period` with period `day` or `hour`, type `change` and a `units` mapping by unit class converts the change to the requested unit; day groups follow the local date | `HA/components/recorder/statistics.py:386-413, 2072-2127, 2262-2286, 1303-1337` |
| The `change` of the first returned row is relative to the last sum before the range, or to 0 without an earlier row | `statistics.py:2096-2127` |
| The Energy validation checks a cost statistic only for existence when it is not an entity; any statistic with metadata passes | `HA/components/energy/validate.py:396-435` |
| Energy sources `grid`, `gas`, `water` carry `stat_cost`, the grid export `stat_compensation`; the source types are grid, solar, home, battery, gas, water (no heat) | `HA/components/energy/data.py:39-260, 361, 379` |
| A statistic selector exists (`selector: statistic`) | `HA/helpers/selector.py:2155-2175` |

Frontend (branch `dev`, read on 2026-12-13, informative): the gas editor offers the cost statistic through a statistic picker restricted only to statistics with a sum. The branch also has editors for a heat source and for fixed costs in the Energy dashboard, which are not part of Core 2026.12 (R-11).

### 11.2 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-11 | A later Core adds fixed costs or heat to the Energy dashboard and overlaps with ENE-02 or makes a heat price entity worthwhile | Check the Energy integration on every pin update (QAS-03); decide then whether to offer an entity for it | Ongoing |
| R-12 | The household's meter differs from the billing meter (REF: about 1.5 % for electricity) | `compute_costs` accepts the billed consumption and scales the profile (CAL-11); the deviation is documented | Accepted |
| R-13 | A long hourly history makes the first write large (about 9,000 rows per year and service) | Chunked imports (ENE-08); the full rewrite only at setup, on a meter change or a time zone change | Accepted |

## 12 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-13 | Draft, checked against REF; owner decisions F-26 to F-30 proposed |
| 0.2 | 2026-12-13 | Owner decisions F-26 to F-30 taken as recommended |
