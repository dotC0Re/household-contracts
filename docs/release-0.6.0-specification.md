# Household Contracts – Release 0.6.0 specification: offer comparison and deadline calendar

| | |
|---|---|
| **Version** | 0.2 (document version) |
| **Date** | 2026-12-14 |
| **Status** | Specified; scope set by owner decision F-51 and owner decisions F-52 to F-57 taken on 2026-12-14 (chapter 9), each as recommended. Binding for building release 0.6.0. It extends `docs/specification.md` version 0.10, whose conventions, identifiers and rules apply unless this document says otherwise. Once release 0.6.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0; frontend 20261125.5 (unchanged) |

**Contents:** 1 Scope · 2 Offer and calculation · 3 Deadlines · 4 Interface and calendar · 5 Panel · 6 Privacy and security · 7 Parameters · 8 Tests · 9 Decisions · 10 Facts and risks · 11 Change history

---

## 1 Scope

The integration knows every contract's prices, the metered consumption and the deadlines of each contract. When an offer from another supplier arrives, the household still has to work out by hand what the offer would cost with its own consumption, whether a new-customer bonus outweighs a higher unit price, and by when the current contract must be cancelled. The deadlines reach the task system through the open-deadlines entity and the events, but there is no view of them by date. Release 0.6.0 adds both, chosen by the owner from the four candidates of F-50 [F-51].

**In release 0.6.0**

- **Offer comparison** in the panel, for one service at a time:
  - the user types in an offer: supplier label, price components (base fee, unit price and other fixed components, as in a price period), bonuses, minimum term, price guarantee, notice period and an optional start date (DAT-17);
  - the offer is priced with the household's real consumption of the last 365 days, laid on the calendar days from the offer start (CAL-19) [F-53], and compared with the current contract continued at its stored and current prices (CAL-20);
  - results: the difference per year, the difference over the offer's minimum term with its bonuses, the month in which the cumulative costs cross (break-even), and the end of a bonus advantage (CAL-21) [F-54];
  - the switch dates from the existing deadline calculation: the earliest end of the current contract, the last day to cancel it so that the offer can start, a gap or overlap with the chosen start, an open special cancellation, and the offer's own first cancellation day (DLN-10);
  - one websocket command computes the comparison and stores nothing (IFC-20) [F-52];
  - an offer can be taken over as the follow-up contract into the service's draft (CFG-18) [F-55].
- **Deadline calendar:** one read-only `calendar` entity with the integration's deadlines as all-day events on their `date`: open deadlines of every kind and, as history, completed ones (IFC-21, IFC-22) [F-56, F-57].

**Not in release 0.6.0**

- Tariff catalogues, network calls, comparison portals and price forecasts: the offer's prices are those typed in, held unchanged beyond its guarantee (chapter 1.3 of the specification).
- Storing offers [F-52]; several offers side by side; one-off fees, deposits, hardware and tiered, time-of-use or dynamic offer prices; offers for water (cannot be switched, DAT-03) and for feed-in.
- Entities, attributes or statistics with comparison results [D-77, as F-48]; recommendations or advice (chapter 1.3: no legal advice).
- Sending cancellations, cancellation letters and switching services (`docs/comparison.md`).
- In the calendar: creating, editing or completing deadlines (completing stays with IFC-04, F-42); events for `remind_on`; future cycles that are not deadlines yet (D-81); an iCal export or subscription URL; notifications [D-14]; one calendar per service [F-56].
- The other two candidates of F-50 (advance-payment warning, recording the bill), which stay candidates.

**To be checked against REF before the decisions are taken (aggregated statements only)**

- How completely the meters cover the 365 days ending yesterday for the services with unit prices, so the share of days taken from the average fallback (CAL-19) is known.
- The number of open, completed and skipped deadlines, so the calendar's size and the share of history under F-57 are known.
- That the `calendar` integration is loaded on REF, so the entity appears in Home Assistant's calendar view without further configuration (checked on 2026-12-14: loaded).

## 2 Offer and calculation

**DAT-17 Offer (0.6.0):** an input of IFC-20 for one service. It is not stored: it lives in the panel's memory while the comparison is open [F-52].

