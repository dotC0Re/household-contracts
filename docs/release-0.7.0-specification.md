# Household Contracts – Release 0.7.0 specification: advance-payment warning and recording the bill

| | |
|---|---|
| **Version** | 0.4 (document version) |
| **Date** | 2026-12-14 |
| **Status** | Specified; scope set by owner decision F-58 and owner decisions F-59 to F-64 taken on 2026-12-14 (chapter 11), each as recommended. The REF checks of chapter 1 were done on 2026-12-14 (12.1); PAR-24 and PAR-25 are set from them. Binding for building release 0.7.0; the points the checks raised were decided as F-65 to F-67 on 2026-12-14. It extends `docs/specification.md` version 0.11, whose conventions, identifiers and rules apply unless this document says otherwise. Once release 0.7.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0; frontend 20261125.5 (unchanged) |

**Contents:** 1 Scope · 2 Data model · 3 Calculation · 4 Deadlines · 5 Interface · 6 Panel and options · 7 Storage · 8 Privacy and security · 9 Parameters · 10 Tests · 11 Decisions · 12 Facts and risks · 13 Change history

---

## 1 Scope

The integration forecasts the balance of every billing period (CAL-12) and reminds the household to check the bill when a period has ended (DLN-09). Two steps are still done by hand. Whether the expected balance is far enough off to change the advance payment has to be judged from a single number, without knowing how certain the projection is, and nothing reaches the task system when it is. When the bill arrives, its figures have to be compared by hand with `compute_costs` and `forecast_balance`, and nothing records that a period is settled. Release 0.7.0 adds both, the two remaining candidates of F-50 [F-58].

**In release 0.7.0**

- **Advance-payment warning with a balance range:**
  - a low and a high value around the expected balance, from the uncertainty of the projected consumption, so the range narrows as the period elapses (CAL-22) [F-61];
  - the drift of the period's consumption so far against the same days of the previous year, which widens the range after a structural change in the household (CAL-23, R-14);
  - a warning when the whole range lies beyond a threshold either way: a shortfall (back-payment expected) or a surplus (advances too high) (CAL-24) [F-60];
  - the warning as a deadline of the new kind `advance_check` for the task system, and as attributes of the entity "Expected balance"; the integration sends no notification (DLN-11) [F-59].
- **Recording the bill:**
  - the key figures of a bill per billing period of a contract: billed consumption, billed total, credits, advances credited, the resulting balance, the new advance with its first due date, optional billed dates and a `source_ref` (DAT-18) [F-62];
  - entered in the panel, at the bill check or any time for a closed billing period, and saved through the draft (CFG-21) [F-63];
  - the deviation from the integration's own figures: meter consumption, costs (CAL-11), the costs at the billed consumption, the advances counted (CAL-12) and the balance, split into a consumption and a price effect (CAL-25, CAL-26; IFC-25);
  - a recorded bill settles its period: its bill check is no longer listed (DLN-09) [D-92];
  - "Take new advance" puts the bill's new advance into the draft as an advance payment entry, saved only through the normal preview (CFG-22) [F-64].

**Not in release 0.7.0**

- Notifications [D-14]: the warning reaches the task system as a deadline, like every other reminder.
- A payment ledger: no paid status of a bill, no bank matching, no reminders for missing payments [F-31]; the bill's balance is not carried into the next period [F-64].
- Documents: no copies of bills, uploads, OCR or extraction, no customer, contract or meter numbers from a bill [F-04, SEC-01].
- Recalibrating the projection or the meter from billed figures (a scaling factor for R-12, replacing meter readings); the projection method of CAL-13 stays as backtested.
- Bills split by price periods or cost lines, several bills per period, interim bills as separate records (D-44 holds: an interim bill is entered by editing the billing period); bills for contracts without billing data.
- A threshold per service or contract [F-60]; a problem or binary entity [F-59]; a warning or deadline from the deviation of a bill.
- Entering bills in the reconfigure menus or through `complete_deadline` [F-63].
- Entities, attributes or statistics with bill figures (as F-48, D-77).
- A range for the cost overview (CAL-16) or the offer comparison (CAL-19).

**Checked against REF before building (aggregated statements only; details in 12.1)**

- For each service with billing data: whether the warning would be raised today with the initial values of PAR-20 to PAR-25, and the width of the range in percent of the period's advances. *Checked on 2026-12-14:* for both energy services no warning, with the initial values and with those of chapter 9; the range is 25 % (electricity) and 23 % (gas) of the period's advances wide, 25 % and 24 % with PAR-24 at 20 %; the drift is +21 % and −19 % after 74 paired days.
- The backtest of T-CAL-13 repeated with the range: for the closed period 2025/26, the share of month starts whose actual period balance lies inside the range, the month in which the warning would first have been raised, and the drift seen in the year without and the year with a structural change. The shares PAR-24 and PAR-25 are set from this. *Checked on 2026-12-14 (T-CAL-21 offline):* with the initial PAR-24 of 10 %, the actual balance lay inside the range at 3 of 12 month starts for gas and at none for electricity (against the bills, bonuses left out: 4 and 1). With PAR-24 at 20 %: gas 7 of 12, all month starts from October to April (against the bill 6); electricity unchanged. The warning (surplus) would have been raised at the first month start, October, for both services and held at every month start; both periods ended with a surplus beyond the threshold. The drift from November on: +53 % to +68 % for electricity (the year with a structural change), −17 % to +14 % for gas (without). PAR-24 is raised to 20 % and PAR-25 to 100 % (chapter 9).
- In the owner's records: how many bills of closed periods exist per energy service, which key figures of DAT-18 they state (billed consumption, total, credits, advances credited, balance, new advance and its first due date), whether their dates match the billing periods of DAT-16 (both energy contracts collect in arrears; one feed-in period follows the calendar year), and whether bonuses appear as a separate credit. *Checked on 2026-12-14:* five gas bills and two electricity bills of closed periods; every bill states the billed consumption, the advances credited and the balance, the annual bills also the new advance and its first due date; the total before credits is one line on the gas bill but has to be added up on the electricity bill; the gas bill states the total consumption in kWh only. The bills of the period 2025/26 state exactly its billing period and credit its 12 instalments, including the one due after the period end; both set off a bonus as a separate credit line. Three open points follow (12.1).

## 2 Data model