| Field | Rule |
|---|---|
| `supplier`, `tariff` | Labels ≤ PAR-09; `tariff` optional |
| `start` | Optional; default the earliest start of DLN-10. Not before tomorrow, not after today + PAR-18 months |
| `components` | At least one, with the fields and rules of DAT-09; `unit_price` only for categories with unit prices. Entered gross by default and sent as `gross` with `includes_tax` true, converted with the tax rate on `start` exactly as IFC-16 does (D-52, D-78) |
| `minimum_term` | Months, 0 to PAR-18; 0 or unset means no minimum term |
| `notice_period`, `renewal`, `renewal_notice`, `renewal_months` | As DAT-06, with `minimum_term` as the term; default `indefinite` with a notice period of 1 month |
| `guarantee_type`, `guarantee_months` | Price guarantee (glossary) from `start` for 0 to PAR-18 months; `guarantee_until` = `start` + months − 1 day (CAL-06) |
| `bonuses` | At most PAR-19, each with `label` (≤ PAR-09), `amount` (> 0, ≤ PAR-10 decimal places, as paid) and `after_months` (0 to PAR-18): expected on `start` + `after_months` months (CAL-06) |

- An offer can be compared for the categories `electricity`, `gas`, `heat`, `internet`, `mobile`, `insurance` and `other`; `water` and `electricity_feed_in` are refused (`offer_not_possible`).
- Validation uses the field checks of DAT-12 that apply to these fields (limits, decimal places, renewal rules of DAT-06, date range) and reports findings with paths as IFC-16 does, for example `offer.components[1].gross` or `offer.bonuses[0].after_months`. A taxed component needs a tax period of the service on `start` (`no_tax_period`), as gross entry in the flows does.

**CAL-19 Consumption basis (0.6.0) [F-53]:**

- *Basis window:* the 365 local days ending yesterday, as for the annual cost change of a price notice (CAL-10).
- *Profile:* each comparison day d from the offer start gets the meter consumption of its counterpart day in the basis window, found as in CAL-13 (as of today, stepping back whole years, with the rule for 29 February). A counterpart without meter data takes the average daily consumption of the basis window, provided it has at least 30 days with meter data (the CAL-13 fallback); otherwise no consumption is available.
- *Typed consumption:* the user may type an annual consumption Q (a number > 0 in the service unit, DAT-13). With a meter profile, every day's consumption is scaled by Q ÷ the profile's total over the first comparison year, as `compute_costs` scales with a given consumption (CAL-11); a total that is not positive refuses the scaling (`scale_not_possible`). Without a meter, each day gets Q ÷ the number of days of the first comparison year.
- `basis` reports the source: `previous_year` or `average` (the weakest used, with `basis_days` as in CAL-13), `typed` (Q given), `fixed_only` (a category without unit prices, or no meter and no Q) or `unavailable` (a meter with too little data and no Q). With `fixed_only` and `unavailable`, consumption costs are compared for neither side, and for a category with unit prices the result is marked incomplete.
- `consumption`: the consumption of the first comparison year, in the service unit.
- Both sides are priced with the same consumption on each day, so the difference comes from the prices only.

**CAL-20 Costs of the offer and of the current contract (0.6.0):**

- *Comparison days:* from the offer start S over the horizon of CAL-21; the *first year* runs from S to S + 12 months − 1 day (CAL-06).
- *Offer:* per day, the fixed costs of its components (CAL-03, CAL-07) and the consumption × its gross unit price (CAL-04; gas in m³ with the factor of the day, CAL-05), gross with the tax rate of the day (CAL-02). A stored future tax period or conversion value therefore applies to the offer as to the current contract. The offer's prices hold unchanged over the whole horizon; the days after its `guarantee_until`, or all days without a guarantee, are counted as `days_beyond_guarantee`.
- *Current contract, continued [D-75]:* the contract in force today. Per day, its active price period stored for that day; for a day without one, that is after its last stored period, in a gap between periods or after the contract's known last day, the last active period before that day continued unchanged, with `assumed_prices` set and the days counted. Its `guarantee_until` and the days after it are reported as for the offer. Bonuses of the current contract are not counted: they belong to its past.
- Without a contract today, the current side is null, and only the offer's costs are reported.
- A day whose price cannot be computed for a side counts in that side's `days_without_price` and costs nothing (as CAL-09), and the result is marked incomplete.
- Amounts are exact (CAL-01) and floats at output.

**CAL-21 Results of a comparison (0.6.0) [F-54]:**

- *First year:* per side `fixed`, `consumption_costs` and `total`, before bonuses; `saving_per_year` = current − offer. A positive value means the offer is cheaper, so plus means money for the household, as for the balance (F-33).
- *Term:* T = the offer's `minimum_term`, at least 12 months. `bonuses_in_term`: the offer's bonuses expected from S to S + T months − 1 day. `saving_over_term` = (current − offer over T) + `bonuses_in_term`.
- *Horizon:* H = the larger of PAR-17 and T months. Month m (1 to H) runs from S + (m − 1) months to S + m months − 1 day (CAL-06). For each month: the costs of both sides, the offer's bonuses expected in it, and the cumulative saving (current − offer + bonuses, summed from month 1).
- *Break-even:* `break_even` is the first month m from which the cumulative saving stays ≥ 0 through H (m = 1 when it never falls below 0), or null when there is none. `advantage_ends` is the first month m from which the cumulative saving stays < 0 through H, after an earlier month with a saving ≥ 0 (an offer whose bonus is used up), or null. Each is given with its month number and its last day.
- A result is incomplete when a side has `days_without_price`, or the basis is `fixed_only` or `unavailable` for a category with unit prices. Projected consumption (`average`), assumed prices and days beyond a guarantee are marked, not counted as incomplete.

## 3 Deadlines

**DLN-10 Switch dates of an offer (0.6.0):** computed for the contract C in force today with the rules of DLN-01, CAL-06 and IFC-01; nothing is listed or stored.

- `current_end`: the `next_possible_end` of C (IFC-01). With `end` set, C ends on `end` and `cancelled` is true; with renewal `none`, C ends at E₁ by itself.
- `last_cancel_day`: the last day for the notice to arrive so that C ends on `current_end`: for a term end Eₖ the `date` of its `cancel_by` (DLN-01); for an `indefinite` contract after E₁ the last day to give `renewal_notice` before `current_end` (CAL-06), not before today. Null when C already ends (`end` set, or renewal `none`).
- `earliest_start`: `current_end` + 1 day. It is the default `start` of the offer (DAT-17).
- With a given start S:
  - when S − 1 lies after `current_end`, the latest end C can reach on or before S − 1 is used instead: for an `indefinite` contract after E₁ the day S − 1 itself, for `fixed` renewal the latest Eₖ on or before S − 1 whose `cancel_by` date is not past. `current_end` and `last_cancel_day` refer to that end, and `gap_days` counts the days from it to S without a contract;
  - when S lies on or before `current_end`, `overlap_days` counts the days on which both contracts would run, unless a listed `special_cancel_by` of C reaches an end before S; that deadline is then given as `special_cancellation` (`key`, `date`).
- The offer's own deadlines from S, as DLN-01 would list them for the follow-up contract: `offer_first_end` (E₁) and `offer_first_cancel_by` (its `cancel_by` date), or null without a minimum term.
- All dates are last days for a notice to arrive (CAL-06); the lead days of DLN-05 are not applied. Without a contract today the switch dates are null and `earliest_start` is tomorrow.

## 4 Interface and calendar

**ARC-10 Calendar platform (0.6.0):** The hub sets up the `calendar` platform next to `sensor`. The calendar entity follows the recomputations of the runtime (ARC-02) like the other entities and is removed with the hub. `manifest.json` dependencies stay unchanged unless hassfest requires `calendar` (10.1).

**IFC-20 `household_contracts/compare_offer` (0.6.0):** the offer comparison of chapter 2.