**DAT-18 Bill (per contract, 0.7.0) [F-62]:** the key figures of one bill that settles one billing period (DAT-16). Amounts are gross, as billed, in the household currency, Decimal with ≤ PAR-10 decimal places; no tax is added or removed.

| Field | Rule |
|---|---|
| `bill_id` | UUID, unique across all services (ARC-05) |
| `period_end` | The last day of the billing period the bill settles; unique per contract (`duplicate_date`); on or after the contract start (`bill_outside_contract`, a field check, D-26); before today (`bill_period_not_closed`) |
| `billed_from`, `billed_to` | Optional, both or neither (`required`): the period as stated on the bill, when its dates differ from the billing period (for example meter-reading dates); `billed_from` ≤ `billed_to` (`end_before_start`), at most PAR-12 days apart, `billed_to` before today |
| `issued` | Optional: the date of the bill |
| `consumption` | Optional, ≥ 0, in the service unit (DAT-13: kWh; m³ for gas in m³ and water), or in kWh for a gas service in m³ when `consumption_unit` is `kWh` [F-65]; only for categories with unit prices (`invalid_value` otherwise) |
| `consumption_unit` | Optional, only for a gas service in m³: `m3` (default) or `kWh`, as the bill states it [F-65]. With `kWh`, CAL-25 converts the billed consumption to m³ with the conversion factor of CAL-05 day by day over the billed range (the factor's history applies), and the comparison shows both units; without a factor on a day the scaling is refused (`scale_refused`) |
| `total` | Required, ≥ 0: the billed costs of the period before advances and credits, as the sum of all cost lines of the bill, including reductions, surcharges and fees that the integration prices as cost components (for example a network-fee reduction or a metering charge) [F-67]; for feed-in the billed remuneration |
| `credits` | Optional, ≥ 0: bonuses and other credits set off on the bill that are not priced as cost components [F-67] |
| `advances` | Optional, ≥ 0: the advance payments credited (for feed-in: received) |
| `balance` | Optional, signed as F-33: positive is money for the household (a refund, or for feed-in a further payment), negative a back-payment |
| `new_advance`, `new_advance_from` | Optional: the new instalment (> 0) and the due date of its first instalment, after `period_end`; `new_advance_from` requires `new_advance` and the reverse (`required`) |
| `source_ref` | ≤ PAR-08, optional (GRD-02) |

- *Matched bill:* a bill whose contract has billing data (DAT-15, DAT-16, as DLN-09) and one of whose billing periods ends on `period_end`. Otherwise the bill is *unmatched*: it is kept and marked so in the panel, settles no period and is compared only over its billed dates, if given. Editing the billing data or the contract end therefore never fails on a bill [D-93].
- Validation follows DAT-12 and its stages (D-26), with the text and decimal limits, and reports findings with paths as IFC-16 does (`contracts[i].bills[j].total`). The limit of bills per service is in PAR-07.

**DAT-11 addition (0.7.0):** the deadline state gains `raised` (date): for an `advance_check`, the day the warning was raised (DLN-11). It is set when the deadline is listed, kept when it is completed and cleared when it is removed.

**DAT-12 addition (0.7.0):** rejected also: a bill violating DAT-18.

## 3 Calculation

**CAL-22 Balance range (0.7.0) [F-61]:** For the expected balance of CAL-12 on day t:

- *Uncertainty* U = the sum over the projected days d (t to E) of the projected consumption costs of d (CAL-13; for feed-in the revenue) × s(d). s(d) is the share of d's source, PAR-24 for `previous_year` and PAR-25 for `average`, raised to the absolute consumption drift (CAL-23) when that is available and larger.
- `balance_low` = `balance` − U, `balance_high` = `balance` + U. The range is symmetric around the unchanged `balance` [D-86].
- Fixed costs, the actual days before t and the advances count as exact; assumed prices (CAL-13) are marked, not widened [D-87]. With `fixed_only` the range is the balance itself (U = 0). With `unavailable`, or when the balance is not available, there is no range (null).
- The range narrows by itself as the period elapses, because fewer days are projected. Example (synthetic): advances 1,200.00, `balance` −90.00, projected consumption costs 600.00, all from previous-year days, drift +25 %: s = 25 % (above PAR-24), U = 150.00, range −240.00 to 60.00.
- Values are exact (CAL-01) and floats at output.

**CAL-23 Consumption drift (0.7.0):**

- *Paired days:* the days d from the period start S to t − 1 with meter data on d and on its counterpart one year earlier (the same calendar day; 29 February as in CAL-13).
- `consumption_drift` = (consumption of the paired days ÷ consumption of their counterparts − 1) × 100, in percent, when there are at least 30 paired days and the counterparts' consumption is positive; otherwise null. It is null without a meter and for categories without unit prices.
- The meter is read from the counterpart of S on, one year before the period start [D-88].
- The drift says how far this period's consumption differs from the previous year's, which is what the previous-year projection assumes to be equal; a large drift is the first sign of a structural change (R-14).

**CAL-24 Advance warning (0.7.0) [F-60]:**

- *Threshold* T = the larger of PAR-20 % of the period's `advances` (CAL-12) and PAR-21, in the household currency. With no advances, T is PAR-21.
- `warning` = `shortfall` when `balance_high` ≤ −T (even the favourable end of the range is a back-payment beyond T; for feed-in: the advances received will have to be paid back); `surplus` when `balance_low` ≥ T (even the unfavourable end leaves a refund beyond T); otherwise null. Without a range there is no warning.
- The warning is evaluated on every computation of the balance of today (IFC-12), and only when the hub option "Advance warning" is on (CFG-23).
- *Release level:* a raised warning counts as resolved only when the `balance` itself is back within PAR-22 % of T on its side: for a shortfall `balance` ≥ −PAR-22 % × T, for a surplus `balance` ≤ PAR-22 % × T. DLN-11 uses it so that a deadline does not appear and vanish from one day to the next [D-90].

**CAL-25 Own figures of a billed period (0.7.0):** For a bill B of contract C (DAT-18):

- *Range* R: from `billed_from` to `billed_to` when given, else the matched billing period from its start S to `period_end`. An unmatched bill without billed dates has no own figures.
- `consumption`: the meter total over R (CAL-11, unscaled); null without a meter.
- `costs`: the gross total of CAL-11 over R without bonuses (fixed costs and consumption costs), with the coverage counts `days`, `days_without_price` and `days_without_meter`.
- `costs_at_billed_consumption`: when B has a `consumption`, the gross total of CAL-11 over R with that consumption, which scales the meter profile (`scale`); without a meter, the billed consumption is spread evenly over the days of R and priced day by day [D-95]. Null when B has no consumption, and when the meter total is not positive (`scale_refused`).
- `advances`: the instalments of the matched billing period by attributed day, as in CAL-12, including in-arrears instalments due after `period_end` [F-36]; null for an unmatched bill. The advances belong to the billing period also when R differs from it.
- `credits`: the bonuses with `received` in R (CAL-11).
- `balance` = `advances` − `costs` + `credits`, and `balance_at_billed_consumption` likewise with the costs at the billed consumption; for feed-in `costs` − `advances` + `credits`. Credits are counted here because the bill's balance contains them [D-96]; CAL-12 stays without bonuses (F-28).
- The figures are complete when R has no day without price and, with a meter bound, no day without meter data.

**CAL-26 Deviation of a bill (0.7.0):**

- *Bill's balance:* the stated `balance`; without one, derived as `advances` − `total` + `credits` of the bill (for feed-in `total` − `advances` + `credits`), with `balance_derived` true; null when the bill has no `advances`.
- For `consumption`, `total` (against `costs`), `advances` and `balance` (against `balance_at_billed_consumption` when available, else `balance`): `amount` = bill − own, and `percent` = amount ÷ |own| × 100; each null when either side is null, `percent` also when own is zero.
- *Split of the total's deviation:* `consumption_effect` = `costs_at_billed_consumption` − `costs` (the cost of the difference between billed and metered consumption, R-12), `price_effect` = `total` − `costs_at_billed_consumption` (what remains: prices, rounding, cost lines not entered). Both are null without `costs_at_billed_consumption`; together they equal the deviation of the total.
- Amounts are exact (CAL-01) and floats at output.

## 4 Deadlines

**DLN-11 Advance check (0.7.0) [F-59]:** a deadline of the kind `advance_check`, at most one per billing period of a contract with billing data:

- key `<contract_key>.advance_check.<period end, YYYYMMDD>` (as DLN-09);
- *raised* on a day t when the balance of today is computed for the period containing t and its `warning` (CAL-24) is set, unless the key is completed or skipped. The day t is stored as `raised` (DAT-11);
- `date`: the due date of the first instalment of the period (CAL-12, by attributed day) due after `raised`, the last chance to change the advance before it is collected; without one, the period end [D-91];
- `effective`: the period end;
- `remind_on` = `date` − lead days (PAR-23, hub option and contract override as in DLN-05), not before `raised` (as F-23);
- `title` as in DLN-02; the record has the additional field `balance_direction` (`shortfall` or `surplus`), a direction, not an amount.
- *Lifecycle:* it stays listed until it is completed, or until it is *withdrawn* (event `removed`): when the warning is resolved (release level of CAL-24) [D-90], when the balance of its period is no longer available (contract, billing data or advances changed), or when both its `date` and its `effective` have passed (as F-24). While the projection is `unavailable` it stays as it is. After a withdrawal the same key can be raised again in the period (`added`, with a new `raised`).
- A change of direction while listed (possible only after an edit of the data) sets `raised` to today and recomputes the `date`; `updated` compares `balance_direction` too for this kind.
- It is never skipped: its `date` is not past when it is first computed. It is not part of the deadline previews of `import_history`, IFC-16 or the reconfigure flows, because it depends on meter data (as DLN-08) [D-89]. Import keeps its state like any other (IFC-06).
- Completion: decision `keep` means "advance reviewed" and changes nothing else; `switched` and `cancelled` are rejected (`decision_not_allowed`), and so is a given `end` (`end_not_allowed`), as for `bill_check`. A completed key is not raised again in its period; `reopen_deadline` lists it again only while the warning holds, otherwise it is removed (DLN-04).
- The deadline calendar shows it like every deadline (IFC-22), without amounts.

**Additions to existing deadline rules (0.7.0):**

- DLN-01: the kinds table gains `advance_check` (DLN-11) with `date` "next instalment after the day raised, else the period end" and `effective` "billing period end".
- DLN-03: keys gain `<contract_key>.advance_check.<period end, YYYYMMDD>`.
- DLN-05: lead days PAR-23 for `advance_check`, with the bound "not before `raised`".
- DLN-06: the advance check is evaluated in the same recomputation as the other deadlines, with the balances of that recomputation; the balances are therefore computed before the deadlines are evaluated and their events fired [D-89].
- **DLN-09 addition [D-92]:** bill checks exist only for billing periods without a matched bill (DAT-18). A bill recorded for a period whose check is listed removes the check (`removed`), as setting `received` removes a bonus check (DLN-07); a completed or skipped check is unchanged. A bill recorded before its period's check is first computed (an import of history) means the check never exists. Deleting the bill, or a change that unmatches it, makes the check exist again, and DLN-04 applies to it as to any deadline that exists again.
- IFC-04: the table gains the row `advance_check` (0.7.0): `keep` = advance reviewed, nothing else changes, a given `end` is rejected; `switched` / `cancelled` rejected.

## 5 Interface

**IFC-12 addition (0.7.0) [F-59, F-61]:** the entity "Expected balance" gains the attributes `balance_low`, `balance_high` (CAL-22), `consumption_drift` (CAL-23), `warning` (`shortfall`, `surplus` or null) and `warning_threshold` (T, CAL-24; null while the hub option is off). Amounts are floats of the exact values; like every attribute of the entity they are not recorded (D-12), and they are empty while the state is `unknown`. The state is unchanged. The overview (IFC-14) carries them in `balance`, as it carries the IFC-12 attributes.

**IFC-13 addition (0.7.0):** the response of `forecast_balance` gains the same fields; with a past `date` they are computed as of that date, which allows the backtest of T-CAL-21.

**IFC-06 addition (0.7.0):** the export carries the bills of each contract under `bills`, an additive key that earlier releases keep as unknown; import validates them (DAT-18) and keeps their IDs.

**IFC-15 addition (0.7.0):** the service read gains `billing_periods`: for each contract with billing data, the billing periods that ended before today, each with `contract_id`, `start`, `end` and `bill_id` (the matched bill, or null), sorted by `end`, newest first. The panel thus needs no period rules of its own.

**IFC-25 `household_contracts/compare_bill` (0.7.0):** the comparison of one bill (CAL-25, CAL-26) [D-94].

- Fields: `service_id`, `contract_id`, `bill` (DAT-18, from the draft or as stored, with or without `bill_id`) and optional `language` for the finding messages (D-56).
- Admin-only. The errors and their format follow the common rules of the websocket commands: `unauthorized`, `not_loaded`, `unknown_service`, `invalid_format` (`bill` not a mapping), `unknown_contract` (placeholder `key` = the contract ID; a contract of the draft not yet saved), `meter_unreadable` and `calculation_failed`, which name no amount.
- An invalid bill is a successful result with `valid` false and `findings` (`path`, `code`, `message`; paths start with `bill.`), as for IFC-20.
- Response of a valid bill (amounts are floats of the exact values; null means "not available", never zero):
  - `valid` true, `service_id`, `contract_id`, `today`, `currency`, `unit`;
  - `period`: `start`, `end` and `matched`; `range`: `first`, `last` and `billed_dates` (whether R comes from the bill's dates);
  - `own`: `consumption`, `costs`, `costs_at_billed_consumption`, `scale`, `scale_refused`, `advances`, `instalments` (their number), `credits`, `balance`, `balance_at_billed_consumption`, `days`, `days_without_price`, `days_without_meter`, `complete` (CAL-25);
  - `bill`: the bill's figures as floats and its `balance` with `balance_derived` (CAL-26);
  - `deviation`: `consumption`, `total`, `advances` and `balance`, each null or `amount`, `percent`; `consumption_effect`, `price_effect` (CAL-26).
- Computed in the executor (ARC-03) with one reading of the meter for R. Nothing is stored or cached, and the service's revision does not change.
- The command is not part of interface version 1 (D-54).

**IFC-26 Interface version in release 0.7.0:** Release 0.7.0 keeps interface version 1 [D-97]. The kind `advance_check` and the record field `balance_direction` are compatible additions (IFC-05, D-31); so are the attributes of IFC-12 and the response fields of IFC-13. Events carry `balance_direction` but no amounts, threshold or range. IFC-25 is a panel command and not part of interface version 1 (D-54); the export key `bills` follows the rules of IFC-06 for additive keys.

## 6 Panel and options

**CFG-20 Balance range and warning in the panel (0.7.0):**

- The overview card (CFG-09) shows the expected balance with its range ("between <low> and <high>") and, with a warning, a mark "Shortfall expected" or "Surplus expected".
- The billing section of the contract in force today (CFG-10) shows the expected balance, its range, the advances of the period, the threshold, the consumption drift and the warning, with the `projection` of CAL-13. A fixed note says that the range comes from the projection's uncertainty and is not a guarantee, and that the warning is passed to the task system as a deadline.

**CFG-21 Bills (0.7.0) [F-63]:**

- The billing section (CFG-10) of a contract with billing data lists its closed billing periods (IFC-15 `billing_periods`) with their bill check state (IFC-15 `deadlines`) and their bill: "no bill recorded", or the billed total and balance. Unmatched bills (DAT-18) are listed below with a mark.
- "Record bill" on a period, and on a `bill_check` row of the deadlines section, opens the bill form pre-filled with `period_end`. The form has the fields of DAT-18 with the limits of the flows and native date inputs; the balance is entered as an amount with a choice "refund" or "back-payment" (for feed-in "further payment" or "repayment") and stored with the sign of F-33. Bills can be edited and deleted like the other items (CFG-11).
- A bill is an item of the draft (CFG-12): nothing is stored until "Save", and the save preview shows the bill and the bill checks removed (DLN-09).
- While the form is open, a changed bill is sent to IFC-25 at most once per PAR-15, and only when the form has no problems of its own, as for the offer comparison (CFG-17). A stored bill shows its comparison on request ("Compare").
- The comparison shows a table with the rows consumption, total (and the costs at the billed consumption), credits, advances and balance, and the columns "Bill", "Integration" and "Deviation" (amount and percent); below it the consumption effect and the price effect; marks for an incomplete own figure (days without price or meter data), a derived balance, a refused scaling and an unmatched bill. A deviation is not coloured as good or bad.
- The form explains `total` and `credits` as in DAT-18: reductions and fees on separate lines belong to `total`, bonuses to `credits` [F-67]; for a gas service in m³ it offers the unit of the billed consumption, m³ or kWh [F-65].

**CFG-22 Take the new advance (0.7.0) [F-64]:**

- With `new_advance` and `new_advance_from` set, "Take new advance" adds an advance payment entry (DAT-15) to the draft for the contract in force on `new_advance_from`: `valid_from` = the day in the month of `new_advance_from` that has the due day of the entry in force on `period_end` (its `valid_from` day of the month, at most the month's last day), else `new_advance_from` [F-66]; `amount` = `new_advance`, `interval_months` and `in_arrears` from the entry in force on `period_end`, else 1 and false; it opens in its form.
- It is disabled when no contract is in force on `new_advance_from`, and marked "taken" when that contract already has an entry with this amount whose `valid_from` lies in the month of `new_advance_from` [F-66]. A bill's first due date shifted to a working day thus neither moves the schedule day nor hides an entry already entered from it.
- Nothing changes without it: a saved bill creates no advance entry, and the bill's balance enters no other figure.

**CFG-23 Options (0.7.0) [F-60]:**

- Hub options (CFG-01) gain the switch "Advance warning" (default on), PAR-20, PAR-21 and the lead days PAR-23.
- The contract's lead-day overrides gain `advance_check`, in the reconfigure contract step (CFG-07) and the panel's contract form (CFG-11). Bills are not added to the reconfigure menus [F-63].
- Changing an option recomputes (ARC-02); a raised advance check whose warning no longer holds is withdrawn by the rules of DLN-11, and switching the warning off withdraws every listed advance check.

**CFG-24 Texts (0.7.0):** English and German for the range, warning, drift and note of CFG-20, the bill form, list and comparison of CFG-21 and CFG-22 in `config_panel.billing`; the kind label `advance_check` ("Advance check", "Abschlagsprüfung"), the hub options, the error codes of DAT-18 and IFC-25 and the translated `balance_direction` values in the backend translations, with equal key sets (ARC-04, CFG-13).

## 7 Storage

**STO-08 Store version 1.5 (0.7.0):** Contracts gain `bills` (DAT-18), and deadline states gain `raised` (DAT-11). This is an additive change (STO-02): a missing collection is empty and a missing `raised` is unset, so the migration from 1.4 only raises the minor version. Release 0.6.0 reads a 1.5 file and keeps the unknown keys on save, also of a contract it edits (unknown keys of an entry are kept). As in STO-05, editing a contract there fails while it has a lead-days override for `advance_check`. How release 0.6.0 treats a stored state whose key has the unknown kind `advance_check`, and whether it lists bill checks of settled periods again, is checked while building (T-STO-05, R-23).

## 8 Privacy and security

**SEC-11 Warning and bills (0.7.0):**

- Bill figures, ranges, thresholds and the drift follow SEC-03 and SEC-07: never in logs, diagnostics or events. The `advance_check` record and its events carry `balance_direction`, a direction like a decision, and no amount; the open-deadlines entity shows to every user that a period is heading for a shortfall or surplus, as the entity "Expected balance" already shows its amount.
- A bill holds key figures only, no document and no customer, contract or meter number (SEC-01); `source_ref` follows SEC-02. The bill form's description of `source_ref` repeats the rule of CFG-05.
- IFC-25 follows SEC-08: admin-only, no external requests, nothing stored. Logs contain the service and contract ID, counts and error codes.
- Diagnostics may count the bills per contract, matched and unmatched, and report per service whether a warning is raised and whether a range is available (SEC-03).

## 9 Parameters

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-07 (addition) | `import_limits` | … and 100 bills per service (0.7.0) | DAT-18, IFC-06 |
| PAR-20 | `advance_warning_percent` (0.7.0) | 10 % of the period's advances (hub option, 0 to 100) | CAL-24 |
| PAR-21 | `advance_warning_minimum` (0.7.0) | 50 in the household currency (hub option, 0 to 100,000) | CAL-24 |
| PAR-22 | `advance_warning_release` (0.7.0) | 50 % of the threshold | CAL-24, DLN-11 |
| PAR-23 | `lead_advance_check` (0.7.0) | 31 days (hub option, 0 to 3650) | DLN-11 |
| PAR-24 | `range_share_previous_year` (0.7.0) | 20 % of projected consumption costs. Set by T-CAL-21 on 2026-12-14 (12.1): in the gas period without structural change the range needed 8 % to 16 % at the month starts from October to April; the first value of 10 % rested on the error of the whole period's consumption (18.1), which is smaller than the error of the remaining days the share applies to | CAL-22 |
| PAR-25 | `range_share_average` (0.7.0) | 100 % of projected consumption costs. Set by T-CAL-21 on 2026-12-14 (12.1): with every day projected from the average, the range needed up to 100 % after winter, and the first value of 40 % contained the actual balance at 4 (gas) and 5 (electricity) of 12 month starts; at 100 % the favourable end assumes no further consumption | CAL-22 |

## 10 Tests

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-06 | DAT-18, DAT-12, PAR-07 | P | Every field rule of DAT-18; a duplicate `period_end`; an open period; billed dates without a pair, reversed and too long; consumption for an insurance; a bill unmatched by an edited `billing_first_end`, a moved contract end and removed billing data; the import limit; findings in English and German | Findings with paths, codes and translated messages; unmatched bills kept; editing billing data never fails on a bill |
| T-CAL-18 | CAL-22, CAL-23 | P | Range on the first, a middle and the last day of a period; projections `previous_year`, `average`, mixed, `fixed_only` and `unavailable`; drift with fewer than 30 paired days, a zero counterpart sum, 29 February, a drift below and above the share; feed-in; a meter read reaching the counterpart of the period start; values computed by hand | `balance_low`, `balance_high` and `consumption_drift` as specified; the balance unchanged against release 0.6.0 |
| T-CAL-19 | CAL-24 | P | Threshold from the percentage and from the minimum, a period without advances; a range wholly beyond, straddling and inside the threshold on both sides; feed-in; the release level; the hub option off | `warning` and resolution as specified |
| T-DLN-09 | DLN-11, DAT-11, DLN-01, DLN-03, DLN-05, DLN-06, IFC-04 | P | Raised with monthly and quarterly instalments, in arrears, and without an instalment left; `remind_on` with the default and an override; withdrawn by resolution, by removed advances and after date and period end; raised again; a direction change after an edit; completion with `keep`, `switched` and a given `end` rejected; reopen with and without the warning; a restart across the raised day; the order of balances and deadline events in one recomputation; absent from the previews | Keys, dates, state `raised` and events as specified; no amount in events; no task appears and vanishes on alternate days |
| T-DLN-10 | DLN-09 addition, DAT-18 | P | A bill recorded for a listed, a completed and a skipped check; a bill imported with history; a bill deleted and unmatched | Listed check removed; completed and skipped unchanged; no check for an imported settled period; the check exists again after deletion, with DLN-04 |
| T-CAL-20 | CAL-25, CAL-26 | P | Bills for electricity with a meter, gas in m³ with a factor change, heat without a meter and a billed consumption, an insurance without consumption, feed-in; billed dates differing from the period; monthly advances in arrears; a bonus received in the range; a stated and a derived balance; a refused scaling; an unmatched bill with and without billed dates; values computed by hand | Own figures, deviations, consumption and price effect as specified; the effects add up to the deviation of the total |
| T-IFC-19 | IFC-12, IFC-13, IFC-14, IFC-26 | P | Entity attributes with and without a range; attributes not recorded; `forecast_balance` with a past date; the open-deadlines record and the events of an `advance_check`; `interface_version` | As specified; `interface_version` 1; no amount, threshold or range in events |
| T-IFC-20 | IFC-25, SEC-11 | P | Command with a valid and an invalid bill, a stored and a draft bill; unknown service and contract; non-admin; unloaded hub; a meter read that fails; no blocking call; store and revision before and after; logs with debug on | As specified; `unauthorized`, `not_loaded`, `unknown_service`, `unknown_contract`, `meter_unreadable`; store and revision unchanged; no amounts, labels or dates in logs |
| T-STO-05 | STO-08, IFC-06, IFC-15 | P | 1.4 file migrated; 1.5 file read and saved by the 0.6.0 code path, also with an `advance_check` state and a settled period; export and import round trip with bills; `billing_periods` of the service read | Data intact; the behaviour of 0.6.0 recorded; round trip leaves the store unchanged |
| T-CFG-10 | CFG-20 to CFG-22, CFG-24 | P (frontend unit tests), CI | Range, warning and note; the list of periods and unmatched bills; the bill form with refund and back-payment, findings by path; sending only a new input without own problems; comparison table and marks; "Take new advance" with and without a contract on the date and when already taken; the save preview with a removed bill check; the backend's dumped IFC-25 answer read by the panel; nothing in browser storage; en/de keys | As specified |
| T-CFG-11 | CFG-23, CFG-24 | P | Hub options with the switch, PAR-20, PAR-21 and PAR-23 and their limits; the `advance_check` override in the reconfigure contract step; English and German texts | Stored as specified; recomputed; equal key sets |
| T-SEC-08 | SEC-11 | P, REF | P: diagnostics and debug logs with bills, ranges and a raised advance check; events. REF: downloaded diagnostics | No bill figure, amount, range, label or date in diagnostics and logs; events without amounts |
| T-CAL-21 | CAL-22 to CAL-24, PAR-24, PAR-25 | REF | `forecast_balance` with past dates at each month start of the closed period 2025/26, as T-CAL-13 | Share of month starts whose actual balance lies inside the range, and the first month a warning would have been raised; aggregated statement only |
| T-CFG-12 | CFG-21, CFG-22, CAL-25, CAL-26 | REF | The owner records a real bill of a closed period in the panel; the comparison in the light and dark theme and in the narrow layout; "Take new advance" up to the save preview | Deviations agree with T-CAL-09 and T-CAL-13 in size; the bill check of that period removed after the save; aggregated statement only |

Required for release 0.7.0: all tests above in places P and CI, and all tests of 16.1 to 16.6 in places P and CI still passing. T-CAL-21 is also run before building, with the release 0.6.0 action and the range computed offline, to set PAR-24 and PAR-25 (chapter 1); this run was done on 2026-12-14 (12.1). T-CFG-12 and the REF part of T-SEC-08 run after an installation approved by the owner.

## 11 Decisions

### 11.1 Owner decisions

F-58 follows from F-51 (2026-12-14), whose chosen option placed the billing topics in 0.7.0. F-59 to F-64, and F-65 to F-67 after the REF checks, were decided by the owner on 2026-12-14, each presented on its own with a recommendation, each accepting the recommendation.

| ID | Question | Options | Decision | Reason | Consequence |
|---|---|---|---|---|---|
| F-58 | Scope of release 0.7.0 (decided 2026-12-14) | The two remaining candidates of F-50: advance-payment warning with a balance range, and recording the bill | Both | Follows from F-51, whose chosen option left the two billing topics for release 0.7.0 | This document |
| F-59 | How does the warning surface? | (a) A deadline of the new kind `advance_check` per billing period, plus warning and range attributes on the existing entity "Expected balance"; (b) a binary sensor of device class `problem` per service, on while the warning holds, without a deadline; (c) both | (a) | The task system already turns deadlines into tasks, shows them in the calendar and records the decision with `complete_deadline`, without a change of the consumer (D-31); the attributes serve dashboards and automations. A problem entity per service adds an entity that most services never use (no billing data) and a second signal to keep in step, and it cannot be ticked off | DLN-11, IFC-12, IFC-26 |
| F-60 | Threshold and trigger of the warning | (a) The larger of a percentage of the period's advances and a minimum amount, as hub options for all services; raised when the whole range lies beyond it; (b) as (a), but raised on the expected balance alone; (c) an absolute amount per contract, raised on the expected balance | (a) | A percentage scales with the size of the contract, and the minimum keeps small contracts from flagging trivial amounts. The range trigger avoids warnings early in a period, when the projection is still uncertain, while a clear case is still caught early. Hub options leave the contract form unchanged; a per-contract override can be added later as a compatible change | CAL-24, CFG-23, PAR-20 to PAR-22 |
| F-61 | How is the range computed? | (a) Shares per projection source applied to the projected consumption costs, widened to the consumption drift of the period so far against the previous year; (b) the shares only; (c) the service's own error: CAL-13 repeated for the previous period at the same point and compared with its actual costs | (a) | Only projected days carry uncertainty, so the range narrows as the period elapses; the shares come from the backtest of 18.1, and the drift catches a structural change (R-14) from this period's actual days, which (b) ignores and (c) sees only a year late. (c) also needs a closed previous period with meter data and doubles the computation | CAL-22, CAL-23, PAR-24, PAR-25 |
| F-62 | Are recorded bills stored? | (a) Stored per contract as `bills` with the key figures of DAT-18 (store 1.5, export key, limit in PAR-07); (b) not stored: typed in and compared in the panel's memory, as an offer (F-52); (c) stored as figures of the bill check's deadline state | (a) | A bill is a lasting fact of its period, unlike an offer: stored, its comparison can be seen again, it marks the period as settled (D-92), and it moves with export, import and backups like advances and bonuses. (c) ties it to a deadline that may be skipped or absent for imported history. Key figures only, no document (F-04) | DAT-18, STO-08, IFC-06, SEC-11 |
| F-63 | Where are bills entered? | (a) In the panel only, as an item of the contract's billing section saved through the draft, and through `import_history`; the bill check row links to it; (b) additionally in the reconfigure menu (CFG-03); (c) as optional fields of `complete_deadline` for a `bill_check` | (a) | It reuses the draft and save path, so there is no new write path (ARC-09), and the panel can show the comparison while typing. The reconfigure menus stay unchanged as the fallback (F-41), and a flow cannot show the comparison. `complete_deadline` is open to every user (D-09) and part of interface version 1; amounts would pass through the task system | CFG-21, IFC-15, IFC-25 |
| F-64 | What does a recorded bill change? | (a) Nothing by itself: "Take new advance" adds a pre-filled advance payment entry to the draft, saved through the normal preview; the bill's balance enters no other figure; (b) saving a bill with a new advance creates the advance payment entry automatically; (c) as (a), and the bill recalibrates the next period: its balance carried into the next expected balance, or the billed consumption scaling the projection | (a) | No silent changes (GRD-05): the new advance may already be entered from the supplier's plan, or the household may agree another one; one click costs little. A carry-over is a payment, which stays with the bank records (F-31), and each period's balance is settled by its own bill. A scaling from billed consumption would change the backtested projection (CAL-13) without a backtest of its own | CFG-22; chapter 1 "Not in release 0.7.0" |
| F-65 | Gas consumption of a bill in kWh | (a) The bill form accepts kWh or m³ for a gas service in m³ and converts kWh with the conversion factor of CAL-05; (b) m³ only, the household adds up the meter-reading segments | (a) | Raised by the REF check of the owner's bills (12.1): the gas bill states the period's consumption in kWh only; the household types what the bill states | DAT-18 `consumption`, `consumption_unit`; CFG-21; CAL-25 |
| F-66 | First due date of the new advance shifted to a working day | (a) The taken entry keeps the schedule day of the existing entry and starts in the month of the bill's first due date; "taken" is recognised by amount and month; (b) the entry starts on the date printed on the bill | (a) | Raised by the REF check (12.1): a due date moved from a Sunday would otherwise move every later instalment and hide the entry already entered from the schedule | CFG-22 |
| F-67 | Reductions and fees on separate bill lines | (a) Part of `total`, the sum of all cost lines; `credits` only for bonuses and credits not priced as cost components; the form says so; (b) entered as credits | (a) | Raised by the REF check (12.1): the integration prices such reductions and fees as cost components, so as credits they would show as a deviation | DAT-18 `total`, `credits`; CFG-21 |

### 11.2 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-86 | The range is symmetric around the unchanged CAL-12 balance; the drift widens it and is reported, but does not move the centre (CAL-22, CAL-23) | The balance stays the value checked by T-CAL-13; a centre moved by the drift would be a second projection method without a backtest. The sign of the drift is shown, so the user sees the likely direction |
| D-87 | Only projected consumption costs carry uncertainty; fixed costs, actual days and advances count as exact, and assumed prices are marked, not widened (CAL-22) | They follow from stored data by the rules of chapter 4; the backtest measured the error of the projected consumption only |
| D-88 | The meter read of the balance reaches back to one year before the period start (CAL-23) | The drift needs the counterparts of the period's actual days; the read of release 0.6.0 starts at the earlier of the period start and t − 365 days |
| D-89 | The advance check is evaluated with the balances of the same recomputation, which are therefore computed before the deadlines; it is not part of any deadline preview (DLN-06, DLN-11) | Release 0.6.0 updates the balances after the deadline events; a check computed from yesterday's balance would lag a day behind an edit. A preview has no meter reading, as for `annual_cost_change` (DLN-08) |
| D-90 | A raised advance check is withdrawn only when the balance itself is back within PAR-22 of the threshold, or its basis is gone (CAL-24, DLN-11) | Without hysteresis a balance near the threshold would add and remove a task day by day |
| D-91 | The `date` of an advance check is the due date of the period's first instalment after the day it was raised, else the period end; the day raised is stored in the deadline state (DLN-11, DAT-11) | It is the last day to change the advance before the next collection; the stored day keeps the date a function of stored data (GRD-03), also after a restart |
| D-92 | A matched bill settles its period: the bill check is no longer listed, removed with `removed` like a bonus check when `received` is set (DLN-09, DLN-07) | Recording the bill is the check; the task closes itself, as for a received bonus [F-27], and the consumer needs no change |
| D-93 | A bill identifies its period by `period_end`; a bill that no longer matches a period is kept as unmatched (DAT-18) | Editing billing data or the contract end must never fail on a bill, as for advances after the end (D-46) |
| D-94 | The bill comparison is a panel command computed on demand; nothing derived from a bill is stored (IFC-25) | One cost implementation (CAL-11); stored deviations would go stale with every price or meter correction (as D-65, D-76) |
| D-95 | Without a meter, a billed consumption is spread evenly over the days of the range to price it (CAL-25) | As D-83: the user supplied the consumption, so a service without a meter (heat) still gets the costs at the billed consumption and the price effect |
| D-96 | The balances of a bill comparison include credits (the bill's and the bonuses received in the range); CAL-12 stays without bonuses (CAL-25, CAL-26) | The bill's balance contains its credits; comparing it with a balance without them would show every bonus as a deviation |
| D-97 | Release 0.7.0 keeps interface version 1 (IFC-26) | A new kind, a record field and attributes are compatible additions (IFC-05, D-31) |

## 12 Facts and risks

### 12.1 Verified facts

- Code of release 0.6.0, read on 2026-12-14:
  - `expected_balance` (`balance.py`) uses `project` (`forecast.py`), whose projected days carry their source and consumption costs, so CAL-22 needs no second projection.
  - `HouseholdRuntime.async_balance` (`runtime.py`) reads the meter from the earlier of the period start and t − 365 days; hence D-88.
  - In the recomputation, deadlines are evaluated and their events fired before the balances are updated (`runtime.py`); hence D-89.
  - The `bill_check` completion rules (`keep` only, no `end`) are shared by kind in `deadlines.py` and can take `advance_check`; keys are parsed against the known kinds (`parse_key`).
  - Deadline states and contract entries keep unknown keys on save (`model.py`, `extra`), as STO-08 assumes.
  - The hub sets up the `sensor` and `calendar` platforms only; no binary sensor exists (F-59).
- From 18.1 of the specification, the basis of the first values of PAR-24 and PAR-25: the previous-year projection erred by 4 % on average and at most 10 % in a year without structural change, the average of the last 365 days by 19 % to 37 %; T-CAL-13 on REF stayed within 8 % (gas) from the first month and within 4 % from the sixth, and 32 %, 11 % and 7 % too low after two, six and eight months for electricity in a year with a structural change. T-CAL-09 priced a billed consumption within 0.02 % of the bill.

**Reference installation for release 0.7.0** (checked on 2026-12-14 with read access only, aggregated statements only):

- *Method:* `forecast_balance` of release 0.6.0 at each month start of the closed period 2025/26, at its last day, at the first three month starts of the current period and today, for both energy services (34 calls); CAL-22 to CAL-24 computed offline with the release 0.6.0 code (`expected_balance`, `project`) on the service data and the daily meter statistics read from REF. The offline balance equals the one of `forecast_balance` at every date, so the offline projection is the one of REF. Every projected day used the previous-year source; no day used the average, so PAR-25 was checked by projecting every day from the average instead and without drift, as for a meter in its first year.
- *Today:* no warning for either service, with the first and with the current values of chapter 9. Range width in percent of the period's advances: electricity 25 %, gas 23 % (24 % with PAR-24 at 20 %); the drift (+21 % and −19 % after 74 paired days) sets the share of both services with PAR-24 at 10 %, and of electricity with 20 %.
- *Actual balance of the closed period:* the integration's own figure at the period end and the bill's balance without its bonus (F-28) differ by 0.3 % (electricity) and 2.3 % (gas) of the billed total, as in T-CAL-13. Both periods ended with a surplus beyond the threshold of CAL-24 (1.2 and 2.4 times the threshold).
- *T-CAL-21, previous-year source:*
  - Gas (no structural change): the share the range needs to contain the actual balance was 8 % to 16 % at the month starts from October to April, and 50 % to 100 % from May to September, when little consumption remains. CAL-22 applies the share to the projected remaining days, whose relative error grows as fewer days remain; 18.1 measured the error of the whole period's consumption. The misses of the summer month starts are at most 2 % of the period's advances and a fifth of the threshold (3.5 % and a third against the bill).
  - Electricity (structural change): the share needed was 68 % to 219 %. The drift (+53 % to +68 %) widened the range almost enough at the month start of December, but the consumption of the summer months rose far more than that of the period so far. With PAR-24 at 20 %, the actual balance lay below the range by up to 26 % of the period's advances, 2.6 times the threshold, at the first month start.
  - Inside the range, measured against the integration's figure (against the bill): PAR-24 at 10 %: gas 3 of 12 (4), electricity 0 (1); at 20 %: gas 7 of 12 (6), electricity 0 (1); beyond 20 % the count for gas against the integration's figure does not rise up to 50 %, while the first warning for gas moves from October to December at 40 % and to January at 50 %.
  - The warning (surplus) would have been raised at the first month start, October, for both services and held at every month start, with 10 % and with 20 %; it was right for both.
- *T-CAL-21, average source:* the share needed was 7 % to 15 % for gas from October to January and 46 % to 100 % from February on, and 4 % to 69 % for electricity. The average of the last 365 days overstates the rest of a heating period after winter, so a narrow range could raise a shortfall warning that the bill does not bear out. At 40 %, 4 (gas) and 5 (electricity) of 12 month starts were inside; at 100 % all.
- *Drift:* in the closed period from November on, electricity +53 % to +68 %, gas −17 % to +14 %. In the current period after one and two months: electricity +1 % and +27 %, gas −49 % and −46 %; large swings early in a season of low consumption without a structural change (R-21).
- *Bills (the owner's records folder of the energy connections):* five gas bills of closed periods (two annual, two final, one ending within a contract year before its final bill) and two electricity bills (one annual, one final bill for the last months of a contract); the bills of the earlier periods of the contracts on REF (gas 2024/25, electricity before the last months of 2024/25) are not in that folder.
  - Every bill states the billed consumption, the advances credited (each payment listed) and the balance; the annual bills also state the new advance and its first due date.
  - The total before advances and credits (DAT-18 `total`) is one line on the gas bill of 2025/26. The electricity bill lists the consumption costs, an additional metering charge and a reduction of network fees as separate lines and states a total only after its bonus, so `total` has to be added up.
  - The gas bill states the period's consumption in kWh; in m³, the unit of the gas service (DAT-18 `consumption`), only per meter-reading segment.
  - Dates: the two bills of 2025/26 state exactly the billing period of DAT-16 (the contract year) and credit 12 instalments, including the one due after the period end, as CAL-12 counts them [F-36]; the gas bill splits the period at meter-reading dates and estimates the end reading from a reading taken weeks later. The older annual bill follows the contract year from the contract start, the final bills end on the contract end, and one bill ends within a contract year (D-44).
  - Both bills of 2025/26 set off a bonus as a separate credit line. One older bill names an instant bonus that was paid separately and not set off.
  - The first due date of the new advance on both bills of 2025/26 is the working day after a schedule day that fell on a Sunday; the advances are collected on the 1st of the month.
- *Points raised by these checks, decided by the owner on 2026-12-14:* the gas consumption of a bill may be entered in kWh and is converted (F-65); "Take new advance" keeps the schedule day of the existing entry (F-66); reductions and fees on separate lines belong to the bill's `total` (F-67).

### 12.2 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-21 | The warning comes too early, too late or not at all: the shares rest on one backtest of two services, the drift is noisy early in a period or in a season of low consumption, and a structural change can begin after the days already seen (R-14) | Range trigger and release level (CAL-24, D-90); shares set and checked by T-CAL-21 before building; the drift and the projection shown next to the warning; completion with `keep` ends it for the period. T-CAL-21 on 2026-12-14 (12.1): the warning was right from the first month start for both services; with PAR-24 at 20 % the range contained the actual balance at the gas month starts from October to April, missed the summer month starts by at most a fifth of the threshold, and missed every month start for electricity in a year with a structural change | Open |
| R-22 | A recorded bill is taken for a payment record, or its balance for money owed now | No paid status and no carry-over [F-31, F-64]; the panel's wording "recorded bill" and the note of CFG-20 | Accepted |
| R-23 | Bills do not fit the billing periods (meter-reading dates, estimated readings, an interim bill, a final bill after a switch), and release 0.6.0 meets `advance_check` states and settled periods after a downgrade | Billed dates, unmatched bills, the consumption and price effect (CAL-26); the downgrade behaviour recorded by T-STO-05. Checked on 2026-12-14 (12.1): the bills of the period 2025/26 match their billing periods and the advances counted; older bills include final bills and one bill ending within a contract year; the gas consumption unit, the shifted first due date of the new advance and reductions stated as separate lines are open points for the owner | Open |

## 13 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-14 | Draft after owner decision F-58; owner decisions F-59 to F-64 proposed; not yet checked against REF |
| 0.2 | 2026-12-14 | Owner decisions F-59 to F-64 taken as recommended |
| 0.3 | 2026-12-14 | REF checks of chapter 1 done (12.1): warning and range today, T-CAL-21 offline, the owner's bills; PAR-24 raised from 10 % to 20 % and PAR-25 from 40 % to 100 %; the CAL-22 example adjusted; R-21 and R-23 updated; three open points for the owner |
| 0.4 | 2026-12-14 | Owner decisions F-65 to F-67 on the points raised by the REF checks (gas consumption in kWh, schedule day of a taken advance, reductions in the total), each as recommended |