- Fields: `service_id`, `offer` (DAT-17), optional `consumption` (Q of CAL-19) and optional `language` for the finding messages (D-56).
- Admin-only. The errors and their format follow the common rules of the websocket commands: `unauthorized`, `not_loaded`, `unknown_service`, `invalid_format`, and `offer_not_possible` (a category of DAT-17 that cannot be compared), `meter_unreadable`, `scale_not_possible` and `calculation_failed`, which name no amount.
- An invalid offer is a successful result with `valid` false and `findings` (`path`, `code`, `message`), as a save of an invalid draft (D-55).
- Response of a valid offer (amounts are floats of the exact values; null means "not available", never zero):
  - `valid` true, `service_id`, `today`, `currency`, `unit`, `start`, `first_year` (`first`, `last`), `term_months`, `horizon_months`;
  - `basis`: `source`, `consumption`, `basis_days`, `scale` (CAL-19);
  - `current`: null, or `contract_key`, `supplier`, `tariff`, the first-year figures, `assumed_prices`, `assumed_days`, `days_without_price`, `guarantee_until`, `days_beyond_guarantee` (CAL-20);
  - `offer`: the first-year figures, `bonuses` (`label`, `amount`, `expected`), `guarantee_until`, `days_beyond_guarantee`, `days_without_price`;
  - `saving_per_year`, `bonuses_in_term`, `saving_over_term`, `break_even`, `advantage_ends`, `complete` and `months` (CAL-21);
  - `switch`: the dates of DLN-10;
  - `contract`: the offer as a contract in the export format (IFC-06): the DAT-06 fields with `start`, `guarantee_until`, one price period from `start` with the components as typed (`gross` with `includes_tax`), and the bonuses with their `expected` dates, without IDs, for CFG-18 [D-78].
- Computed in the executor (ARC-03) with one reading of the meter for the basis window. Nothing is stored or cached, and the service's revision does not change.
- The command is not part of interface version 1 (D-54).

**IFC-21 Calendar entity (0.6.0) [F-56]:**

- One `calendar` entity of the hub, on the hub device with the open-deadlines entity. Translated name "Deadlines"; entity ID `calendar.household_contracts_deadlines` in every language (as D-16); unique ID `<entry_id>_deadlines_calendar` (ARC-05).
- Read-only: it offers no feature to create, change or delete events.
- `event`: the event in progress today, else the next one (the earliest by start, then `uid`). The entity's state follows Home Assistant's calendar rules: on while an event is in progress.
- Events of a requested range: all events of IFC-22 that overlap it, sorted by start, then `uid`.
- Updated after every recomputation (ARC-02), so at the daily tick and after every store change.
- The attributes of the current event (its summary, description and times) are not recorded (as D-12); the state is.

**IFC-22 Calendar events (0.6.0) [F-57]:**

- One all-day event per deadline: each listed deadline (DLN-02 record) and each completed deadline whose basis still exists, with its date computed from that basis. Skipped deadlines and completed ones whose basis is gone are not shown (D-81).
- Start = `date`, end = `date` + 1 day (exclusive, Home Assistant's form of an all-day event); `uid` = the deadline key (DLN-03), so a reopened deadline keeps its event.
- `summary`: the DLN-02 `title` in the system language; for a completed deadline followed by the translated mark "done".
- `description` [D-79], one line each, labels from the integration's translations in the system language, dates as `YYYY-MM-DD`: the kind label; "Takes effect" with `effective`; "Reminder from" with `remind_on` (listed only); the contract label (supplier and tariff); for a completed deadline the decision label and the completion date.
- No amounts (`annual_cost_change` is left out), no `source_ref`, no location and no recurrence.

**IFC-23 Interface version in release 0.6.0:** Release 0.6.0 keeps interface version 1. The calendar entity is a new entity, which is a compatible addition (IFC-05); its texts are not part of the interface, its `uid` is the deadline key. IFC-20 is a panel command and not part of interface version 1 (D-54). Deadline records, events and actions are unchanged [D-80].

## 5 Panel

**CFG-17 Offer comparison (0.6.0):**

- The service page (CFG-10) of a category of DAT-17 gets an action "Compare an offer", which opens the comparison view of that service in place of the sections; "Back" returns to the service page.
- A form with the fields of DAT-17 and the optional annual consumption, with the limits of the flows and native date inputs. Price components are entered as in CFG-11, gross by default. Without a meter, a category with unit prices asks for the annual consumption.
- A changed form is sent to IFC-20 at most once per PAR-15. Findings appear at their fields (by `path`), as in CFG-12.
- The result shows:
  - a table with the columns "Current contract, continued" and "Offer", and the rows fixed costs, consumption costs and total of the first year; bonuses in the term; costs over the term;
  - the saving per year and over the term, in green when the offer is cheaper and in red when it is dearer;
  - the break-even month and the end of a bonus advantage, as month and date, or "none within <H> months";
  - the switch dates of DLN-10: last day to cancel the current contract, its end, the earliest start, a gap or overlap with the chosen start, an open special cancellation, and the offer's first cancellation day;
  - the basis ("consumption of the last 365 days", "projected on 12 days", "typed in") with the consumption;
  - marks for assumed prices, days beyond a price guarantee (categories with unit prices only), an incomplete result and a missing current contract;
  - a line chart of the cumulative saving per month over the horizon, with the zero line and the months of the bonuses, drawn as inline SVG by the panel's own element, with a text alternative (as CFG-15).
- A fixed note under the result: the comparison uses the prices typed in and the household's past consumption; it is not advice, and prices after a guarantee are unknown (chapter 1.3).
- The form and the result live in the panel's memory only. Leaving the view drops them without asking, and nothing is stored (SEC-08) [F-52].

**CFG-18 Offer as follow-up contract (0.6.0) [F-55]:**

- "Take as follow-up contract" adds the `contract` of IFC-20 to the service's draft (CFG-12) and opens it in the contract form, as the follow-up shortcut of CFG-11 does.
- When the current contract has no `end`, the panel first asks for it, pre-filled with the day before the offer's start; as in CFG-11 this sets only `end`, not `outcome`.
- Nothing is stored until "Save": the save preview shows the new contract, its price period and bonuses, and the deadlines added, changed and removed (CFG-12).

**CFG-19 Texts (0.6.0):** English and German for the comparison view, its fields, results, marks, note and chart (CFG-13, CFG-16), in `config_panel.offer`; for the calendar entity's name, the mark "done" and the description labels in the backend translations, with equal key sets (ARC-04). Numbers, dates and currency in the panel follow the user's locale.

## 6 Privacy and security

**SEC-10 Offer comparison and calendar (0.6.0):**

- The offer comparison follows SEC-08: it is admin-only and makes no external requests. The offer is not stored: not in the store, not in the browser's storage, not in logs or diagnostics. Logs contain the service ID, counts and error codes; no amounts, labels or dates.
- The calendar shows what the open-deadlines entity already shows to every user (DLN-02), less amounts and `source_ref`; with F-57 it also shows completed deadlines with their decision to every user who can see the calendar. Its event texts are not recorded (IFC-21). Diagnostics may count the calendar's events by state (open, completed), nothing more (SEC-03).

## 7 Parameters

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-17 | `offer_horizon_months` | 36 months, at least the offer's term | CAL-21 |
| PAR-18 | `offer_months_max` | 60 months (minimum term, guarantee, bonus month, start ahead) | DAT-17 |
| PAR-19 | `offer_bonuses_max` | 10 bonuses per offer | DAT-17 |

## 8 Tests

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-05 | DAT-17 | P | Every field limit and rule of DAT-17; refused categories; a taxed component without a tax period on `start`; findings in English and German | Findings with paths and translated messages; `offer_not_possible` for water and feed-in |
| T-CAL-16 | CAL-19, CAL-20 | P | Electricity with a meter and a stored future price period of the current contract, gas in m³ with a factor change, heat with a typed consumption, an insurance without unit prices, a tax change in the first year, 29 February, counterparts without meter data (average, fewer than 30 days), a contract with a known end, no contract today; values computed by hand | Daily consumption, basis values, costs of both sides, assumed prices and days beyond a guarantee as specified |
| T-CAL-17 | CAL-21 | P | Offers cheaper and dearer per year, with a bonus after 0 and after 12 months, minimum terms of 0, 12 and 24 months, a horizon longer than PAR-17 | `saving_per_year`, `bonuses_in_term`, `saving_over_term`, the months, `break_even` and `advantage_ends` as computed by hand |
| T-DLN-08 | DLN-10 | P | `indefinite` with and without a term, before and after E₁; `fixed` renewal across cycles; renewal `none`; `end` set; a `cancel_by` date today and past; a given start before, on and after the earliest start; an open special cancellation | Switch dates, gap and overlap as specified |
| T-IFC-16 | IFC-20, SEC-10 | P | Command with a valid and an invalid offer; unknown service; non-admin; unloaded hub; a meter read that fails; no blocking call; store and revision before and after; logs with debug on | As specified; `unauthorized`, `not_loaded`, `unknown_service`, `meter_unreadable`; the store and the revision unchanged; no amounts, labels or dates in logs |
| T-IFC-17 | IFC-21, IFC-22, IFC-23, ARC-10 | P | Calendar entity in an English and a German installation; events of ranges across listed, completed, skipped and gone deadlines; a renamed service, a completion, a reopening and the daily tick; the state on a deadline day; attributes in the recorder; a create request; reload and unload of the hub | Fixed entity ID; events, summaries and descriptions as specified, without amounts; updated after each change; event texts not recorded; creating refused; entity removed on unload |
| T-ARC-06 | ARC-10, ARC-04 | P, CI | Platforms set up and unloaded; hassfest with the calendar platform; translation key sets | Valid; equal key sets |
| T-CFG-08 | CFG-17 to CFG-19 | P (frontend unit tests), CI | Form and findings, result table and marks, switch dates, chart data and geometry, follow-up contract into the draft with and without a current `end`, nothing in browser storage, en/de keys | As specified |
| T-SEC-07 | SEC-10 | P, REF | P: diagnostics and debug logs after comparisons and with calendar events. REF: downloaded diagnostics; the recorded history of the calendar entity | No amount, label or date in diagnostics and logs; the history holds states only |
| T-CFG-09 | CFG-17, CFG-18 | REF | With an invented offer against a real service: the comparison view in the light and dark theme and in the narrow layout; the switch dates against the service's listed deadlines; the first-year costs of the current side against `compute_costs` for the basis window; "Take as follow-up contract" up to the save preview, then discarded | Figures and dates agree; nothing stored; aggregated statement only |
| T-IFC-18 | IFC-21, IFC-22 | REF | The calendar in Home Assistant's calendar view and on a calendar card | One event per open and completed deadline on its date, matching the open-deadlines entity |

Required for release 0.6.0: all tests above in places P and CI, and all tests of 16.1 to 16.5 in places P and CI still passing. T-CFG-09, T-IFC-18 and the REF part of T-SEC-07 run after an installation approved by the owner.

## 9 Decisions

### 9.1 Owner decisions

F-51 to F-57 were decided by the owner on 2026-12-14, each presented on its own with a recommendation; F-51 chose two of the four F-50 candidates, F-52 to F-57 accepted the recommendation.

| ID | Question | Options | Decision | Reason | Consequence |
|---|---|---|---|---|---|
| F-51 | Scope of release 0.6.0 (decided 2026-12-14) | The four candidates of F-50: offer comparison, advance-payment warning, recording the bill, deadline calendar | Offer comparison and deadline calendar | Chosen by the owner, two of the four F-50 candidates | This document |
| F-52 | Are offers stored? | (a) Not stored: held in the panel's memory, computed per request; (b) stored per service in the store (store 1.5, export, limits); (c) kept in the browser's storage | (a) | An offer is valid for days and is checked once; storing it needs a store version, an export format and limits, and browser storage contradicts SEC-08. Storing can be added later as a compatible change | DAT-17, IFC-20, CFG-17, SEC-10 |
| F-53 | Consumption basis | (a) The meter's consumption of the last 365 days, laid on the calendar days from the offer start; (b) the CAL-13 projection of the 12 months from the offer start; (c) the last complete calendar year of the cost overview; each optionally replaced by a typed annual consumption | (a), with an optional typed annual consumption that scales the profile | The most recent full year of real consumption, the window already used for the cost change of a price notice (CAL-10); laying it on calendar days lets a price change in the window weigh the right season. (b) adds a projection the user cannot check, (c) can be up to 23 months old. The typed value covers services without a meter (heat, or before a meter is bound) | CAL-19 |
| F-54 | How do bonuses and the minimum term enter? | (a) The saving per year without bonuses as the headline, plus the saving over the minimum term with bonuses and the break-even month; (b) only the first year, bonuses included, as comparison portals show it; (c) only the total over the minimum term | (a) | Bonuses are one-off and paid once (F-47); counted into a year they make an offer look cheaper than it stays. The term total shows what the bonus is worth while the household is bound, and the break-even month shows when a bonus is used up | CAL-21, CFG-17 |
| F-55 | Can an offer become a contract draft? | (a) "Take as follow-up contract" puts the offer into the service's draft, saved only through the normal preview; (b) no, the user enters the contract by hand | (a) | The offer already holds every field of the follow-up contract; it reuses CFG-11, the draft and the save path of IFC-16 and IFC-17, so there is no new write path | CFG-18, IFC-20 `contract` |
| F-56 | One calendar or one per service? | (a) One calendar for all services, on the hub; (b) one per service, on the service device; (c) both | (a) | Matches the one open-deadlines entity; one entity to show on a card or to use in a calendar trigger; the service name is in every event title. Per-service calendars would add an entity per service that most services rarely fill | IFC-21 |
| F-57 | Which deadlines appear in the calendar? | (a) Open deadlines only; (b) open and completed deadlines, completed ones marked "done" with their decision; (c) open, completed and skipped deadlines | (b) | A calendar is also looked back on: when a guarantee ended and what was decided. Skipped deadlines were never decided and mostly come from imported history, so they would crowd the past. Consequence: completed deadlines and their decisions become visible to every user who sees the calendar | IFC-22, SEC-10 |

### 9.2 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-75 | The current contract is continued with its stored periods, and beyond them with the last active period unchanged, marked as assumed (CAL-20) | "Continued at its current prices" must include an announced price change that is already stored, and must not count zero fixed costs after the last period, as CAL-13 does for the balance |
| D-76 | The comparison is computed on the server in one command, not in the browser (IFC-20) | It needs the meter's days and the exact arithmetic of CAL-01 to CAL-13; one implementation |
| D-77 | No entities, attributes or statistics with comparison results (as F-48) | A comparison is a one-off calculation with values typed in; entities would record amounts |
| D-78 | Offer components use the component model of DAT-09 and the gross entry of IFC-16, and IFC-20 returns the offer as a contract in the export format (DAT-17, IFC-20, CFG-18) | The offer converts into a follow-up contract without a second conversion, and gross entry behaves as in the flows |
| D-79 | A calendar event's summary is the DLN-02 title; its description holds the kind, dates, contract and decision, without amounts and `source_ref` (IFC-22) | The title is the text every consumer already shows; the calendar is visible to every user, so it shows no more than the open-deadlines entity |
| D-80 | Release 0.6.0 keeps interface version 1; the calendar's texts are not part of the interface (IFC-23) | A new entity is a compatible addition (IFC-05); the texts follow language and names |
| D-81 | The calendar shows only deadlines that exist by DLN-01 and DLN-04, no anticipated future cycles of a `fixed` renewal or future bill checks, and no completed deadline whose basis is gone (IFC-22) | Anticipated events would have no key state and would appear and vanish; a gone basis has no date (IFC-15) |

## 10 Facts and risks

### 10.1 Verified facts

- Code of release 0.5.0, read on 2026-12-14:
  - `next_possible_end`, `cancel_by_date`, `term_end` and `contract_last_day` compute the dates DLN-10 needs (`calculator.py`).
  - The CAL-13 projection prices future days with stored or last known unit prices, but assumes no fixed costs beyond the stored periods (`forecast.py`), hence D-75.
  - The per-day costs of CAL-11 are available for any range (`costs.py`, `range_costs`).
  - The hub sets up only the `sensor` platform, and the hub device carries the open-deadlines entity (`__init__.py`, `sensor.py`).
  - IFC-15 already reads completed and skipped deadline states per service and resolves the date of a completed key from its basis (`websocket.py`, `deadlines.py`).
- To be read in Core 2026.12.2 before building, not yet verified: the calendar entity's interface (the current event, the events of a range, all-day events with an exclusive end, `uid` and `description`); its state and the attributes it writes, and whether `_unrecorded_attributes` excludes them from the recorder; which users can read a calendar's events; whether hassfest requires `calendar` in `dependencies` (R-20).

### 10.2 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-18 | An offer comparison is read as advice, or misleads because prices after a guarantee are unknown, consumption changes (R-14) or the offer has conditions not modelled (one-off fees, deposits, online-only terms) | All inputs visible next to the result; marks for assumed prices, days beyond a guarantee and the basis; the fixed note of CFG-17; the switch dates name the existing deadlines they come from | Accepted |
| R-19 | Calendar texts reach users or the recorder history they did not reach before | Same content as the open-deadlines entity, less amounts and `source_ref`; event texts not recorded (IFC-21); completed deadlines shown only with F-57 | Accepted |
| R-20 | The calendar facts of 10.1 differ from Core 2026.12.2 | Read the Core source before building and record it in 18.1; contract tests in T-IFC-17 | Open |

## 11 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-14 | Draft after owner decision F-51; owner decisions F-52 to F-57 proposed; not yet checked against REF |
| 0.2 | 2026-12-14 | Owner decisions F-52 to F-57 taken as recommended; `calendar` integration on REF checked |
