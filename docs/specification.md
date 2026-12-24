# Household Contracts – Specification

| | |
|---|---|
| **Version** | 0.16 (document version, independent of the software version) |
| **Date** | 2026-12-24 |
| **Status** | Binding specification for releases 0.1 to 0.11.0. Releases 0.1 to 0.4.0 are built and installed; two REF checks of 0.4.0 are postponed (18.2). Release 0.5.0 is built and installed; its browser check on REF (T-CFG-07) is postponed (18.2). Release 0.6.0 is built and installed; its browser checks on REF are postponed (18.2). Release 0.7.0 is built and installed; its browser checks and the recording of a real bill on REF are postponed (18.2). Release 0.8.0 (restructuring) and release 0.9.0 (look and feel of the panel) are built and installed on REF together as `v0.9.0`; its browser check (T-CFG-17) found three layout points and a chart colour, fixed in `v0.9.1`, which is installed and checked on REF (18.2). Release 0.10.0 (usability) is built (2026-12-19) and installed on REF as `v0.10.0` (2026-12-20); its browser check on REF (T-CFG-25) found five defects, fixed in `v0.10.1`, installed the same day; its remaining points were checked the same day and found three more defects (F-104), fixed in `v0.10.2`, installed and checked the same day; T-CFG-25 is passed (18.2). Release 0.11.0 (interface for a task system) is built, released as `v0.11.0` and installed on REF (2026-12-24) (18.2). Version 0.15 merges the release 0.10.0 specification (owner decisions F-87 to F-102, developer decisions D-159 to D-172) and adds the decisions taken while building 0.10.0 (D-173 to D-183 and D-190 to D-209); the requirements it removes keep their headings as one-line stubs (chapter 14). Home Assistant facts are checked against Core 2026.12.2 and, for the panel, frontend 20261125.5 (18.1). |
| **Integration domain** | `household_contracts` |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0 [F-11]; for the panel, frontend 20261125.5 as pinned by Core 2026.12.2 |
| **Scope of use** | Private households; one household per Home Assistant installation |
| **Language** | Everything in the repository is English. The user interface is English with a German localization. |

**Contents:** 0 Conventions · 1 Foundations · **Part A – Releases 0.1 to 0.10.0:** 2 Architecture · 3 Data model · 4 Calculation · 5 Deadlines · 6 Interface · 7 Energy dashboard and statistics · 8 Configuration UI · 9 Storage · 10 Privacy and security · 11 Parameters · 12 Quality assurance · **Part B – Outlook:** 13 Later releases · 14 Removed identifiers · **Part C – Release and evidence:** 15 Required tests per release · 16 Test catalogue · 17 Decisions · 18 Status and risks · 19 Glossary · 20 References · 21 Change history

---

## 0 Conventions

| Kind | Format | Rule |
|---|---|---|
| Requirement | `ARE-NN` | Area code of the chapter: GRD 1, ARC 2, DAT 3, CAL 4, DLN 5, IFC 6, ENE 7, CFG 8, STO 9, SEC 10, QAS 12; REM 14 (what release 0.10.0 removed) |
| Test | `T-ARE-NN` | Code of the area mainly tested; numbers independent of requirement numbers |
| Parameter | `PAR-NN` + name | Initial values only in chapter 11 |
| Owner decision / developer decision / risk | `F-NN` / `D-NN` / `R-NN` | Chapter 17.1 / 17.2 / 18.3; marked [F-NN], [D-NN] in the text |

Identifiers are never reused; removed ones are listed in chapter 14. From version 0.15 a requirement, parameter or test removed by a release keeps its heading or row with a one-line stub naming the removal, for example "*Removed in 0.10.0* (REM-01) [F-87]", so that its ID stays where it stood; the requirements a removal changes name it in an "*Amended (0.10.0)*" note.

**Release names [F-43]:** From 2026-12-14 on, releases are named with three parts, MAJOR.MINOR.PATCH, equal to the version in `manifest.json` and the tag (for example 0.4.0), so that a fix release (for example 0.4.1) has its own name. Earlier names with two parts mean the release with patch 0, so 0.1 is 0.1.0; the marks of earlier releases stay as written, and marks of release 0.4.0 and later have three parts.

**Releases:** Requirements without a mark belong to release 0.1. Requirements added in release 0.2, 0.3, 0.4.0, 0.5.0, 0.6.0, 0.7.0, 0.8.0, 0.9.0 or 0.10.0 carry "(0.2)", "(0.3)", "(0.4.0)", "(0.5.0)", "(0.6.0)", "(0.7.0)", "(0.8.0)", "(0.9.0)" or "(0.10.0)" after their name; a requirement that release 0.10.0 replaced as a whole is marked "(replaced in 0.10.0)"; additions of a later release to an earlier requirement are marked with that release where they appear.

**Obligation:** Requirements are binding (MUST) unless marked *SHOULD*, *MAY* or *informative*. Every requirement of chapters 1 to 10 is named in at least one "Covers" cell of chapter 16; this is checked whenever the specification changes.

**Places of verification**

| Code | Place | Allowed |
|---|---|---|
| P | In-process pytest against the real state machine, recorder, registries and flow managers of the target version, without a running instance; Linux only (CI runner, or a throwaway `python:3.14` container locally) [F-10] | Everything, synthetic data only |
| CI | GitHub Actions workflow runs (QAS-01) | Workflow behaviour; no secrets [F-17] |
| REF | The reference installation, the owner's production Home Assistant | Observing through the UI and the public API, downloading diagnostics; installation, update and restart only with the owner's approval each time (QAS-05); no test data |

---

## 1 Foundations

### 1.1 Product goal

Household Contracts is a custom integration for Home Assistant, distributed through the Marketplace (HACS), that keeps the household's supply and service contracts – electricity, gas, water, district heating, internet, mobile, insurance and similar – with a dated price history. It exposes the price in force to the Energy dashboard, books the fixed costs into the long-term statistics, prices the consumption of the household's meters (from release 0.2), forecasts the balance of a billing period against the advance payments (from release 0.3), and reports the deadlines that need a decision: end of a price guarantee, last day to cancel, special cancellation after a price change, and the end of a contract without a follow-up. Deadlines are offered through a generic interface (entity, event, actions) for any task system or automation [F-08]. From release 0.4.0, a sidebar panel shows the contract data of all services and edits it in forms; from release 0.5.0 it also shows what the household spends on its contracts per calendar year, and from release 0.6.0 to 0.9.x it priced an offer typed in by the user against the current contract. From release 0.6.0 the deadlines also appear in a read-only calendar. From release 0.7.0 it gives the expected balance a range, raises a deadline when the whole range lies beyond a threshold, and records the key figures of a bill with their deviation from its own figures. Release 0.8.0 restructures the code without changing what the user sees, except corrected defects and new limits of entered values. Release 0.9.0 makes the panel simpler and usable on a phone without changing what it can do. Release 0.10.0 removes what the household does not use (the offer comparison, source references, the contract editor of the reconfigure menu, lead times per contract and the timeline) and orders the panel by the household's tasks: an overview with the monthly cost of each service, a service page that opens with the contract in force today and its open deadlines, and task forms that save at once. Own public repository, MIT licence, local data only [F-02].

### 1.2 Scope of releases 0.1 to 0.11.0

Release 0.1:

- Services (one per supply or subscription), each with a chain of successive contracts [F-16].
- Per contract: term, notice period, renewal, price guarantee, special-cancellation preset, dated price periods with net amounts, price notices.
- Per service: dated tax rates; for gas measured in m³, dated conversion values.
- Price entity for electricity, feed-in, gas and water services (Energy dashboard).
- Fixed costs per service as a rewritable long-term statistic [F-13].
- Deadlines with the open-deadlines entity, events, and actions to complete and reopen them.
- Config flow and subentries, history import and export, versioned storage, diagnostics, English and German texts.

Release 0.2 (costs from meters) adds:

- Binding a meter statistic to a service with unit prices (DAT-13).
- Consumption costs per hour from the meter's long-term statistics, priced with the unit price of the day, as a second rewritable statistic per service; for feed-in the revenue (ENE-07).
- The consumption cost statistic can serve as the Energy dashboard's cost statistic, so the dashboard shows costs that follow corrections and cover the history (ENE-09).
- The annual cost change of a price notice, from real consumption (CAL-10).
- Bonuses with an expected date and a deadline to check receipt (DAT-14, DLN-07).
- An action returning computed costs for a date range, to compare with a bill (IFC-10).

Release 0.3 (advance payments and forecast) adds:

- Advance payments per contract as a dated schedule (DAT-15), and billing periods per contract (DAT-16).
- The expected balance at the end of the current billing period: costs so far, plus the projected costs to its end, minus the advance payments of the period (CAL-12). The projection method is documented and was checked against REF (CAL-13, 18.1).
- A recommended advance payment (CAL-14).
- One entity per service with the expected balance (IFC-12), and an action with the full breakdown (IFC-13).
- A deadline to check the bill after a billing period ends (DLN-09).
- Feed-in works the same way with the signs reversed: the remuneration earned against the advances received.

Release 0.4.0 (management panel) adds a sidebar panel "Contracts" for administrators [F-38], so that the contract data no longer has to be entered one item at a time through the reconfigure menus or as import JSON:

- An overview of all services: the current contract, the next deadline, the price today and the expected balance (CFG-09).
- A service page with a timeline of the contract chain and its gaps, and tables of contracts, price periods, notices, bonuses, advance payments, tax periods and conversion periods (CFG-10).
- Forms for adding, editing and deleting each of these items, with a "follow-up contract" shortcut that pre-fills the contract after the selected one (CFG-11).
- A draft per service: findings shown while editing, and a preview of the deadline changes before one save (CFG-12) [F-39].
- Websocket commands that reuse the import path of IFC-06, so the panel validates exactly as flows and actions do (IFC-14 to IFC-18, ARC-09).

Release 0.5.0 (household cost overview) adds a tab "Costs" to the panel [F-44], so that the household sees what it spends on its contracts in a year, how that compares with the year before, and where the current year is heading:

- A cost overview per calendar year [F-45] for every service, per category group and for the household: fixed costs, consumption costs and bonuses; consumption and the average price per unit; a split per month; a comparison with the previous year (CAL-15, CAL-17).
- For the current year, the costs so far plus a projection to 31 December, marked as such [F-46] (CAL-16).
- Feed-in shown as income, and the household total net of it (CAL-18).
- Coverage marks wherever days lack a price, a meter reading or a contract, so incomplete figures are never shown as complete (CAL-15).
- A table, a monthly chart and a CSV download in the panel (CFG-14, CFG-15) [F-48, F-49], read through one websocket command (IFC-19).

Release 0.6.0 (offer comparison and deadline calendar) adds two of the four candidates of F-50 [F-51]; release 0.10.0 removes the offer comparison again (REM-01) [F-87]. When an offer from another supplier arrives, the household no longer has to work out by hand what it would cost with its own consumption, whether a bonus outweighs a higher unit price, and by when the current contract must be cancelled; and the deadlines can be seen by date:

- **Offer comparison** in the panel, for one service at a time:
  - the user types in an offer: supplier, price components, bonuses, minimum term, price guarantee, notice period and an optional start date (DAT-17);
  - the offer is priced with the household's real consumption of the last 365 days, laid on the calendar days from the offer start (CAL-19) [F-53], and compared with the current contract continued at its stored and current prices (CAL-20);
  - results: the difference per year, the difference over the offer's minimum term with its bonuses, the month in which the cumulative costs cross (break-even) and the end of a bonus advantage (CAL-21) [F-54];
  - the switch dates from the existing deadline calculation: the earliest end of the current contract, the last day to cancel it, a gap or overlap with the chosen start, an open special cancellation and the offer's own first cancellation day (DLN-10);
  - one websocket command computes the comparison and stores nothing (IFC-20) [F-52];
  - an offer can be taken over as the follow-up contract into the service's draft (CFG-18) [F-55].
- **Deadline calendar:** one read-only `calendar` entity with the integration's deadlines as all-day events on their `date`: open deadlines of every kind and, as history, completed ones (ARC-10, IFC-21, IFC-22) [F-56, F-57].

Release 0.7.0 (advance check and recorded bills) adds the two remaining candidates of F-50 [F-58]. Whether the expected balance is far enough off to change the advance payment no longer has to be judged from a single number, and the bill's figures no longer have to be compared by hand with `compute_costs` and `forecast_balance`:

- **Advance-payment warning with a balance range:**
  - a low and a high value around the expected balance, from the uncertainty of the projected consumption, so the range narrows as the period elapses (CAL-22) [F-61];
  - the drift of the period's consumption so far against the same days of the previous year, which widens the range after a structural change in the household (CAL-23, R-14);
  - a warning when the whole range lies beyond a threshold either way: a shortfall (back-payment expected) or a surplus (advances too high) (CAL-24) [F-60];
  - the warning as a deadline of the new kind `advance_check` for the task system, and as attributes of the entity "Expected balance"; the integration sends no notification (DLN-11) [F-59].
- **Recording the bill:**
  - the key figures of a bill per billing period of a contract: billed consumption, billed total, credits, advances credited, the resulting balance, the new advance with its first due date, optional billed dates and, until 0.10.0, a `source_ref` (DAT-18) [F-62];
  - entered in the panel, at the bill check or any time for a closed billing period, and saved through the draft (CFG-21) [F-63];
  - the deviation from the integration's own figures: meter consumption, costs (CAL-11), the costs at the billed consumption, the advances counted (CAL-12) and the balance, split into a consumption and a price effect (CAL-25, CAL-26; IFC-25);
  - a recorded bill settles its period: its bill check is no longer listed (DLN-09) [D-92];
  - "Take new advance" puts the bill's new advance into the draft as an advance payment entry, saved only through the normal preview (CFG-22) [F-64].

Release 0.8.0 (restructuring) changes no feature [F-68]. Releases 0.2 to 0.7.0 each added their feature to the module nearest at hand; the independent code review of release 0.7.0 (`docs/reviews/`) found the arithmetic sound and the privacy rules applied, but the code layered by convention only, the same rule implemented in up to four places, five modules on each side grown past 900 lines, three defects in the backend and six small ones in the panel. Release 0.8.0 unifies, structures and simplifies the code:

- The defects found by the review, each corrected with a test that fails before the fix, where their behaviour is specified (ARC-02, ARC-12, IFC-10, IFC-16, IFC-19, CFG-08, CFG-10, CFG-12, CFG-14, CFG-15, CFG-17, CFG-21).
- Limits of entered amounts and of imports and panel drafts (PAR-26, PAR-07), and no period end in diagnostics and logs (SEC-07) [F-70, F-72, F-73].
- A layered package structure (ARC-11), one write path for every change of the store content (ARC-12) and a panel structure (ARC-13), with every duplicated rule defined once; the service flow edits four of its collections with one generic editor.
- Comments, docstrings and types to common conventions (ARC-14, ARC-15) [F-74, F-76]; a DOM test environment for the panel's elements [F-75].
- Tests reorganised: shared fixtures and builders, no imports between test modules.

Release 0.9.0 (look and feel of the panel) changes no feature either [F-78]. The panel "Contracts" (CFG-08 to CFG-24) worked on a desktop, but its dialogs showed up to about 25 controls in one column, their buttons scrolled away, its tables were up to 720 px wide and its charts shrank to unreadable text on a phone. Release 0.9.0 makes the panel simple and usable on a phone, without changing what it can do; its input was the section "Layout and usability" of the frontend review of release 0.7.0 and the points left for it in chapter 13 of version 0.13:

- One dialog shell with a fixed header and footer, full screen on narrow screens (CFG-25) [F-79].
- A small set of own controls in the style of Home Assistant, with Home Assistant's theme variables and touch sizes (CFG-26) [F-86].
- Forms in collapsible groups with summaries, help behind an info button, compact price-component rows (CFG-27, CFG-28) [F-80, F-84].
- A short bill form with its comparison as one expandable line, and the offer view in the same shape (CFG-29) [F-81].
- Cards on narrow screens and one overflow menu per list entry everywhere (CFG-30) [F-82].
- A fixed draft bar for Save and Discard (CFG-31) [F-83].
- Asking before typed input in an open form is dropped (CFG-32) [F-85].
- Readable charts and visible explanations instead of tooltips, and one display of the expected balance (CFG-33; review U-39).
- The pages get a narrow context instead of `hass` (CFG-08; rest of review U-23), and the service page keeps only its state and wiring (D-132).

Release 0.10.0 (usability) follows the owner's feedback on release 0.9.1 [F-87 to F-102]. The integration was overloaded: it showed past deadlines, internal keys and source references, its overview left most of the page empty, and data entry followed the data model rather than the household's tasks. Release 0.10.0 removes, hides and reorders until each service answers three questions at a glance: what does it cost per month, what has to be done and by when, and is anything wrong. The few tasks of a year (a price-change letter, an annual bill, a new advance, a new contract) each take one form. Its input was the usability review of release 0.9.1 and an independent design review (`docs/reviews/`):

- Removals (chapter 14): the offer comparison (REM-01) [F-87, F-88]; the source references (REM-02) [F-88]; the contract editor of the reconfigure menu (REM-03) [F-89]; lead times per contract (REM-04) [F-94]; the timeline (REM-05) [F-100].
- Overview: a compact list with the monthly cost of each service (CAL-27, IFC-14), one "Next" entry and a total row (CFG-09) [F-91, F-98].
- Service page: ordered by tasks, with one "Current" block, open deadlines only, "History" and "Advanced" collapsed (CFG-10, CFG-35, CFG-36) [F-92, F-97].
- Task forms: "Price change", "Bill", "Change advance" and "New contract", each saving everything it needs at once (CFG-37) [F-95].
- Saving: direct saving, with the deadline effect shown inside the form (CFG-12) [F-90, F-96].
- Prices: shown and typed as on suppliers' letters (CFG-34) [F-101].
- Tax rates: a new service gets them when it is created (CFG-02) [F-93, F-99, F-102].
- Smaller points: a slimmer contract form (CFG-11), "du" and task words (CFG-40), grouped options (CFG-23), phone and accessibility details (CFG-38, CFG-39), store 1.6 without the removed keys (STO-09).

Release 0.11.0 completes the interface for a task system, so that it needs no knowledge of its own about the deadline kinds [F-105]:

- Each open deadline says which decisions it takes, with their labels and the default for the contract's last day (IFC-27).
- The open-deadlines entity names the services whose deadlines are missing, so a missing deadline is not mistaken for a settled one (IFC-28).
- Every user may undo a completion for seven days while nobody has changed what it set (IFC-29, STO-10).

### 1.3 Out of scope

- A second record of the household's documents: no copies of contracts, invoices or letters, no customer, contract, meter or market location numbers, no bank details. The owner's records stay authoritative [F-04].
- A price entity for heat and percentage or time-variable grid-fee reductions (§ 14a EnWG modules 2 and 3) [F-30]; see chapter 13.
- Actual payments, bank matching and reminders for missing payments: advance payments are a planned schedule, a recorded bill (0.7.0) has no paid status, and the owner's bank records stay authoritative [F-04, F-31].
- Tariff catalogues, network calls and comparison portals: the offer comparison of releases 0.6.0 to 0.9.x priced only an offer typed in by the user (DAT-17), and release 0.10.0 removed it (REM-01) [F-87]; dynamic, time-of-use or tiered prices; price forecasts beyond the price periods entered (the projection prices future days with the prices stored for them, and otherwise with the last known price, CAL-13; the monthly cost continues the last known period unchanged, CAL-27).
- Sending notifications [D-14]; a code dependency on any task integration [F-08]. The read-only deadline calendar of release 0.6.0 (IFC-21), excluded until 2026-12-14 [F-50], neither creates nor changes events and sends nothing. The advance warning of release 0.7.0 reaches the task system as a deadline, like every other reminder (DLN-11) [F-59].
- Legal advice: presets only fill defaults, every computed input is editable.
- Changing the Energy dashboard's own cost calculation (R-01); release 0.2 offers a cost statistic to choose instead (ENE-09).
- Several households or currencies per installation; a separate development instance [F-10]; own backup and restore (data is in the configuration directory and in Home Assistant backups).
- In the panel (0.4.0): creating, renaming and deleting services, binding the meter and the hub options, which stay on Home Assistant's integration page, to which the panel links [F-40]; completing or reopening deadlines, which stays with the task system and the actions of IFC-04 and IFC-08 [F-42]; charts of consumption, and charts of costs other than the monthly chart of the cost overview (CFG-15, 0.5.0), because the Energy dashboard and the statistics cover them; document uploads. The reconfigure menus are not removed; they stay unchanged as the fallback [F-41]. *Amended (0.10.0):* the contract editor of the reconfigure menu is removed and contracts are edited in the panel only; the fallback is `export_history` and `import_history` (REM-03) [F-89].
- In the cost overview (0.5.0): costs outside the contracts entered (no manual expense entries), budgets and targets; new entities or statistics for its figures [F-48], so the Energy dashboard and the statistics of releases 0.1 and 0.2 stay as they are; views by billing period, which the bill check (DLN-09) and `forecast_balance` (IFC-13) already cover.
- In the offer comparison (0.6.0; removed in 0.10.0, REM-01): storing offers [F-52]; several offers side by side; one-off fees, deposits, hardware and tiered, time-of-use or dynamic offer prices; offers for water (cannot be switched, DAT-03) and for feed-in; entities, attributes or statistics with comparison results [D-77]; recommendations or advice; sending cancellations, cancellation letters and switching services (`docs/comparison.md`).
- In the deadline calendar (0.6.0): creating, editing or completing deadlines (completing stays with IFC-04 [F-42]); events for `remind_on`; future cycles that are not deadlines yet [D-81]; an iCal export or subscription URL; one calendar per service [F-56].
- In the advance warning (0.7.0): a threshold per service or contract [F-60]; a problem or binary entity [F-59]; a range for the cost overview (CAL-16) or the offer comparison (CAL-19); recalibrating the projection or the meter from billed figures (a scaling factor for R-12, replacing meter readings): the projection method of CAL-13 stays as backtested.
- In recorded bills (0.7.0): copies of bills, uploads, OCR or extraction, and customer, contract or meter numbers from a bill [F-04, SEC-01]; a paid status, and carrying a bill's balance into the next period [F-31, F-64]; bills split by price periods or cost lines, several bills per period, and interim bills as separate records (D-44 holds: an interim bill is entered by editing the billing period); recording bills for contracts without billing data (a bill kept after its billing data was removed is listed as unmatched, DAT-18); a warning or deadline from the deviation of a bill; entering bills in the reconfigure menus or through `complete_deadline` [F-63]; entities, attributes or statistics with bill figures (as F-48, D-77).
- In the restructuring (0.8.0): any change of behaviour beyond the corrected defects, the limits and the masked period ends. The store format (stays 1.5), the export and import format, the actions and their responses, the events, the entities and their attributes, the websocket commands and their responses, the translation keys and the texts stay as they are, apart from the panel's error texts (CFG-08), the repair issue `service_not_evaluated` (IFC-07) and the description of `complete_deadline` (IFC-04). The look and feel of the panel (the dialog shell, grouped forms, cards on narrow screens, a sticky draft bar, responsive charts, and asking before dropping typed input in an open form) belongs to release 0.9.0 (CFG-25 to CFG-33); release 0.8.0 only prepares it with shared form controls and one place for dialogs and styles. New features.
- In the look and feel (0.9.0): the flows of Home Assistant (CFG-01 to CFG-07), whose look is Home Assistant's; Home Assistant's internal frontend elements, as F-37 holds [F-86]; new data, calculations, commands or texts beyond the labels, summaries, states and confirmations the new layout needs: the websocket commands, the backend and the store are unchanged, and release 0.9.0 changes the panel only, plus new translation keys; a step-by-step wizard for forms or for the bill [F-80, F-81].
- In the usability release (0.10.0): new calculations beyond the monthly cost (CAL-27); a "done" button for deadlines, as completing stays with the task system [F-97]; gas conversion values in the bill form, which stay under "Advanced" [D-169]; changes to the deadline interface (IFC-01 to IFC-13, interface version 1) [D-164], except that the attribute `source_ref` is no longer present and the contract override of DLN-05 is gone; changes to the Costs tab beyond its texts and the marking of projected values (CFG-38); the price entities and the Energy dashboard statistics (ENE-01 to ENE-10), which stay in €/kWh.

### 1.4 Principles

- **GRD-01 Works with Home Assistant:** Prices reach the Energy dashboard as price entities; Home Assistant keeps calculating consumption costs [F-07]. The integration adds price periods, fixed costs and deadlines; from release 0.2 also a consumption cost statistic, which the user may choose in the Energy dashboard instead (ENE-09).
- **GRD-02 One source of truth per fact:** The integration stores only the numbers and dates it calculates with, never a copy [F-04]. *Amended (0.10.0):* the optional reference to the source document that each item carried until 0.10.0 is removed (REM-02) [F-88]; the owner's records stay the only place of the documents.
- **GRD-03 Exact and explainable:** Amounts are computed exactly and rounded only for output (CAL-01); every computed date follows from stored inputs and a rule in chapter 4 or 5.
- **GRD-04 Stable interfaces:** Unique IDs, statistic IDs and deadline keys never depend on names or the UI language (ARC-05, DLN-03).
- **GRD-05 No silent changes:** Contract data changes only through the user's flows and actions; deadline state and statistics follow the stored data deterministically.

---

# Part A – Releases 0.1 to 0.11.0

## 2 Architecture

```mermaid
flowchart LR
  U[Config and subentry flows] --> W[One write path, 0.8.0]
  A[Actions] --> W
  P[Contracts panel, 0.4.0] -->|websocket: validate, save through the import path| W
  W --> S[(.storage/household_contracts)]
  S -->|websocket: overview, service, subscribe| P
  C -->|websocket: costs, 0.5.0; compare_bill, 0.7.0; monthly cost in the overview, 0.10.0| P
  S --> C[Calculator: prices, fixed costs, consumption costs, forecast, deadlines, bills, monthly cost]
  M[Recorder: meter statistics, 0.2] --> C
  C --> E[Entities]
  C --> T[Recorder: fixed-cost and consumption cost statistics]
  C -->|compute_costs and forecast_balance responses| A
  C --> V[Event household_contracts_deadline]
  E --> ED[Energy dashboard]
  E --> TS[Task system, automations]
  E -->|deadline calendar, 0.6.0| CV[Calendar view and cards]
  V --> TS
  TS -->|complete_deadline| A
```

From release 0.8.0 the integration package is divided into layers (ARC-11); an arrow means "may import from" (as of release 0.10.0):

```mermaid
flowchart TB
  PL[Platforms at the package root: __init__, config_flow, sensor, calendar, diagnostics, panel, const] --> FL[flows/: service subentry flow: create with tax step, rename, meter]
  PL --> AP
  FL --> AP[api/: write path, queries, gross entry, actions, websocket commands]
  AP --> IN[infra/: store, recorder reads and writers, runtime]
  FL --> IN
  IN --> CO[core/: model, dates, money, pricing, categories, deadlines, billing, balance, forecast, projection, costs, bills, history]
  AP --> CO
  FL --> CO
  PL -.-> HA[Home Assistant, never imported by core/]
  FL -.-> HA
  AP -.-> HA
  IN -.-> HA
```

**ARC-01 Configuration model [F-12, F-16]:** One config entry, the hub ("Household"), per installation (`single_config_entry`); it owns the store, the calculator, the open-deadlines entity (from 0.6.0 also the deadline calendar, ARC-10) and the actions. Each service ("Electricity", "Car insurance") is a config subentry of type `service` with its own device and holds the chain of its contracts; a supplier switch adds a contract and changes no entity.

**ARC-02 Runtime and recomputation [D-23]:** A runtime object in `entry.runtime_data` holds the model, the calculator, the daily tick and the entities; it lives from setup to unload of the hub. A store change made by a flow or an action triggers recomputation of deadlines, entities and statistics directly. Adding, changing or removing a subentry reloads the hub entry (`async_schedule_reload`). A service's `category` cannot be changed after creation.

- *Addition (0.8.0):* the recomputation evaluates each service on its own. When a service's stored data cannot be read or cannot be evaluated (for example a value a newer release wrote), that service is skipped for this recomputation: it is left out of the runtime's models, so its entities show unavailable, its fired records are kept (no `removed` events, and its deadlines return without a gap once it can be evaluated again), its error class is logged and the repair issue `service_not_evaluated` is raised (IFC-07) [D-102, D-103]. The other services are recomputed and setup does not fail. The same holds for each service in both statistic writers: a recorder error for one service does not stop the others (ENE-02, ENE-07). The per-service failure messages keep their wording (D-121).
- *Addition (0.8.0):* the recomputation computes on a copy of the models without the write lock and writes back, under the lock, only the deadline and advance-check states it changed into the current record, never a whole record (ARC-12).

**ARC-03 Event loop only:** All computation runs in the event loop and is small, except computations over a meter's history (0.2: the setup catch-up of ENE-08 and IFC-10; 0.3: the forecast of CAL-12 to CAL-14 for IFC-12 and IFC-13; 0.5.0: the cost overview of IFC-19; 0.6.0 to 0.9.x: the offer comparison of IFC-20; 0.7.0: the bill comparison of IFC-25; 0.10.0: the monthly cost of CAL-27 for IFC-14), which run in the executor [D-39, D-43, D-45]. Statistic writes are queued through the recorder's import functions; recorder reads run in the recorder's executor. No threads of its own. *Addition (0.8.0):* the fixed-cost series of a service is computed in the executor, so that the recomputation's time on the event loop does not grow with the years of contract history; the hourly meter rows of the balances are cached per day, as the annual consumption already is (D-42) [D-110]. Executor jobs receive copies of the models they read, not the shared objects (ARC-12). *Addition (0.10.0):* the monthly cost of every service (CAL-27) is computed in the executor in each recomputation, on a copy of the service, and cached until the next one; the meter's basis for it is read once a day (IFC-14).

**ARC-04 Package and distribution [D-15]**

- No external Python dependencies; schemas use `probatio` (18.1). The panel's build-time dependencies are in `frontend-src/` (ARC-08, 0.4.0).
- `manifest.json`: `domain`, `name` "Household Contracts", `config_flow: true`, `integration_type: "hub"`, `single_config_entry: true`, `iot_class: "calculated"`, `dependencies: ["recorder"]` (from 0.4.0 `["frontend", "http", "panel_custom", "recorder"]`, ARC-07), `categories: ["energy.energy_prices", "finance"]`, `codeowners`, `documentation`, `issue_tracker`, `version` equal to the release tag (SemVer, tag `v<version>`).
- Brand assets `brand/icon.png` (256 × 256) and `brand/icon@2x.png` (512 × 512).
- Texts in `translations/en.json` and `translations/de.json` with equal key sets; no `strings.json` (18.1).
- `hacs.json` with `name` and `homeassistant: "2026.12.0"` [F-11]. The repository has a description, topics, issues enabled and the licence, as the Marketplace validation requires. Installation as a custom repository in the Marketplace.

**ARC-05 Stable identifiers [D-16]:** Services, contracts, price periods, notices, bonuses (0.2), advance payment entries (0.3) and bills (0.7.0) get a UUID once. Entity unique IDs are `<service_uuid>_<entity_key>` (hub entities: `<entry_id>_<entity_key>`). Each contract gets a `contract_key` `<category>_<n>` with a running number per category and installation, assigned at creation, never changed and never reused, also after a deletion (STO-01). A notice's short ID is the first 8 hex digits of its UUID, extended by further digits on a collision within the contract; a bonus's short ID follows the same rule (0.2). Keys and short IDs are identifiers, not labels (SEC-03).

**ARC-06 Dates and time:** Contract data uses calendar dates in the Home Assistant time zone. "Today" is the local date. A dated change takes effect at local midnight at the start of its date. The daily tick runs at 00:00:00 local time; the hourly job of the consumption cost statistic at minute 15 (ENE-08, 0.2).

**ARC-07 Panel registration (0.4.0):**

- The integration serves the directory `custom_components/household_contracts/frontend/` at `/household_contracts_static/`, without cache headers [D-62]. It is registered once per Home Assistant run, guarded by the flag `household_contracts_static_registered` in `hass.data`, because a static route cannot be removed and registering it twice fails or duplicates it (18.1).
- At the end of the hub's setup, so that a failed setup leaves no panel, it registers the panel through `panel_custom.async_register_panel`, unless a panel with that URL path exists already, with:
  - URL path `household-contracts`;
  - element `household-contracts-panel`;
  - `module_url` `/household_contracts_static/panel.js?v=<manifest version>` (cache busting across versions);
  - sidebar title "Contracts", the same for every user and language [D-61];
  - icon `mdi:file-document-multiple-outline`;
  - `require_admin` true [F-38];
  - `config_panel_domain` = the domain, which adds an "Open" button on the integration page.
- Unloading the hub removes the panel (`frontend.async_remove_panel`, without a warning when absent).
- `manifest.json` `dependencies` become `frontend`, `http`, `panel_custom` and `recorder` (ARC-04; hassfest requires `http` for `StaticPathConfig`, 18.1).

**ARC-08 Frontend build (0.4.0) [F-37]:**

- The panel is a set of web components in TypeScript with Lit 3, bundled by esbuild into one minified ES module `frontend/panel.js` with a banner pointing to `frontend/panel.js.LICENSE.txt`, which holds the licence texts of the bundled packages. The build is deterministic and has no source map. The bundle is committed, so installation through the marketplace needs no build.
- Sources and their unit tests live in `frontend-src/`, outside the integration package. `package.json` pins the tool versions exactly and `package-lock.json` locks them. `npm test` type-checks the sources and runs the unit tests with Node's own test runner [D-64]; `npm run build` writes the bundle. From 0.8.0 the elements are also tested as elements in `happy-dom`, a pinned development dependency that does not enter the bundle (ARC-15) [F-75].
- Element names: `household-contracts-panel` (ARC-07) and the internal `household-contracts-overview`, `-service`, `-item-form`, `-timeline`, `-dialog`, from 0.5.0 `-costs` (CFG-14), from 0.6.0 `-offer` (CFG-17) and from 0.7.0 `-bill-form` and `-bill-comparison` (CFG-21), and from 0.9.0 `-menu` (the overflow menu, CFG-26) and `-date-dialog` (the date questions of the service page, CFG-32) [D-145]. *Amended (0.10.0):* `-offer` and `-timeline` are removed (REM-01, REM-05); the task forms add `-price-change`, `-new-contract` and `-advance-task` (CFG-37). Every definition is guarded, so a second load of the module does not fail. From 0.8.0 each source file defines at most one element (ARC-13); the names stay unchanged [D-133].
- The panel uses none of Home Assistant's internal frontend elements (`ha-form`, `ha-data-table` and similar). They are loaded lazily and can only be reached through private names, which changed in frontend 20261125.5 (18.1). It brings its own small form, table, dialog and, until 0.10.0, timeline elements, styled only with the theme's CSS variables. From 0.8.0 the confirm dialogs share one helper (`confirmDialog`) and the styles come from shared style sheets, both in `ui/` (ARC-13); fixed inline styles became classes, and only the timeline's data-driven positions stay inline [D-135]. From 0.9.0 every dialog uses one shell (CFG-25), and the panel's own controls (field, segmented toggle, collapsible group, icon button, overflow menu) take their look from Home Assistant's theme variables, each with a fallback (CFG-26) [F-86].
- No new Python dependency. Lit is a build-time dependency of the frontend only and is justified here (AGENTS.md, R-15).

**ARC-09 Data path (0.4.0):** The panel holds no data of its own. It reads a service through IFC-15, edits a draft in the browser and sends the whole draft to IFC-16 for validation and to IFC-17 for saving. IFC-17 applies the draft through the same code as `import_history` without `dry_run` (IFC-06): one validation (DAT-12), one atomic replacement, one store write, recomputation (ARC-02) and the deadline events (IFC-02). A change made by the panel therefore has exactly the effects of the same change made by import. The Costs tab (0.5.0) only reads, through IFC-19, and changes nothing. The offer comparison (0.6.0) computes through IFC-20 and stores nothing; an offer taken as follow-up contract enters the draft and is saved only through IFC-17 (CFG-18). A bill (0.7.0) is an item of the draft like any other; its comparison computes through IFC-25 and stores nothing, and a new advance taken from it enters the draft (CFG-22). The service page reads today's balance with its range through IFC-14, because IFC-15 carries no balance (CFG-20). *Addition (0.8.0):* the import path, the panel's save, the flows and the actions all write through the one write path of ARC-12, so "exactly the effects of the same change made by import" now holds for flows and actions as well [F-69]. *Amended (0.10.0):* there is no draft any more. Each form of the panel builds one candidate of the whole service from the data read last and its own entries, validates it through IFC-16 and saves it with one IFC-17 call (CFG-12) [F-90, F-96]; the offer comparison is removed (REM-01). The overview reads the monthly cost of each service through IFC-14 (CAL-27).

**ARC-10 Calendar platform (0.6.0):** The hub sets up the `calendar` platform next to `sensor`. The calendar entity follows the recomputations of the runtime (ARC-02) like the other entities and is removed with the hub; while the hub is unloaded its state is `unavailable` and its registry entry is kept (18.1). `manifest.json` `dependencies` stay unchanged: hassfest allows every platform domain without a dependency (18.1).

**ARC-11 Layers (0.8.0) [F-68]:** The integration package is divided into layers. A module imports only from its own layer and the layers below it.

| Layer | Folder | Holds | May import |
|---|---|---|---|
| Core | `core/` | The model with parsing and validation, dates, money and pricing, categories, deadlines, billing, balance, forecast, the cost projection (0.10.0), costs, bills, overview groups, history (offers until 0.10.0); all constants and error codes of the domain | The standard library only; no `homeassistant`, no `voluptuous` |
| Infrastructure | `infra/` | The store, recorder reads and statistic writes, the runtime with its lock, timers, events, issues and caches | Core, Home Assistant |
| Application | `api/` | The write path (ARC-12), the read-only queries that read a meter and compute in the executor (one rule for choosing the meter, one set of calculation errors, one mapping to error codes), gross entry, the action and websocket handlers | Core, infrastructure, Home Assistant |
| Flows | `flows/` | The service subentry flow, its forms and selectors; from 0.10.0 only the creation with the tax step, rename and meter, without the collection editor (REM-03) | Core, infrastructure, application, Home Assistant |
| Platforms | package root | `__init__.py`, `config_flow.py`, `sensor.py`, `calendar.py`, `diagnostics.py`, `panel.py`, `const.py` (names Home Assistant sees: domain, option keys, entity keys, action and event names), as Home Assistant requires | All layers |

- Every value, key and error code is defined once: the constants in `core/constants.py`, every error code and exception class in `core/errors.py` (`DOMAIN_CODES` lists the codes of the domain); the option keys and defaults in `const.py`, the lead-day keys among them, derive from the one table of deadline kinds.
- What a category allows (unit prices, price entity, meter unit class, unit, income, overview group; until 0.10.0 also offer) is one policy per category in `core/categories.py`; an unknown category allows nothing [D-109].
- The pricing rules (gross of a taxed amount, unit price on a day, tax rate on a day, day costs of a period, consumption basis of a projection) are one implementation each in `core/money.py` and `core/pricing.py`, shared by costs, statistics, forecast, offer and bill comparison. "Continue the last price" stays separate in forecast and offer, whose horizons differ on purpose (D-75) [D-106]. *Amended (0.10.0):* with the offer removed, its consumption profile and "continued" pricing serve the monthly cost in `core/projection.py` (CAL-27) [D-159].
- The deadline records (`diff_deadlines`, the key and identifying records, the update fields) are defined once in `core/deadlines/records.py`; local midnight and the first hour of a day once in `infra/recorder/time.py`. The model's field readers are public, and no module imports a private name of another [D-108]. The pure parts of the consumption pricing take the local date as a function, so that `core/` stays free of Home Assistant [D-107].
- A test fails when a module under `core/` imports Home Assistant (T-ARC-07).
- Module and file names say what the module does. The review's target structure was the starting point; deviations are developer decisions [D-114, D-115, D-117, D-118]. The layout as built with release 0.10.0, which removed `core/offer/` (REM-01) and `flows/collections.py` (REM-03) and added `core/projection.py` (CAL-27):

```
__init__.py  calendar.py  config_flow.py  const.py  diagnostics.py  panel.py  sensor.py
api/        gross_entry.py  queries.py  services.py  websocket.py  writes.py
core/       balance.py  billing.py  bills.py  categories.py  constants.py  consumption.py
            costs.py  dates.py  errors.py  forecast.py  history.py  money.py
            overview.py  pricing.py  projection.py  terms.py
core/deadlines/  actions.py  advance_check.py  calendar_events.py  evaluation.py
                 keys.py  records.py
core/model/      entities.py  gaps.py  keys.py  parsing.py  validation.py
flows/      forms.py  service_flow.py
infra/      store.py
infra/recorder/  consumption_costs.py  fixed_costs.py  meter.py  time.py
infra/runtime/   cache.py  events.py  issues.py  runtime.py  settings.py
```

- The two statistic writers are classes under `infra/recorder/` owned by the runtime, with their state per runtime [D-111, D-112]. The runtime keeps the balances, the annual consumption and the timers; settings, events, issues and cache are modules of their own [D-114]. `async_meter_changed` is a module function of the runtime module, because the meter flow also runs while the hub is not loaded; the flow does not clear a statistic itself [D-113].
- *Removed in 0.10.0* (REM-03) [F-89]: the generic collection editor of the service flow (`flows/collections.py`) and the steps for contracts, price periods and notices [D-118].
- Tests: shared fixtures in `tests/conftest.py`, builders in `tests/builders/`, imports only from the defining modules; no test module imports another, which a test checks. No re-export of a moved function is left, in the package or in the panel.

**ARC-12 One write path (0.8.0) [F-69]:** Every change of the store content goes through one function of the application layer, `api.writes.async_write_service`. It holds the runtime's write lock while it reads the current record, applies the change to a fresh model of that record, validates the service as a whole (DAT-12), writes the record and saves the store; then it recomputes. Flows, the panel (IFC-17), `import_history` and the actions use it; none of them changes the runtime's data or models directly. Flows update the record the way import does. The deadline actions (IFC-04, IFC-08) change a copy of the contract and keep it only if the service stays valid. The recomputation (ARC-02) computes without the lock and writes only the deadline and advance-check states it changed, under the lock, into the current record; it never writes a whole record back, and its write-back normalises the record [D-105]. A change made while a recomputation is running is therefore never lost (T-ARC-08). Executor jobs receive copies of the models they read, not the shared objects. The ownership and concurrency rules (who may change the store content and the models, under which lock, and what the executor receives) are written once, in the docstring of the runtime class `HouseholdRuntime`. An unchanged result stores nothing and does not recompute [D-105].

**ARC-13 Panel structure (0.8.0) [F-68]:** The panel's sources in `frontend-src/src/` are divided into folders, one element per file; element names stay as in ARC-08 [D-133]. The bundle stays one module, `frontend/panel.js`. Logic that decides something (form building, parsing, the gross and net switch, the comparison status lines, routing and the leave guard; from 0.9.0 also the group summaries, the balance format and the narrow context; from 0.10.0 the candidates of the task forms, the price units and the "Next" entry) is a pure function or part of the draft controller (from 0.10.0 the service controller) and has a unit test; the elements render.

| Folder | Holds |
|---|---|
| `src/` | `panel.ts` (the panel element: routing, tabs, texts, leave guard wiring; from 0.9.0 the narrow context of its pages, CFG-08) and `leave-guard.ts` beside it, its only user [D-134] |
| `core/` | Commands (`api.ts`; from 0.9.0 with the narrow context `Ws` made by `pageWs()` [D-154]), response readers (`read.ts`, one number rule [D-124]), wire types, domain values and limits (`domain.ts`), dates, decimals, formatting, translation (`i18n.ts`), the balance reader and, from 0.9.0, the one balance format (`balance.ts` [D-153]); from 0.10.0 the conversion of kWh prices to ct (`price-units.ts`, CFG-34) |
| `draft/` | Draft operations, contract rules, findings by path, the revision tracker, `latest-request.ts` (the PAR-15 debounce and "latest answer wins" for validation and the live comparisons, CFG-12, CFG-17, CFG-21) and the draft controller (load, change subscription, draft, candidate, validation, preview, save, stale). *Amended (0.10.0):* the draft controller becomes the service controller of CFG-12 (`service-controller.ts`: load, subscribe, validate and save one change, stale), with `anchor.ts`, which finds an open form's entry again after a reload [D-190] |
| `forms/` | The item form, field specifications (from 0.9.0 with their group, CFG-27), the group summaries (`group-summary.ts`, 0.9.0), shared parsers (`parse.ts` [D-125]), shared field controls (`controls.ts` [D-126]; from 0.9.0 also the info button, the segmented toggle and the collapsible group, CFG-26, CFG-28) and the price-component entry and editor used by the item form and, until 0.10.0, the offer [D-130] |
| `ui/` | The dialog module with `confirmDialog` (from 0.9.0 the dialog shell with `discardFormDialog`, CFG-25), chart helpers and the shared style sheets `styles/{base,form,table,chart,layout}` [D-135]; from 0.9.0 the overflow menu (`menu.ts`), the icons (`icons.ts`), the narrow-viewport controller with PAR-27 and PAR-28 (`viewport.ts`) and the chart-width controller (`chart-width.ts`, CFG-33) |
| `features/` | `overview/`; `service/` (the service page, its section render modules, the save preview and the timeline; from 0.9.0 the list renderer for tables and cards `list-view.ts` (CFG-30), the dialog switch `service-dialogs.ts`, the date questions `date-dialog.ts` and the page's styles `service-styles.ts`) [D-132]; `billing/` (rules, section, bill form, bill comparison, bill dialogs and actions); `offer/` (logic, view and the saving chart; taking an offer stays page wiring [D-131]); `costs/` (logic, view, chart and the CSV). *Amended (0.10.0):* `offer/`, the save preview, the timeline and the contract section are removed (REM-01, REM-05, CFG-12); `overview/` gains its logic (`overview.ts`, CFG-09); `service/` gains the "Current" block, the "Next" list, the entry lists, the price lines, the form status, "History" and "Advanced" (CFG-35, CFG-36) and `tasks/`, one module per task form with the pure candidate builders in `builders.ts` (CFG-37) |

The tests mirror these folders under `frontend-src/test/`, with shared helpers (a DOM, a fake `hass`, the source scans; from 0.9.0 a viewport and a menu helper and a translator) and fixtures; `frontend-src/README.md` lists the layout.

The layout as built with release 0.10.0, below `frontend-src/src/`; against release 0.9.0 it lost `draft-controller.ts`, `contract-section.ts`, `save-preview.ts`, `timeline.ts`, `timeline-view.ts` and `features/offer/`:

```
panel.ts  leave-guard.ts
core/      api.ts  balance.ts  dates.ts  decimal.ts  define.ts  domain.ts  format.ts
           i18n.ts  price-units.ts  read.ts  types.ts
draft/     anchor.ts  contract-rules.ts  draft.ts  findings.ts  latest-request.ts
           revision.ts  service-controller.ts
forms/     component-entry.ts  components-editor.ts  controls.ts  field-specs.ts
           group-summary.ts  item-form.ts  parse.ts
ui/        chart-width.ts  chart.ts  dialog.ts  icons.ts  menu.ts  viewport.ts
ui/styles/ base.ts  chart.ts  form.ts  layout.ts  table.ts
features/billing/  bill-comparison.ts  bill-dialogs.ts  bill-form.ts
                   billing-section.ts  billing.ts
features/costs/    costs-chart.ts  costs-csv.ts  costs-view.ts  costs.ts
features/overview/ overview-view.ts  overview.ts
features/service/  current-block.ts  date-dialog.ts  entry-lists.ts  form-status.ts
                   list-view.ts  next-list.ts  price-lines.ts  section-context.ts
                   service-dialogs.ts  service-page.ts  service-sections.ts
                   service-styles.ts
features/service/tasks/  advance-form.ts  amount-rows.ts  builders.ts
                         new-contract-form.ts  price-change-form.ts  task-form.ts
```

**ARC-14 Comments and docstrings (0.8.0) [F-76]:** Python and TypeScript follow the same rules.

- Each module starts with one or two sentences on what it is responsible for and, where a neighbour is easily confused with it, what it is not (`billing` periods, `bills` comparison, `balance` expected balance).
- A docstring states the contract: what the function returns, what it expects, what it raises, the edge cases. It does not retell the body.
- A comment explains why, where the code alone does not: recorder behaviour, ordering and locking, rounding, a rule of Home Assistant that forces a pattern, a trade-off. Obvious statements are not commented; commented-out code is removed.
- Requirement and decision IDs stay for tracing, gathered at the end of a docstring (`Spec: CAL-12, D-43.`), not in place of an explanation and not repeated on every line. IDs that stood alone in parentheses were moved there; IDs inside prose and line comments may stay [D-123]. Panel module headers end with `Spec: <IDs>.`; older function docs of the panel keep inline references where the ID names the rule they implement [D-136].
- The ownership and concurrency rules are written down once where they are enforced (ARC-12).

**ARC-15 Types and tools (0.8.0) [F-74, F-75]:**

- `mypy` checks the Python package in the local check and in CI: strict for `core/`, elsewhere the defaults plus `check_untyped_defs`, `warn_redundant_casts` and `warn_unused_ignores`; pinned and configured in `pyproject.toml` [D-120]. It is a development dependency of the test environment only; the integration still has no Python dependency (ARC-04). `Any` is used only where a value really is untyped (Home Assistant's service data before validation).
- The panel's tests run with Node's test runner as before (D-64) and, for elements, with `happy-dom` as a development dependency pinned like the other tools (ARC-08). The bundle does not change because of it. Answer types of the commands are closed; only draft entries and the service data, which must round-trip unknown keys, stay open.
- The source scans of the panel's tests (text keys, no browser storage, no console output) read `src/` recursively and select files by their content.

## 3 Data model

```mermaid
erDiagram
  SERVICE ||--o{ TAX_PERIOD : has
  SERVICE ||--o{ CONVERSION_PERIOD : "gas in m3"
  SERVICE ||--o{ CONTRACT : chain
  CONTRACT ||--o{ PRICE_PERIOD : has
  PRICE_PERIOD ||--|{ COMPONENT : has
  CONTRACT ||--o{ PRICE_NOTICE : has
  CONTRACT ||--o{ BONUS : "has (0.2)"
  CONTRACT ||--o{ ADVANCE : "has (0.3)"
  CONTRACT ||--o{ BILL : "has (0.7.0)"
  CONTRACT ||--o{ DEADLINE_STATE : has
```

The subentry holds only the service master data (DAT-02); everything else is in the store (chapter 9) [D-18].

*Amended (0.10.0):* no item carries a source reference and no contract carries lead days any more; the fields were removed from DAT-04 to DAT-18 (REM-02, REM-04) [F-88, F-94]. The store migration of STO-09 deletes stored values, and an import, a validation or a save that carries them drops them (IFC-06) [D-165].

**DAT-01 Household:** Currency (ISO 4217, from `hass.config.currency` at setup, stored) and default lead days per deadline kind (PAR-01 to PAR-04, PAR-11 from 0.2, PAR-13 from 0.3, hub options); from 0.3 the days to a bill check for categories without unit prices (PAR-14, hub option).

**DAT-02 Service (subentry data):** `service_id` (UUID, also the subentry `unique_id`), `name` (≤ PAR-09, the subentry title), `category` (DAT-03, immutable), for gas `gas_unit` (`kWh` or `m³`: what the gas meter counts), and from 0.2 an optional `meter` (DAT-13).

**DAT-03 Categories**

| Category | Unit prices | Price entity unit | Special-cancellation preset | Tax pre-fill (country DE) | Energy dashboard |
|---|---|---|---|---|---|
| `electricity` | yes | `<currency>/kWh` | `energy_de` | 19 % | Grid import price |
| `electricity_feed_in` | yes | `<currency>/kWh` | `none` | 0 % | Grid export price |
| `gas` | yes | `<currency>/<gas_unit>` | `energy_de` | 19 % | Gas price |
| `heat` | yes (stored; no meter binding) | none [F-30] | `none` | 19 % | – |
| `water` | yes | `<currency>/m³` | `none` | 7 % | Water price |
| `internet`, `mobile` | no | – | `telecom_de` | 19 % | – |
| `insurance` | no | – | `window`, 1 month | 0 % (amounts gross) | – |
| `other` | no | – | `none` | 0 % | – |

Water cannot be switched; a fee change by statute is a new price period without a notice. The tax pre-fill applies only when the Home Assistant country is `DE` and is always editable.

**DAT-04 Tax period (per service):** `valid_from` (unique per service, identifies the period), `rate` (percent, Decimal, 0 to 100). The rate on a day is the one with the latest `valid_from` on or before it. A tax change is not a price change: no price period, no notice, no special cancellation (§ 41 Abs. 6 EnWG) [D-03].

**DAT-05 Conversion period (gas in m³):** `valid_from` (as in DAT-04), `calorific_value` (kWh/m³), `z_number`. Factor = calorific value × z-number, not rounded [D-04].

**DAT-06 Contract**

| Field | Rule |
|---|---|
| `contract_id`, `contract_key` | ARC-05 |
| `supplier`, `tariff` | Labels ≤ PAR-09; `tariff` optional |
| `start` | First day of supply or service |
| `end` | Last day, optional; set when known (fixed end, cancellation, switch) |
| `minimum_term` *or* `first_term_end` | Initial term in months, or the date of the first term end (E₁); at most one; required for renewal `fixed` and `none` unless `end` is set [D-25] |
| `notice_period` | Number + unit (`days`, `weeks`, `months`) before a term end |
| `renewal` | `indefinite` (open-ended after E₁, or from `start` without a term), `fixed` (extended by `renewal_months`), `none` (ends at E₁) |
| `renewal_notice` | For `indefinite`; unset means 1 month (§ 309 Nr. 9 BGB, § 56 Abs. 3 TKG) |
| `renewal_months` | For `fixed` |
| `guarantee_type`, `guarantee_until` | Price guarantee (glossary) and its last day, optional |
| `special_preset`, `special_window` | DAT-07; unset means the category default; `special_window` (number + unit) for `window` |
| `outcome` | `keep`, `switched`, `cancelled` or unset; set by IFC-04 |
| `billing_first_end`, `billing_months` | Billing period (0.3, DAT-16) |

Contracts of one service must not overlap; gaps are allowed (DAT-12).

**DAT-07 Special-cancellation presets** (statutes: 18.1)

| Preset | Last day to declare (`date`) | Earliest contract end |
|---|---|---|
| `energy_de` | Day before the change takes effect (§ 41 Abs. 5 S. 4 EnWG) | Day before the change takes effect |
| `telecom_de` | Receipt + 3 months (§ 57 Abs. 1 S. 2 TKG) | Day before the change takes effect (§ 57 Abs. 1 S. 3 TKG: not before it) |
| `window` | Receipt + `special_window` | Day before the change takes effect |
| `none` | No special cancellation | – |

**DAT-08 Price period (per contract):** `period_id`, `valid_from` (on or after the contract start), `valid_to` (inclusive, optional; open means until the day before the next period or the contract end), `components` (at least one). Periods of a contract must not overlap. A period starting after the contract end is kept but inactive; it counts for nothing and is marked as inactive (in the flow until 0.10.0; from 0.10.0 "ended" in the panel's entry lists, CFG-35) [D-19].

**DAT-09 Component:** `kind` (`unit_price`, `base_fee`, `metering`, `grid_reduction`, `other_fixed`), `net` (Decimal, entered with ≤ PAR-10 decimal places, stored and imported with ≤ 10 (CFG-04); `grid_reduction` negative), `basis` (`per_unit` for `unit_price` only; `per_day`, `per_month`, `per_year` for the others), `taxed` (default true), `label` (for `other_fixed`). `unit_price` is allowed only for categories with unit prices (DAT-03) and is per kWh (gas included, CAL-05) or per m³ (water); several are summed (energy plus grid share, fresh water plus wastewater) [D-17]. `grid_reduction` is a flat reduction such as module 1 under § 14a EnWG.

**DAT-10 Price notice (per contract):** `notice_id`, `received`, `effective` (date the change takes effect), `kind` (`increase`, `decrease`, `terms`), `special_cancellation`, `period_id` (optional). Unset `special_cancellation` means the default: true for `increase` and `terms` unless the preset is `none`; false for `decrease` (a practical default; the user may set it) [D-20]; false for an `increase` effective on or before `guarantee_until` of a `fixed_price` contract (§ 41a Abs. 4 S. 4 EnWG).

**DAT-11 Deadline state (per contract):** Per deadline key: `first_listed`, `due_fired`, `completed` (date), `decision`, `skipped` (DLN-04), for a completion that changed the contract the previous `end` and `outcome` (IFC-08), and from 0.2 `set_received`: whether the completion of a `bonus_check` set the bonus's `received` (DLN-07, IFC-08). From 0.7.0, for an `advance_check` (DLN-11): `raised` (date), the day the warning was raised, and `balance_direction` (`shortfall` or `surplus`), the direction it was raised with [D-91, D-99]. Both are set when the deadline is listed, kept when it is completed and cleared when it is removed; they are written only while set. From 0.11.0 `completed_end`: the contract's `end` after the completion, null while the contract is open-ended; every completion writes it, reopening removes it, and a state without the key stems from an earlier release (IFC-29, STO-10) [D-211].

**DAT-12 Validation:** Every write through a flow or action validates the affected service as a whole.

- *Rejected* with a translated message naming the field: overlapping contracts or periods; an ID, `contract_key` or tax or conversion `valid_from` used twice (IDs and keys across all services); a period starting before its contract; a taxed component on an active day without a tax period; a gas service in m³ with an active priced day without a conversion period; `unit_price` on a category without unit prices; renewal rules of DAT-06 violated; dates outside 2000-01-01 to 2099-12-31; text limits; from 0.2 a meter violating DAT-13 and a bonus violating DAT-14; from 0.3 an advance payment entry violating DAT-15 and billing fields violating DAT-16; from 0.7.0 a bill violating DAT-18; from 0.8.0 an entered amount, price, quantity or factor not below PAR-26 in absolute value, or with an exponent that cannot be written as a plain decimal (`invalid_value`, like too many decimal places, PAR-10). Values already in the store are not checked against PAR-26 on reading; a stored large amount can still be read [F-70].
- *Accepted with a repair issue* (IFC-07): days without an active price period inside a contract (before the first, between or after the last period), and gaps between contracts of a service with a price entity.

**DAT-13 Meter binding (0.2):** A service of category `electricity`, `electricity_feed_in`, `gas` or `water` may have a `meter`: the ID of a long-term statistic, either an entity's or an external one, with `has_sum` true. Its unit class must match the service: `energy` for electricity, feed-in and gas in kWh; `volume` for gas in m³ and water. A statistic exists when the recorder lists it, which includes sensor statistics not yet compiled; its unit class is the recorder's effective one, so a meter recorded before unit classes existed is accepted [D-37]. The meter is service master data in the subentry (DAT-02), set and cleared through "Reconfigure" (CFG-06). It is not part of the history export (IFC-06), because it names an installation's statistic [D-33]. A change reloads the hub (ARC-02) and rewrites the consumption cost statistic in full (ENE-08).

**DAT-14 Bonus (per contract, 0.2):** `bonus_id` (UUID), `label` (required, ≤ PAR-09), `amount` (Decimal > 0, ≤ PAR-10 decimal places, in the household currency, as paid: no tax is added), `expected` (date, on or after the contract start), `received` (date, optional). A bonus may be expected or received after the contract end. Validation is the same as DAT-12, plus: `received` not before `expected` minus 366 days (a bonus paid early is allowed, a typo of the year is not).

**DAT-15 Advance payment (per contract, 0.3):** a dated schedule, not a record of payments [F-31].

- Fields:
  - `advance_id` (UUID, unique across all services);
  - `valid_from` (date of the first instalment of this amount);
  - `amount` (Decimal > 0, ≤ PAR-10 decimal places, gross as paid, in the household currency; no tax is added or removed);
  - `interval_months` (1, 2, 3, 6 or 12; default 1);
  - `in_arrears` (boolean, default false; 0.3.1) [F-36]: each instalment pays for the interval before its due date.
- An instalment is due on `valid_from` and every `interval_months` months after it (CAL-06 month arithmetic, each due date computed from `valid_from`).
- *Attributed day* [F-36]: an instalment due on d is attributed to d itself, or for an entry with `in_arrears` to d − `interval_months` months (CAL-06 month arithmetic, computed from d), the start of the interval it pays for. The attributed day assigns the instalment to a billing period (CAL-12, CAL-14); its listed due date stays d. An instalment attributed to a day before the contract start belongs to no billing period of the contract.
- Instalments continue until the next entry's `valid_from` (by due date) or the contract's known last day (`end`, else E₁ for renewal `none`, by attributed day), whichever comes first. A contract ending on 30 September thus keeps an in-arrears instalment due on 1 October.
- For `electricity_feed_in` the amounts are received, not paid.
- Validation follows DAT-12: `valid_from` must be unique per contract (`duplicate_date`) and lie on or after the contract start (`advance_outside_contract`, a field check, D-26); `in_arrears` must be a boolean (`invalid_value`); the text and decimal limits apply.
- An entry whose first instalment (`valid_from`) has an attributed day after the contract's known last day is kept but inactive: it has no instalments and is marked as inactive, as a price period after the end (DAT-08). Setting or moving an `end`, also through IFC-04, therefore never fails on an advance payment [D-46].

**DAT-16 Billing period (per contract, 0.3):**

- Fields of the contract:
  - `billing_first_end` (date, optional): the last day of the first billing period;
  - `billing_months` (1 to 12, default 12; otherwise `invalid_value`).
- With `billing_first_end`, the first period runs from the contract start to `billing_first_end`, and each following period ends `billing_months` months after the previous end. Each end is computed from `billing_first_end` (CAL-06), and a month-end `billing_first_end` gives month ends, as for term ends.
- Without `billing_first_end`, each period lasts `billing_months` months from the contract start: the k-th period ends on start + k × `billing_months` months − 1 day [D-47]. With the default 12 this is the contract year.
- The last period ends at the contract's known last day; an open-ended contract has endless periods.
- `billing_first_end` before the contract start is rejected (`end_before_start`); after the contract end it is accepted, and the single period ends at the contract end, so setting an end never fails on it.
- An interim bill is entered by editing `billing_first_end` or by splitting the contract. No separate list of period ends is kept [D-44].

**DAT-17 Offer (0.6.0):** *Removed in 0.10.0* (REM-01) [F-87].

**DAT-18 Bill (per contract, 0.7.0) [F-62]:** the key figures of one bill that settles one billing period (DAT-16). Amounts are gross, as billed, in the household currency, Decimal with ≤ PAR-10 decimal places; no tax is added or removed. They are strings in the store, the export and the service read, as for advances.

| Field | Rule |
|---|---|
| `bill_id` | UUID, unique across all services (ARC-05; `duplicate_id`); a new bill without one gets it on save |
| `period_end` | Required: the last day of the billing period the bill settles; unique per contract (`duplicate_date`); on or after the contract start (`bill_outside_contract`, a field check, D-26); before today (`bill_period_not_closed`) |
| `billed_from`, `billed_to` | Optional, both or neither (`required` at the missing one): the period as stated on the bill, when its dates differ from the billing period (for example meter-reading dates); `billed_from` ≤ `billed_to` (`end_before_start`), at most PAR-12 days apart (`range_too_long` at `billed_to`), `billed_to` before today (`bill_period_not_closed`) |
| `issued` | Optional: the date of the bill |
| `consumption` | Optional, ≥ 0, in the service unit (DAT-13: kWh; m³ for gas in m³ and water), or in kWh for a gas service in m³ when `consumption_unit` is `kWh` [F-65]; only for categories with unit prices (`invalid_value` otherwise) |
| `consumption_unit` | Optional, only for a gas service in m³ (`invalid_value` otherwise): `m3` (also when unset) or `kWh`, as the bill states it [F-65]. With `kWh`, CAL-25 converts the billed consumption to m³ with the conversion factor of CAL-05 day by day over the billed range (the factor's history applies), and the comparison shows both units; without a factor on a day the scaling is refused (`scale_refused`) |
| `total` | Required, ≥ 0: the billed costs of the period before advances and credits, as the sum of all cost lines of the bill, including reductions, surcharges and fees that the integration prices as cost components (for example a network-fee reduction or a metering charge) [F-67]; for feed-in the billed remuneration |
| `credits` | Optional, ≥ 0: bonuses and other credits set off on the bill that are not priced as cost components [F-67] |
| `advances` | Optional, ≥ 0: the advance payments credited (for feed-in: received) |
| `balance` | Optional, signed as F-33: positive is money for the household (a refund, or for feed-in a further payment), negative a back-payment |
| `new_advance`, `new_advance_from` | Optional: the new instalment (> 0, `not_positive` otherwise) and the due date of its first instalment, after `period_end` (`end_before_start` otherwise); `new_advance_from` requires `new_advance` and the reverse (`required`) |

- *Matched bill:* a bill whose contract has billing data (DAT-15, DAT-16, as DLN-09) and one of whose billing periods ends on `period_end`. Otherwise the bill is *unmatched*: it is kept and marked so in the panel, settles no period and is compared only over its billed dates, if given. Editing the billing data or the contract end therefore never fails on a bill [D-93].
- Validation follows DAT-12 and its stages (D-26), with the text and decimal limits, and reports findings with paths as IFC-16 does (`contracts[i].bills[j].total`). An amount below zero is reported as `negative`, a code new in 0.7.0. The limit of bills per service is in PAR-07 (`import_limit` at `bills`). Unknown keys of a bill are kept.
- `bill_period_not_closed` is checked when a bill is written (import, panel save, IFC-25), not when stored data is read.

## 4 Calculation

**CAL-01 Exact arithmetic [D-01]:** Amounts are stored as `Decimal` strings and computed as exact fractions. Entity states and statistic values are converted to float from the exact value at output; nothing is rounded or accumulated in floats before that.

**CAL-02 Gross amounts:** gross = net × (1 + rate/100) for taxed components, with the rate of the respective day; a tax change inside a period changes the gross amount from its date on. Example (synthetic): net 0.25 per kWh; 19 % until 2022-09-30, 7 % from 2022-10-01, 19 % from 2024-04-01: 0.2975, 0.2675, 0.2975.

**CAL-03 Proration by calendar days [D-02]:** On day d, `per_day` = net; `per_month` = net ÷ days of the calendar month of d; `per_year` = net ÷ days of the calendar year of d (365 or 366). Full months and years sum exactly to the stated amount. Example (synthetic): 120.00 per year from 2028-02-15 to 2028-12-31: 321 × 120/366 = 105.2459…

**CAL-04 Unit price in force:** On day d: the contract in force, its active period covering d, the sum of its `unit_price` components, gross. Without a contract or period on d there is no price (ENE-01 describes the consequence).

**CAL-05 Gas:** For `gas_unit` m³ the price per m³ is the gross price per kWh × the factor of day d; for kWh no factor applies.

**CAL-06 Date arithmetic [D-05]**

- *d + n months* keeps the day of month, or takes the last day of a shorter target month (§ 188 Abs. 3 BGB). Periods "within N months of receipt" end on receipt + N months (§§ 187, 188 BGB).
- *Term ends:* with `minimum_term`, E₁ = start + term − 1 day and Eₖ₊₁ = start + (term + k × `renewal_months`) months − 1 day; with `first_term_end`, Eₖ₊₁ = E₁ + k × `renewal_months` months, and a month-end E₁ gives month ends. Each Eₖ is computed from its base, so clamping never drifts. The rule applies literally: start 2027-01-31 with 1 month gives E₁ = 2027-02-27.
- *Last day to give notice* for an end E and a period N: the latest R with R + N ≤ E (2027-02-28 with 1 month gives 2027-01-31).
- *Earliest end by notice given on day t:* t + N.
- No shift for weekends or holidays; the lead time covers the margin.

**CAL-07 Fixed costs:** The fixed costs of a service on day d are the gross sum of the non-`unit_price` components of the active period on d.

**CAL-08 Consumption per hour (0.2):** The consumption of hour h is the change of the meter statistic in h, converted by the recorder's unit converter to the service unit: kWh for electricity, feed-in and gas in kWh; m³ for gas in m³ and water. An hour without a meter row, or whose row has no change, has no consumption. A negative change, such as a meter correction, is kept.

**CAL-09 Consumption cost of an hour (0.2):** The hour's consumption × the gross unit price (CAL-04, CAL-05, with the factor for gas in m³) of the local date on which h starts. Prices change only at local midnight (ARC-06), so the 23- and 25-hour days of daylight saving time need no special rule. With no price on that date the cost is zero and the hour counts as unpriced (IFC-10); the gap repair of 0.1 already reports the cause (IFC-07). A day whose price cannot be computed counts as unpriced as well [D-40]. The recorder's float is converted exactly (`Fraction`) before multiplication (CAL-01).

**CAL-10 Annual cost change of a price notice (0.2):** For a notice whose contract has an active period starting on the notice `effective` (the new period) and one active the day before (the old period):

Δ = (new − old gross unit price) × C + (new − old daily fixed costs) × 365

- Unit prices and fixed costs are taken on `effective` and on the day before it.
- Both sides use the tax rate and conversion factor in force on `effective`, so a tax change counts for nothing (DAT-04).
- The daily fixed costs of both sides are prorated (CAL-03) as on `effective`, so differing month lengths alone give no Δ.
- C is the consumption of the 365 local days ending yesterday [D-42].
- Δ is new − old, gross, per year. For `electricity_feed_in` the same formula gives the change of revenue.

Without a meter, with a meter problem (IFC-11), or when the meter's first row is later than the window's first day, only categories without unit prices have a Δ (their fixed part is complete); otherwise Δ is not available. A calculation error on either side also makes Δ not available (logged by error class only, SEC-03). Δ is recomputed daily and is a value, not a date: it changes no deadline and fires no event.

**CAL-11 Costs for a date range (0.2):** For each local day of the range:

- fixed costs (CAL-07), per component kind;
- consumption (the sum of CAL-08 over the day's hours) and consumption costs (CAL-09);
- net amounts and tax per rate.

Bonuses whose `received` lies in the range are listed and subtracted in a separate total [F-28]. With a given `consumption` for the range, every day's consumption costs are scaled by consumption ÷ meter total; the reported consumption stays the unscaled meter total. This prices a bill's consumption with the household's own load profile, where the billing meter differs from the household's meter (R-12). The scaling is refused when the meter total is not positive (`scale_not_possible`), and a given `consumption` without a bound meter is rejected (`consumption_without_meter`). A bound meter that is missing or has the wrong unit class (IFC-11) gives zero consumption, with every day counted as without meter data; the request does not fail. A calculation error in the range rejects the request with `calculation_failed`, which names no amount.

From 0.5.0 each day also records whether a contract is in force on it, and the same day figures, unscaled, serve the months of the cost overview with the count of days without a contract (CAL-15) [D-66]. A day without a contract has no price, so it counts in `days_without_price` as well. The IFC-10 response is unchanged.

**CAL-12 Expected balance (0.3):** For a day t (today, or the `date` of IFC-13) and the billing period P of the contract in force on t that contains t, from its start S to its end E (DAT-16):

- `costs_so_far`: the gross costs from S to the day before t: per day the fixed costs (CAL-07) and the metered day's consumption costs (CAL-09), exact. This equals the gross total of CAL-11 without bonuses [F-28]; unpriced metered days count 0.
- `costs_projected`: the gross costs from t to E (CAL-13).
- `advances`: the sum of the instalments of P, including those still to come: those whose attributed day (DAT-15) lies from S to E. Without `in_arrears` these are the instalments due from S to E; with it, the instalment due just after E still belongs to P and the one due on S to the previous period [F-36]. `advances_due_so_far`: those of them due on or before t (by due date).
- `balance` = `advances` − (`costs_so_far` + `costs_projected`). A positive balance is a refund and a negative one is an additional payment [F-33].
- For feed-in, `balance` = (`revenue_so_far` + `revenue_projected`) − `advances`, so a positive balance is again money to the household. Fixed components of a feed-in contract are summed into the revenue with the same arithmetic as CAL-11.

Values are exact (CAL-01) and floats at output. The balance is not available when the service has no contract on t, or when that contract has neither an advance payment entry nor a `billing_first_end` [D-49]. A calculation error makes it not available as well (logged by error class only, SEC-07).

**CAL-13 Projection method (0.3) [F-32]:**

- *Fixed costs* of a future day are computed exactly from the stored periods (CAL-07). A day without an active period has no fixed costs; none are assumed.
- *Consumption* of a future day d is the meter's consumption (the sum of CAL-08 over the day's hours) on the same calendar day of the latest year before t. For a day more than a year ahead, as CAL-14 needs, the counterpart is found by stepping back whole years until it lies before t.
- 29 February uses the 29 February of the counterpart year if that year has one. Otherwise it uses the average of 28 February and 1 March of the counterpart year, and needs both days.
- Fallback when the counterpart has no meter data: the average daily consumption of the days with meter data in the window from t − 365 to t − 1, provided there are at least 30 such days.
- When any day has neither source, no consumption is projected for any day: `projection` is `unavailable`, `costs_projected` holds the exact fixed costs only, and the balance is reported with that.
- *Price* of a future day: the gross unit price stored for that day (CAL-04, CAL-05). Without one, the gross unit price of the latest earlier day that has one is used (with that day's tax rate and conversion factor), and `assumed_prices` is set, but only where it prices projected consumption.
- Without a meter, and for categories without unit prices, consumption costs are not projected, and `projection` is `fixed_only`.
- The method is reported with every result: `projection` is the weakest source used, in the order `previous_year`, `average`, `fixed_only`, `unavailable`. `basis_days` always carries both keys `previous_year` and `average`: the number of days projected from each source (zero when `unavailable`).

**CAL-14 Recommended advance (0.3) [F-34]:**

- `recommended_advance`: the projected gross costs (for feed-in the revenue) of the 12 months after the end E of the current period, from E + 1 to E + 1 + 12 months − 1 day (CAL-13 applied ahead), ÷ the number of instalments in those 12 months at the current interval (12 ÷ `interval_months`, with or without `in_arrears`, as the attributed days of a year's instalments also lie in a year).
- The current interval is that of the advance payment entry in force on t, else of the first entry, else 1.
- It is rounded up to a whole currency unit; for feed-in it is rounded down. It is not available when the projection is `unavailable`, or when the contract ends on or before E (there is no following period). With `fixed_only` it is computed from the fixed costs.
- `balance_neutral_advance`: the uniform instalment for the instalments of the current period (assigned by their attributed day, CAL-12) still due (due date after t) that brings the period to zero: (their sum − `balance`) ÷ their number; for feed-in (their sum + `balance`) ÷ their number. It is rounded as `recommended_advance` and never below 0. It is not available when no instalment remains or the projection is `unavailable`.

**CAL-15 Cost overview of a year (0.5.0) [F-45]:**

- A service is in the overview of a calendar year Y when a contract of it is in force on at least one day of Y; a service without one is left out of that year [D-67].
- For each service and each month m of Y, from the first to the last day of the month (clipped to today − 1 for the current year; these are the *actual* days):
  - `fixed`, `consumption_costs`: gross amounts, computed exactly as `compute_costs` (CAL-11, unscaled) for the month, so the twelve months of a service add up to `compute_costs` for the year [D-66]. Without a meter, `consumption_costs` is not available.
  - From release 0.10.2 (F-104), `fixed` holds only the positive fixed components and `credits` the negative ones without their sign (0 when there are none), in every amounts and projected record, so that `total` = `fixed` − `credits` + `consumption_costs`; totals, deltas and `compute_costs` are unchanged. Only the panel reads `fixed`; the Costs tab shows the credits as a sub-line "davon Gutschriften" of the service, subtotal and household rows, and the chart keeps the net fixed costs.
  - `consumption`: the meter total, in the unit of the service; not available without a meter.
  - `bonuses`: the amounts of bonuses with `received` in the month. They are kept apart and enter only the totals "after bonuses" [F-47].
  - Coverage: `days`, `days_without_contract`, `days_without_price` and `days_without_meter` (only while a meter is bound), as in IFC-10; a day without a contract counts in `days_without_price` too (CAL-11).
- A month is *complete* when it has no day without a contract or price and, with a meter bound, no day without a reading. Otherwise it is *incomplete*, and its figures are lower bounds. The coverage counts and completeness of the current year: CAL-16.
- `total` = fixed + consumption costs. For costs, `total_after_bonuses` = total − bonuses; for income (CAL-18) it is total + bonuses, because a bonus is always money for the household.
- Totals per service, per category group and for the household:
  - groups in this order: energy and water (`electricity`, `electricity_feed_in`, `gas`, `heat`, `water`), telecommunication (`internet`, `mobile`), insurance, other; only groups with services;
  - before and after bonuses;
  - the year as a whole, with the number of incomplete months and whether it is complete.
- `average_unit_price` per service with a meter = (fixed + consumption costs) ÷ consumption over the complete actual months, in currency per unit. It is not available when no such month exists or their consumption is zero.
- Amounts are exact (CAL-01) and floats at output; the floats of the twelve months add up to the year to the cent.

**CAL-16 Current year (0.5.0) [F-46]:**

- For the current year, the days from today to the end of each month are projected with CAL-13 (as of today): previous-year days, falling back to the average, with the prices stored for each day or else the last known price. Fixed costs are exact. Each month is projected on its own, and the projection value of the year is the weakest of its months [D-68].
- Each month carries `kind`: `actual` (fully before today), `mixed` (contains today) or `projected` (after today), and for a mixed or projected month its projected part with `projection`, `basis_days` and `assumed_prices` as in CAL-13. A projected part without a projection (`unavailable`) has no consumption costs.
- Coverage counts cover the actual days only (a projected month counts zero). A month is complete when its actual days are complete (CAL-15) and its projected part has a projection other than `unavailable` [D-68].
- `expected_total` = actual so far + projected rest, before and after bonuses; in past years and actual months it equals `total`.
- Bonuses with an `expected` date in the rest of the year and not yet received are listed as expected, per service with their amount and date. They are not added to `expected_total` (F-28).

**CAL-17 Previous-year comparison (0.5.0):**

- For every month and total: the value of the same month (or year) of Y − 1, and the differences `delta` (absolute) and `delta_percent` = (now − before) ÷ |before| × 100 (none when the previous value is zero), before and after bonuses. A service without a contract in Y − 1 has no previous value (CAL-15).
- Month and annual comparisons use `expected_total`, so in the current year the annual comparison is `expected_total` against the previous year's total.
- For the current year, a year-to-date comparison sets the actual total so far against the same days of the previous year: 1 January to yesterday, one year earlier, with 29 February mapped to 28 February.
- A comparison is marked incomplete when either side is incomplete or there is no previous value.

**CAL-18 Income (0.5.0):** For `electricity_feed_in`, the remuneration is income. It is shown with a positive sign in its own block, and the household total (`net`) is costs − income, before and after bonuses. Bonuses of a feed-in contract count as income: they are added to its total after bonuses (CAL-15).

**CAL-19 Consumption basis of an offer (0.6.0) [F-53]:**

- *Basis window:* the 365 local days ending yesterday, as for the annual cost change of a price notice (CAL-10).
- *Profile:* each comparison day d from the offer start over the whole horizon (CAL-21) gets the meter consumption of its counterpart day, found as in CAL-13 (as of today, stepping back whole years, with the rule for 29 February). A counterpart without meter data takes the average daily consumption of the basis window, provided it has at least 30 days with meter data (the CAL-13 fallback); otherwise no profile is available.
- *Typed consumption:* the user may type an annual consumption Q (a number > 0 in the service unit, DAT-13). With a meter profile, every day's consumption is scaled by `scale` = Q ÷ the profile's total over the first comparison year, as `compute_costs` scales with a given consumption (CAL-11); a total that is not positive refuses the scaling (`scale_not_possible`). Without a profile, that is without a meter or with a meter that has too little data, each day gets Q ÷ the number of days of the first comparison year, and `scale` is null [D-83].
- `basis` reports the source: `previous_year` or `average` (the weakest used, with `basis_days` as in CAL-13, counted over the horizon [D-82]), `typed` (Q given; with a profile its `basis_days` are kept, otherwise both are zero), `fixed_only` (a category without unit prices, where a typed Q is ignored, or no meter and no Q) or `unavailable` (a meter with too little data and no Q). With `fixed_only` and `unavailable`, consumption costs are compared for neither side, and for a category with unit prices the result is marked incomplete.
- `consumption`: the consumption of the first comparison year, in the service unit (Q when typed).
- Both sides are priced with the same consumption on each day, so the difference comes from the prices only.
- *Amended (0.10.0):* the offer is removed (REM-01). The profile stays as the consumption of the monthly cost (CAL-27) [D-159]: its comparison days are the 365 days from t, and the typed consumption, the horizon and the basis `typed` are removed with the offer.

**CAL-20 Costs of the offer and of the current contract (0.6.0):**

- *Comparison days:* from the offer start S over the horizon of CAL-21; the *first year* runs from S to S + 12 months − 1 day (CAL-06).
- *Offer:* per day, the fixed costs of its components (CAL-03, CAL-07) and the consumption × its gross unit price (CAL-04; gas in m³ with the factor of the day, CAL-05), gross with the tax rate of the day (CAL-02). A stored future tax period or conversion value therefore applies to the offer as to the current contract. The offer's prices hold unchanged over the whole horizon; the days after its `guarantee_until`, or all days without a guarantee, are counted as `days_beyond_guarantee`.
- *Current contract, continued [D-75]:* the contract in force today. Per day, its active price period stored for that day; for a day without one, that is after its last stored period, in a gap between periods or after the contract's known last day, the last active period starting before that day, continued unchanged, with `assumed_prices` set and the days counted in `assumed_days`. Its `guarantee_until` and the days after it are reported as for the offer. Bonuses of the current contract are not counted: they belong to its past.
- Without a contract today, the current side is null, and only the offer's costs are reported.
- A day whose price cannot be computed for a side (no period, no `unit_price` component where consumption is compared, a taxed component without a tax rate, gas in m³ without a conversion value) counts in that side's `days_without_price` and costs nothing (as CAL-09), and the result is marked incomplete.
- `days_without_price`, `assumed_days` and `days_beyond_guarantee` are counted over the whole horizon, so the marks cover everything the chart shows [D-82].
- Amounts are exact (CAL-01) and floats at output.
- *Amended (0.10.0):* the offer side is removed (REM-01). "Current contract, continued" stays as the pricing of the monthly cost (CAL-27) [D-159]; its days are the 365 days from t.

**CAL-21 Results of a comparison (0.6.0) [F-54]:** *Removed in 0.10.0* (REM-01) [F-87].

**CAL-22 Balance range (0.7.0) [F-61]:** For the expected balance of CAL-12 on day t:

- *Uncertainty* U = the sum over the projected days d (t to E) of the projected consumption costs of d (CAL-13; for feed-in the revenue) × s(d). s(d) is the share of d's source, PAR-24 for `previous_year` and PAR-25 for `average`, raised to the absolute consumption drift (CAL-23) when that is available and larger.
- `balance_low` = `balance` − U, `balance_high` = `balance` + U. The range is symmetric around the unchanged `balance` [D-86].
- Fixed costs, the actual days before t and the advances count as exact; assumed prices (CAL-13) are marked, not widened [D-87].
- With `fixed_only` of a category without unit prices the range is the balance itself (U = 0). With `fixed_only` of a category with unit prices (no meter, as heat always), with `unavailable`, or when the balance is not available, there is no range (null) [D-98].
- The range narrows by itself as the period elapses, because fewer days are projected. Example (synthetic): advances 1,200.00, `balance` −90.00, projected consumption costs 600.00, all from previous-year days, drift +25 %: s = 25 % (above PAR-24), U = 150.00, range −240.00 to 60.00.
- Values are exact (CAL-01) and floats at output.

**CAL-23 Consumption drift (0.7.0):**

- *Paired days:* the days d from the period start S to t − 1 with meter data on d and on its counterpart one year earlier (the same calendar day; 29 February as in CAL-13).
- `consumption_drift` = (consumption of the paired days ÷ consumption of their counterparts − 1) × 100, in percent, when there are at least 30 paired days and the counterparts' consumption is positive; otherwise null. It is null without a meter and for categories without unit prices.
- The meter is read from the counterpart of S on, one year before the period start [D-88].
- The drift says how far this period's consumption differs from the previous year's, which is what the previous-year projection assumes to be equal; a large drift is the first sign of a structural change (R-14).

**CAL-24 Advance warning (0.7.0) [F-60]:**

- *Threshold* T = the larger of PAR-20 % of the period's `advances` (CAL-12) and PAR-21, in the household currency. With no advances, T is PAR-21.
- `warning` = `shortfall` when `balance_high` ≤ −T (even the favourable end of the range is a back-payment beyond T; for feed-in: the advances received will have to be paid back); `surplus` when `balance_low` ≥ T (even the unfavourable end leaves a refund beyond T); otherwise null. Without a range there is no warning, so a category with unit prices and no meter never warns (CAL-22) [D-98].
- The warning is evaluated on every computation of the balance of today (IFC-12), and only when the hub option "Advance warning" is on (CFG-23).
- *Release level:* a raised warning counts as resolved only when the `balance` itself is back within PAR-22 % of T on its side: for a shortfall `balance` ≥ −PAR-22 % × T, for a surplus `balance` ≤ PAR-22 % × T. DLN-11 uses it so that a deadline does not appear and vanish from one day to the next [D-90].

**CAL-25 Own figures of a billed period (0.7.0):** For a bill B of contract C (DAT-18):

- *Range* R: from `billed_from` to `billed_to` when given, else the matched billing period from its start S to `period_end`. An unmatched bill without billed dates has no own figures.
- `consumption`: the meter total over R (CAL-11, unscaled); null without a meter. For a gas service in m³ with a bill in kWh, also the metered consumption in kWh: the meter's m³ × the conversion factor of each day (CAL-05).
- `costs`: the gross total of CAL-11 over R without bonuses (fixed costs and consumption costs), with the coverage counts `days`, `days_without_price` and `days_without_meter` (null without a meter).
- `costs_at_billed_consumption`: when B has a `consumption`, the gross total of CAL-11 over R with that consumption, which scales the meter profile (`scale` = billed ÷ metered consumption, for a bill in kWh against the metered kWh); without a meter, the billed consumption is spread evenly over the days of R and priced day by day, and `scale` is null [D-95]. Null when B has no consumption, and when the meter total is not positive or a bill in kWh meets a day without a conversion factor (`scale_refused`).
- `advances`: the instalments of the matched billing period by attributed day, as in CAL-12, including in-arrears instalments due after `period_end` [F-36]; null for an unmatched bill. The advances belong to the billing period also when R differs from it.
- `credits`: the bonuses with `received` in R, of all contracts of the service, as in CAL-11.
- `balance` = `advances` − `costs` + `credits`, and `balance_at_billed_consumption` likewise with the costs at the billed consumption; for feed-in `costs` − `advances` + `credits`. Credits are counted here because the bill's balance contains them [D-96]; CAL-12 stays without bonuses (F-28).
- The figures are complete when R has no day without price and, with a meter bound, no day without meter data.

**CAL-26 Deviation of a bill (0.7.0):**

- *Bill's balance:* the stated `balance`; without one, derived as `advances` − `total` + `credits` of the bill (for feed-in `total` − `advances` + `credits`), with `balance_derived` true; null when the bill has no `advances`.
- For `consumption` (the billed consumption in the service unit, converted for a bill in kWh, against the meter total), `total` (against `costs`), `advances` and `balance` (against `balance_at_billed_consumption` when available, else `balance`): `amount` = bill − own, and `percent` = amount ÷ |own| × 100; each null when either side is null, `percent` also when own is zero.
- *Split of the total's deviation:* `consumption_effect` = `costs_at_billed_consumption` − `costs` (the cost of the difference between billed and metered consumption, R-12), `price_effect` = `total` − `costs_at_billed_consumption` (what remains: prices, rounding, cost lines not entered). Both are null without `costs_at_billed_consumption`; together they equal the deviation of the total.
- Amounts are exact (CAL-01) and floats at output.

**CAL-27 Monthly cost (0.10.0) [F-98]:**

- *Formula:* for a service on day t, the cost per month = the projected cost of the 365 days from t to t + 364, divided by 12.
- *The cost of a day* is the sum of the fixed costs of that day (CAL-03, CAL-07) and the projected consumption × the gross unit price of that day.
- *Days and prices:* the days are priced as the current contract "continued" of CAL-20 [D-159]: each day uses its stored active period; a day after the last period, in a gap or after the contract's known last day uses the last active period before it, unchanged. Gross means with the tax rate of the day (CAL-02); gas in m³ uses the factor of the day (CAL-05).
- *Consumption:* the consumption of each day comes from the profile of CAL-19: the counterpart day of the latest year before t, else the average of the 365 days up to yesterday, provided at least 30 days have data.
- *Bonuses* are not counted.
- *Basis (`basis`):* the weakest source used, as in CAL-13: `previous_year` or `average`; `fixed_only` without a meter, for a category without unit prices, or for one without a profile; `unavailable` without a contract today. A recorder failure while reading the meter for the basis is logged with its error class and gives `fixed_only` [D-176].
- `consumption_per_year` is the projected consumption of the 365 days in the service unit, or null; `unit` is the consumption unit (`kWh`, `m³`) for a category with unit prices, else null [D-181].
- *Incomplete:* a day whose price cannot be computed counts in `days_without_price` and costs nothing, and the result is marked `incomplete`. A `fixed_only` basis alone is not incomplete [D-177].
- *Feed-in:* for `electricity_feed_in` the amount is income: positive and labelled as income [D-160].
- *Arithmetic:* exact (CAL-01); a float at output, rounded to whole units of the currency only for display.

## 5 Deadlines

**DLN-01 Kinds**

| Kind | `date` (last day to act) | `effective` |
|---|---|---|
| `cancel_by` | Last day to give `notice_period` before Eₖ (CAL-06) | Eₖ |
| `special_cancel_by` | DAT-07 | Notice `effective` |
| `price_guarantee_end` | `guarantee_until` | Day after `guarantee_until` |
| `term_end` | Known last day: `end`, else E₁ for renewal `none` | Same day |
| `bonus_check` (0.2) | Bonus `expected` (DLN-07) | Same day |
| `bill_check` (0.3) | Billing period end + 6 or 3 weeks, or + PAR-14 (DLN-09) | Billing period end |
| `advance_check` (0.7.0) | Next instalment after the day raised, else the period end (DLN-11) | Billing period end |

Which deadlines a contract has (M = `minimum_term` or `first_term_end` given):

| Renewal | M | `end` set | Deadlines |
|---|---|---|---|
| `indefinite` | yes | no | `cancel_by` for E₁ |
| `indefinite` | no | no | none (cancellable any time with `renewal_notice`) |
| `fixed` | yes | no | `cancel_by` for each Eₖ (DLN-04) |
| `none` | yes | no | `term_end` at E₁ |
| any | – | yes | `term_end` at `end` |

In addition: `special_cancel_by` per notice with `special_cancellation` whose `effective` is not after the contract's known last day; `price_guarantee_end` when `guarantee_until` is set and not after the known last day. `term_end` exists only while the service has no contract starting after it [F-20]. From 0.2: `bonus_check` per bonus without `received` (DLN-07). From 0.3: `bill_check` per billing period of a contract with billing data (DLN-09), from 0.7.0 only while the period has no matched bill. From 0.7.0: `advance_check` per billing period of a contract with billing data while the warning of CAL-24 holds (DLN-11).

**DLN-02 Deadline record:** `key`, `kind`, `title`, `date`, `remind_on`, `effective`, `service`, `service_id`, `contract`, `contract_key`, `contract_id`, `guarantee_type` (for `price_guarantee_end`), `notice_id` (for `special_cancel_by`), `bonus_id` (for `bonus_check`, 0.2), `annual_cost_change` (DLN-08, 0.2), `balance_direction` (for `advance_check`, 0.7.0, DLN-11), `decisions` (0.11.0, in the open-deadlines attribute only, IFC-27), `due` (`remind_on` ≤ today), `overdue` (`date` < today). Dates as `YYYY-MM-DD`. `title` is "<service>: <kind label> (<supplier>)", composed in code with the kind label from the integration's translations (`selector.deadline_kind`) in the system language; a change of language, service name or supplier gives an `updated` event. *Amended (0.10.0):* the record no longer carries `source_ref`, which it carried until 0.10.0 when set (REM-02); interface version 1 stays [D-164].

**DLN-03 Stable keys [D-06]:** `<contract_key>.<kind>` for one-off kinds, `<contract_key>.cancel_by.<k>` for the k-th term end, `<contract_key>.special_cancel_by.<notice short ID>`, from 0.2 `<contract_key>.bonus_check.<bonus short ID>`, from 0.3 `<contract_key>.bill_check.<period end, YYYYMMDD>`, from 0.7.0 `<contract_key>.advance_check.<period end, YYYYMMDD>`. A key never changes when its dates change; a `bill_check` key is identified by its period end, so moving the end replaces the key (DLN-09).

**DLN-04 Lifecycle**

- A deadline is listed when it exists (DLN-01) and is not completed or skipped.
- A deadline whose `date` is already past when it is first computed (history, import) is stored as `skipped`, without decision and without event [D-07]. For `fixed` renewal only cycles from the first one whose `date` is not past are considered; earlier cycles get no record. Only the next cycle is listed; the following one appears when it is completed or removed.
- A listed deadline stays listed, `overdue`, after its `date`. `cancel_by` and `special_cancel_by` are removed when both their `date` and their `effective` have passed (the chance is gone; with `telecom_de` or `window` the `date` can lie after `effective`) [F-24]; the others stay until completed.
- A deadline is removed without completion when its basis disappears (contract or notice deleted, `guarantee_until` cleared, `end` set before it, a following contract entered for `term_end`).
- A completed key is listed again only through IFC-08.

**DLN-05 Lead time [F-15]:** `remind_on` = `date` − the lead days of the kind, a hub option: PAR-01 to PAR-04, PAR-11 for `bonus_check`, PAR-13 for `bill_check`, PAR-23 for `advance_check` (0.7.0); each 0 to 3650 days. *Amended (0.10.0):* the contract override of the lead days, which until 0.10.0 took precedence over the hub option, is removed (REM-04) [F-94]. For `special_cancel_by`, `remind_on` is not before the notice's `received` date [F-23]; for `advance_check` not before `raised` (DLN-11). A deadline first listed with `remind_on` already reached gets `added` and then `due` in the same evaluation. Changing the lead time after `due` fired fires no second `due`.

**DLN-06 Evaluation [D-22]:** Deadlines are recomputed after every store change, at setup and at the daily tick. Differences to the previous result produce events (IFC-02). Events from the evaluation at setup are fired through `async_at_started`, after automations have armed their triggers (18.1). `first_listed` and `due_fired` are stored when the event is fired, so a `due` reached while Home Assistant was down is fired once after the start; likewise a key that stopped being listed meanwhile fires `completed` or `removed`. From 0.7.0 the advance check is evaluated in the same recomputation as the other deadlines, with the balances of that recomputation; the balances are therefore computed before the deadlines are evaluated and their events fired [D-89].

**DLN-07 Bonus check (0.2) [F-27]:** Each bonus without `received` has a deadline of the kind `bonus_check`:

- key `<contract_key>.bonus_check.<bonus short ID>` (ARC-05);
- `date` = `effective` = `expected`;
- lead days PAR-11, a hub option as in DLN-05;
- `title` as in DLN-02, so two bonuses of one contract share a title and differ in `key` and `bonus_id` [D-35].

It stays listed, `overdue` after its `date`, until it is completed or `received` is set. Setting `received` through a flow or an import removes it with `removed` (its basis is gone, DLN-04); deleting the bonus removes it too. As with every kind, one already past when first computed is skipped (DLN-04). Completion: decision `keep` means "received" and sets `received` to today, and records `set_received` (DAT-11); it is rejected, with nothing changed, when today lies more than 366 days before `expected` (DAT-14). `switched` and `cancelled` are rejected. `reopen_deadline` clears `received` again if the completion set it (IFC-08). The record has the additional field `bonus_id`.

**DLN-08 Cost change in the record (0.2) [F-29]:** A listed `special_cancel_by` record carries `annual_cost_change` (CAL-10, gross, float, currency per year; absent when not available) in the open-deadlines attribute and in action responses only, such as the completed record returned by `complete_deadline`. Events never carry it (IFC-02: events carry no amounts and are recorded), and `updated` compares records without it, so a daily change of Δ fires nothing. The deadline preview of an import dry run (IFC-06) does not carry it, because it shows no listed record.

**DLN-09 Bill check (0.3) [F-35]:** A deadline of the kind `bill_check` for each billing period (DAT-16) of a contract:

- key `<contract_key>.bill_check.<period end, YYYYMMDD>`. The period end identifies a period: if an edit moves the end, the old key is removed and a new one is added;
- `date`: period end + 6 weeks, by when the supplier must have sent the bill (§ 40c Abs. 2 S. 1 EnWG, also for the final bill after the contract end); with `billing_months` = 1 it is period end + 3 weeks (§ 40c Abs. 2 S. 2). For categories without unit prices the date is period end + PAR-14 days;
- `effective`: the period end;
- lead days PAR-13, a hub option as in DLN-05;
- `title` as in DLN-02, so the checks of two periods share a title and differ in `key` and `effective` (as D-35); the record has no additional field.

Only contracts with at least one advance payment entry or a `billing_first_end` have bill checks; a contract without billing data gets no flood of deadlines. Bill checks exist for the billing periods that have started by today: the current period's check exists from the period's first day, and the next one appears when the next period starts [D-48]. As with every kind, one already past when first computed is skipped (DLN-04), so a long monthly history adds one skipped state per period. Completion: decision `keep` means "bill checked" and changes nothing else; `switched` and `cancelled` are rejected (`decision_not_allowed`), and so is a given `end` (`end_not_allowed`).

*Settled periods (0.7.0) [D-92]:* bill checks exist only for billing periods without a matched bill (DAT-18). A bill recorded for a period whose check is listed removes the check (`removed`), as setting `received` removes a bonus check (DLN-07); a completed or skipped check is unchanged. A bill recorded before its period's check is first computed (an import of history) means the check never exists. Deleting the bill, or a change that unmatches it, makes the check exist again, and DLN-04 applies to it as to any deadline that exists again.

**DLN-10 Switch dates of an offer (0.6.0):** *Removed in 0.10.0* (REM-01) [F-87].

**DLN-11 Advance check (0.7.0) [F-59]:** a deadline of the kind `advance_check`, at most one per billing period of a contract with billing data:

- key `<contract_key>.advance_check.<period end, YYYYMMDD>` (as DLN-09);
- *raised* on a day t when the balance of today is computed for the period containing t and its `warning` (CAL-24) is set, unless the key is completed or skipped. The day t and the direction are stored as `raised` and `balance_direction` (DAT-11) [D-99];
- `date`: the due date of the first instalment of the period (CAL-12, by attributed day) due after `raised`, the last chance to change the advance before it is collected; without one, the period end [D-91];
- `effective`: the period end;
- `remind_on` = `date` − lead days (PAR-23, a hub option as in DLN-05), not before `raised` (as F-23);
- `title` as in DLN-02; the record has the additional field `balance_direction` (`shortfall` or `surplus`), a direction, not an amount.
- *Lifecycle:* it stays listed until it is completed, or until it is *withdrawn* (event `removed`): when the warning of today's period is resolved (release level of CAL-24) [D-90], when the balance of its period is no longer available by the data (contract, billing data or advances changed), or when both its `date` and its `effective` have passed (as F-24). While the projection is `unavailable`, and when computing the balance fails, it stays as it is [D-100]. The check of a period that has ended, or of a contract no longer in force, is not compared with the release level: it stays listed until both its `date` and its `effective` have passed, so without instalments in arrears it ends with its period and the bill check takes over [D-101]. After a withdrawal the same key can be raised again in the period (`added`, with a new `raised`).
- A change of direction while listed (possible only after an edit of the data) sets `raised` to today and recomputes the `date`; `updated` compares `balance_direction` too for this kind.
- It is never skipped: its `date` is not past when it is first computed. It is not part of the deadline previews of `import_history`, IFC-16 or the reconfigure flows, because it depends on meter data (as DLN-08) [D-89]. Import keeps its state like any other (IFC-06).
- Completion: decision `keep` means "advance reviewed" and changes nothing else; `switched` and `cancelled` are rejected (`decision_not_allowed`), and so is a given `end` (`end_not_allowed`), as for `bill_check`. A completed key is not raised again in its period. `reopen_deadline` lists it again, and the reopened key is then subject to the withdrawal rules above: it is removed again unless the warning still holds by the release level (DLN-04).
- The deadline calendar shows it like every deadline (IFC-22), without amounts.
- When the hub option "Advance warning" is switched off, every listed advance check is withdrawn (CFG-23).

## 6 Interface

**IFC-01 Entities**

| Entity | Device | State | Notes |
|---|---|---|---|
| Open deadlines | Hub | Number of listed deadlines | Attributes `deadlines` (DLN-02 records sorted by `date`, then `key`; not recorded [D-12]), `unevaluated_services` (0.11.0, IFC-28; not recorded) and `interface_version`. Entity ID `sensor.household_contracts_open_deadlines` in every language [D-16] |
| Price | Service with a price entity (DAT-03) | Gross price per unit in force today (CAL-04, CAL-05); `unknown` without one | Unit from DAT-03; state class `measurement`; display precision 4; attributes `valid_from`, `contract_key`, `net`, `tax_rate`, `factor` (gas in m³) |
| Contract | Service | `supplier` + `tariff` of the contract in force; `unknown` without one | Attributes `contract_key`, `start`, `end`, `next_possible_end`, `notice_period`, `guarantee_type`, `guarantee_until`, `outcome` (until 0.10.0 also `source_ref`, REM-02) |
| Next deadline | Service | `date` of the service's earliest listed deadline | Device class `date`; attributes `key`, `kind` |
| Expected balance (0.3) | Service | `balance` of CAL-12; `unknown` when not available | IFC-12; from 0.7.0 with the range and the warning |
| Deadlines (0.6.0) | Hub | Calendar: on while an event is in progress | IFC-21, IFC-22. Entity ID `calendar.household_contracts_deadlines` in every language [D-16] |

`next_possible_end` is the earliest last day a cancellation given today can reach: `end` if set; otherwise the next Eₖ whose `cancel_by` date is not past; otherwise, for `indefinite`, the later of E₁ and today + `renewal_notice` (CAL-06). Entity names come from translation keys; the service device carries the service name. The Price entity has no device class (`monetary` allows only `total`, 18.1), the open-deadlines entity no state class; numeric attributes are floats, `notice_period` is `{number, unit}`; Price and Contract attributes are empty while the state is `unknown`.

*Amended (0.10.0):* the Contract entity loses the attribute `source_ref`, and the deadline record loses it too (DLN-02); `remind_on` uses the hub option only (DLN-05, REM-04). Interface version 1 stays [D-164]: `source_ref` was optional and absent whenever unset, so every consumer already handles its absence; the owner's task system does not read it; entity attributes are not part of the interface (IFC-05). The README's interface section says so.

**IFC-02 Event `household_contracts_deadline` [D-08]:** data `{"change": …, "deadline": <DLN-02 record>, "interface_version": 1}`, with `decision` for `completed`. `change` is `added` (listed for the first time, or again after IFC-08 or after a removal), `due` (`remind_on` reached, once per key), `updated` (`date`, `remind_on`, `effective` or `title` changed, for an `advance_check` also `balance_direction` (0.7.0), compared with the records last fired [D-28]), `completed` or `removed` (DLN-04). `first_listed` (DAT-11) is set when `added` fires and cleared when `completed` or `removed` fires; `due_fired` is kept. Events carry no amounts. A `completed` or `removed` event whose basis is gone after a restart (for example a deleted notice) carries only the identifying fields `key`, `kind`, `service`, `service_id`, `contract_key` and, while the contract exists, `contract` and `contract_id`; a service removed while the hub was unloaded has an empty `service` [F-25].

**IFC-03 Actions:** registered in `async_setup`; invalid input or an unloaded hub gives a translated `ServiceValidationError`; inputs are bounded by PAR-07, PAR-09, PAR-10 and PAR-12 (until 0.10.0 also PAR-08), from 0.8.0 also PAR-26, `key` and `service` to 1 to 200 characters; `service` is the service UUID or its device ID. Responses carry `interface_version`.

| Action | Admin only | Response | Purpose |
|---|---|---|---|
| `household_contracts.complete_deadline` | no [D-09] | optional | IFC-04 |
| `household_contracts.reopen_deadline` | from 0.11.0 only outside the rule of IFC-29 [F-105]; until 0.10.2 yes [F-19] | optional | IFC-08 |
| `household_contracts.import_history` | yes | optional | IFC-06 |
| `household_contracts.export_history` | yes | only | IFC-06 |
| `household_contracts.compute_costs` (0.2) | no [D-32] | only | IFC-10 |
| `household_contracts.forecast_balance` (0.3) | no [D-32] | only | IFC-13 |

**IFC-04 `complete_deadline` [D-24]:** fields `key`, `decision` (`keep`, `switched`, `cancelled`), `end` (date, optional: the contract's last day).

| Kind | `keep` | `switched` / `cancelled` |
|---|---|---|
| `cancel_by` | Contract continues; for `fixed` the next cycle is listed | `end` = given `end`, default Eₖ |
| `special_cancel_by` | Contract continues | `end` = given `end`, default the day before the later of the notice `effective` and tomorrow |
| `price_guarantee_end` | Contract continues | `end` required (a guarantee end gives no termination right) |
| `term_end` | Rejected | `end` unchanged (set to E₁ if unset); a given `end` is rejected |
| `bonus_check` (0.2) | Bonus `received` set to today (DLN-07) | Rejected |
| `bill_check` (0.3) | Bill checked; nothing else changes; a given `end` is rejected (DLN-09) | Rejected |
| `advance_check` (0.7.0) | Advance reviewed; nothing else changes; a given `end` is rejected (DLN-11) | Rejected |

`switched` and `cancelled` set `outcome`, `keep` leaves it unchanged; a given `end` must not lie before the contract start. After the change, deadlines are recomputed: those that no longer exist are removed, and a `term_end` appears if no following contract exists [F-20]. A repeated call with the same decision returns the stored result; another decision for a completed key is rejected. The response contains the completed deadline and the contract's `end` and `outcome`.

*Confirmed (0.8.0) [F-71]:* `complete_deadline` stays open to every user (D-09), also with `cancelled` or `switched` and an `end`, which changes the contract's end and with it its deadlines and statistics; `reopen_deadline` undoes it (IFC-08). The action's description (English and German, `services.yaml`), the README and the code say so. *Amended (0.11.0):* until 0.10.2 only an administrator could undo it; now IFC-29 decides [F-105].

**IFC-05 Interface version:** Deadline record, event data and action fields form interface version 1. Adding fields and adding deadline kinds are compatible; consumers must accept deadline kinds they do not know [D-31]. Any other change raises `interface_version`. The websocket commands of the panel (IFC-14 to IFC-18, 0.4.0; IFC-19, 0.5.0; IFC-20, 0.6.0 to 0.9.x; IFC-25, 0.7.0) are not part of interface version 1 and may change with the panel [D-54].

**IFC-06 Import and export [D-10]:** `export_history` returns a service's tax periods, conversion periods and contracts with periods, components, notices, bonuses (0.2, an additive key that release 0.1 keeps as unknown), advance payment entries, `billing_first_end` and `billing_months` (0.3, additive keys that earlier releases keep as unknown), `in_arrears` of an advance payment entry (0.3.1, additive; a missing key is false, release 0.3.0 keeps it as unknown), the bills of each contract under `bills` (0.7.0, DAT-18, an additive key that earlier releases keep as unknown; import validates them and keeps their IDs), `outcome` and deadline states, in a mapping with `format_version` (1), `service_id`, `category` and the field names of chapter 3, unknown keys included. `import_history` (with `dry_run`) replaces that data of a service as a whole after full validation (DAT-12); `format_version` must be 1, a given `category` must match, `service_id`, `name` and `gas_unit` are ignored and the meter (DAT-13) is neither exported nor imported [D-33]; entries with IDs keep them and their deadline states (taken from the store if left out), a known contract keeps its `contract_key`, entries without get new ones; past deadlines are skipped (DLN-04). An export imported unchanged leaves the store unchanged. The response has `dry_run` and `changes`; a dry run adds `valid`, all `findings` [D-26], `gaps` and the `deadlines` listed and skipped. Limits PAR-07; from 0.8.0 also the number of tax and conversion periods (finding paths `tax_periods`, `conversion_periods`), the components of a price period (`contracts[i].price_periods[j].components`) and the size of the import, measured as compact UTF-8 JSON (`import_limit` at `data`; such an import is not examined further). These limits apply to whole-service writes, imports and panel drafts; flows add one item at a time [D-104]. Unknown keys are still kept (STO-02), so an export of a newer release loses nothing on import [F-73].

*Amended (0.10.0):* `export_history` carries neither `source_ref` nor `lead_days` (REM-02, REM-04). `import_history`, IFC-16 and IFC-17, and also the bill input of IFC-25, accept both keys at any level and drop them; they are not kept as unknown keys [D-165], the one exception to the rule above, because keeping them would let removed data come back through an old export. They are dropped in one place, the list `REMOVED_KEYS` of `core/model/parsing.py`, for every read [D-179]. An export of release 0.9.1 therefore imports without findings. `format_version` stays 1. Since the contract editor of the reconfigure menu is removed (REM-03), `export_history` and `import_history` are the way to read and write a service's data when the panel cannot load; the README says so.

**IFC-07 Repair issues** (not fixable, linked to the subentry, removed when the cause is gone): currency changed in Home Assistant after setup (`currency_changed`); a service with a price entity has no price today (`no_price_<service_id>`); a gap of DAT-12 (`period_gap_<service_id>`, `contract_gap_<service_id>`; one issue per service and gap kind lists all its gaps); from 0.2 a missing or mismatching meter (IFC-11); from 0.8.0 a service whose stored data cannot be read or evaluated by this release and was skipped by the recomputation (`service_not_evaluated_<service_id>`, ARC-02) [D-103].

**IFC-08 `reopen_deadline` [F-19]:** field `key`. Clears the completion of a completed key, restores the contract's `end` and `outcome` stored at completion (DAT-11) if the completion changed them, for a `bonus_check` clears the bonus's `received` if `set_received` is stored (0.2), validates the service and recomputes; the key is listed again with event `added` unless DLN-04 removes it. Skipped keys and listed keys are rejected. The response contains `key`, `restored_contract`, `end` and `outcome`. From 0.11.0 IFC-29 decides who may call it.

**IFC-09 Interface version in releases 0.2 and 0.3:** Release 0.2 keeps interface version 1. The kind `bonus_check`, its field `bonus_id` and the field `annual_cost_change` are compatible additions (IFC-05) [D-31]. Release 0.3 keeps interface version 1 as well: the kind `bill_check` is a compatible addition, and the action `forecast_balance` carries interface version 1.

**IFC-10 Action `household_contracts.compute_costs` (0.2):**

- Fields: `service`, `start` and `end` (local dates, inclusive, at most PAR-12 days apart: `end` − `start` ≤ PAR-12) and `consumption` (optional, a number > 0 in the service unit, CAL-11).
- Errors besides IFC-03: `consumption_without_meter`, `scale_not_possible` and `calculation_failed` (CAL-11); from 0.8.0 `meter_unreadable` when the meter cannot be read, mapped as in the websocket commands (one query, ARC-11), and `invalid_value` for a `consumption` not below PAR-26.
- Response only; not admin-only, because it changes nothing [D-32].
- The response carries `interface_version`, `service_id`, `start`, `end`, `currency` and `unit` (the consumption unit of the category and gas unit, also without a bound meter; null for categories that cannot have a meter, DAT-13), and these blocks:
  - for the range as a whole:
    - day counts: `days`, `days_without_price` (for categories with unit prices, days without a `unit_price` component; for the others, days without an active period), `days_without_meter` (only while a meter is bound);
    - consumption: `consumption` (unscaled meter total) and `scale` (a float, only when `consumption` was given);
    - costs: `consumption_costs` and `fixed_costs` per component kind, each `{net, gross}`;
    - `tax`: a list of `{rate, net, tax}` sorted by rate, with untaxed amounts under rate 0;
    - totals: `total` `{net, tax, gross}`, `bonuses_received` (list of `{bonus_id, label, amount, received}`), `bonuses_pending` (list of `{bonus_id, label, amount, expected}` with `expected` in the range) and `total_after_bonuses`;
  - `contracts`: the same figures for each contract segment inside the range, with `contract_key`, `from` and `to`; a segment's bonuses are those of its contract whose `received` (or, pending, `expected`) lies in the requested range.
- Amounts are floats of the exact values (CAL-01).
- Without a meter, consumption and its costs are null and fixed costs are still computed.

**IFC-11 Repair issue `meter_missing_<service_id>` (0.2):** Raised when the bound meter statistic does not exist or its unit class no longer matches (DAT-13); one text covers both causes [D-41]. The consumption cost statistic then stays unchanged. The issue is removed when the cause is gone or the meter is cleared.

**IFC-12 Entity "Expected balance" (0.3):**

- One per service [D-50], on the service device, with the translated name "Expected balance".
- State: `balance` (CAL-12) for today, in the household currency, with device class `monetary`, state class `total` and display precision 2; `unknown` when the balance is not available (CAL-12).
- Attributes:
  - `period_start`, `period_end`;
  - `advances`, `advances_due_so_far`;
  - `costs_so_far`, `costs_projected` (for feed-in `revenue_so_far`, `revenue_projected`);
  - `projection`, `basis_days`, `assumed_prices` (CAL-13);
  - `recommended_advance`, `balance_neutral_advance`, `interval_months` (CAL-14).
- Amounts are floats of the exact values (CAL-01); `recommended_advance` and `balance_neutral_advance` are null when not available. The attributes are empty while the state is `unknown`.
- The entity is recomputed at the daily tick and after store changes. None of its attributes is recorded (D-12), so no daily history of amounts builds up.
- *Addition (0.7.0) [F-59, F-61]:* the attributes `balance_low`, `balance_high` (CAL-22), `consumption_drift` (CAL-23), `warning` (`shortfall`, `surplus` or null) and `warning_threshold` (T, CAL-24; null while the hub option "Advance warning" is off). Amounts are floats of the exact values; like every attribute of the entity they are not recorded (D-12), and they are empty while the state is `unknown`. The state is unchanged.

**IFC-13 Action `household_contracts.forecast_balance` (0.3):**

- Fields: `service`, and optional `date` (the day t of CAL-12, default today). With a past date, the projection uses only data from before that date, which allows a backtest. A `date` after today is rejected (`date_in_future`) [D-51].
- Errors besides IFC-03: `no_billing_period` (the balance is not available on that day, CAL-12) and `calculation_failed`, which names no amount.
- Response only; not admin-only, because it changes nothing [D-32].
- The response carries `interface_version` (1), `service_id`, `currency`, `date`, `balance` and all IFC-12 attributes, plus `instalments` (a list of `{due, covers, amount}` of the instalments of the period by CAL-12, ordered by `due`; `covers` is the attributed day of DAT-15, equal to `due` for an entry without `in_arrears`) and `months` (a list of `{month, actual, projected, total}` per calendar month of the period, `month` as `YYYY-MM`).
- The meter is read once per call and the result computed in the executor [D-45].
- *Addition (0.7.0):* the response gains the fields of the IFC-12 addition; with a past `date` they are computed as of that date, which allows the backtest of T-CAL-21.

*Consumer example (informative):* a template macro reads `state_attr('sensor.household_contracts_open_deadlines', 'deadlines')` and creates one task per record with `key` as task key, `title` and `remind_on` as task date; ticking the task calls `complete_deadline`. Neither side imports the other's code.

**Websocket commands of the panel (0.4.0):** All commands are websocket commands of type `household_contracts/<name>`, for administrators only (`require_admin`, error `unauthorized`) [F-38]. An unloaded hub gives the error `not_loaded` (translation key `hub_not_loaded`, the text of the actions), an unknown `service_id` or a service whose stored data cannot be read gives `unknown_service`. Errors carry the translation domain `household_contracts`, a translation key and the placeholders `key` and `field`. Inputs are bounded by PAR-07, PAR-09, PAR-10 and PAR-12 (until 0.10.0 also PAR-08), from 0.8.0 also PAR-26, as for the actions. *Addition (0.8.0):* the commands that read a meter and compute in the executor (IFC-19, IFC-25; IFC-20 until 0.10.0) and the action `compute_costs` (IFC-10) share one query (ARC-11, `api/queries.py`): one rule for choosing the meter, one set of calculation errors and one mapping to error codes, so that any failure of the meter read is `meter_unreadable` and any calculation error is `calculation_failed`, logged with its class; the panel shows each code with its own text (CFG-08). The commands serve the panel only and are not part of interface version 1 [D-54]; the actions, events, entities and interface version 1 are unchanged.

**IFC-14 `household_contracts/overview` (0.4.0):** Returns `currency`, `today` (the local date), `entry_id` and `services`, sorted by category, then name. For each service:

- `service_id`, `name`, `category`, `gas_unit`;
- `meter`: whether a meter is bound (no statistic ID, SEC-06);
- `readable`: false when the stored data of the service cannot be read (D-29), from 0.8.0 also when the recomputation skipped it (ARC-02); then `contract` and `price` are null;
- `revision` (IFC-15);
- `contract`: the contract today (`contract_key`, `contract_id`, `supplier`, `tariff`, `start`, `end`, `next_possible_end`, `guarantee_type`, `guarantee_until`, `outcome`), or null;
- `price`: null without a contract or period today; otherwise `unit`, `gross_per_unit`, `net_per_unit`, `tax_rate`, `valid_from` and `contract_key` as the price entity (null for categories without a price entity), `factor` for gas in m³, and `fixed_per_year`: the gross fixed components of today's period per year by their basis (`per_day` × days of the year, `per_month` × 12, `per_year` × 1), null when a taxed component has no tax rate [D-59];
- `next_deadline`: the service's earliest open deadline (DLN-02 record), or null, and `open_deadlines`, their count;
- `balance`: null, or the IFC-12 state as `balance` with the IFC-12 attributes (from 0.7.0 with the range, drift, threshold and warning);
- `gaps` (as in the dry run of IFC-06, each `{kind, contract_id, first, last}`) and `issues` (the translation keys of the service's active repair issues, IFC-07, IFC-11);
- `link`: `entry_id`, `subentry_id` and `url`, the integration page of the hub entry [D-60].
- *Amended (0.10.0) [F-98]:* `monthly_cost`: null without a contract today, else `{amount, basis, consumption_per_year, unit, incomplete, income}` (CAL-27): `amount` a float; `basis` `previous_year`, `average` or `fixed_only`; `consumption_per_year` a float or null; `unit` `kWh`, `m³` or null [D-181]; `incomplete` and `income` booleans [D-177, D-160]. It is computed in the recomputation (ARC-02, ARC-03) and cached until the next one, and the meter's basis for it is read once a day, so the overview stays one read. The other fields stay; the command is not part of interface version 1 (IFC-05).

**IFC-15 `household_contracts/service` (0.4.0):** field `service_id`. Returns `service_id`, `name`, `category`, `gas_unit`, `meter`, `currency`, `today`, `link` (as IFC-14) and:

- `data`: the `export_history` mapping of the service (IFC-06). Every price component carries `gross` next to `net`: a string with up to PAR-10 decimal places, computed with the tax rate on the period's `valid_from`, equal to `net` for an untaxed component, and null without a tax rate. `gross` is for display only [D-57].
- `revision`: the first 32 hexadecimal digits of SHA-256 over the canonical JSON of the service's store record, deadline states included [D-58].
- `deadlines`: all deadline records of the service with `state` `open` (the listed DLN-02 records, with `annual_cost_change` where available, DLN-08), `completed` or `skipped` (with `completed` and `decision`), sorted by `date`, then `key`. A completed or skipped key whose basis is gone carries only the identifying fields of IFC-02 and `date` null, sorted last. Titles are in the system language, as for the entities.
- `tax_rates`: the tax periods (`valid_from`, `rate`), so the form can show gross and net while typing.
- `billing_periods` (0.7.0): for each contract with billing data, the billing periods that ended before today, each with `contract_id`, `start`, `end` and `bill_id` (the matched bill, DAT-18, or null), sorted by `end`, newest first, ties by `contract_id` descending. A period still running today is not listed. The panel thus needs no period rules of its own; a bill whose ID appears in no entry is unmatched.

*Unchanged in 0.10.0:* `deadlines` still holds deadlines of every state, because the bill list in "History" shows the check state of past periods (CFG-21); the panel shows only `open` ones outside that list [D-163].

**IFC-16 `household_contracts/validate` (0.4.0):** fields `service_id`, `data` (a draft in the export format) and optional `language` [D-56]. It runs the dry run of `import_history` and returns:

- `valid`;
- `findings`, each with `path`, `code` and `message`. `path` uses the draft's list indexes and field names, for example `contracts[2].price_periods[0].valid_from` or `tax_periods[1].rate`; import-level findings name the import field (`format_version`, `category`, `contracts`, …). `message` is the domain's error text for `code` (`exceptions.<code>.message`, as in the flows, CFG-13) in `language`, default the system language, with the path as the field;
- `gaps`, also for an invalid draft once the draft could be read;
- `changes` (from 0.7.0 bills with `type` `bill`, their `bill_id` and `contract_key`);
- `deadlines` with the lists `added`, `changed` and `removed` (past ones excluded as in CFG-03); a changed record carries `previous` with its old `date`, `remind_on` and `effective`. From 0.7.0 `removed` includes the bill check of a period that a new bill settles (DLN-09).

Draft rules:

- An entry without its ID (`contract_id`, `period_id`, `notice_id`, `bonus_id`, `advance_id`, from 0.7.0 `bill_id`) is new, and a new contract without `contract_key` gets the next key on save. IDs handed out by a validation are for display only; the save hands out its own.
- A price component counts its `gross` only together with `includes_tax` true: the server then takes `gross` (≤ PAR-10 decimal places) and replaces `net`, for a taxed component with gross ÷ (1 + rate/100), the rate on `valid_from` from the draft's tax periods, rounded half-even to 10 decimal places, for an untaxed one with gross itself. Gross entry therefore behaves exactly as in the flows (CFG-04) [D-52]. Without `includes_tax`, `gross` is ignored, so a component sent back unchanged keeps its stored net; neither key is stored [D-57].
- A gross entry that fails (`required`, `invalid_value`, `too_many_decimals`, `no_tax_period`; from 0.8.0 also an amount not below PAR-26 and an arithmetic error of the conversion, both `invalid_value`) is reported at the path ending in `.gross`; the component is checked further with a stand-in net, whose own findings are dropped, so the other findings of the draft are still reported.
- As in `import_history`, a malformed field (a wrong type or an unparsable date) stops reading the draft; only that finding is reported.
- From 0.8.0 a draft larger than PAR-07 allows (1 MiB as compact UTF-8 JSON) gives only the finding `import_limit` at `data`, and the collection limits of PAR-07 apply as for an import (IFC-06).

**IFC-17 `household_contracts/save` (0.4.0):** fields `service_id`, `data`, `revision` and optional `language` [D-56].

- If `revision` no longer matches the stored service, because a flow, an action, an import, the deadline evaluation or another browser changed it meanwhile, the save is rejected with the error `stale` and nothing changes [D-53, D-58].
- An invalid draft is not stored. The result is successful and carries `saved` false with the whole IFC-16 payload [D-55].
- Otherwise the draft is applied as IFC-16 validated it (ARC-09), and the result carries `saved` true, `changes` and the new `revision`, taken after the recomputation. An unchanged draft stores nothing and returns `changes` empty and the same revision.

**IFC-18 `household_contracts/subscribe` (0.4.0):** without fields. After every store change, from any source, it sends `{service_id, revision}` for each changed service; `revision` is null when the service was removed. After the panel's own save, the message carries the revision that the save returned, so the panel can tell its own save from a change elsewhere [D-53]. It needs a loaded hub only to start and survives a reload of the hub; it ends with the standard `unsubscribe_events` or when the connection closes.

**IFC-19 `household_contracts/costs` (0.5.0):** the cost overview of a calendar year (CAL-15 to CAL-18) [F-48].

- Fields: `year` (an integer, from `first_year` to the current year) and optional `language`, which is accepted and not used: the response holds no texts, only codes the panel translates [D-69].
- Admin-only. The errors and their format follow the common rules of the websocket commands: `unauthorized`, `not_loaded`, `invalid_format` for a `year` that is not an integer, and `year_out_of_range` (translation key `year_out_of_range`, placeholder `key` = the year) for a year before `first_year` or after the current year.
- Response (amounts are floats of the exact values, positive for costs and for income; null means "not available", never zero):
  - `year`, `today`, `currency`, `current` (whether it is the current year), `first_year` (the year of the earliest contract start, at most the current year);
  - `services`, sorted by group (CAL-15), category, then name. Per service: `service_id`, `name`, `category`, `group`, `unit` (`kWh`, `m³` or null), `meter` (whether one is bound), `income` (feed-in, CAL-18), `months` (twelve, CAL-15 to CAL-17, `month` as `YYYY-MM`), `total` (the year; in the current year the actual amounts are the year so far, with the projected rest, `expected_total`, the sum of the expected bonuses and the `year_to_date` comparison), `average_unit_price`, `incomplete_months` and `bonuses_expected` (CAL-16, empty in past years);
  - `groups` and `household`: per group and for the household, the costs and the income summed over their services with months and totals, and for the household `net` (CAL-18) with its comparisons;
  - `previous`: the totals of Y − 1 for the household's costs, income and net, or null;
  - `errors`: the services left out because their stored data cannot be read (`unreadable`), their meter cannot be read (`meter_unreadable`, any error of the meter read; a cancellation is not caught) or their figures cannot be computed (`calculation_failed`; from 0.8.0 any calculation error of one service, which before could fail the whole command), each with `service_id`, `name` and `code`, sorted by name [D-70].
- Computed in the executor (ARC-03) for all services at once, with one reading of the meter per service and call, from 1 January of Y − 1 (in the current year from the earlier of that and today − 366 days) to the earlier of 31 December of Y and yesterday, and only when the year is current or a base is not cached.
- Cache [D-65, D-71]: the *base* of a past year (its actual month figures and bonuses) is cached per service and store revision (D-53 hash), for at most PAR-16 years, the least recently used year leaving first; responses and the current year are never cached. A rewrite of a service's consumption cost statistic (ENE-08, the hourly job included) drops that service's cached years from the year of its first rewritten day on, a full rewrite all of them; a change of the time zone drops everything, and a new runtime starts empty. A computation that overlapped a drop stores nothing.
- The command is not part of interface version 1 (D-54).

**IFC-20 `household_contracts/compare_offer` (0.6.0):** *Removed in 0.10.0* (REM-01) [F-87].

**IFC-21 Calendar entity (0.6.0) [F-56]:**

- One `calendar` entity of the hub, on the hub device with the open-deadlines entity. Translated name "Deadlines"; entity ID `calendar.household_contracts_deadlines` in every language (as D-16); unique ID `<entry_id>_deadlines_calendar` (ARC-05); icon `mdi:calendar-month`; not polled.
- Read-only: it offers no feature to create, change or delete events, so Home Assistant refuses such requests (18.1).
- `event`: the event in progress today, else the next one (the earliest by start, then `uid`). The entity's state follows Home Assistant's calendar rules: on while an event is in progress.
- Events of a requested range: all events of IFC-22 that overlap it, sorted by start, then `uid`.
- Updated after every recomputation (ARC-02), so at the daily tick and after every store change.
- The attributes of the current event are not recorded (as D-12): Core leaves only `description` out of the recorder, so the entity itself excludes `message`, `all_day`, `start_time`, `end_time`, `location` and `description` (18.1). The state and the name are recorded.

**IFC-22 Calendar events (0.6.0) [F-57]:**

- One all-day event per deadline: each listed deadline (DLN-02 record) and each completed deadline whose basis still exists, with its date computed from that basis (as IFC-15). Skipped deadlines and completed ones whose basis is gone are not shown [D-81].
- Start = `date`, end = `date` + 1 day (exclusive, Home Assistant's form of an all-day event); `uid` = the deadline key (DLN-03), so a reopened deadline keeps its event.
- `summary`: the DLN-02 `title` in the system language; for a completed deadline followed by " – " and the translated mark "done".
- `description` [D-79], one line each, labels from the integration's translations in the system language (D-84), dates as `YYYY-MM-DD`: the kind label; "Takes effect: " with `effective`; "Reminder from: " with `remind_on` (listed only); "Contract: " with the contract label of DLN-02 (supplier and tariff); for a completed deadline "Decision: " with the decision label and "Completed on: " with the completion date.
- No amounts (`annual_cost_change` is left out), no location and no recurrence (until 0.10.0 also no `source_ref`, which is removed by REM-02).

**IFC-23 Interface version in release 0.6.0:** Release 0.6.0 keeps interface version 1. The calendar entity is a new entity, which is a compatible addition (IFC-05); its texts are not part of the interface, its `uid` is the deadline key. IFC-20 is a panel command and not part of interface version 1 (D-54). Deadline records, events and actions are unchanged [D-80].

**IFC-25 `household_contracts/compare_bill` (0.7.0):** the comparison of one bill (CAL-25, CAL-26) [D-94].

- Fields: `service_id`, `contract_id`, `bill` (DAT-18, from the draft or as stored, with or without `bill_id`; amounts as numbers or decimal strings) and optional `language` for the finding messages (D-56).
- Admin-only. The errors and their format follow the common rules of the websocket commands: `unauthorized`, `not_loaded`, `unknown_service`, `invalid_format` (`bill` not a mapping), `unknown_contract` (placeholder `key` = the contract ID; no stored contract with this ID in the service, so also a contract of the draft not yet saved), `meter_unreadable` and `calculation_failed` (placeholder `field` = `bill`), which name no amount.
- An invalid bill is a successful result with `valid` false, `service_id`, `contract_id` and `findings` (`path`, `code`, `message`; paths start with `bill.`), as for IFC-20. The checks are those of DAT-18 against the stored contract, without the check of a duplicate `period_end`, which the draft decides. As in IFC-16, a malformed field is the only finding (`invalid_value`).
- Response of a valid bill (amounts are floats of the exact values; null means "not available", never zero):
  - `valid` true, `service_id`, `contract_id`, `today`, `currency`, `unit` (`kWh`, `m³` or null for a category without unit prices);
  - `period`: `start` (null when unmatched), `end` (= `period_end`) and `matched`; `range`: null for an unmatched bill without billed dates, else `first`, `last` and `billed_dates` (whether R comes from the bill's dates);
  - `own` (CAL-25; null exactly when `range` is null): `consumption`, `consumption_kwh` (gas in m³ with a bill in kWh), `costs`, `costs_at_billed_consumption`, `scale`, `scale_refused`, `advances`, `instalments` (their number), `credits`, `balance`, `balance_at_billed_consumption`, `days`, `days_without_price`, `days_without_meter` (null without a meter), `complete`;
  - `bill`: the bill's figures as floats with `bill_id` (or null), the dates, `consumption` as typed, `consumption_unit`, `consumption_in_unit` (in `unit`, converted for a bill in kWh, null when refused), and its `balance` with `balance_derived` (CAL-26);
  - `deviation`: `consumption`, `total`, `advances` and `balance`, each null or `amount`, `percent`; `consumption_effect`, `price_effect` (CAL-26).
- Computed in the executor (ARC-03) with one reading of the meter for R. Nothing is stored or cached, and the service's revision does not change.
- The command is not part of interface version 1 (D-54).

**IFC-26 Interface version in release 0.7.0:** Release 0.7.0 keeps interface version 1 [D-97]. The kind `advance_check` and the record field `balance_direction` are compatible additions (IFC-05, D-31); so are the attributes of IFC-12 and the response fields of IFC-13. Events carry `balance_direction` but no amounts, threshold or range. IFC-25 is a panel command and not part of interface version 1 (D-54); the export key `bills` follows the rules of IFC-06 for additive keys.

**IFC-27 Decisions of a deadline (0.11.0) [F-105]:** Each record in the `deadlines` attribute carries `decisions`, a list with one entry per decision `complete_deadline` accepts for its kind, in the order `keep`, `switched`, `cancelled`:

- `decision`: the value for `complete_deadline`.
- `label`: its text in the system language, like `title` (DLN-02). `keep` reads "Received" for a `bonus_check`, "Checked" for a `bill_check`, "Reviewed" for an `advance_check` and "Keep" otherwise (`selector.deadline_decision`, else `selector.decision`).
- `end`: `none` (a given `end` is rejected), `optional` or `required`.
- `default_end`: only with `optional`, the day the action would set today without `end`.

| Kind | `keep` | `switched`, `cancelled` |
|---|---|---|
| `cancel_by`, `special_cancel_by` | `none` | `optional` |
| `price_guarantee_end` | `none` | `required` |
| `term_end` | not offered | `none` |
| `bonus_check`, `bill_check`, `advance_check` | `none` | not offered |

One table (`core/deadlines/decisions.py`) is the source for the record and for the check of IFC-04 [D-210]. Like `annual_cost_change` (DLN-08), `decisions` is not in events, not in the `updated` comparison and not in the completed record that `complete_deadline` returns; a `default_end` that moves with the day therefore fires nothing.

**IFC-28 Services without evaluated deadlines (0.11.0) [F-105]:** The attribute `unevaluated_services` of the open-deadlines entity lists, sorted, the `service_id` of every service that the last recomputation skipped (ARC-02, IFC-07 `service_not_evaluated`); otherwise it is an empty list. It is set together with `deadlines`, so no state shows an incomplete list with an empty attribute, also right after a start. The deadlines of a named service are unknown, not settled: a consumer keeps its tasks. While the entity is `unavailable` or `unknown`, nothing is known about any service.

**IFC-29 Who may reopen (0.11.0) [F-105]:** Every user may call `reopen_deadline` for a completed key when all of these hold; otherwise only an administrator may (`Unauthorized`). Calls without a user, such as an automation's, count as an administrator's, as before.

- Today is the day of the completion or at most PAR-30 days after it.
- The completion stored `completed_end` (DAT-11). Completions of earlier releases did not; nothing is filled in afterwards.
- If the completion changed the contract, the contract's `end` and `outcome` are still `completed_end` and the decision.
- If it set a bonus's `received`, that day is still the one it set, has been cleared, or the bonus no longer exists [D-212].

The rule is checked on the stored data inside the write (ARC-09), so an edit made at the same moment is not lost. A key that is not completed gives `not_completed`, an unknown one `unknown_key`, for every user. Interface version 1 stays: the additions of IFC-27 and IFC-28 are compatible (IFC-05), and IFC-29 only allows more.

## 7 Energy dashboard and statistics

**ENE-01 Price entity:** The user selects the price entity (IFC-01) as the entity with the current price for grid import, grid export, gas or water. Because it belongs to the service, a supplier switch needs no change there [F-16]. Its state changes at local midnight when a period, tax rate or conversion value takes effect, and at once after an edit that affects today. The Energy dashboard converts between units of the same kind (m³ and litres, kWh and Wh) and prices each meter change with the price at that moment, never recalculating the past (18.1). Consequently: corrections of past prices do not change booked Energy dashboard costs (R-01; from 0.2 the consumption cost statistic can be chosen instead, ENE-09); consumption during a gap (`unknown`) or a downtime is priced with the first price in force afterwards; during a gap the Energy validation reports the price entity as non-numeric.

**ENE-02 Fixed-cost statistic [F-13, D-11]:** For each service with at least one fixed component, the gross fixed costs (CAL-07) are written with `async_add_external_statistics`:

| Metadata | Value |
|---|---|
| `statistic_id` | `household_contracts:fixed_costs_<service_uuid hex>`; contains no name |
| `source` | `household_contracts` |
| `name` | "<service name>" + translated "fixed costs" in the system language; updated on rename |
| `unit_of_measurement` / `unit_class` | Household currency / `None` |
| `mean_type` / `has_sum` | `StatisticMeanType.NONE` / true |

One row per day from the first contract start to today: `start` = local midnight of the day in UTC, rounded up to the full hour; `sum` = `state` = cumulative gross fixed costs from the first contract start through that day, converted from the exact value (CAL-01). Days without a contract add nothing. No future rows.

**ENE-04 Rewrite on change:** A change affecting day d rewrites the rows from d through today in one import (rows with an existing `start` are updated, 18.1); at most about 10,000 rows. If the first contract start moves later, earlier rows are cleared with a ranged `async_clear_statistics`; if no contract or no fixed component is left, or the first contract starts after today, the statistic is cleared or not created.

**ENE-05 Daily append and catch-up:** The daily tick writes the new day's row. At setup the last stored row is read (`get_last_statistics` [D-30]); if it is missing or differs from the computed value, the service is rewritten in full. A change of the Home Assistant time zone (`EVENT_CORE_CONFIG_UPDATE`) clears and rewrites all statistics; one made while Home Assistant was stopped is detected through the last row's `start`.

**ENE-06 Removal [F-21]:** Removing a service clears its statistic together with its store data (STO-04).

**ENE-07 Consumption cost statistic (0.2) [F-26]:** For each service with a meter, written with `async_add_external_statistics`:

| Metadata | Value |
|---|---|
| `statistic_id` | `household_contracts:consumption_costs_<service_uuid hex>`; for `electricity_feed_in` `household_contracts:feed_in_revenue_<service_uuid hex>` |
| `source` | `household_contracts` |
| `name` | "<service name>" + translated "consumption costs" or "feed-in revenue" in the system language; updated on rename [D-41] |
| `unit_of_measurement` / `unit_class` | Household currency / `None` |
| `mean_type` / `has_sum` | `StatisticMeanType.NONE` / true |

One row for each hour with a meter row, from local midnight of the first contract start to the last complete hour [D-34]: `start` = the meter row's `start`, and `sum` = `state` = cumulative gross consumption costs from the first contract start through that hour. Revenue is positive. Hours before the first contract start, and hours without a meter row, have no row. No future rows. A service without contracts, or whose first contract starts after today, has no consumption cost statistic (as ENE-04).

**ENE-08 Rewrite and hourly update (0.2):**

- A change that affects date d rewrites the rows from local midnight of d. Such changes are a price period, tax rate, conversion value, contract date or price notice. A meter change, a change of the first contract start or a change of the Home Assistant time zone rewrites in full [D-36, D-38].
- A rewrite clears the rows from its start and imports them again, so rows of meter hours that disappeared disappear too.
- An hourly job at minute 15 rewrites the rows from local midnight of the previous day up to the last complete hour. This picks up meter rows that arrive late. Meter rows changed further back are picked up only by a rewrite from their day or in full [D-39].
- At setup the last stored row is compared with the computed value, as in ENE-05; if it is missing or different, the statistic is rewritten in full.
- Writes go in imports of at most 10,000 rows. Meter reads run in the recorder's executor after waiting for its queue (D-30).

**ENE-09 Use in the Energy dashboard (0.2, informative, tested by T-ENE-07):** The Energy dashboard accepts any statistic with a sum as the "statistic tracking the total costs" (`stat_cost`) of grid import, gas or water, and as the compensation (`stat_compensation`) of grid export (18.1). With the consumption cost statistic chosen there instead of the price entity, the dashboard shows the costs from the first contract start, and a corrected price corrects past costs (R-01 no longer applies to that source). The Energy source and DAT-13 must then use the same meter statistic, or costs and consumption do not match. The price entity stays for automations and for users who keep the Energy dashboard's own calculation.

**ENE-10 Removal (0.2):** Clearing the meter, removing the service (STO-04) or removing the hub clears the consumption cost statistic. At setup the statistic of a service of a DAT-13 category without a meter is cleared, as in ENE-04.

## 8 Configuration UI

**CFG-01 Hub flow:** One step showing the currency from the Home Assistant configuration; creates "Household". A second hub is refused. Options: default lead days (PAR-01 to PAR-04; PAR-11 from 0.2, CFG-06; PAR-13 and PAR-14 from 0.3, CFG-07); from 0.7.0 the advance warning with PAR-20, PAR-21 and PAR-23 (CFG-23); from 0.10.0 grouped in sections (CFG-23).

**CFG-02 Service create flow [F-18]:** Name, category and, for gas, `gas_unit`. It creates only the subentry with this master data; everything else is added through "Reconfigure".

*Amended (0.10.0) [F-89, F-102]:* after name, category and, for gas, `gas_unit`, a last step "Tax rate" ("Steuersatz") writes the service's tax periods together with the subentry; contracts and everything else are entered in the panel.

- *Tax periods,* in this order [F-102]:
  1. copied from a service of the same category;
  2. else copied from a service in the same tax group: electricity, internet and mobile form one group, gas and heat another;
  3. else one period from 2000-01-01 with the category's pre-fill of DAT-03 (country DE; elsewhere 0 % and editable).

  Water, insurance, feed-in and other copy only from their own category. With several candidates the source is the service of the same category first, then the group's other categories in category order, then the name (case-folded), then the service ID [D-173].
- *The step shows* the rate today and where it came from, for example "19 %, übernommen von „Strom“", with a field to change today's rate. A changed rate replaces the rate of the period in force today; other copied periods stay; with none in force today, a period from 2000-01-01 is added [D-174].
- *Its description says* that contracts are entered in the panel, with a link to `/household-contracts`; the user step and the reconfigure menu carry the link too [D-182].
- The create flow aborts with `hub_not_loaded` when the hub is not loaded, because the tax periods are written to the store [D-178]; the abort `finished` reads "Nothing was changed." [D-183].

**CFG-03 Service reconfigure menu:** *Amended (0.10.0) [F-89]:* the menu holds "Rename" and, for the categories of DAT-13, "Meter" (CFG-06) only (REM-03); deleting a service stays Home Assistant's own subentry deletion. Reconfigure needs the loaded hub; flow shape [D-27]. The changes are written through the one write path (ARC-12). *Removed in 0.10.0* (REM-03) [F-89]: the editing of tax periods, conversion periods, contracts, price periods with their components, notices, bonuses and advance payments in this menu, its deadline display, and the collection editor of 0.8.0 [D-118, D-119]; from 0.4.0 to 0.9.x the panel edited the same data and the menu was the fallback [F-41].

**CFG-04 Amount entry [D-21]:** *Amended (0.10.0):* removed as a flow rule with the contract editor of the reconfigure menu (REM-03); its amount rules hold for the panel (CFG-11, IFC-16): at most PAR-10 decimal places; a gross entry is converted to net with the tax rate on `valid_from`, rounded half-even to 10 decimal places, so the gross shown afterwards equals the entry at display precision; without a tax rate on `valid_from` the entry is refused; an unchanged amount keeps the stored net; from 0.8.0 an amount not below PAR-26, and an arithmetic error of the conversion, are refused as `invalid_value`. Until 0.10.0 the flows entered amounts with number selectors (box mode, step `any`), converted with `Decimal(repr(value))`, and showed net and gross in a confirmation step.

**CFG-05 Texts:** Flow steps, menus, errors, entity names, repair issues, action descriptions and deadline kind labels in English and German. Labels composed in code (deadline titles, item lists in flows) use the system language; flows do not know the browser language. *Amended (0.10.0):* the field description of the source reference is removed with the field (REM-02); the translations of flow-only selectors are removed with the contract editor (REM-03) [D-175].

**CFG-06 Reconfigure additions (0.2):**

- *Meter* is offered for the categories of DAT-13. It uses an optional statistic selector next to a "no meter" switch, which clears the meter [D-36]. It checks DAT-13 and shows the first date with meter data: the local date of the meter's first hourly row, "–" without rows.
- *Bonuses of a contract:* *Removed in 0.10.0* (REM-03) [F-89]; bonuses are entered in the panel (CFG-35, CFG-37).
- Hub options gain PAR-11.
- The texts of CFG-05 cover the new steps, errors, the kind label `bonus_check`, the statistic names and the repair issue.

**CFG-07 Reconfigure additions (0.3):**

- *Advance payments of a contract:* *Removed in 0.10.0* (REM-03) [F-89]; advances are entered in the panel (CFG-37), with the interval and "Paid in arrears" (`in_arrears`, DAT-15) [F-36].
- *The contract step's billing fields and its lead-day override for `bill_check`:* *Removed in 0.10.0* (REM-03, REM-04); billing is entered in the panel's contract form (CFG-11).
- Hub options gain PAR-13 and PAR-14.
- The texts of CFG-05 cover the new steps, fields, errors (`advance_outside_contract`), the kind label `bill_check`, the entity "Expected balance" and the action `forecast_balance` with its errors.

**CFG-08 Panel basics (0.4.0):**

- The panel opens at `/household-contracts`, from the sidebar entry "Contracts" (ARC-07) or the "Open" button on the integration page.
- In the narrow layout (phones), a menu button opens the sidebar (event `hass-toggle-menu`); tables scroll horizontally (until 0.8.0; amended by 0.9.0, below).
- Texts come from the category `config_panel` of `translations/en.json` and `de.json`, loaded with `hass.loadBackendTranslation`. They are shown in the user's language; dates and amounts are formatted with the user's locale and the household currency.
- Colours follow the theme (light and dark).
- Every control can be reached and operated with the keyboard, and has a label. Dialogs are native `<dialog>` elements, which keep the focus inside.
- *Addition (0.8.0):* every command error is shown with the panel's translated text for its `code`, `config_panel.error.<code>` (one key per error code of the commands), else `config_panel.error.other` with the server's message; errors are told apart by `code`, never by their text, so for example `not_loaded` is recognised in the bill form (CFG-21) (review U-21, U-28).
- *Addition (0.8.0):* a malformed address in the panel's route opens the overview; the backend's `link.url` (IFC-14) is linked only as a path on the same Home Assistant (review U-30, U-32).
- *Amended (0.9.0):* on a viewport narrower than PAR-27, the lists show as cards instead of tables that scroll horizontally (CFG-30); the dialogs use the shell of CFG-25. The switch between the narrow and the wide layout is made by a controller and a class in each element that switches, not by media queries in each style sheet; only the touch size `--hc-touch-min` uses a media query. Home Assistant's own `narrow` (870 px) still decides only the menu button and the page padding [D-140]. Above PAR-27 the costs table (minimum 720 px) and the timeline track (560 px) keep their minimum widths, so in a window between PAR-27 and about 770 px they still scroll sideways: "tables scroll horizontally" is replaced for the narrow layout only [D-149].
- *Amended (0.9.0):* the panel passes its pages a narrow context instead of `hass`: `ws` (`callWS`, `connection` and `language`, made by `pageWs()` in `core/api.ts`; commands go through the newest `hass`), the currency, the locale and the translator; `hass` stays on the panel element only. A new `ws` is made only with a new connection or language, so the draft controller subscribes again only then; a new `hass` that leaves the context as it is renders nothing (review U-23) [D-154].
- *Amended (0.10.0):* below PAR-27 no table remains (CFG-39); with the timeline removed (REM-05) only the costs table keeps a minimum width above PAR-27 (D-149). The service controller (CFG-12) takes the place of the draft controller.

**CFG-09 Overview (replaced in 0.10.0) [F-91, F-98]:** Until 0.10.0 the overview was one card per service, grouped by category, with the data of IFC-14, marked "no contract", with the number of gaps, "repair issues" or "stored data unreadable" (0.4.0; from 0.8.0 a skipped service showed both), with a link to add a service on the integration page [F-40]. From 0.10.0:

- **Layout:** one card holding a list, centred, at most PAR-29 wide, styled like Home Assistant's settings lists. Each service is one row; the whole row is one link with a chevron, 56 to 72 px high, and opens the service page. The row's accessible name contains the service, the monthly cost and the next step.
- **Row content:**

  | Column | Content |
  |---|---|
  | Service | The service name. |
  | Contract | The supplier and tariff of today's contract, on a secondary line. |
  | Cost | "≈ <amount>/Monat" (CAL-27, IFC-14 `monthly_cost`), with "nur Grundkosten" when the basis is `fixed_only` for a category with unit prices. |
  | Next | Exactly one entry, the first that applies [D-172]. |

- **The "Next" entry,** in this order:
  1. the stored data cannot be read (from 0.8.0 also a service skipped by the recomputation, IFC-07);
  2. no contract today ("Kein Vertrag – erfassen");
  3. gaps or another repair issue;
  4. an advance warning ("Nachzahlung ≈ … erwartet");
  5. the earliest open deadline with its date and short kind name (CFG-40);
  6. otherwise "–".

  Items 1 to 4 are marked by an icon and a word, not by colour alone. Further problems show on the service page [D-172].
- **Total row:** "Gesamt ≈ <sum>/Monat" closes the list. It shows only with two or more services that have a cost. Income (feed-in) is subtracted and its row shows its amount as "Einnahme" [D-160]. A service without a cost is not counted, and the total says "ohne <n> Leistungen".
- **Categories:** the services are sorted by category, then name. A category heading is shown only when the category holds two or more services.
- **Removed from the overview:** the intro text, the meter badge and the "open deadlines" badge; the price per unit, the fixed price per year, the guarantee and the next possible end; the balance and its range. The service page shows them (CFG-10).
- **Adding a service:** a small button "Hinzufügen" in the page header links to the integration page [F-40].
- **Phone:** below PAR-27 each service is a card of three lines: name and cost, contract, "Next". The total is the last card.
- **Costs tab:** the tabs "Verträge" and "Kosten" stay (CFG-14).

**CFG-10 Service page (replaced in 0.10.0) [F-92, F-97]:** Until 0.10.0 the page showed a header with the service name, its category and a link to the integration page [F-40]; a timeline of the contracts with gaps and marks, selecting a contract; sections for the selected contract (price periods gross and net, notices, bonuses, advances, billing with the expected balance and the bills) and for the service (tax periods, conversion periods, the deadlines of every state, read-only [F-42]); inactive entries marked; from 0.9.0 as tables with one overflow menu per entry and cards below PAR-27, with Save and Discard in the draft bar (0.4.0, 0.7.0, 0.8.0, 0.9.0). From 0.10.0:

- **Header:** "← <service name>" and one ⋮ menu (design review, point 11). The menu holds "Umbenennen", "Zähler" and "Leistung löschen"; each links to the integration page (IFC-14 `link`) and says so: "(Integrationsseite)" [F-40]. The category badge and the long link go. The menu reaches the panel element, which owns the heading and the top bar, as an event `hc-page-head` [D-192].
- **Order of the page:**
  1. "Current" (CFG-35), with the task buttons (CFG-37); a future contract is listed above it (CFG-36);
  2. the expected balance (CFG-20), only with a contract in force today [D-198];
  3. "History" (CFG-36), collapsed;
  4. "Advanced" (CFG-36), collapsed.

  Sections without content are not shown.
- **A service without a contract** shows one centred empty state: "Noch kein Vertrag" and the button "Vertrag erfassen" (CFG-37, "New contract" without predecessor). Below it, the service's tax rate from the creation step (CFG-02) [F-102] is shown, with "ändern" opening "Advanced".
- **Gross only:** amounts on the page are gross. Net amounts appear only in the forms [D-170].
- **Deadlines:** only open deadlines are shown, in "Next" (CFG-35); completed and skipped ones are shown nowhere on the page, except the check state of past billing periods in the bill list (CFG-21) [D-163]. No contract key and no source reference is shown anywhere on the page.
- **Kept:** from 0.8.0, a change of service resets the page's state (review U-20).

**CFG-11 Forms (0.4.0):**

- Each item has a dialog form with the fields of chapter 3, the same limits as the flows, and native date inputs. When a contract form is applied, fields hidden by the choices are cleared: `renewal_notice` unless the renewal is `indefinite`, `renewal_months` unless it is `fixed`, `special_window` unless the preset is `window`.
- Amount entry follows CFG-04. Price components can be entered gross or net (per component, default gross). The other value is shown while typing, using the tax rate on `valid_from` from `tax_rates`. A component whose amount was typed gross is sent as `gross` with `includes_tax` true; every other component is sent with its `net` only, so an untouched amount keeps its stored net, also when `valid_from` moves to another tax rate (IFC-16). Bonus and advance payment amounts are entered as paid.
- *Shared form rules (0.8.0):* the item form, the bill form (CFG-21) and, until 0.10.0, the offer (CFG-17) use the same parsers and field controls; from 0.10.0 also the task forms (CFG-37). Integer fields accept digits only, and an integer out of its range is reported as `invalid_value` [D-125]. The help text of a field is linked to its input (`aria-describedby`) and required inputs are marked `required`, while the forms keep their own validation [D-126]. The gross/net switch of a price component rounds the other amount to PAR-10 decimal places; without a tax rate the typed text stays [D-130].
- *(0.9.0):* each form renders its own dialog shell (CFG-25) [D-137]; its fields are grouped with summaries, a price component is one line that expands to its editor, and the gross/net switch is a segmented toggle (CFG-27); help texts are behind an info button (CFG-28); cancelling a changed form asks first (CFG-32). The fields, their limits, their validation and the payload are unchanged. Deleting asks through the confirmation of CFG-25, with the danger tone.
- **Follow-up contract** (until 0.10.0; replaced by the task "New contract", CFG-37): creates a contract starting the day after the selected contract's known last day (`end`, else E₁ for renewal `none`) and opens it in its form. When that contract has no known last day yet, it asks for its end first, as completing a switch does; this sets only `end`, not `outcome`. Supplier, tariff, `minimum_term`, `notice_period`, `renewal`, `renewal_notice`, `renewal_months`, `special_preset` and `special_window` are copied; `first_term_end`, the guarantee, billing fields, lead days and `outcome` are not, and the price periods are left empty.
- **Copy price period** (until 0.10.0; the entry lists offer only "Edit" and "Delete", and new prices are entered with the task "Price change", CFG-35, CFG-37 [D-200]): asked for a new `valid_from` and creates a period with the components of the selected one; `valid_to` and `source_ref` stay empty. It opens in its form.
- Deleting asks for confirmation and names what is deleted with it. For example, a contract is deleted with its periods, notices, bonuses, advances and bills (0.7.0), and a price period with its components, while the notices linked to it lose their `period_id`.

*Amended (0.10.0):*

- **Contract form, visible fields:** "Anbieter" and "Tarif"; "Beginn"; "Erstlaufzeit", one control for the initial term: a segmented toggle "Monate | bis Datum" with one input, which writes `minimum_term` or `first_term_end` and clears the other; a stored contract with both shows both until a mode is chosen, so an unchanged save changes nothing [D-203]; "Kündigungsfrist"; "Preisgarantie bis".
- **"Mehr" (one group):** "Ende"; renewal with `renewal_notice` or `renewal_months`; the guarantee type; the special-cancellation preset; billing; "Ergebnis" (`outcome`), shown only when an end is set [D-168] or an outcome is already stored, so that a stored outcome survives an unchanged save [D-196].
- **Defaults:** `renewal_notice` prefilled with 1 month instead of a help text, and the guarantee type "eingeschränkt" for energy categories, apply to new contracts, which are created through "Neuer Vertrag" or "Vertrag erfassen" (CFG-37) [D-202]. The contract form edits stored contracts only and shows their stored values, because a prefill there would change unchanged saves (deviation recorded in 18.2).
- **Summary of "Mehr":** the end when set, the renewal and the billing ("jährlich, ab Vertragsbeginn" by default). The special-cancellation preset is not in the summary, and its select's empty option reads "Standard der Kategorie" instead of "Standard (<category>)", because the form values do not carry the category's name (deviation recorded in 18.2).
- **Removed fields:** the source reference (REM-02) and the reminders (REM-04).
- **Price components** are typed as on the letter (CFG-34). The gross/net toggle moves into the component's "Mehr"; amounts are typed gross by default [D-170].
- The contract form edits the contract's own fields; its lists of child entries come from the data read last, so a form that became stale never overwrites entries changed elsewhere [D-194].
- Every form saves its own change at once (CFG-12).

**CFG-12 Saving (replaced in 0.10.0) [F-90, F-96]:** Until 0.10.0 changes went to a draft of the open service, validated through IFC-16 at most once per PAR-15 with findings at their fields, on table rows and in a list at the top; "Save" showed a preview of the changes and deadlines before IFC-17; "Discard" dropped the draft; a leave guard asked before unsaved changes were left; on `stale` the page offered to reload without merging [D-53]; from 0.8.0 sequence numbers and a subscription retry, held by one draft controller; from 0.9.0 the draft bar (CFG-31) [F-39]. From 0.10.0:

- **No draft:** there is no draft of the service any more. Each form, whether task form, item form, bill form or date question, saves its own change, and nothing else is pending on the page.
- **While typing:** at most once per PAR-15, the form validates its candidate, the whole service with its change (ARC-09), through IFC-16. Findings appear at their fields. A finding in another part of the service, such as a gap the change creates, appears as a line at the top of the form. The deadline effect appears as lines above the footer:
  - "→ neue Frist: <kind> bis <date>";
  - "→ verschoben: <kind> auf <date> (bisher <date>)", only when the date changes [D-197];
  - "→ entfällt: <kind> <date>".

  For a price change one more line adds "≈ <+/−amount>/Jahr" when the record carries `annual_cost_change` (DLN-08) [D-197].
- **"Speichern" (save):** it calls IFC-17 with the revision the page holds; there is no preview dialog.
  - *Saved:* the dialog closes, the page reads the service again, and a message "Gespeichert" names the deadline effect. It is announced (`aria-live`) and the focus returns to the button that opened the form (design review, point 14).
  - *Not saved:* the form stays open with the findings.
- **Stale** (`stale`, or IFC-18 reports another revision while a form is open) [D-162]: the page reads the service again; the form applies its entries to the new data and validates again; it says "Inzwischen geändert – bitte prüfen und erneut speichern", and its input is kept. The form finds its entry again by the entry's ID field (`contract_id`, `period_id`, …), else by its value, else by its index; an entry deleted elsewhere closes the form with a message [D-190].
- **Deleting** asks first (CFG-25, danger tone) and then saves at once.
- **Removed:** the draft bar (CFG-31), the page-wide Discard, the save preview and the findings list at the top of the page.
- **Leave guard:** it holds only while a changed form is open (CFG-32): through the page's back arrow and links, a route change of Home Assistant, any link of the same origin, the sidebar included, and closing or reloading the tab.
- **Kept from 0.8.0:** sequence numbers, so only the latest answer is applied (review U-22, U-26), and the retry of a failed subscription, after a delay that doubles from 30 s up to 5 minutes and after a reconnect (review U-25). The draft controller becomes a service controller, which loads, subscribes and saves one change (ARC-13).

**CFG-13 Texts (0.4.0):** All panel texts, field labels, confirmations and finding messages in English and German (CFG-05), in the category `config_panel` with equal keys and placeholders in both languages; every key the panel uses exists. Finding messages are the `message` of IFC-16, which reuses the error texts of the flows, in the user's language (`language` = the user's language) [D-56]. From 0.8.0 the command errors have their own texts in `config_panel.error` (CFG-08). From 0.9.0 the labels, group names and summaries, states and confirmations of CFG-25 to CFG-33 are in `config_panel` too (37 new keys in both languages; none removed or changed). *Amended (0.10.0):* removed features take their keys with them and no key is left unused; `config_panel` went from 614 to 488 keys in each language (94 added, 220 removed), with equal key sets (CFG-40, T-CFG-24) [D-209].

**CFG-14 Tab "Costs" (0.5.0) [F-44, F-48]:**

- The start page of the panel gets two tabs, "Contracts" (the overview of CFG-09) and "Costs", operated as tabs with the keyboard (arrow keys). The selected tab is held in the panel element only: not in the URL, and nothing is stored (SEC-08).
- The Costs tab reads IFC-19 and has:
  - a year selector, from `first_year` to the current year, newest first, default the current year;
  - a selector "Totals: Before bonuses / After bonuses", default before, which drives the Total, Previous year and Difference columns and the month view [F-47, D-73];
  - a table with one row per service, grouped by the groups of CAL-15, with a subtotal row for each group with more than one service, a block "Income" for feed-in, and the rows "Household costs", "Income" and "Household total after income" (only "Household total" without income). Group and household rows and the differences are summed and compared in the browser from the service figures [D-72]. Its columns: fixed, consumption costs, bonuses, total, previous year (Y − 1), difference (amount and percent). With a meter, the consumption and the average price per unit are shown under the service name, and the number of incomplete months below it. A difference toward more costs is shown in red and toward less in green, the other way round for income;
  - above the table, a notice naming the services that IFC-19 left out (`errors`) [D-70]; a command error shows the panel's text for its code (CFG-08; until 0.7.0 the server's message).
- Incomplete values carry a mark "!" on the Total, Previous year and Difference cells, with a tooltip and label naming the missing days ("Incomplete: no price on 12 days, no meter reading on 1 day"), "no projection possible" for a projected month without one, and "Incomplete comparison" on differences.
- In the current year, each amount cell has two lines: the amount so far and, in italics, "expected" with the expected amount. The Total header says "so far / expected by 31 December"; Previous year shows the same days of Y − 1 and the whole previous year; Difference shows so far against the same days and, in italics, expected against the whole previous year. Bonuses expected later appear as "expected later" and are never added (CAL-16).
- Selecting a service shows its twelve months below the table (fixed, consumption costs, consumption, bonuses, total, previous, difference; mixed and projected months in italics, marked "partly expected" or "expected") and switches the chart to that service; "Close" or "Show household" go back.
- *(0.9.0):* below PAR-27 the tab shows cards per service, group and household instead of the table, and the months as cards (CFG-30); the "!" marks are disclosures with their text instead of tooltips (CFG-33) [D-148]. Above PAR-27 the table keeps its minimum width of 720 px (CFG-08) [D-149].
- *Amended (0.10.0):* projected values are marked with a visible "≈" and the word "erwartet" in their label, no longer by italics (CFG-38); the average price per kWh is shown in ct (CFG-34) [D-205]; in German the column "Leistung" reads "Bezeichnung" [D-204].

**CFG-15 Chart and download (0.5.0) [F-49]:**

- A monthly bar chart of the household or of the selected service, drawn as inline SVG by the panel's own element (no chart library):
  - stacked fixed costs (accent colour) and consumption costs (primary colour), before bonuses;
  - income below the axis (success colour); the axis goes below zero only a quarter step beyond the largest income;
  - projected and mixed months hatched;
  - the previous year as a dashed line (for an income service, its previous income below the axis);
  - a mark over incomplete months;
  - a legend, the theme's colours and a text alternative listing the values: a visually hidden table inside a hidden container, so that it never widens the narrow layout (fixed during the 0.6.0 build; a table is never narrower than its content).
  - *(0.9.0):* laid out at its measured width, with text of at least 12 px and fewer month labels on narrow screens (CFG-33) [D-151].
- "Download CSV" creates the year's table in the browser and saves it as `household-costs-<year>.csv`. Nothing is sent or stored on the server. From 0.8.0 it is disabled while an error of loading the year is shown, so it never downloads the year shown before (review U-27).
  - One row per service and month, sorted by service name, with the columns `year`, `month`, `service_id`, `service`, `category`, `group`, `kind`, `complete`, `days`, `days_without_contract`, `days_without_price`, `days_without_meter`, `fixed`, `credits` (from 0.10.2), `consumption_costs`, `consumption`, `unit`, `bonuses`, `total`, `total_after_bonuses`, `projected_fixed`, `projected_credits` (from 0.10.2), `projected_consumption_costs`, `projected_consumption`, `projection`, `expected_total`, `expected_total_after_bonuses`, `previous_total`, `previous_total_after_bonuses`, `currency`. The amount columns hold the actual days, comparable with `compute_costs` for the month.
  - Numbers without grouping and with up to 6 decimal places. In a locale with a decimal comma, such as German, the separator is `;` and the decimal sign `,`; otherwise `,` and `.` [D-74]. Lines end with CRLF; UTF-8 without BOM; a text starting with `=`, `+` or `@`, from 0.8.0 also with `-`, a tab or a carriage return, gets a leading `'` (review U-31).

**CFG-16 Texts (0.5.0):** English and German for the tabs, the selectors, the columns, the marks, the tooltips, the chart and the CSV (CFG-13), in `config_panel.tab` and `config_panel.costs`. Counts of 1 use their own keys ending in `_one` (for example "no price on 1 day"), as the panel uses no plural rules. Numbers, percentages, months and currency follow the user's locale. From 0.9.0 the texts of the marks are shown visibly instead of as tooltips (CFG-33).

**CFG-17 Offer comparison (0.6.0):** *Removed in 0.10.0* (REM-01) [F-87].

**CFG-18 Offer as follow-up contract (0.6.0) [F-55]:** *Removed in 0.10.0* (REM-01) [F-87].

**CFG-19 Texts (0.6.0):** *Removed in 0.10.0* (REM-01) [F-87]. Its texts that serve the deadline calendar stay: the calendar entity's name in `entity.calendar.deadlines`, the mark "done" and the description labels in the top-level section `common` of the backend translations [D-84], and the kind and decision labels from `selector.deadline_kind` and `selector.decision`, with equal key sets (ARC-04).

**CFG-20 Balance range and warning in the panel (0.7.0):**

- The overview card (CFG-09) shows the expected balance with its range ("between <low> and <high>") and, with a warning, a mark "Back-payment expected" or "Refund expected".
- The billing section of the contract in force today (CFG-10) shows the expected balance, its range, the period, the advances of the period, the threshold, the consumption drift and the warning, with the `projection` of CAL-13 and its assumed prices. Without a range it says "No range available" (CAL-22), without a threshold "Advance warning switched off", and without a drift "Not available". A fixed note says that the range comes from the projection's uncertainty and is not a guarantee, and that the warning is passed to the task system as a deadline.
- The service page reads today's balance from IFC-14, in parallel with IFC-15, which carries no balance; when IFC-14 fails, only the balance block is left out.
- In the deadlines section, an `advance_check` row shows its `balance_direction`.
- *(0.9.0):* the expected balance, its range included, is shown in one format everywhere, the overview card included: the amount without sign and the direction word (CFG-33, review U-39) [D-153].
- *Amended (0.10.0):*
  - **One line:** the expected balance is "Abrechnung <period>: ≈ <amount> (<direction>) erwartet". With a warning it reads "⚠ ≈ <amount> Nachzahlung erwartet" with the button "Abschlag ändern" (CFG-37).
  - **On expansion:** one sentence with the range and the basis, for example "zwischen 120 € Nachzahlung und 60 € Erstattung; hochgerechnet aus dem Vorjahr". Below it, the advances of the period and the consumption drift.
  - **Removed:** the fixed note, which moves into an info button; the threshold line (the threshold stays an option); "Advance warning switched off"; the overview no longer shows the balance (CFG-09). The one format of D-153 holds.
  - The balance shows only with a contract in force today [D-198].

**CFG-21 Bills (0.7.0) [F-63]:**

- The billing section (CFG-10) of a contract with billing data, or of a contract that has bills, lists its closed billing periods (IFC-15 `billing_periods`) with their bill check state (IFC-15 `deadlines`) and their bill: "no bill recorded", or the billed total and balance. A period's bill is found by `period_end` among the draft's bills, so an unsaved bill shows at once. Unmatched bills (DAT-18) are listed below with a mark and a hint.
- "Record bill" on a period, and on a `bill_check` row of the deadlines section, opens the bill form pre-filled with `period_end`; "Record bill" at the head of the section opens it empty, for any period end. The form has the fields of DAT-18 with the limits of the flows and native date inputs; the balance is entered as an amount with a choice "refund" or "back-payment" (for feed-in "further payment" or "repayment"), required once an amount is typed, and stored with the sign of F-33. Bills can be edited and deleted like the other items (CFG-11); an amount left unchanged keeps its stored text (for example "1300.00"), so an unchanged bill leaves the draft unchanged.
- A bill is an item of the draft (CFG-12): nothing is stored until "Save", and the save preview shows the bill and the bill checks removed (DLN-09).
- While the form is open, a changed bill is sent to IFC-25 at most once per PAR-15, and only when the form has no problems of its own and its contract is saved (IFC-25 knows stored contracts only; otherwise the form says the comparison is available once the contract is saved), as for the offer comparison (CFG-17); a result that belongs to an earlier input is dimmed and marked as such. As in CFG-17, a failed request is no answer: its input is sent again after the next change (until 0.7.0 the bill form treated it as answered) [F-77]. A stored bill shows its comparison on request ("Compare"). Draft findings and IFC-25 findings appear at their fields, without duplicates.
- The comparison shows a table with the rows consumption (both units for a bill in kWh), total (and the costs at the billed consumption), credits, advances and balance, and the columns "Bill", "Integration" and "Deviation" (amount and percent); above it the range compared and the number of instalments counted; below it the consumption effect and the price effect; marks for an incomplete own figure (days without price or meter data), no own figures, a derived balance, a refused scaling and an unmatched bill. A deviation is not coloured as good or bad.
- The form explains `total` and `credits` as in DAT-18: reductions and fees on separate lines belong to `total`, bonuses to `credits` [F-67]; for a gas service in m³ it offers the unit of the billed consumption, m³ or kWh [F-65].
- *(0.9.0):* the bill form shows the key figures open and the other fields under "More details", with the balance direction and the unit as segmented toggles, and its comparison as one expandable line at the end of the form body (CFG-29) [D-143, D-144]. The comparison table, in the form and in the "Compare" dialog, stays a table on narrow screens.
- *Amended (0.10.0):* a bill is saved by its form at once (CFG-12), with no draft and no save preview. The bill form opens through the task "Rechnung" and through "Rechnung erfassen" on a `bill_check` in "Next" (CFG-35, CFG-37); the bills of past billing periods are listed per contract in "History" with "Vergleichen" (CFG-36), with their check state from IFC-15. On a phone the comparison is a two-column list of label and value (CFG-39). The comparison's deviation note and the note on unmatched bills sit behind info buttons [D-207].

**CFG-22 Take the new advance (0.7.0) [F-64]:**

- With `new_advance` and `new_advance_from` set, "Take new advance" adds an advance payment entry (DAT-15) to the draft for the contract in force on `new_advance_from`: `valid_from` = the day in the month of `new_advance_from` that has the due day of the entry in force on `period_end` (its `valid_from` day of the month, at most the month's last day), else `new_advance_from` [F-66]; `amount` = `new_advance`, `interval_months` and `in_arrears` from the entry in force on `period_end`, else 1 and false. The entry is added to the draft first and then opened in its form, as the follow-up contract and the copied price period are (CFG-11), so cancelling the form keeps it.
- It is disabled when no contract is in force on `new_advance_from`, and marked "taken" when that contract already has an entry with this amount whose `valid_from` lies in the month of `new_advance_from` [F-66]. A bill's first due date shifted to a working day thus neither moves the schedule day nor hides an entry already entered from it.
- Nothing changes without it: a saved bill creates no advance entry, and the bill's balance enters no other figure.
- *Amended (0.10.0):* with both fields set, the bill form shows "Als Abschlag übernehmen", which saves the entry of the rules above together with the bill (CFG-37). "Take new advance" stays in the bill's ⋮ and opens the advance form ("Abschlag ändern") prefilled with that entry; the user saves it there, so the effect lines are shown (CFG-12) [D-199]. The rules of the entry, "disabled" and "taken" are unchanged.

**CFG-23 Options (0.7.0) [F-60]:**

- Hub options (CFG-01) gain the switch "Advance warning" (default on), PAR-20 and PAR-21 as whole numbers, and the lead days PAR-23.
- The contract's lead-day overrides gain `advance_check` (0.7.0): *Removed in 0.10.0* with the override of every kind (REM-04) [F-94]. Bills are not added to the reconfigure menus [F-63].
- *Amended (0.10.0):* the hub options are grouped in sections (`data_entry_flow.section`): "Erinnerungen (Tage vorher)" with PAR-01 to PAR-04, PAR-11, PAR-13 and PAR-23; "Abschlagswarnung" with the switch, PAR-20 and PAR-21; "Erweitert", collapsed, with PAR-14. Values and defaults are unchanged; each section is `Required(default={})`, and the entry stores the flat keys as before, so older options read as before [D-180].
- Changing an option recomputes (ARC-02); a raised advance check whose warning no longer holds is withdrawn by the rules of DLN-11, and switching the warning off withdraws every listed advance check.

**CFG-24 Texts (0.7.0):** English and German for the range, warning, drift and note of CFG-20, the bill form, list and comparison of CFG-21 and CFG-22 in `config_panel.billing`; the kind label `advance_check` ("Advance check", "Abschlagsprüfung"), the hub options, the error codes of DAT-18 and IFC-25 (also as flow errors in `config_subentries.service.error`), the states of the attribute `warning` and the `balance_direction` values (`selector.balance_direction`) in the backend translations, with equal key sets (ARC-04, CFG-13). The texts of the keep-only completion name the advance check.

**CFG-25 Dialog shell (0.9.0) [F-79]:** Every dialog of the panel (item forms, bill form, confirmations, date questions, save preview, comparison; from 0.10.0 also the task forms of CFG-37, and no save preview) uses one shell, the element `household-contracts-dialog` in `ui/dialog.ts`:

- a header with the title and a close button;
- a body that scrolls on its own;
- a footer that stays in place, with the secondary action (Cancel) on the left of the primary action (Apply, Confirm, Save); a destructive primary action (Delete, Discard, Leave) has the danger tone;
- on a viewport narrower than PAR-27 the dialog fills the screen (class `full`: `100vw` × `100dvh`, safe-area insets respected, 16 px padding), its footer buttons sharing one row with long labels wrapping [D-157]; on wider viewports it stays a centred window (class `window`), small (560 px) or wide (860 px), with the same fixed footer; a question (`confirmDialog`, `discardFormDialog`) is `compact` and stays a small window on every viewport [D-156];
- the dialog stays a native `<dialog>` element that keeps the focus inside (CFG-08); Escape, the close button and the dialog's `cancel` event, which a phone's back gesture also raises, are one "cancel" (event `hc-dialog-cancel`, CFG-32);
- the confirmations of the panel (delete, discard, reload, leave) are one helper on this shell (`confirmDialog`), and asking before typed input is dropped is another (`discardFormDialog`).
- *As built:* each form (item form, bill form, date questions) renders its own shell, because the form knows whether it is changed and must intercept the cancel; its footer buttons are slotted, and Apply submits the form through the `form` attribute [D-137]. The date questions of the service page (end of the follow-up's predecessor, the new `valid_from` of a copied period, the end before an offer) are the element `household-contracts-date-dialog` with the same change tracking [D-145]. *Amended (0.10.0):* those three questions are removed with the follow-up, the copy and the offer (CFG-11, REM-01); the date questions are now "Gekündigt …" and "Bonus erhalten" (CFG-37), titled with the contract name or the bonus label and without an extra sentence [D-208].

**CFG-26 Controls and theme (0.9.0) [F-86]:**

- The panel brings a small set of own controls that look like Home Assistant's: an outlined text, number, date and select field with its label above and its error line, the label row carrying the info button of CFG-28; a segmented toggle of two or three options (gross/net, refund/back-payment, m³/kWh), built on radio inputs so that the arrow keys work natively; an icon button; an overflow menu (⋮), the element `household-contracts-menu`; a collapsible group (CFG-27) on `<details>`. They are built on native inputs and buttons, keep their labels and keyboard operation (CFG-08) and are used by every form and page (`forms/controls.ts`, `ui/menu.ts`, `ui/icons.ts`).
- The overflow menu is a WAI-ARIA menu button. It opens in the top layer where the browser offers popovers, placed under its button (above it near the bottom of the screen), and is operated with the arrow keys, Home, End, Escape and Tab; it closes on a tap outside, on scrolling and on resizing.
- Colours, radii, font sizes, spacing and shadows come from Home Assistant's theme variables (for example `--primary-color`, `--ha-card-border-radius`, `--ha-card-box-shadow`, `--ha-font-size-*`), each with a fallback, so the panel looks native in light and dark themes; no fixed colour and no `ha-*` element (F-37).
- Buttons and row actions are at least PAR-28 high, on narrow viewports at least 44 px, through the one style variable `--hc-touch-min`; icon buttons, the info button included, have a hit area of at least 44 px.

**CFG-27 Grouped forms (0.9.0) [F-80]:**

- A form shows its essential fields open, the rest in collapsible groups. Each closed group shows a one-line summary of its values ("12 months · 1 month notice", "until 31 Dec 2026", "Default"), so the household sees what is set without opening it. The summaries are pure functions (`forms/group-summary.ts`); each field specification names its group.
- Contract: open are supplier, tariff, start and end; groups "Term and cancellation" (renewal, minimum term, first term end, notice period, renewal notice or renewal months), "Price guarantee and special cancellation", "Billing" (first end, months), "Outcome", "Reminders" (the lead days, closed with the summary "Default" when none is set), "Source" (the source reference); the last two until 0.10.0.
- A group opens by itself when one of its fields has a finding or a problem; the findings list (CFG-12) opens the group of the field it points to.
- "Edit billing" (CFG-20) opens the contract form with only the group "Billing" open.
- Price period: open are the dates and the component rows. A component row shows one line ("Unit price · per kWh · 0.312 € gross"); tapping it expands its editor with kind, basis, amount and a segmented gross/net toggle; "taxed" and the label sit under "More" in the expanded row. A new component, and a component with a problem, open expanded. Whether a row is expanded is a flag of the row for the display only; it is neither sent nor counted as a change [D-142]. The offer (CFG-17) uses the same rows.
- Bonuses, advances, notices, tax and conversion periods keep their few fields open; until 0.10.0 their source reference sat in "Source".
- The fields, their limits and their validation are unchanged (CFG-11); hidden fields are cleared as before when a choice hides them. For the same input the sent draft equals that of release 0.8.0.
- *Amended (0.10.0):* the contract's groups are replaced by the open fields and the one group "Mehr" of CFG-11; the groups "Reminders" and "Source" are removed with their fields (REM-02, REM-04), and so is "Edit billing" with the findings list of the page (CFG-12). A group with a finding still opens by itself. The component rows show kWh prices in ct (CFG-34), with the gross/net toggle under the row's "Mehr" [D-170]; the offer's rows are removed (REM-01).

**CFG-28 Help texts (0.9.0) [F-84]:** A field with a help text shows an info button (44 px hit area) next to its label that shows and hides the text below the field. The text stays linked to the input (`aria-describedby`) whether shown or not. Whether it is shown is held by the page's markup, not by the form's state, so a new rendering keeps an opened help open [D-139]. Notes the household must see to enter correctly stay visible: the explanation of `total` and `credits` (F-67), the unit choice of a gas bill (F-65) and, until 0.10.0, the rule of the source reference (CFG-05). *Amended (0.10.0):* sentences that describe the page move behind info buttons (CFG-40) [D-207].

**CFG-29 Bill form and offer view (0.9.0) [F-81]:**

- The bill form shows the key figures open: period end, total, balance with its direction (segmented toggle) and, for categories with unit prices, the consumption with its unit (for gas in m³ a segmented toggle m³/kWh). The other fields (billed from and to, issued, credits, advances credited, new advance and its first due date; until 0.10.0 the source reference) sit in the group "More details" with its summary. *Amended (0.10.0):* "Neuer Abschlag" and "ab" are visible, no longer under "More details", with "Als Abschlag übernehmen" (CFG-37); the source reference is removed (REM-02).
- The direction of the balance cannot be reset to "not set" once chosen; an empty balance ignores the direction, so the payload equals that of release 0.8.0 for the same input [D-144].
- The comparison (CFG-21) is one summary line at the end of the form body, not pinned in the footer [D-143]: the balance deviation, or the state ("Comparison available once the contract is saved", "checking …", "No own figures for this period"), with the consumption deviation where there is one. Tapping it expands the full table, the marks and the effects. A result that belongs to an earlier input is dimmed as before. The table stays a table on narrow screens.
- The offer view (CFG-17): *Removed in 0.10.0* (REM-01) [F-87].
- *Amended (0.10.0):* on a phone the comparison table becomes a two-column list (CFG-39).

**CFG-30 Lists and cards (0.9.0) [F-82]:**

- Every list entry has one overflow menu (⋮) with its actions (Edit, Copy, Compare, Take, Record bill, Delete; from 0.10.0 the entry lists of CFG-35 offer Edit and Delete [D-200], a bill also Compare and Take new advance) instead of two to four buttons. An action that is not possible is shown in the menu with its reason as text below its label, not in a tooltip; it stays focusable (`aria-disabled`), and choosing it does nothing [D-141].
- One description of each entry renders both its table row and its card, so the two cannot differ; entries without a form (a billing period without a bill, a deadline) cannot be selected and have a menu only when they have actions [D-147].
- On a viewport narrower than PAR-27 the lists of the service page (price periods, notices, bonuses, advances, bills and billing periods, tax and conversion periods, deadlines) are cards: a primary line (dates and the main amount), a secondary line (kind, state, badges such as "inactive" or "in arrears") and the overflow menu. Selecting a card opens its form, as a row does. On wider viewports the tables stay, with the overflow menu. Deadlines other than "open" are dimmed by their state, in rows and cards [D-155]. *Amended (0.10.0):* the service page lists only open deadlines, in "Next" (CFG-35); the lists are the entry lists of CFG-35 and CFG-36.
- The contract head keeps "Edit contract" as a visible button; "Follow-up" and "Delete contract" are in its overflow menu [D-146]. *Replaced in 0.10.0* by the ⋮ of the "Current" block and of each contract in "History" (CFG-35, CFG-36).
- The Costs tab (CFG-14) on narrow viewports shows one card per service with this year, the previous year and the difference, its marks as visible notes, cards for the subtotals and the household, and the month table as a list of month cards per service.
- The timeline (CFG-10): *Removed in 0.10.0* (REM-05) [F-100].
- *Recorded behaviour of the build:* above PAR-27 the costs table keeps its minimum width of 720 px and the timeline its track of 560 px with the full label, so a window between PAR-27 and about 770 px still scrolls them sideways (CFG-08) [D-149]. The comparison tables of the bill (CFG-21, in the bill form and the "Compare" dialog) and of the offer (CFG-17) stay tables on narrow screens. T-CFG-17 checks both. *Amended (0.10.0):* the timeline is removed (REM-05), and on a phone the bill's comparison is a two-column list (CFG-39).

**CFG-31 Draft bar (0.9.0) [F-83]:** *Removed in 0.10.0* with the draft (CFG-12) [F-90, F-96].

**CFG-32 Dropping typed input (0.9.0) [F-85]:** A form knows whether its input differs from what it was opened with: a snapshot of its typed values at opening is compared with the current ones; opening groups or rows does not count, and typing a value back closes without asking [D-138]. Cancelling a changed form (Cancel, the close button, Escape, the back gesture of a phone) asks "Discard changes?" first; "Keep editing" returns to the form with its input, and an unchanged form closes at once. This holds for the item forms, the bill form and the date questions; from 0.10.0 also for the task forms (CFG-37). A changed open form counts as unsaved for the leave guard of CFG-12; from 0.10.0 it is the only thing the leave guard protects.

**CFG-33 Charts and explanations (0.9.0):**

- The charts of the Costs tab and, until 0.10.0, the offer (CFG-15, CFG-17) are laid out at their measured width (one SVG unit per pixel): their text stays at least 12 px. Until measured, a chart takes 720 px, below PAR-27 320 px, never less than 280 px; a closed result line of the offer measures nothing and keeps that width until it is opened. The month labels are all shown from 36 px per month, every second from 24 px, otherwise quarters [D-151].
- Information that was only in a `title` tooltip is visible or reachable by touch and keyboard. The marks of the Costs tab are disclosures ("!") with their text, on cards notes [D-148]. The marks, gaps and today's line of the timeline were buttons of at least 24 px whose text showed in a line below the track (until 0.10.0; the timeline is removed, REM-05). No `title` attribute is left in the panel [D-152].
- The expected balance is shown in one format everywhere, as in the billing section: the amount without sign and the direction word, `{amount} ({direction})` (for example "€90.00 (Back-payment)"); zero without a direction; a range with a direction at each end. The overview card (CFG-20), the billing section and the bill list show the same text (review U-39) [D-153]. *Amended (0.10.0):* the overview no longer shows the balance (CFG-09); the balance line of CFG-20 and the bill list keep the format.

**CFG-34 Prices as on the letter (0.10.0) [F-101]:**

- **Unit prices per kWh** (electricity, feed-in, gas, heat) are shown and typed in ct/kWh: shown with 2 to 4 decimal places, as stored; typed with at most PAR-10 − 2 = 4 decimal places; stored in the currency, ÷ 100, exactly (CAL-01). For example, "35,69" is stored as 0.3569.
- **Unit prices per m³** (water) stay in €/m³ [D-166].
- **Fixed components** are typed with their basis (per day, month or year), in the currency, as on the letter. They are shown summed as "Grundkosten <amount>/Monat" (CFG-35); each is listed with its own basis under "Preis im Detail".
- **Unchanged:** the store, the export, IFC-15 and IFC-16 keep euros, and so do the price entity and the statistics. The conversion lives in the panel's parsers and formatters (`core/price-units.ts`). The average price per kWh of the Costs tab is shown in ct too, as a display of the panel [D-205].

**CFG-35 "Current" block (0.10.0) [F-97]:** one card for the contract in force today. Each fact appears once on the page.

- **Line 1:** supplier and tariff (bold), then "seit <start>", then "unbefristet" or "bis <end>".
- **Line 2, the price:** the unit price as on the letter (CFG-34), for categories with unit prices; "Grundkosten <amount>/Monat": the fixed components of today's period, summed, per month, gross; "Abschlag <amount>/<interval>" when an advance is in force; "≈ <monthly cost>/Monat" (CAL-27). A disclosure "Preis im Detail" lists the components of today's period with their bases. A negative component, such as the grid-fee reduction, appears only there.
- **Line 3, how the contract runs,** in one sentence built from the renewal rules (DAT-06): "Kündbar mit <notice period> Frist, frühestens zum <next possible end>"; "Endet am <end>" when an end is set; "Verlängert sich um <n> Monate" for `fixed`. The guarantee is not on this line; while it lies ahead it is a dated entry under "Next" (`price_guarantee_end`).
- **"Next" ("Als Nächstes"):** the open deadlines of the service, only those in state `open` (IFC-15); completed and skipped ones are not shown anywhere on the page [owner, review UX-12].
  - *Now:* deadlines whose `remind_on` is reached, that are due or overdue, or whose date lies before today [D-195]. They come first, marked with an icon and the word "jetzt" or "überfällig".
  - *Later:* the rest, in a muted style. Each part is sorted by date.
  - Each row shows the date, the short kind name (CFG-40), the relative time ("in 102 Tagen", "seit 3 Tagen") and one task button that settles it by entering data (CFG-37):

    | Kind | Task button |
    |---|---|
    | `price_guarantee_end` | "Preisänderung" |
    | `special_cancel_by` | "Neuer Vertrag" |
    | `cancel_by`, `term_end` | "Neuer Vertrag"; in the row's ⋮ also "Gekündigt …" |
    | `bill_check` | "Rechnung erfassen" |
    | `advance_check` | "Abschlag ändern" |
    | `bonus_check` | "Bonus erhalten" |

  - The columns reminder, state and contract key go. The two explanatory sentences of the deadline section go; one info button keeps the sentence that deadlines are completed in the task system.
- **"Alle Einträge dieses Vertrags":** a disclosure at the end of the block. It holds the contract's price periods, notices, bonuses, advances and bills as compact lists (CFG-30 entries without the contract key), each with ⋮ "Bearbeiten" and "Löschen" [D-167]. Ended price periods and advances are marked "beendet" there. The lists have no add buttons; adding goes through the tasks, the block's ⋮ ("Bonus erfassen") and "Advanced" [D-200].
- **The block's ⋮:** "Vertrag bearbeiten", "Preis korrigieren" (the form of today's price period), "Bonus erfassen" and "Vertrag löschen".

**CFG-36 "History" and "Advanced" (0.10.0) [F-92, F-100]:**

- **"Verlauf" (History):** a disclosure with a summary, for example "2 frühere Verträge". It lists the contracts that ended before today, newest first, one row each: period, supplier and tariff, outcome ("gewechselt", "gekündigt", "behalten" or nothing), and on a second line the counts of price periods and bills. Opening a row expands it in place with the same entry lists as CFG-35 and the contract's ⋮ ("Vertrag bearbeiten", "Vertrag löschen") [D-167]. The bills of past billing periods are listed there per contract, with "Vergleichen" (CFG-21). A future contract (start after today) is listed above the "Current" block as "Ab <start>: <supplier>", with the same expansion.
- **"Erweitert" (Advanced):** a disclosure holding the tax periods and, for gas in m³, the conversion periods, each a list with ⋮ and "Hinzufügen". Its summary names the current rate, for example "Steuersatz 19 %".
- "History" replaces the timeline (REM-05) [F-100].

**CFG-37 Task forms (0.10.0) [F-95]:**

- **Buttons:** the "Current" block shows four task buttons: "Preisänderung", "Rechnung", "Abschlag ändern" and "Neuer Vertrag". Without a billing setup, "Rechnung" and "Abschlag ändern" are still shown; "Abschlag ändern" then adds the first advance.
- **Shared rules:** each task form is a dialog of CFG-25. It builds one candidate of the whole service from the stored data and its own entries, and saves it with one IFC-17 call (CFG-12); the candidate builders are pure functions (`tasks/builders.ts`). Its fields are prefilled from the contract in force today and the calendar. Rarely needed fields are under "Mehr" (CFG-27). Amounts are typed as on the letter (CFG-34); numeric fields use the decimal keypad (`inputmode="decimal"`).
- **"Preisänderung" (price change):**
  - *Visible fields:* "Brief vom" (`received`), default today; "Neue Preise ab" (`effective`), empty; one row per component of today's period: the new amount, labelled with the component, its unit and "bisher <old amount>", prefilled with the old amount; the kind as a segmented toggle "Erhöhung | Senkung | Nur Bedingungen" [D-161].
  - *Kind preselection* [D-161]: "Erhöhung" when at least one amount rises and none falls; "Senkung" when at least one falls and none rises; otherwise none, and the owner must choose.
  - *"Mehr":* special cancellation (yes, no or the default of DAT-10); adding or removing a component; entering net instead of gross.
  - *Saving* writes together a new price period with `valid_from` = `effective` and the components, and a notice with `received`, `effective`, `kind`, `special_cancellation` and `period_id` = the new period. The previous open period ends by itself: its `valid_to` stays open, because DAT-08 ends it the day before the next one. The new period's `period_id` is made in the panel (`crypto.randomUUID()`) and used for every check and the save, so the link holds from the first save; the backend keeps client IDs [D-193]. "Nur Bedingungen" with unchanged amounts writes the notice alone, with `period_id` null; with changed amounts it writes a period too [D-191].
  - A change effective before today is allowed. Its past deadlines are skipped (DLN-04).
- **"Rechnung" (bill):** the bill form of CFG-21, opened for the latest billing period without a bill from IFC-15 `billing_periods`, else empty. "Neuer Abschlag" and "ab" (`new_advance`, `new_advance_from`) are visible, no longer under "More details". With both set, a checkbox "Als Abschlag übernehmen" is shown, checked for a new bill and unchecked when a stored bill is edited [D-201]; saving then also writes the advance entry of CFG-22, and a duplicate is still refused. Without the checkbox, CFG-22's rules are unchanged; "Take new advance" stays in the bill's ⋮ [D-199]. Gas conversion values are not part of the form [D-169].
- **"Abschlag ändern" (change advance):** fields "Betrag" and "ab". The default for "ab" is the next due day after today, with the due day of the entry in force today; else today. `interval_months` and `in_arrears` are kept from the entry in force and can be changed under "Mehr"; without an entry in force, the interval defaults to monthly. Saving adds one advance entry (DAT-15).
- **"Neuer Vertrag" (new contract):**
  - *Visible fields:* "Bisheriger Vertrag endet am", prefilled with `end`, else the next possible end (IFC-01), shown only with a contract today; "Anbieter", empty, with a link "gleicher Anbieter", which copies supplier and tariff; "Tarif"; "Beginn", the day after the predecessor's end, following it while the owner has not changed it; "Erstlaufzeit" (CFG-11), empty; "Kündigungsfrist", copied from the predecessor, else 1 month; "Preisgarantie bis"; the components, with kinds and bases from the predecessor and empty amounts; "Abschlag" with amount, first instalment (= "Beginn") and interval from the predecessor.
  - *"Mehr":* renewal, `renewal_notice` or `renewal_months`, guarantee type, special-cancellation preset and billing (CFG-11). Renewal, `renewal_notice`, `renewal_months`, the special preset and window and `billing_months` are copied from the predecessor; the guarantee type too, else "eingeschränkt" for electricity, gas and heat [D-202].
  - *Saving* writes together the predecessor's `end`; its `outcome` = `switched`, unless an outcome is set [D-168]; the new contract with one price period from its start; its advance, when an amount is typed.
  - *Without a contract today* ("Vertrag erfassen"), the predecessor field is missing, the notice period is 1 month, and the components come from the category's defaults [D-171].
  - It replaces the "Follow-up" action of CFG-11; the follow-up's date question goes.
- **"Gekündigt …" (cancelled):** a date question "Vertrag endet am", prefilled with the next possible end. It sets `end` and `outcome` = `cancelled`; `cancel_by` then gives way to `term_end` (DLN-01).
- **"Bonus erhalten" (bonus received):** a date question "Erhalten am", default today. It sets the bonus's `received`, which removes its check (DLN-07).
- The two date questions show the contract name or the bonus label as their question, with no extra sentence [D-208].
- **Rare items,** through ⋮ (CFG-35, CFG-36): correcting a price period, a bonus, editing a notice, tax and conversion periods. They keep the item form of CFG-11 and save directly (CFG-12).

**CFG-38 Costs tab amended (0.10.0):** projected values are marked with a visible "≈" and the word "erwartet" in their label, not by italics alone (design review, point 14). Nothing else changes, apart from the price units (CFG-34, D-205) and the column name (D-204).

**CFG-39 Phone (0.10.0):**

- Below PAR-27 the task buttons of the "Current" block become one sticky button "Erfassen" at the bottom of the page, which opens a menu of the four tasks. It sits at page level, not inside the "Current" card, so it stays visible while "History" is open, and it shows only with a contract in force; the empty state keeps its own button [D-206].
- Task forms are full screen (CFG-25).
- The comparison tables of the bill become two-column lists of label and value (CFG-21).
- No table remains in the phone view.

**CFG-40 Texts (0.10.0):**

- **Address:** German texts address the user as "du" throughout. Every text that said "Sie" is rewritten.
- **Task words instead of model words,** for example "Preisänderung", "Brief vom", "Neue Preise ab", "Abschlag", "Rechnung", "Erstlaufzeit", "Als Nächstes", "Verlauf", "Erweitert".
- **Short kind names** in the panel:

  | Kind | Short name |
  |---|---|
  | `cancel_by` | "Kündigung bis" |
  | `special_cancel_by` | "Sonderkündigung bis" |
  | `price_guarantee_end` | "Preisgarantie endet" |
  | `term_end` | "Vertrag endet" |
  | `bonus_check` | "Bonus fällig" |
  | `bill_check` | "Rechnung fällig" |
  | `advance_check` | "Abschlag prüfen" |

  The kind labels of the deadline titles (DLN-02, `selector.deadline_kind`) are not changed, so titles and events stay as they are.
- **No explanatory paragraphs** that describe the page: `overview.intro`, `deadlines.read_only`, `deadlines.saved_state`, `dialog.draft_hint` and the balance note go. Where a sentence is needed, it moves behind an info button [D-207].
- **Wording "Leistung":** labels avoid "Leistung" where it could read as power (kW); in German the Costs column becomes "Bezeichnung", and the other uses stay, because "Leistung" is the integration's name for a service [D-204]. Buttons say "Hinzufügen" or name the task.
- **Key sets:** English and German keep equal key sets. Removed features take their keys with them, and no key is left unused (CFG-13) [D-209].

## 9 Storage

**STO-01 Store:** One file `.storage/household_contracts` (`helpers.storage.Store` with `version` and `minor_version`) with all services' tax and conversion periods, contracts, periods, notices and deadline states, saved immediately after each change. It is part of every Home Assistant backup. Content: `services` (per `service_id` a record with `tax_periods`, `conversion_periods` and `contracts`, each contract with `price_periods`, `notices`, `bonuses` (0.2), `advances` (0.3), `bills` (0.7.0) and `deadline_states`; a missing collection is empty) and `contract_numbers` (highest number handed out per category, ARC-05). Store version 1.1 in release 0.1, 1.2 from release 0.2 (STO-05), 1.3 from release 0.3 (STO-06), 1.4 from release 0.3.1 (STO-07), 1.5 from release 0.7.0 (STO-08), 1.6 from release 0.10.0 (STO-09); `contract_numbers` was added without a minor-version change because no release had been published.

**STO-02 Versions:** Additive changes raise `minor_version`: the migration override raises `NotImplementedError` for a newer minor version, so an older release reads the file; unknown keys are kept on save; minor migrations are idempotent, because a newer file saved by an older release is migrated again (18.1). Breaking changes raise `version` and migrate step by step from every earlier version, each with a test from the first migration on. A higher major version fails setup and the file stays unchanged.

**STO-04 Consistency with subentries:** At setup the store is reconciled with the subentries: a new subentry gets an empty service record; the record of a removed subentry is deleted with its deadlines (`removed` events) and its statistics (ENE-06, ENE-10). Removing the hub deletes the store file and clears all statistics of the integration (`async_remove_entry`); the README says so.

**STO-05 Store version 1.2 (0.2):** Contracts gain `bonuses`. This is an additive change (STO-02). A missing collection is empty (STO-01), so the migration from 1.1 only raises the minor version. Release 0.1 reads a 1.2 file and keeps the unknown keys on save. Editing a contract in release 0.1 fails while it has a lead-days override for `bonus_check`, because the 0.1 validation rejects the unknown kind; reading, saving and every other edit work.

**STO-06 Store version 1.3 (0.3):** Contracts gain `advances`, `billing_first_end` and `billing_months`. This is an additive change (STO-02): a missing collection is empty and a missing `billing_months` is 12, so the migration from 1.2 only raises the minor version. Release 0.2 reads a 1.3 file and keeps the unknown keys on save; as in STO-05, editing a contract there fails while it has a lead-days override for `bill_check`.

**STO-07 Store version 1.4 (0.3.1):** Advance payment entries gain `in_arrears` [F-36]. This is an additive change (STO-02): a missing `in_arrears` is false, so the migration from 1.3 only raises the minor version. Release 0.3.0 reads a 1.4 file and keeps the key on save, also when it edits the entry, because unknown keys of an entry are kept; it treats every entry as not in arrears, so its balance of a period differs for such entries.

**STO-08 Store version 1.5 (0.7.0):** Contracts gain `bills` (DAT-18), and deadline states gain `raised` and `balance_direction` (DAT-11). This is an additive change (STO-02): a missing collection is empty and a missing `raised` is unset, so the migration from 1.4 only raises the minor version. Release 0.6.0 reads a 1.5 file and keeps the unknown keys on save, also of a contract it edits (unknown keys of an entry are kept), and on export and an unchanged re-import. As in STO-05, editing a contract there fails while it has a lead-days override for `advance_check`. Recorded while building with the code of `v0.6.0` (T-STO-05, R-23):

- 0.6.0 fires `removed` for a listed `advance_check` and clears its `first_listed`; `raised` and the direction stay, so 0.7.0 lists the check again with `added` after an upgrade. `complete_deadline` on that key answers `unknown_key`.
- A settled period whose bill check date is still ahead gets its bill check listed again (`added`); after an upgrade, 0.7.0 removes it again (`removed`).
- 0.6.0 saves the file as 1.4; 0.7.0 migrates it again (STO-02).

**STO-09 Store version 1.6 (0.10.0):**

- *Migration:* the migration from 1.5 deletes `source_ref` from every item and `lead_days` from every contract (REM-02, REM-04) [F-88, F-94]; it runs for every file below 1.6 (`drop_removed_keys` in `infra/store.py`).
- *Minor or major:* both keys were optional and unset means the same as absent, so this is a minor change (STO-02). Release 0.9.1 reads a 1.6 file and treats both as unset. The migration is idempotent: a file saved as 1.5 by an older release that set them again loses them again.
- *Backup:* before the installation on REF, both services are exported (QAS-05).

**STO-10 Store version 1.7 (0.11.0):** Deadline states gain `completed_end` (DAT-11). This is an additive change (STO-02): the migration from 1.6 only raises the minor version, and an earlier completion keeps no such key, which leaves its reopening to administrators (IFC-29). Export and import carry the key (IFC-06). Release 0.10.2 reads a 1.7 file and keeps the key on save, on export and on an unchanged re-import. If a key is reopened and completed again there, its `completed_end` is the old one; after an upgrade a different contract end then leaves the reopening to administrators, which is the safe side. Checked with the code of `v0.10.2` (18.2).

## 10 Privacy and security

**SEC-01 Data minimization [F-04]:** No fields for customer, contract, meter or market location numbers, addresses or bank details. Supplier and tariff are labels chosen by the user.

**SEC-02 Source reference:** *Removed in 0.10.0* (REM-02) [F-88].

**SEC-03 Outputs [D-13]:** Logs (also debug) and diagnostics contain no amounts, names, labels, references or dates of the user's contracts; they may contain IDs (UUIDs, `contract_key`, deadline keys), counts, categories, kinds, states and error classes. Events carry no amounts.

**SEC-05 Repository [F-17]:** The repository, its issues, fixtures, test names, logs and documentation contain no customer, contract, meter or market location numbers, no supplier invoices, prices or consumption of the owner's household, no addresses, tokens or details of the owner's home; test data is synthetic. A private-data check with generic patterns runs locally and in CI. The owner's denylist `.private-denylist` stays on the owner's machine: it is checked only by a pre-commit hook and the local check script and never uploaded, also not as a secret. Every check reports file and line, never the matched text.

**SEC-06 Outputs of release 0.2:** Consumption, costs, Δ and bonus amounts follow SEC-03. They never appear in logs or diagnostics, and Δ never appears in events. Diagnostics may report for each service whether a meter is bound, its unit class, the meter problem of IFC-11, row counts and the time of the last write [D-41]. They never contain the meter's statistic ID, because entity IDs can carry names of the home.

**SEC-07 Outputs of release 0.3:** Advance amounts, balances, projections and recommendations follow SEC-03. They never appear in logs, diagnostics or events. Diagnostics may count the advance payment entries per contract and report per service whether a balance is available and its `projection` value. A `bill_check` record carries its period end as `effective`, also in events, like the dates of every other deadline record (IFC-02); diagnostics and logs never contain it (SEC-03).

- *Amended (0.8.0) [F-72]:* the keys of `bill_check` and `advance_check` contain the period end (DLN-03). They stay unchanged in events, entity attributes and the calendar, which the task system needs. In diagnostics and logs the date part of such a key is replaced by a running number per contract, `<contract_key>.<kind>_p<n>` (for example `electricity_1.advance_check_p2`), numbered by distinct period end in date order, so no period end appears there. In diagnostics the numbers count over the listed deadlines and every stored deadline state of the contract, so a bill check and an advance check of the same period share `n`; the debug log numbers among the same keys plus the fired records. A key that cannot be parsed stays as it is [D-122].

**SEC-08 Panel (0.4.0):**

- The commands are for administrators only, like the flows. Non-admin users do not see the panel [F-38].
- The bundle loads nothing from outside Home Assistant: no CDN, fonts, icons or analytics (the two icons it draws are inlined), and it sends no request besides the websocket commands.
- Contract data reaches only the browser of the signed-in administrator. The panel keeps no copy after it is closed: no local or session storage; the draft lives in memory only (from 0.10.0 there is no draft; an open form's input lives in memory only, CFG-12).
- Logs and diagnostics follow SEC-03. Commands log neither drafts nor findings with values, only counts and error codes.

**SEC-09 Cost overview (0.5.0):** The cost overview follows SEC-08: it is admin-only and makes no external requests, and the CSV is generated in the browser only. Logs contain the year and counts (services, bases from the cache, errors), and for a failed service its ID and error class; no amounts, names or dates. Diagnostics are unchanged.

**SEC-10 Offer comparison and calendar (0.6.0):**

- The offer comparison: *Removed in 0.10.0* (REM-01) [F-87].
- The calendar shows what the open-deadlines entity already shows to every user (DLN-02), less amounts (and, until 0.10.0, the source reference); with F-57 it also shows completed deadlines with their decision to every user who can read the calendar entity (18.1). Its event texts are not recorded (IFC-21). Diagnostics count the calendar's events by state (`calendar_events` with `open` and `completed`), nothing more (SEC-03).

**SEC-11 Warning and bills (0.7.0):**

- Bill figures, ranges, thresholds and the drift follow SEC-03 and SEC-07: never in logs, diagnostics or events. The `advance_check` record and its events carry `balance_direction`, a direction like a decision, and no amount; the open-deadlines entity shows to every user that a period is heading for a shortfall or surplus, as the entity "Expected balance" already shows its amount.
- A bill holds key figures only, no document and no customer, contract or meter number (SEC-01). Until 0.10.0 its source reference followed SEC-02; it is removed (REM-02).
- IFC-25 follows SEC-08: admin-only, no external requests, nothing stored. Logs contain the service and contract ID, counts and error codes.
- Diagnostics count the bills per contract (`bills`, `bills_matched`), report per deadline state whether `raised` is set, as a flag, and per service under `balance` whether a range is available and whether a warning is raised (`range`, `warning`, as flags), and nothing more (SEC-03).

## 11 Parameters

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-01 | `lead_cancel_by` | 42 days | DLN-05 |
| PAR-02 | `lead_special_cancel_by` | 14 days | DLN-05 |
| PAR-03 | `lead_price_guarantee_end` | 56 days | DLN-05 |
| PAR-04 | `lead_term_end` | 56 days | DLN-05 |
| PAR-07 | `import_limits` | 100 contracts, 500 price periods, 100 notices, 100 bonuses (0.2), 100 advance payment entries (0.3), 100 bills (0.7.0) per service. From 0.8.0 also 100 tax periods and 100 conversion periods per service, 20 components per price period, and at most 1 MiB per import or panel draft as compact UTF-8 JSON (`import_limit` at `data`); unknown keys are still kept [F-73] | IFC-06, IFC-16, DAT-18 |
| PAR-08 | `source_ref_max` | *Removed in 0.10.0* (REM-02) [F-88] | – |
| PAR-09 | `label_max` | 100 characters | DAT-02, DAT-06, DAT-14 |
| PAR-10 | `decimals_max` | 6 decimal places | DAT-09, DAT-14, DAT-15, DAT-18, CFG-04, CFG-34 |
| PAR-11 | `lead_bonus_check` (0.2) | 0 days | DLN-07 |
| PAR-12 | `cost_range_max` (0.2) | 3660 days | IFC-10, DAT-18 |
| PAR-13 | `lead_bill_check` (0.3) | 0 days | DLN-09 |
| PAR-14 | `bill_check_days_other` (0.3) | 42 days (hub option, 0 to 3650) | DLN-09 |
| PAR-15 | `panel_validate_delay` (0.4.0) | 500 ms after the last change | CFG-12, CFG-21 (CFG-17 until 0.10.0) |
| PAR-16 | `costs_cache_years` (0.5.0) | 10 years held in the cache | IFC-19 |
| PAR-17 | `offer_horizon_months` (0.6.0) | *Removed in 0.10.0* (REM-01) [F-87] | – |
| PAR-18 | `offer_months_max` (0.6.0) | *Removed in 0.10.0* (REM-01) [F-87] | – |
| PAR-19 | `offer_bonuses_max` (0.6.0) | *Removed in 0.10.0* (REM-01) [F-87] | – |
| PAR-20 | `advance_warning_percent` (0.7.0) | 10 % of the period's advances (hub option, a whole number from 0 to 100) | CAL-24 |
| PAR-21 | `advance_warning_minimum` (0.7.0) | 50 in the household currency (hub option, a whole number from 0 to 100,000) | CAL-24 |
| PAR-22 | `advance_warning_release` (0.7.0) | 50 % of the threshold | CAL-24, DLN-11 |
| PAR-23 | `lead_advance_check` (0.7.0) | 31 days (hub option, 0 to 3650) | DLN-11 |
| PAR-24 | `range_share_previous_year` (0.7.0) | 20 % of projected consumption costs. Set by T-CAL-21 on 2026-12-14 (18.1): in the gas period without structural change the range needed 8 % to 16 % at the month starts from October to April; the first value of 10 % rested on the error of the whole period's consumption (18.1), which is smaller than the error of the remaining days the share applies to | CAL-22 |
| PAR-25 | `range_share_average` (0.7.0) | 100 % of projected consumption costs. Set by T-CAL-21 on 2026-12-14 (18.1): with every day projected from the average, the range needed up to 100 % after winter, and the first value of 40 % contained the actual balance at 4 (gas) and 5 (electricity) of 12 month starts; at 100 % the favourable end assumes no further consumption | CAL-22 |
| PAR-26 | `amount_max` (0.8.0) | Below 10⁹ in absolute value, decided on the decimal exponent, for every amount, price, quantity and factor entered through flows, panel, `import_history`, `compare_offer` (until 0.10.0), `compare_bill`, `compute_costs` and the other actions; a larger value or an exponent that cannot be written as a plain decimal is `invalid_value`. Values already in the store are not checked on reading [F-70] | DAT-12, CFG-04, IFC-03, IFC-10, IFC-16 |
| PAR-27 | `narrow_width` (0.9.0) | 600 px viewport width: narrow below it. In the panel `NARROW_WIDTH = 600` and the media query `(max-width: 599.98px)` of `ui/viewport.ts`, followed by a controller in each element that switches [D-140] [F-79, F-82] | CFG-08, CFG-09, CFG-25, CFG-30, CFG-33, CFG-39 |
| PAR-28 | `touch_min` (0.9.0) | 40 px, 44 px below PAR-27. In the panel `TOUCH_MIN = 40` and `TOUCH_MIN_NARROW = 44` of `ui/viewport.ts`, applied through the style variable `--hc-touch-min` [F-86] | CFG-26 |
| PAR-29 | `list_max_width` (0.10.0) | 1040 px: the overview list is centred and at most this wide [F-98] | CFG-09 |
| PAR-30 | `reopen_days` (0.11.0) | 7 days after a completion in which every user may reopen it; `REOPEN_DAYS` in `core/constants.py` [F-105] | IFC-29 |

## 12 Quality assurance

**QAS-01 Tools:** pytest with `homeassistant` and `pytest-homeassistant` pinned to the same target version, and Ruff (lint, format). A local script runs Ruff, the private-data checks and pytest in a throwaway `python:3.14` container (Core 2026.12 needs Python ≥ 3.14.2). GitHub Actions on push, pull request, weekly and on demand: hassfest, Marketplace (HACS) validation, generic private-data check, Ruff, pytest; on a release tag also the tag-equals-manifest check. Actions are pinned to commit SHAs. No coverage quota. From 0.4.0, a CI job installs the locked frontend packages, runs `npm test` and `npm run build`, and fails when the built bundle differs from the committed one; the local script does the same in a throwaway `node:26` container without writing to the working tree. Place P tests set up the `frontend` dependency with a stand-in for the `hass_frontend` package [D-63]. From 0.8.0 the local script and the CI `tests` job also run `mypy` between Ruff and pytest (ARC-15) [D-120], and the panel's tests include element tests in `happy-dom` (ARC-08).

**QAS-02 Test strategy [F-10]:** No separate instance. Place P tests run against the real state machine, recorder (in-memory SQLite), registries, flow managers and the energy integration of the target version, with synthetic data. Calculation tests are table-driven, each expected value computed independently by hand. REF is observation only, after an approved installation.

**QAS-03 New Home Assistant version:** Pin both packages to the new version (and `habluetooth` in `requirements_test.txt` to the version that Core pins) and run the local script and CI. `hacs.json` moves only when support for an older minor version ends.

**QAS-05 Deployment to REF:** The first installation follows only after all 0.1 tests of place P have passed; an installation of release 0.2, 0.3, 0.4.0, 0.5.0, 0.6.0, 0.7.0, 0.8.0, 0.9.0, 0.10.0 or 0.11.0 only after all tests of place P (from 0.4.0 also CI) of that release have passed. Every installation, update and restart requires the owner's approval each time. Real data is entered by the owner, or imported with the owner's approval, and never enters the repository. Rollback: reinstall the previous release; across a store major version, restore the backup taken before the update. Before installing release 0.10.0 (store 1.6, STO-09) or 0.11.0 (store 1.7, STO-10), every service is exported as a backup outside the repository.

---

# Part B – Outlook

## 13 Later releases

Release 0.3 (advance payments and forecast) was specified in its own implementation specification and merged into this document in version 0.5, as release 0.2 was in version 0.4; it is part of Part A.

Release 0.4.0 (management panel, owner's decision on 2026-12-13) was specified in its own implementation specification (owner decisions F-37 to F-42) and merged into this document in version 0.8 after it was built; it is part of Part A.

Release 0.5.0 (household cost overview, owner's decision F-44 on 2026-12-14) was specified in its own implementation specification (owner decisions F-44 to F-49) and merged into this document in version 0.10 after it was built; it is part of Part A.

Release 0.6.0 (offer comparison and deadline calendar, owner's decision F-51 on 2026-12-14, two of the four F-50 candidates) was specified in its own implementation specification (owner decisions F-51 to F-57) and merged into this document in version 0.11 after it was built; it is part of Part A.

Release 0.7.0 (advance check and recorded bills, owner's decision F-58 on 2026-12-14, the two remaining F-50 candidates) was specified in its own implementation specification (owner decisions F-58 to F-67) and merged into this document in version 0.12 after it was built; it is part of Part A.

Release 0.8.0 (restructuring, owner's decision F-68 on 2026-12-14, following the owner's request and the independent code review of release 0.7.0) was specified in its own implementation specification (owner decisions F-68 to F-76) and merged into this document in version 0.13 after it was built; it is part of Part A.

Release 0.9.0 (look and feel of the panel, owner's decision F-78 on 2026-12-14, following the owner's request that the panel's dialogs be simpler and usable on a phone, with the section "Layout and usability" of the frontend review of release 0.7.0 as input) was specified in its own implementation specification (owner decisions F-78 to F-86) and merged into this document in version 0.14 after it was built; it is part of Part A. The points left for it here in version 0.13 are done: the narrow context instead of `hass` (rest of review U-23, CFG-08) [D-154], one balance format (review U-39, CFG-33) [D-153], and the service page reduced to its state and wiring, 617 lines, with the dialog switch in `service-dialogs.ts`, the date questions in `date-dialog.ts` and the styles in `service-styles.ts` [D-132, D-145]; the review's step-by-step bill entry was not taken [F-81].

Release 0.10.0 (usability, following the owner's feedback on release 0.9.1, with the usability review of 0.9.1 and an independent design review as input, `docs/reviews/`) was specified in its own implementation specification (owner decisions F-87 to F-102) and merged into this document in version 0.15 after it was built; it is part of Part A.

All four candidates of F-50 are built: the offer comparison and the deadline calendar in release 0.6.0, the advance-payment warning and recording the bill in release 0.7.0. Release 0.10.0 removed the offer comparison again, because the household does not use it (REM-01) [F-87].

No further release is planned. Own operation continues (T-QAS-02), and release 1.0.0 follows one year of own operation without manual correction (T-QAS-03). A later feature is specified before it is built, as outlined in `docs/roadmap.md`; the items left out of releases 0.2 to 0.10.0 below, and those of chapter 1.3, are not planned.

Items of the 0.2 outline that are not in release 0.2 [F-30]:

| Outline item (roadmap) | Reason |
|---|---|
| Price entity for heat | Core 2026.12 has no heat source in the Energy dashboard (18.1), and there is no real case on REF. Revisit when Core ships a heat source (R-11) |
| Percentage or time-variable grid-fee reductions (§ 14a EnWG modules 2 and 3) | The only real case on REF is a flat reduction, which 0.1 already covers; the roadmap made these conditional on a real case |
| Advance payments, forecast | Release 0.3 (built) |

Not in release 0.3: actual payments, bank matching and reminders for missing payments [F-31]; tariff comparison and price forecasts beyond the price periods entered (chapter 1.3).

Not in release 0.4.0: service, meter and hub settings in the panel [F-40], removing the reconfigure menus [F-41], completing deadlines in the panel [F-42], charts and document uploads (chapter 1.3).

Not in release 0.5.0: manual expense entries, budgets and targets; entities or statistics for the cost overview [F-48]; views by billing period (chapter 1.3).

Not in release 0.6.0: tariff catalogues and price forecasts; storing offers [F-52] and several offers side by side; one-off fees, deposits and dynamic offer prices; offers for water and feed-in; sending cancellations or switching; in the calendar, editing or completing deadlines, `remind_on` events, anticipated cycles [D-81], an iCal export and one calendar per service [F-56] (chapter 1.3); the advance-payment warning and recording the bill, which followed in release 0.7.0.

Not in release 0.7.0: notifications [D-14]; a payment ledger, a paid status and carrying a bill's balance into the next period [F-31, F-64]; documents, uploads and extraction from bills [F-04]; recalibrating the projection or the meter from billed figures; bills split by price periods or cost lines, several bills per period and interim bills as separate records (D-44); bills for contracts without billing data; a threshold per service or contract [F-60], a problem entity [F-59] and a warning from a bill's deviation; bills in the reconfigure menus or through `complete_deadline` [F-63]; entities or statistics with bill figures; a range for the cost overview or the offer comparison (chapter 1.3). A threshold per contract can be added later as a compatible change (F-60).

Not in release 0.8.0: any change of behaviour beyond the corrected defects, the limits and the masked period ends; the look and feel of the panel, which follows in release 0.9.0; the review's `hc-<thing>` element names [D-133]; the remaining long functions of the deadline evaluation, the overview, `plan_import` and the forecast [D-117]; the collection editor for contracts, price periods and notices [D-118]; new features (chapter 1.3).

Not in release 0.9.0: the look of Home Assistant's flows; Home Assistant's internal frontend elements [F-86]; new data, calculations or commands; a step-by-step wizard for forms or the bill [F-80, F-81] (chapter 1.3). Left open by the build, to be decided after the browser check T-CFG-17 on REF: whether the bill's comparison line should stay visible while the form scrolls (D-143); whether the costs table and the timeline should give up their minimum widths in a window between PAR-27 and about 770 px, where they still scroll sideways (D-149); whether the comparison tables of the bill and the offer need a narrow form at 375 px. The axis labels of a chart step of 2.5 (review "Layout and usability") are still formatted to whole currency units, so a step of 2.5 shows rounded labels. *Settled by release 0.10.0:* the timeline and the offer are removed (REM-01, REM-05), and on a phone the bill's comparison is a two-column list (CFG-39); the costs table keeps its minimum width above PAR-27, and D-143 stays as built.

Not in release 0.10.0: new calculations beyond the monthly cost (CAL-27); a "done" button for deadlines [F-97]; gas conversion values in the bill form [D-169]; changes to interface version 1 beyond the missing `source_ref` and the removed contract override of the lead days [D-164]; changes to the Costs tab beyond its texts and the marking of projected values (CFG-38); price entities and statistics in ct (chapter 1.3).

## 14 Removed identifiers

| Removed in specification version 0.2 | Where its content went |
|---|---|
| GRD-06 | SEC-05 |
| ENE-03 | ENE-02 |
| STO-03 | STO-02 |
| SEC-04 | IFC-03 |
| QAS-04 | ARC-04 |
| MCO-01 to MCO-06, ADV-01, ADV-02 | Roadmap (chapter 13) |
| PAR-05 `save_delay` | STO-01 saves immediately |
| PAR-06 `daily_tick` | ARC-06 |
| Actions `record_price_notice`, `list_deadlines`; entities "Fixed costs this month", "Price guarantee end"; deadlines calendar; notice kind `tax_only`; fields `meter_entity`, `meter_unit`, `billing_unit`, `metered`, `completed_by` | Cut after the review [F-22] |

IFC-24 was never assigned: the release 0.7.0 specification numbered its interface requirements IFC-25 and IFC-26, the numbers the code and tests name, and the gap is kept so that no identifier is reused (version 0.12). Likewise D-184 to D-189 were never assigned (17.2, version 0.15).

| Removed in release 0.10.0 (specification version 0.15) | Where its content went |
|---|---|
| DAT-17, CAL-21, DLN-10, IFC-20, CFG-17, CFG-18, CFG-19 (except the calendar texts), the offer part of SEC-10, PAR-17 to PAR-19 | REM-01; the consumption profile of CAL-19 and the "continued" pricing of CAL-20 serve the monthly cost (CAL-27) |
| SEC-02, PAR-08; the source reference of DAT-04 to DAT-18, IFC-01, DLN-02, CFG-05 and CFG-28 | REM-02, STO-09 |
| The contract editor of CFG-03, CFG-04 as a flow rule, the bonuses of CFG-06, the advances and contract-step fields of CFG-07, the collection editor of ARC-11 | REM-03; the panel (CFG-11, CFG-37) |
| The lead days per contract (DAT-06), the contract override of DLN-05 and CFG-23 | REM-04, STO-09 |
| The timeline of CFG-10, CFG-30 and CFG-33 | REM-05; "History" (CFG-36) |
| CFG-31 (draft bar); the draft, the save preview and the findings list of CFG-12 | CFG-12 (direct saving) |
| The follow-up contract and the copy of a price period (CFG-11) | The tasks "New contract" and "Price change" (CFG-37) [D-200] |
| Tests T-DAT-05, T-CAL-16, T-CAL-17, T-DLN-08, T-IFC-16, T-CFG-08, T-CFG-09 | REM-01; the profile and "continued" cases of T-CAL-16 are rewritten against CAL-27 in T-CAL-22 |

**Removals of release 0.10.0.** Release 0.10.0 removes what the household does not use [F-87 to F-89, F-94, F-100]. The removed requirements keep their headings as stubs (chapter 0).

**REM-01 Offer comparison (removed) (0.10.0) [F-87, F-88]:**

- *Removed:* the panel's offer page, its button and its texts (`config_panel.offer`); the command `household_contracts/compare_offer` (IFC-20); DAT-17, CAL-21, DLN-10, CFG-17, CFG-18, CFG-19, PAR-17 to PAR-19, the offer part of SEC-10, and the offer's date question (CFG-10, D-145); `core/offer/`, the offer's error codes and the category policy's `offer` (ARC-11); their tests: T-DAT-05, T-CAL-16, T-CAL-17, T-DLN-08, T-IFC-16, T-CFG-08 and T-CFG-09. The release specification named T-IFC-20 among them; T-IFC-20 is the test of the bill comparison (IFC-25) and stays, and the offer command's test is T-IFC-16.
- *Kept:* the consumption profile of CAL-19 and the pricing of the current contract, "continued", of CAL-20. They become the cost projection of CAL-27 [D-159], with their offer-specific parts removed: typed consumption, horizon and offer side. Their tests are rewritten against CAL-27 (T-CAL-22).

**REM-02 Source references (removed) (0.10.0) [F-88]:**

- *Removed field:* `source_ref`, from all items: DAT-04, DAT-05, DAT-06, DAT-08, DAT-10, DAT-14, DAT-15 and DAT-18.
- *Removed with it:* the field in every form and flow step; the term line on the service page; the attribute of the Contract entity (IFC-01); the field of the deadline record (DLN-02); SEC-02 and PAR-08; the `source_ref` sentences of CFG-05 and CFG-28; the field in diagnostics.
- *Store:* STO-09 removes stored values.
- *Import:* an import, a validation or a save that carries `source_ref` is accepted, and the key is dropped. It is not kept as an unknown key (IFC-06) [D-165].

**REM-03 Contract editor of the subentry flow (removed) (0.10.0) [F-89]:**

- *Kept in the reconfigure menu of a service (CFG-03):* "Rename" and "Meter" (CFG-06). Deleting a service stays Home Assistant's own subentry deletion.
- *Removed steps:* tax periods, conversion periods, contracts, the contract's second step (`contract_more`), price periods with their components, notices, bonuses, advances and their confirmation step.
- *Removed with them:* the generic collection editor in `flows/` (ARC-11) [D-118, D-119]; CFG-04 as a flow rule; CFG-07's flow parts; the contract-step part of CFG-23; the texts in `config_subentries.service.step` and their tests; the translations of flow-only selectors [D-175].
- *Moved to the panel:* the amount rules of CFG-04 now hold for the panel only (CFG-11, IFC-16).
- *Fallback:* if the panel cannot load, the data can still be read through `export_history` and written through `import_history` (IFC-06); the README says so.

**REM-04 Lead times per contract (removed) (0.10.0) [F-94]:**

- *Removed:* the contract field `lead_days` (DAT-06), the "Reminders" group of the contract form, and the contract override of DLN-05.
- *New rule:* `remind_on` = `date` − the hub option of the kind (PAR-01 to PAR-04, PAR-11, PAR-13, PAR-23) (DLN-05).
- *Store:* STO-09 removes stored overrides. On REF, no contract has any [F-94].
- *Import:* an import carrying `lead_days` is accepted, and the key is dropped [D-165].

**REM-05 Timeline (removed) (0.10.0) [F-100]:**

- *Removed:* the timeline of CFG-10 with its marks, legend and mark list; the timeline parts of CFG-30 and CFG-33, and D-149's timeline part; `features/service/timeline.ts`, `timeline-view.ts`, their tests and texts.
- *Replaced by:* "History" (CFG-36).

---

# Part C – Release and evidence

## 15 Required tests per release

Phases and their status are kept in `docs/roadmap.md`.

| Release | Required tests |
|---|---|
| Phase 0 (repository setup) | T-ARC-01, T-QAS-01, T-SEC-03 |
| 0.1 | All tests of 16.1 in places P and CI |
| First installation on REF | REF parts of T-ENE-01, T-ENE-02, T-SEC-01 |
| Own operation | T-QAS-02 |
| 0.2 | All tests of 16.2 in place P, and all tests of 16.1 in places P and CI still passing |
| Installation of 0.2 on REF | REF parts of T-ENE-07, T-SEC-04, T-CAL-09 |
| 0.3 | All tests of 16.3 in place P, and all tests of 16.1 and 16.2 in places P and CI still passing |
| Installation of 0.3 on REF | REF parts of T-SEC-05, T-CAL-13 |
| 0.3.1 | All tests of 16.3 as amended for F-36 in place P, and all tests of 16.1 and 16.2 in places P and CI still passing |
| 0.4.0 | All tests of 16.4 in places P and CI, and all tests of 16.1 to 16.3 in places P and CI still passing |
| Installation of 0.4.0 on REF | T-CFG-05, REF part of T-SEC-06 |
| 0.5.0 | All tests of 16.5 in places P and CI, and all tests of 16.1 to 16.4 in places P and CI still passing |
| Installation of 0.5.0 on REF | T-CFG-07 |
| 0.6.0 | All tests of 16.6 in places P and CI, and all tests of 16.1 to 16.5 in places P and CI still passing |
| Installation of 0.6.0 on REF | T-CFG-09, T-IFC-18, REF part of T-SEC-07 |
| 0.7.0 | All tests of 16.7 in places P and CI, and all tests of 16.1 to 16.6 in places P and CI still passing; T-CAL-21 on REF before building (done on 2026-12-14, 18.1) |
| Installation of 0.7.0 on REF | T-CFG-12, REF part of T-SEC-08 |
| 0.8.0 | All tests of 16.8 in places P and CI, and all tests of 16.1 to 16.7 in places P and CI still passing, unchanged in their assertions except where SEC-07 amended requires it (T-QAS-04) |
| 0.9.0 | All tests of 16.9 in places P and CI, and all tests of 16.1 to 16.8 in places P and CI still passing, the backend and its tests unchanged (T-QAS-05) |
| Installation of 0.8.0 and 0.9.0 on REF | T-CFG-17; and the browser checks still postponed from 0.4.0 to 0.7.0 (18.2): the leave guard through Home Assistant's sidebar (part of T-CFG-05) and the REF part of T-SEC-06, T-CFG-07, T-CFG-09, the calendar view and card of T-IFC-18, the REF part of T-SEC-07, T-CFG-12 and the REF part of T-SEC-08 |
| 0.10.0 | All tests of 16.10 in places P and CI, and all remaining tests of 16.1 to 16.9 in places P and CI still passing; the tests of the removed features removed with them (chapter 14, 18.2) (T-QAS-06) |
| Installation of 0.10.0 on REF | Export of every service before it (STO-09, QAS-05); T-CFG-25; the points T-CFG-17 did not check (18.2); and the postponed browser checks of 0.4.0 to 0.7.0 that still apply (18.2): the leave guard through Home Assistant's sidebar with a changed form open, the REF part of T-SEC-06, T-CFG-07, the calendar view and card of T-IFC-18, the REF part of T-SEC-07, T-CFG-12 and the REF part of T-SEC-08 (T-CFG-09 is removed with the offer) |
| 0.11.0 | All tests of 16.11 in places P and CI, and all tests of 16.1 to 16.10 in places P and CI still passing; T-IFC-04 without `reopen_deadline`, which T-IFC-24 covers |
| Installation of 0.11.0 on REF | Export of every service before it (STO-10, QAS-05); afterwards the open deadlines unchanged, each with `decisions`, and `unevaluated_services` empty |
| 1.0.0 | T-QAS-03 |

## 16 Test catalogue

The place P and CI tests of 16.1 passed on 2026-12-13, their REF parts on the same day after the first installation; the state of 16.2 to 16.10 is in 18.2; 16.11 is open. Test data is synthetic. A test removed with its feature keeps its row with a stub (chapter 0).

### 16.1 Release 0.1

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-ARC-01 | ARC-04, CFG-05 | P, CI | Manifest, `hacs.json`, hassfest; `translations/en.json` and `de.json` | Valid; equal key sets |
| T-ARC-02 | ARC-01, ARC-05, GRD-04 | P | Hub with two services; rename services; switch a contract | One hub; one device per service; unique IDs, entity IDs and `contract_key`s unchanged |
| T-ARC-03 | ARC-03 | P | Setup, edits and daily tick with blocking-call detection | No blocking call in the event loop |
| T-ARC-04 | ARC-02 | P | Store edit through an action; subentry added and removed; attempt to change `category` | Recomputed without reload; hub reloaded on subentry change; category change refused |
| T-DAT-01 | DAT-08, DAT-09, DAT-12 | P | Each rejection case of DAT-12 | Rejected with the field-specific translated error; nothing stored |
| T-DAT-02 | DAT-12, IFC-07 | P | Leading, inner and trailing period gaps; gap between contracts | Accepted; repair issue; removed after the gap is closed |
| T-CAL-01 | CAL-01, CAL-03, DAT-09, GRD-03 | P | Per-day, per-month and per-year components over full and partial months and years, 2027 and 2028 | Exact hand-computed sums; a full year sums to the annual amount |
| T-CAL-02 | CAL-02, DAT-04 | P | Tax rate changes inside a period | Gross changes on the tax dates only |
| T-CAL-03 | CAL-05, DAT-02, DAT-03, DAT-05 | P | Gas in m³ and in kWh; factor change on a date | Hand-computed price; no factor for kWh; price entity unit per DAT-03 |
| T-CAL-04 | CAL-06 | P | Month-end clamping, term ends with `minimum_term` and with a month-end `first_term_end`, receipt + N months, last day to give notice | CAL-06 examples and an edge-case table hold |
| T-CAL-05 | CAL-04, ARC-06, DAT-08 | P | Chain with a switch day, a gap, an inactive period; time advanced across local midnight in `Europe/Berlin` | Price entity changes exactly at midnight; `unknown` in the gap; inactive period ignored |
| T-DLN-01 | DLN-01, DAT-06, DAT-07, DAT-10 | P | Every row of the DLN-01 table; each preset; notice defaults incl. `fixed_price` | Exactly the expected deadlines with `date` and `effective` |
| T-DLN-02 | DLN-02, DLN-03 | P | Record fields in English and German; correct notice period, guarantee and notice dates; rename service | Fields as specified; same keys; `updated` events; no duplicates |
| T-DLN-03 | DLN-04 | P | Import of a history with past dates, incl. a `fixed` renewal over several years | Past deadlines skipped without event and decision; only the next cycle listed |
| T-DLN-04 | DLN-05, DLN-06 | P | Lead day default and override; time advanced over `remind_on`; restart across `remind_on` with the core starting; deadline listed with `remind_on` already reached | `remind_on` correct; `added` before `due`; `due` once per key and only after `EVENT_HOMEASSISTANT_STARTED` |
| T-DLN-05 | DLN-04, DAT-11 | P | Overdue deadlines across their `effective`; basis removed; next `fixed` cycle | Stays listed or is removed as in DLN-04; next cycle listed after completion or removal |
| T-IFC-01 | IFC-01 | P | Open-deadlines entity in an English and a German installation | Fixed entity ID; sorted records; `deadlines` not recorded |
| T-IFC-02 | IFC-02, IFC-05 | P | Event subscription through add, due, update, complete, remove, reopen | Data as specified, with `interface_version`, without amounts |
| T-IFC-03 | IFC-04 | P | Every cell of the IFC-04 table; `end` given and defaulted; periods after the new end; repeated and conflicting calls; non-admin user | Contract `end`, `outcome`, deadlines and inactive periods as specified; idempotent; non-admin allowed |
| T-IFC-04 | IFC-03, SEC-01, GRD-02 | P | Admin-only actions as a non-admin (from 0.11.0 without `reopen_deadline`, T-IFC-24); action schemas | `Unauthorized`; no field for customer, contract, meter or market location numbers |
| T-IFC-05 | IFC-06, GRD-05 | P | Export → import round trip; dry run with errors; limits | Store unchanged by the round trip; dry run writes nothing and lists all findings; limits enforced |
| T-IFC-06 | IFC-01 | P | Price, Contract and Next deadline entities over a chain, with `indefinite` and `fixed` contracts | States, units and attributes incl. `next_possible_end` as specified |
| T-IFC-07 | IFC-07 | P | Currency change; no price today | Issue raised and removed with its cause |
| T-IFC-08 | IFC-08 | P | Reopen after `keep` and after `cancelled`; reopen of a listed and a skipped key | Completion cleared, `end` and `outcome` restored, `added` fired; listed and skipped keys rejected |
| T-ENE-01 | ENE-01, GRD-01 | P, REF | P: Energy preferences with the price entity for grid import, export, gas (m³, kWh) and water; validation; cost sensor fed with meter changes, a gap and a restart. REF: Energy validation | No issue except non-numeric during the gap; increments equal consumption × price; gap consumption priced with the next price |
| T-ENE-02 | ENE-02, CAL-07 | P, REF | Rows after setup with several contracts, in `Europe/Berlin` and `Asia/Kolkata`; read back with `statistics_during_period` and `statistic_during_period`. REF: statistics card | One row per local day; `sum` equals the float of the exact cumulative value; metadata as specified |
| T-ENE-03 | ENE-04 | P | Correct a past period and a past tax rate; move the first start later; remove the last contract | Rows rewritten from the affected day; earlier rows cleared; statistic cleared |
| T-ENE-04 | ENE-05 | P | Midnight; restart after several days; deleted statistic; time zone change | One row per day; full rewrite when missing or different; rewrite after the zone change |
| T-ENE-05 | ENE-01, ENE-02, STO-04 | P | Contract tests of the Core behaviour in 18.1 that these rely on (the Energy cost sensor through T-ENE-01) | As recorded in 18.1 |
| T-CFG-01 | CFG-01 to CFG-04, DAT-01 | P | All steps, menus and errors; gross entry; hub options | Stored as specified; entered gross reproduced at display precision |
| T-STO-01 | STO-01, STO-04, ENE-06 | P | Save, reload, service removal, hub removal | Data survives reload; removed service's data, deadlines and statistic gone with `removed` events; store and statistics gone with the hub |
| T-STO-02 | STO-02 | P | A file with a newer minor version read and saved by the current release, then migrated again; a higher major version | Data intact after downgrade and re-upgrade; higher major fails setup, file unchanged |
| T-SEC-01 | SEC-02, SEC-03 | P, REF | Diagnostics and debug logs of a populated synthetic household; REF: downloaded diagnostics | No amount, name, label, reference or date of a contract |
| T-SEC-03 | SEC-05 | P, CI | Checks with planted generic patterns and a planted local denylist entry | All found; output names file and line only; CI uses no secret |
| T-QAS-01 | ARC-04, QAS-01 | CI | Workflow on a push; tag check script run with a mismatching tag value as input | All jobs green; mismatch detected without publishing a tag |

### 16.2 Release 0.2

All in place P with synthetic data unless a REF part is named; REF parts after an approved installation of 0.2 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-03 | DAT-13, DAT-14, DAT-12 | P | Meter with wrong unit class, without sum, unknown; bonus field and date limits | Rejected with field-specific translated errors; nothing stored |
| T-CAL-06 | CAL-08, CAL-09 | P | Meter in Wh and kWh, gas in m³ with a factor change, a price change at local midnight, both daylight saving days in `Europe/Berlin`, a gap without price, a negative change | Hand-computed hourly costs; unit conversion applied; unpriced hours cost zero |
| T-CAL-07 | CAL-10, DLN-08 | P | Notice with old and new period, with and without enough meter data, a tax change on `effective`, an insurance without meter | Δ as computed by hand; absent when not available; no event carries it |
| T-CAL-08 | CAL-11, IFC-10 | P | Range over a contract switch and a tax change, with bonuses, with and without `consumption`; no meter | Totals, tax split, segments and scale as computed by hand |
| T-ENE-06 | ENE-07, ENE-08, ENE-10 | P | Setup with a long meter history; past price corrected; meter changed and cleared; late meter rows; restart; time zone change; more than 10,000 rows | Rows per meter hour; sums equal the exact value; rewrite from the affected day; chunked imports; cleared on removal |
| T-ENE-07 | ENE-09 | P, REF | P: Energy preferences with the cost statistic as `stat_cost` for grid import, gas and water and as `stat_compensation` for export; Energy validation. REF: the owner's choice, validation, the Energy dashboard's cost for a closed month | No validation issue; the dashboard's cost equals the statistic's change |
| T-DLN-06 | DLN-07, IFC-04, IFC-08 | P | Bonus listed, due, overdue; completed with `keep`; `switched` rejected; `received` set through the flow; reopened; bonus deleted; imported history with a past bonus | Lifecycle and events as specified (`removed` when `received` is set through the flow); `received` set and cleared |
| T-IFC-09 | IFC-09, IFC-10 | P | `compute_costs` as a non-admin; limits; unknown service; event and attribute records with the new fields | Allowed; limits enforced; `interface_version` 1; no amount in events |
| T-IFC-10 | IFC-11 | P | Meter statistic deleted, unit class changed, restored | Issue raised and removed; statistic unchanged meanwhile |
| T-STO-03 | STO-05, IFC-06 | P | 1.1 file migrated; 1.2 file read and saved by the 0.1 code path; export and import round trip with bonuses | Data intact; round trip leaves the store unchanged |
| T-SEC-04 | SEC-06 | P, REF | Diagnostics and debug logs with meters and bonuses; REF: downloaded diagnostics | No consumption, amount, label, date or statistic ID |
| T-CFG-02 | CFG-06, CFG-05, CFG-01 | P | Meter step with a valid meter, a wrong one, "no meter" and the same meter again; bonuses added, edited and deleted; hub option PAR-11; English and German texts | Stored as specified; first date with meter data shown; translated errors; equal key sets |
| T-CAL-09 | CAL-11 | REF | `compute_costs` for a closed billing period with the billed consumption given | Consumption costs equal the bill's within its rounding; recorded as an aggregated statement |

### 16.3 Release 0.3

All in place P with synthetic data unless a REF part is named; REF parts after an approved installation of 0.3 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-04 | DAT-15, DAT-16, DAT-12, DAT-06 | P | Advance and billing fields, limits, duplicate dates and IDs, an entry before the contract start, an entry after the contract end, a moved contract end; billing periods with and without `billing_first_end`, month ends; 0.3.1: `in_arrears` missing, false, true and not a boolean, attributed days at month ends, the contract end limiting an in-arrears entry by its attributed day, an in-arrears entry dated after the end | Rejected with translated field errors and nothing stored; an entry after the end accepted, inactive and without instalments; period ends as specified; a missing `in_arrears` is false; attributed days and activity as specified |
| T-CAL-10 | CAL-12, DAT-15, DAT-16 | P | Monthly and quarterly instalments across a contract end, a tax change and a contract switch; first period shorter; feed-in; a contract without billing data; 0.3.1: monthly in arrears across a period boundary, a change of amount between in-arrears entries, quarterly in arrears, an in-arrears entry mixed with a normal one | Instalments, period bounds and balance as computed by hand; signs as specified; no balance without billing data; in arrears 12 monthly instalments per annual period, the last one due after its end |
| T-CAL-11 | CAL-13 | P | Previous-year projection incl. 29 February, the fallback average, fewer than 30 days, no meter, a future price period and an assumed price | Projected values and `projection`/`basis_days` as specified |
| T-CAL-12 | CAL-14 | P | Recommended and balance-neutral advance for monthly and quarterly intervals and for feed-in; 0.3.1: with monthly instalments in arrears | Rounded as specified; in arrears the instalments still due include the one due after the period end |
| T-DLN-07 | DLN-09, DLN-01, DLN-03, IFC-04 | P | Bill checks for several periods, an edited period end, a contract without billing data, past periods on import, completion with `keep`, `switched` and a given `end` rejected, reopen | Keys, dates and lifecycle as specified |
| T-IFC-11 | IFC-12, IFC-13, IFC-09, ARC-03 | P | Entity state and attributes, recomputation at midnight, action with a past date, a future date, non-admin call, attributes not recorded, no blocking call; 0.3.1: `covers` of each instalment | As specified; `interface_version` 1; no amount in events |
| T-STO-04 | STO-06, STO-07, IFC-06 | P | 1.2 file migrated; 1.3 file read and saved by the 0.2 code path; export and import round trip with advances; import limit; 0.3.1: 1.3 file without `in_arrears` loaded and saved as 1.4, 1.4 file read and saved by the 0.3.0 code path, round trip with `in_arrears`, a toggled and a malformed flag | Data intact; store unchanged by the round trip; a toggled flag reported as a change, a malformed one as a finding |
| T-CFG-03 | CFG-07, CFG-05, CFG-01 | P | Advance payments added, edited and deleted; billing fields in the contract step; hub options PAR-13 and PAR-14; English and German texts; 0.3.1: "Paid in arrears" set, suggested, labelled, cleared and left out | Stored as specified; translated errors; equal key sets |
| T-SEC-05 | SEC-07 | P, REF | Diagnostics and debug logs with advances and balances; events with a bill check; REF: downloaded diagnostics | No amount, date or label in diagnostics and logs; no amount in events |
| T-CAL-13 | CAL-12, CAL-13 | REF | `forecast_balance` with a past date inside a closed billing period, compared with the actual bill | Error within that of the backtest (18.1); aggregated statement only |

### 16.4 Release 0.4.0

All with synthetic data in the places named; place P includes the frontend unit tests, and CI runs every place P test. REF parts after an approved installation of 0.4.0 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-ARC-05 | ARC-07, ARC-08, ARC-04 | P, CI | Setup registers the static path once and the panel; the bundle served over HTTP; reload and unload of the hub, setup again; removing an absent panel; the panel list for an admin and a non-admin; manifest dependencies; CI builds the bundle from `frontend-src/` and compares it with the committed `panel.js` | Panel present after setup and reload with the values of ARC-07, absent after unload; no further static route and no warning; hidden for non-admins; built bundle equals committed bundle |
| T-IFC-12 | IFC-14, IFC-15, SEC-08 | P | Overview and service read for all categories, with and without contract, meter and balance; unknown service; non-admin call; unloaded hub | Data as specified; `unknown_service`; `unauthorized` for non-admins; `not_loaded` |
| T-IFC-13 | IFC-16, IFC-17, ARC-09 | P | Validate and save of drafts that add, edit and delete each item kind; findings in English and German; gross entry, also failing; an invalid draft; a stale revision; save compared with the same change through `import_history` | Findings with paths and translated messages; preview as for the import dry run; invalid draft not stored (`saved` false); stale rejected without change; identical store and events as import |
| T-IFC-14 | IFC-18 | P | Subscription receives changes from the panel, a flow and an action; unsubscribes on close | One message per change with the new revision |
| T-CFG-04 | CFG-08 to CFG-13 | P (frontend unit tests), CI | Draft handling, gross/net display, follow-up contract and copy, finding placement by path, unsaved-changes guard, own save against a change elsewhere, texts of both languages (equal keys and placeholders, every used key present) | As specified |
| T-CFG-05 | CFG-08 to CFG-12 | REF | On REF, in the browser at 1920×1200 and in the narrow layout, light and dark: open the overview, edit a real price period and save, cancel a draft, leave a dirty draft through the sidebar, provoke a stale save from a second tab | Works as specified; the store change equals the edit; no log entry |
| T-SEC-06 | SEC-08 | P, REF | P: command logs with debug on. REF: the browser's network log while using the panel | No values in logs; no request leaves Home Assistant |

### 16.5 Release 0.5.0

All with synthetic data in the places named; place P includes the frontend unit tests, and CI runs every place P test. REF parts after an approved installation of 0.5.0 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-CAL-14 | CAL-15, CAL-18, CAL-11 | P | Synthetic household with energy services with and without meters, a telecommunication and an insurance contract, feed-in, a contract switch mid-month, a tax change, a gap without price, a bonus; months computed by hand; the first year with contracts | Months add up to `compute_costs` of the year to the cent; coverage, days without contract and completeness as specified; groups, income and the household total net of income; no previous values in the first year |
| T-CAL-15 | CAL-16, CAL-17 | P | Current year with a fixed clock on several dates (1 January, 10 January, mid-year, 20 December), with and without previous-year data, a bonus expected later in the year | `kind`, projection values, `expected_total`, month, annual and year-to-date comparisons as specified; expected bonuses listed, not added |
| T-IFC-15 | IFC-19, SEC-09, PAR-16 | P | Command for past, current and out-of-range years and a non-integer year; non-admin; unloaded hub; a service that cannot be read or computed; a meter read that fails for one service, and one that is cancelled; cache hit and invalidation by a store change, by an hourly rewrite, by a rewrite on 1 January and by a time zone change; the cache's size limit; logs with debug on | As specified; `unauthorized`, `not_loaded`, `invalid_format`, `year_out_of_range`; the service listed in `errors` and the others returned; the cancellation not caught; recomputed after the change; no amounts in logs |
| T-CFG-06 | CFG-14 to CFG-16 | P (frontend unit tests), CI | Table, grouping and household rows, totals before and after bonuses, marks and tooltips, current-year labels and expected bonuses, month view, chart data and geometry, CSV content, separators and file name, year selector range, left-out services, en/de keys | As specified |
| T-CFG-07 | CFG-14, CFG-15 | REF | The Costs tab for a past year and the current year, in the light and dark theme and in the narrow layout; the CSV against `compute_costs` for one service and year | Figures equal `compute_costs`; marks shown where days are missing; readable in both themes |

### 16.6 Release 0.6.0

All with synthetic data in the places named; place P includes the frontend unit tests, and CI runs every place P test. REF parts after an approved installation of 0.6.0 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-05 | DAT-17 | – | *Removed in 0.10.0* (REM-01) [F-87] | – |
| T-CAL-16 | CAL-19, CAL-20 | – | *Removed in 0.10.0* (REM-01) [F-87]; its profile and "continued" cases are rewritten against CAL-27 in T-CAL-22 [D-159] | – |
| T-CAL-17 | CAL-21 | – | *Removed in 0.10.0* (REM-01) [F-87] | – |
| T-DLN-08 | DLN-10 | – | *Removed in 0.10.0* (REM-01) [F-87] | – |
| T-IFC-16 | IFC-20, SEC-10 | – | *Removed in 0.10.0* (REM-01) [F-87] | – |
| T-IFC-17 | IFC-21, IFC-22, IFC-23, ARC-10 | P | Calendar entity in an English and a German installation; events of ranges across listed, completed, skipped and gone deadlines; a renamed service, a completion, a reopening and the daily tick; the state on a deadline day; attributes in the recorder; a create request; reload and unload of the hub | Fixed entity ID; events, summaries and descriptions as specified, without amounts; updated after each change; event texts not recorded; creating refused; entity unavailable after unload |
| T-ARC-06 | ARC-10, ARC-04 | P, CI | Platforms set up and unloaded; hassfest with the calendar platform and the `common` translations; translation key sets | Valid; equal key sets |
| T-CFG-08 | CFG-17 to CFG-19, CFG-15 | – | *Removed in 0.10.0* (REM-01) [F-87] | – |
| T-SEC-07 | SEC-10 | P, REF | P: diagnostics and debug logs after comparisons (until 0.10.0) and with calendar events. REF: downloaded diagnostics; the recorded history of the calendar entity | No amount, label or date in diagnostics and logs; the history holds states only |
| T-CFG-09 | CFG-17, CFG-18 | – | *Removed in 0.10.0* (REM-01) [F-87], before it was run on REF | – |
| T-IFC-18 | IFC-21, IFC-22 | REF | The calendar in Home Assistant's calendar view and on a calendar card | One event per open and completed deadline on its date, matching the open-deadlines entity |

### 16.7 Release 0.7.0

All with synthetic data in the places named; place P includes the frontend unit tests, and CI runs every place P test. T-CAL-21 ran on REF before building (18.1); the other REF parts follow an approved installation of 0.7.0 (QAS-05).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-DAT-06 | DAT-18, DAT-12, PAR-07, IFC-16 | P | Every field rule of DAT-18; a duplicate `period_end`; an open period; billed dates without a pair, reversed and too long; consumption for an insurance; a bill unmatched by an edited `billing_first_end`, a moved contract end and removed billing data; the import limit; a draft adding a bill; findings in English and German | Findings with paths, codes and translated messages; unmatched bills kept; editing billing data never fails on a bill |
| T-CAL-18 | CAL-22, CAL-23 | P | Range on the first, a middle and the last day of a period; projections `previous_year`, `average`, mixed, `fixed_only` with and without unit prices, and `unavailable`; drift with fewer than 30 paired days, a zero counterpart sum, 29 February, a drift below and above the share; feed-in; a meter read reaching the counterpart of the period start; values computed by hand | `balance_low`, `balance_high` and `consumption_drift` as specified; no range for a unit-price category without a meter (D-98); the balance unchanged against release 0.6.0 |
| T-CAL-19 | CAL-24 | P | Threshold from the percentage and from the minimum, a period without advances; a range wholly beyond, straddling and inside the threshold on both sides; feed-in; the release level; the hub option off | `warning` and resolution as specified |
| T-DLN-09 | DLN-11, DAT-11, DLN-01, DLN-02, DLN-03, DLN-05, DLN-06, IFC-02, IFC-04 | P | Raised with monthly and quarterly instalments, in arrears, and without an instalment left; `remind_on` with the default and an override; withdrawn by resolution, by removed advances and after date and period end; kept while unavailable and when the computation fails; a past period kept until its dates have passed; raised again; a direction change after an edit; completion with `keep`, `switched` and a given `end` rejected; reopen with and without the warning; a restart across the raised day; the order of balances and deadline events in one recomputation; absent from the previews | Keys, dates, states `raised` and `balance_direction` and events as specified; no amount in events; no task appears and vanishes on alternate days |
| T-DLN-10 | DLN-09, DAT-18 | P | A bill recorded for a listed, a completed and a skipped check; a bill imported with history; a bill deleted and unmatched | Listed check removed; completed and skipped unchanged; no check for an imported settled period; the check exists again after deletion, with DLN-04 |
| T-CAL-20 | CAL-25, CAL-26 | P | Bills for electricity with a meter, gas in m³ with a factor change and a bill in kWh, heat without a meter and a billed consumption, an insurance without consumption, feed-in; billed dates differing from the period; monthly advances in arrears; a bonus received in the range; a stated and a derived balance; a refused scaling; an unmatched bill with and without billed dates; values computed by hand | Own figures, deviations, consumption and price effect as specified; the effects add up to the deviation of the total |
| T-IFC-19 | IFC-12, IFC-13, IFC-14, IFC-26, IFC-01 | P | Entity attributes with and without a range; attributes not recorded; `forecast_balance` with a past date; the open-deadlines record and the events of an `advance_check`; `interface_version` | As specified; `interface_version` 1; no amount, threshold or range in events |
| T-IFC-20 | IFC-25, SEC-11, ARC-03, ARC-09 | P | Command with a valid and an invalid bill, a stored and a draft bill; unknown service and contract; non-admin; unloaded hub; a meter read that fails; no blocking call; store and revision before and after; logs with debug on | As specified; `unauthorized`, `not_loaded`, `unknown_service`, `unknown_contract`, `meter_unreadable`; store and revision unchanged; no amounts, labels or dates in logs |
| T-STO-05 | STO-08, STO-01, IFC-06, IFC-15 | P | 1.4 file migrated; 1.5 file read and saved by the 0.6.0 code path, also with an `advance_check` state and a settled period; export and import round trip with bills; `billing_periods` of the service read | Data intact; the behaviour of 0.6.0 recorded (STO-08); round trip leaves the store unchanged |
| T-CFG-10 | CFG-20 to CFG-22, CFG-24, CFG-10, CFG-11, ARC-08 | P (frontend unit tests), CI | Range, warning and note; the list of periods and unmatched bills; the bill form with refund and back-payment, findings by path; an unchanged stored amount; sending only a new input without own problems; comparison table and marks; "Take new advance" with and without a contract on the date and when already taken; the save preview with a removed bill check; the backend's dumped IFC-25 answer read by the panel; nothing in browser storage; en/de keys | As specified |
| T-CFG-11 | CFG-23, CFG-24, CFG-01, CFG-07 | P | Hub options with the switch, PAR-20, PAR-21 and PAR-23 and their limits; the `advance_check` override in the reconfigure contract step; English and German texts | Stored as specified; recomputed; equal key sets |
| T-SEC-08 | SEC-11 | P, REF | P: diagnostics and debug logs with bills, ranges and a raised advance check; events. REF: downloaded diagnostics | No bill figure, amount, range, label or date in diagnostics and logs; events without amounts |
| T-CAL-21 | CAL-22 to CAL-24, PAR-24, PAR-25 | REF | `forecast_balance` with past dates at each month start of the closed period 2025/26, as T-CAL-13 | Share of month starts whose actual balance lies inside the range, and the first month a warning would have been raised; aggregated statement only |
| T-CFG-12 | CFG-21, CFG-22, CAL-25, CAL-26 | REF | The owner records a real bill of a closed period in the panel; the comparison in the light and dark theme and in the narrow layout; "Take new advance" up to the save preview | Deviations agree with T-CAL-09 and T-CAL-13 in size; the bill check of that period removed after the save; aggregated statement only |

### 16.8 Release 0.8.0

All with synthetic data in place P; place P includes the frontend unit and element tests, and CI runs every place P test. Release 0.8.0 has no REF test of its own. Every corrected defect has its own test besides those listed here, named in the commit of its fix and failing before it.

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-ARC-07 | ARC-11 | P, CI | Every module under `core/` scanned for imports (AST); the scan itself against planted violations; every test module scanned for imports of another | No import of `homeassistant` or `voluptuous` under `core/`; violations found; no test module imports another |
| T-ARC-08 | ARC-12, ARC-09, ARC-02 | P | A recomputation held at an await while a flow (from 0.10.0 the create flow's tax step, with the hub reload it triggers recorded, not run), the panel and an import each save a change; the recomputation then writes changed deadline states | Every saved change is in the store and the models afterwards, with the deadline states of the recomputation |
| T-ARC-09 | ARC-02, IFC-07, IFC-19, ENE-02, ENE-07 | P | Two services, one with a stored unknown duration unit or renewal value; then a recorder error for the first of two services while writing statistics; an arithmetic error of one service in the cost overview | The other service is recomputed and its statistics written; setup succeeds; the repair issue `service_not_evaluated` for the bad service; the error class in the log; the failing service listed in `errors` with `calculation_failed` and the others shown |
| T-ARC-10 | ARC-13, ARC-15, ARC-08, CFG-08, CFG-10 to CFG-12, CFG-15, CFG-17, CFG-21 | P (frontend unit and element tests), CI | Panel tests | Source scans recursive; the item form, the bill form, the offer view, the dialog, the service page and the costs view tested as elements; the draft controller tested against a fake `hass` (load, a validation race, save, stale, a change message during a save, the preview sequence, the subscription retry); the corrections of the panel (error texts by code, routing, service change, latest answer, CSV guard and download) and the resend after a failed comparison (F-77) |
| T-ARC-11 | ARC-15, ARC-14 | P, CI | `mypy` over the package; the comment findings of the review (B-29, B-30, U-36, U-37) checked when closed | No error; the findings closed |
| T-DAT-07 | PAR-26, PAR-07, DAT-12, IFC-06, IFC-16, CFG-04 | P | `1E+80`, `1E+999999`, a 60-digit integer and 10⁹ through import, panel validation and save, flows, `compare_offer` and `compare_bill`; 21 components in one price period; 101 tax periods; 101 conversion periods; a 1 MiB + 1 byte import | `invalid_value` or `import_limit` at the paths of IFC-06; nothing saved; 999,999,999.999999 accepted; a stored large amount still read |
| T-SEC-09 | SEC-07 | P | Diagnostics and debug log with an open `bill_check` and `advance_check`; several period ends of one contract | No period end in either; keys `<contract_key>.<kind>_p<n>` numbered by period end, shared by a bill check and an advance check of the same period; the keys in events and attributes unchanged |
| T-QAS-04 | Chapter 1.2 (release 0.8.0), IFC-06, STO-02 | P, CI | All tests of 16.1 to 16.7 unchanged in their assertions; a 1.5 store written as by 0.7.0 (notices, bonuses, advances also in arrears, a bill, deadline states, a gas service with conversion periods, unknown keys at three levels) exported, imported and exported again | Pass; equal exports and an unchanged store |

### 16.9 Release 0.9.0

All with synthetic data in the places named; place P includes the frontend unit and element tests (`happy-dom`), and CI runs every place P test. `happy-dom` computes no layout, changes no media query reliably, has no popover and does not resolve the `form` attribute across slots, so the dialogs, the menu, the draft bar, the cards and the charts are checked in a real browser at the installation (T-CFG-17), which needs the owner's approval of the installation and can be done by the developer in a browser with a phone viewport.

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-CFG-13 | CFG-25, CFG-32, PAR-27 | P, CI | Element tests of the shell: narrow and wide; Escape, close and cancel on an unchanged and a changed form; confirm "discard" and "keep" | Full-screen class below PAR-27; footer outside the scrolling body; unchanged form closes at once; changed form asks; keep returns to the form with its input; leave guard counts a changed open form |
| T-CFG-14 | CFG-27, CFG-28, CFG-26 | P, CI | Contract form with defaults, with a value in each group, with a finding in "Reminders"; "Edit billing"; info buttons; the shared controls | Groups closed with correct summaries; the group with a finding open; only "Billing" open; help text hidden and still referenced by `aria-describedby`; the F-65/F-67 notes visible |
| T-CFG-15 | CFG-27, CFG-29 | P, CI | Price period with three components; gross/net toggle; new component; bill form and offer view with an answer, a stale answer and a failure | Rows collapsed to one line, new one expanded; amounts and the sent draft unchanged against 0.8.0 for the same input; comparison as summary line, expandable, stale dimmed |
| T-CFG-16 | CFG-30, CFG-31, CFG-33, CFG-26, CFG-08, PAR-28 | P, CI | Service page and Costs tab narrow and wide; overflow menu actions and keys; draft changed and saved; marks and the balance format; a `hass` change that leaves the narrow context as it is | Cards below PAR-27, tables above; every former row action reachable in the menu, disabled ones with their reason; draft bar visible only while dirty, with the state; chart text ≥ 12 px; no `title` attribute; nothing rendered for the unchanged context |
| T-CFG-17 | CFG-25 to CFG-33, CFG-08, PAR-27, PAR-28 | REF | The panel on REF in the browser at 375 × 812 and at desktop width, light and dark, English and German: open each dialog, record and cancel a bill, edit a contract, save a draft | Every action reachable without horizontal scrolling at 375 px; footer and draft bar always visible; no text cut off; nothing stored by a cancelled form |
| T-QAS-05 | Chapter 1.3 (release 0.9.0) | P, CI | All tests of 16.1 to 16.8 | Pass; the backend and its tests unchanged |

### 16.10 Release 0.10.0

All with synthetic data in the places named; place P includes the frontend unit and element tests (`happy-dom`), and CI runs every place P test. The removed features take their tests with them (chapter 14); the build record in 18.2 names them. Requirements marked "as built" in a Covers cell are covered by the tests the build wrote for that test ID. Where a test of 16.1 to 16.9 checks a part that release 0.10.0 removed, that part went with its feature and the rest of the test stays (T-QAS-06): the flow steps of the contract editor in T-CFG-01 to T-CFG-03 and T-CFG-11; the contract override of the lead days in T-DLN-04 and T-CFG-11; amounts entered through flows in T-DAT-07; the offer in T-ARC-10 and T-CFG-15; the follow-up contract and the copy of a price period in T-CFG-04; the draft, its preview and the draft bar in T-CFG-04, T-ARC-10, T-CFG-10 and T-CFG-16; the "Reminders" group and "Edit billing" in T-CFG-14; the timeline in T-CFG-16. As for 0.9.0, the layout, the sticky button, the keypad and the announcements need a real browser (T-CFG-25).

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-STO-06 | STO-09, IFC-06, REM-02, REM-04 | P, CI | Migrate a 1.5 file with `source_ref` on every item and `lead_days` on two contracts; migrate the result again; import an export of 0.9.1 | Both keys gone; the second migration changes nothing; the import has no findings and stores neither key; deadlines and their `remind_on` as with the hub options |
| T-CAL-22 | CAL-27, CAL-19, CAL-20 | P, CI | Monthly cost with a meter profile from the previous year, with the average fallback, without a meter, for internet, for feed-in, with a contract ending in three months and a stored future price period | Amounts exact against hand-computed values; `basis` as specified; the ending contract continued; the future period used from its day; feed-in as income |
| T-IFC-21 | IFC-14, CAL-27 | P, CI | Overview command with two services, one without a contract | `monthly_cost` present, or null without a contract; one read per call (cached) |
| T-CFG-18 | CFG-09, PAR-29 | P, CI | Overview element with three services: one with a warning, one without a contract, and one feed-in; narrow and wide | One row each; "Next" precedence as in CFG-09; total row with the income subtracted; no category heading for single services; cards below PAR-27 |
| T-CFG-19 | CFG-10, CFG-35, CFG-36, REM-05 | P, CI | Service page with completed, skipped and open deadlines, an ended contract and a future contract | Only open deadlines outside the bill list; "now" and "later" split; each kind with its task button; no contract key or source on the page; "History" and "Advanced" collapsed; no timeline |
| T-CFG-20 | CFG-37, CFG-22; as built CFG-39 | P, CI | Each task form with prefills; save a price change with two components; a bill with "Als Abschlag übernehmen"; a new contract after an open-ended predecessor; no contract today | One IFC-17 call each, whose data holds exactly the expected new items and links (period and notice linked; advance entry per CFG-22; predecessor `end` and `outcome`); kind preselection as in D-161 |
| T-CFG-21 | CFG-12, CFG-32 | P, CI | Form with a change that adds, moves and removes deadlines; save answered `saved` false, `stale` and success | Effect lines shown before saving; findings kept in the open form; on `stale` the form keeps its input on the new data; on success the message is announced and focus returns; no draft bar |
| T-CFG-22 | CFG-34; as built CFG-11, CFG-38 | P, CI | Type "35,69" ct/kWh, "12,40" €/Monat and a water price; open and save unchanged | Stored 0.3569, the fixed amount on its basis, water unchanged in €/m³; an unchanged form saves nothing |
| T-CFG-23 | CFG-02, CFG-03, REM-03, F-102; as built CFG-23 | P, CI | Create services of each tax group with and without a source service | Tax periods copied by the order of CFG-02; the step shows rate and source; the reconfigure menu offers rename and meter only |
| T-CFG-24 | CFG-40, CFG-13, REM-01 | P, CI | Key sets and texts | Equal key sets; no German text with "Sie" as address; no key of a removed feature left; every key used exists |
| T-CFG-25 | All of 0.10.0 | REF | The panel on REF at 375 × 812 and at desktop width, light and dark, German and English. Open each task form and cancel it; enter and save one harmless change and undo it by a second save | Every task reachable in two taps; no internal key or source shown; only open deadlines; total and costs plausible against the Costs tab; nothing left changed |
| T-QAS-06 | Chapter 1.3 (release 0.10.0), REM-01 to REM-05 | P, CI | All remaining tests of 16.1 to 16.9 | Pass. The deadline records and events of the fixtures are unchanged except the missing `source_ref`; the price entities and statistics are unchanged |

### 16.11 Release 0.11.0

| ID | Requirement | Place | Case | Expectation |
|---|---|---|---|---|
| T-IFC-22 | IFC-27, IFC-04 | P, CI | Per kind every decision, with and without `end`; labels in English and German; events and the completed record; a day change that moves `default_end` | Offered decisions succeed, all others are rejected; `required` fails without `end`; an omitted optional `end` becomes `default_end`; no `decisions` in events and responses; no `updated` |
| T-IFC-23 | IFC-28 | P, CI | A service that cannot be read or evaluated next to a healthy one: right after a start, healed, broken again while running; the recorder | The attribute names it, the healthy deadlines stay listed; empty after healing; neither attribute recorded |
| T-IFC-24 | IFC-29, IFC-08 | P, CI | A non-admin on day 0, 7 and 8; after a changed `end`, `outcome` or `received`; without `completed_end`; an administrator each time | As IFC-29; a refused call changes nothing |
| T-STO-07 | STO-10, IFC-06 | P, CI | A 1.6 file with an old completion; export and import; a 1.7 file opened as minor version 6 | Nothing filled in; the key carried and kept |

### 16.12 Later

| ID | Place | Expectation |
|---|---|---|
| T-QAS-02 | REF | At least one real deadline went through event, task and `complete_deadline`; the fixed-cost statistic matches the owner's records for a closed month |
| T-QAS-03 | REF | One year without manual correction of computed dates or costs |

## 17 Decisions

### 17.1 Owner decisions

F-01 to F-09 were decided on 2026-12-12 in the planning of the owner's Home Assistant configuration and handed over in the first version of the roadmap (commit `03e8a13`). F-10 to F-16 were decided on 2026-12-12, F-17 to F-22 on 2026-12-13 on the open questions of the review. F-26 to F-30 were decided on 2026-12-13 for release 0.2, and F-31 to F-35 on the same day for release 0.3, each presented on its own with a recommendation; every recommendation was accepted. F-36 was decided on 2026-12-13 after release 0.3 had been installed, for release 0.3.1. F-37 to F-42 were decided on 2026-12-14 for release 0.4.0, each presented on its own with a recommendation; every recommendation was accepted. F-43 was decided on the same day on the naming of releases. F-44 to F-49 were decided on 2026-12-14 for release 0.5.0, each presented on its own with a recommendation: F-44 chose one of three proposals, and F-45 to F-49 accepted the recommendation. F-50 was decided on the same day on the candidates for later releases. F-51 to F-57 were decided on 2026-12-14 for release 0.6.0, each presented on its own with a recommendation: F-51 chose two of the four F-50 candidates, and F-52 to F-57 accepted the recommendation. F-58 follows from F-51, whose chosen option left the two billing candidates for release 0.7.0. F-59 to F-64 were decided on 2026-12-14 for release 0.7.0, and F-65 to F-67 on the same day on the points raised by its REF checks (18.1), each presented on its own with a recommendation; every recommendation was accepted. F-68 to F-76 were decided on 2026-12-14 for release 0.8.0, following the owner's request for a restructuring and the independent code review of release 0.7.0, each presented on its own with a recommendation; every recommendation was accepted. F-77 was decided on the same day on a point raised while building the panel part of 0.8.0 (review U-29, first recorded as developer decision D-127), with the recommendation accepted. F-78 to F-86 were decided on 2026-12-14 for release 0.9.0, following the owner's request that the panel's dialogs be simpler and usable on a phone, each presented on its own with a recommendation; every recommendation was accepted. F-87 to F-102 were decided on 2026-12-19 for release 0.10.0, following the owner's feedback on release 0.9.1, each presented on its own with a recommendation; every recommendation was accepted: F-87 to F-94 on the questions of the usability review of 0.9.1, F-95 to F-101 on the points of the independent design review, and F-102 as a refinement of F-99. Their reasons and consequences are in the usability review (`docs/reviews/usability-review-0.9.1.md`, sections 5 and 6). F-95 to F-98 refine or replace parts of F-90 to F-92, F-99 corrects F-93 and F-102 refines F-99, as each row says.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-01 | Existing integration or own? | Own; Tariffy as a reference for ideas only | Price periods, price guarantee and a stable task interface are missing there | Ideas taken: follow-up contract, history backfill, forecast (roadmap) |
| F-02 | Where and how? | Public repository, MIT, English with German UI, HACS, no real data | Nothing household-specific | ARC-04, SEC-05 |
| F-03 | Which contracts? | All household contracts | One place for all deadlines | DAT-03 |
| F-04 | Source of truth | The owner's records; the integration keeps only what it calculates with, with an optional reference | No two sources drifting apart | GRD-02, SEC-01, SEC-02 |
| F-05 | Price history | Dated periods with valid-from and valid-to, net amount and tax rate, base fee with unit, unit price; separate cost lines | Tax changes representable; bills split cost lines | DAT-04, DAT-08, DAT-09; tax rate kept per service (D-03, roadmap deviations) |
| F-06 | Ends and price changes | Price guarantee with type; minimum term with notice period; a price notice opens a special-cancellation window | These dates need a decision | DAT-06, DAT-10, DLN-01 |
| F-07 | Energy dashboard | Unit prices as price entities; base fee as its own cost series | Core calculates consumption costs but has no base fee | ENE-01, ENE-02 |
| F-08 | Task interface | Entity with open deadlines, event, action to complete with keep/switched/cancelled; no code dependency | Generic for any task system | Chapter 6 |
| F-09 | Name | "Household Contracts", `household_contracts`, `dotC0Re/household-contracts` | Covers all categories | – |
| F-10 | Test strategy | In-process tests only; production only observed after an approved installation | No second system to maintain | QAS-01, QAS-02 |
| F-11 | Minimum Home Assistant version | 2026.12.0 | The tested version; 2026.12 changed `probatio` and the Energy storage | `hacs.json`, ARC-04 |
| F-12 | Configuration model | Hub entry, one subentry per service, data in an own store | One deadline list and one set of actions | ARC-01, chapters 8 and 9 |
| F-13 | Fixed-cost series | Rewritable external statistic, daily rows from the first contract start | History and corrections come out right | ENE-02 to ENE-05 |
| F-14 | Scope and phases | 0.1 contracts, prices, deadlines, price entities, fixed-cost statistic, import; 0.2 costs from meters; 0.3 forecast (optional) | Deadlines and prices are useful at once | Chapters 13, 15 |
| F-15 | Lead time | Carried by the integration (`remind_on`; events `added`, `due`) | No contract-specific values in the user's configuration | DLN-05, IFC-02 |
| F-16 | Subentry and price entity | A service with a chain of contracts; its price entity stays across switches | No Energy dashboard change on a switch | ARC-01, ENE-01; roadmap deviation |
| F-17 | Private denylist (review B-1) | Local only: pre-commit hook and local script; CI checks generic patterns only; no secret on GitHub | The denylist holds exactly the data the rules protect; a secret could leak into public logs | SEC-05, T-SEC-03, phase 0 |
| F-18 | Service create flow (B-2) | Creates only the service with its master data; tax and conversion periods, contracts and price periods through "Reconfigure" | A subentry exists only after its create flow ends | CFG-02, CFG-03, STO-04 |
| F-19 | Reopening (M-5) | Admin-only action `reopen_deadline`, which also reverts a contract-end change made by the completion | A mistaken tick must be correctable without manual data repair | IFC-03, IFC-08, DAT-11; amended by F-105 |
| F-20 | Contract with a known end (M-4) | Every contract with a known end and no follow-up contract gets a `term_end` deadline | Reminder to arrange the follow-up, also after a cancellation | DLN-01, IFC-04 |
| F-21 | Removed service (ENE-06) | Its statistic is cleared together with its store data | An orphaned statistic could only be removed by hand | ENE-06, STO-04 |
| F-22 | Cuts C-1 to C-5 | Accepted: no meter binding in 0.1; entities "Price guarantee end" and "Fixed costs this month" removed; no calendar; no `record_price_notice`; no `list_deadlines` | Smaller interface without losing a decided function; meter binding returns in 0.2 | DAT-02, IFC-01, IFC-03, chapter 14 |
| F-23 | Reminder for special cancellation (implementation, 2026-12-13) | `remind_on` = `date` − lead days, not before the notice's `received` date | A long window (telecom, three months) would otherwise remind far too early | DLN-05 |
| F-24 | Removal of `cancel_by` / `special_cancel_by` (implementation, 2026-12-13) | Removed only when both `date` and `effective` have passed | With `telecom_de` or `window` the chance can remain open after `effective` | DLN-04 |
| F-25 | Event records after a vanished basis (implementation, 2026-12-13) | Accepted: such `completed`/`removed` events carry only the identifying fields | A task list needs only the `key` to close the task; storing last records costs more | IFC-02, DLN-02 |
| F-26 | Rows of the consumption cost statistic: hourly or daily? (release 0.2) | Hourly, aligned with the meter's rows | Only hourly rows look right as the Energy dashboard's cost statistic in its day view; the meter defines which hours exist | ENE-07, ENE-08, ENE-09, R-13 |
| F-27 | How is a bonus check completed? (release 0.2) | `keep` means "received" and sets `received` to today; no new decision values | Every existing consumer that ticks with `keep`, including the owner's to-do list, works unchanged | DLN-07, IFC-04 |
| F-28 | Do bonuses enter the statistics? (release 0.2) | No; they appear in `compute_costs` only | A lump credit on one day distorts the cost series; bills show the bonus as a separate credit too | CAL-11; ENE-02 and ENE-07 unchanged |
| F-29 | Where does the annual cost change of a price notice appear? (release 0.2) | In the `special_cancel_by` record of the open-deadlines attribute and in action responses, never in events | It is needed when deciding on the special cancellation, which is where the task shows the record | DLN-08 |
| F-30 | Cut the heat price entity and § 14a modules 2 and 3 from 0.2? | Yes | No Core support for heat in 2026.12 and no real case on REF | Chapters 1.3 and 13; heat revisited under R-11 |
| F-31 | Advance payments: planned schedule or actual payments? (release 0.3) | Planned schedule only | The bank records are authoritative (F-04); suppliers collect the planned amounts; a payment ledger would duplicate them | DAT-15, chapter 1.3 |
| F-32 | Projection method (release 0.3) | Same calendar days of the previous year, falling back to the average of the last 365 days | Best result in the backtest on REF (18.1), robust from the first day of a period; scaling variants were unstable | CAL-13 |
| F-33 | Sign and form of the balance (release 0.3) | An entity per service; positive = refund (or money received for feed-in) | Readable on a dashboard and usable in automations; "plus means money for the household" holds for both directions | CAL-12, IFC-12 |
| F-34 | Recommended advance (release 0.3) | Projected 12 months after the current period ÷ instalments, rounded to whole currency, plus the balance-neutral value for the current period | Suppliers set the new advance with the annual bill; the balance-neutral value answers "what to change now" | CAL-14 |
| F-35 | Bill-check deadline (release 0.3) | Yes: period end + 6 weeks, 3 weeks for monthly billing (§ 40c Abs. 2 EnWG) | Turns the bill reconciliation of 0.2 (`compute_costs`) into a task at the right time | DLN-09 |
| F-36 | Advance payments collected in arrears (release 0.3.1) | A flag `in_arrears` per advance payment entry, default false; an instalment of such an entry, due on d, is attributed to d − `interval_months` months, and that day assigns it to a billing period, while the listed due dates stay real; the contract end limits such instalments by the attributed day, the next entry by the due date | Real bills of a supplier collecting in arrears count the instalment due after the period end | DAT-15 `in_arrears`, CAL-12 assignment by the attributed day; CAL-14, IFC-13 `covers`, CFG-07, STO-07 |
| F-37 | Frontend technology (release 0.4.0) | TypeScript with Lit 3, bundled into one committed file; own elements, no Home Assistant internals | Lit is what Home Assistant's frontend uses, small (about 20 kB), and the build is only needed by the developer; HA's internal elements can only be loaded through private names that already changed in 20261125.5. Plain JavaScript without a build would avoid the toolchain but needs far more hand-written code | ARC-08, Node in CI, R-15 |
| F-38 | Who may use the panel? (release 0.4.0) | Administrators only | The flows that edit the same data are admin-only; contract data is household-private | ARC-07, IFC-14 to IFC-18, SEC-08 |
| F-39 | Editing model (release 0.4.0) | A draft per service, validated while typing, saved once with a deadline preview | One consistent validation of the whole service (DAT-12), one store write and one set of deadline events per save, just like import; a save per item would trip over interim states (for example, a new contract overlapping the old one until its end is set) | CFG-12, IFC-16, IFC-17; superseded by F-90 and F-96 in 0.10.0 |
| F-40 | What does the panel edit? (release 0.4.0) | Contract data of existing services; creating, renaming and deleting services, the meter and the hub options stay in Home Assistant's integration page | These are subentry and entry operations, which Home Assistant owns; the meter needs Home Assistant's statistic picker, an internal element | Chapters 1.3 and 13, CFG-09, CFG-10 |
| F-41 | Reconfigure menus (release 0.4.0) | Keep unchanged as the fallback | They work without the panel, for example from the mobile app's settings, and are tested; removing them gains nothing now | CFG-03, CFG-06, CFG-07 unchanged; superseded by F-89 in 0.10.0 |
| F-42 | Deadlines in the panel (release 0.4.0) | Read-only list with state and decision | Completing is the task system's job (IFC-04); two places to complete would confuse | CFG-10 |
| F-43 | How are releases named? | Three parts (MAJOR.MINOR.PATCH), equal to version and tag, from release 0.4.0 on | Leaves room for fix releases such as 0.3.1 in names, plans and requirement marks | Chapter 0; roadmap phases and the marks of release 0.4.0 use three parts |
| F-44 | Scope of release 0.5.0 | A household cost overview in the panel | Chosen by the owner from three proposals (bill reconciliation, cost overview, readiness for general use) | Chapter 1.2, CAL-15 to CAL-18, IFC-19, CFG-14 to CFG-16 |
| F-45 | Time basis of the cost overview (release 0.5.0) | Calendar years | A household budget runs by calendar year; billing periods differ per supplier and are already covered by `forecast_balance` and the bill check | CAL-15 |
| F-46 | Current year in the cost overview (release 0.5.0) | Costs so far plus a marked projection to 31 December | Answers "where is this year heading"; the projection method is the one already checked (CAL-13), and projected values are always marked | CAL-16 |
| F-47 | Bonuses in the cost overview (release 0.5.0) | A separate column; totals before and after bonuses | Bonuses distort a year (one-off, often paid with the bill); showing both keeps the comparison honest and matches F-28 | CAL-15, CAL-17, CFG-14 |
| F-48 | Where the cost figures appear (release 0.5.0) | Only in the panel, with a CSV download; no new entities or statistics | The yearly view is a report, not a state; entities would add recorder history of amounts (D-12) | IFC-19, CFG-14, chapter 1.3 |
| F-49 | Chart of the cost overview (release 0.5.0) | A simple monthly bar chart as own SVG, no chart library | The months are easier to read as a chart; own SVG keeps the bundle small and avoids another JavaScript dependency (R-15) | CFG-15 |
| F-50 | Which features of similar projects become candidates? | Offer comparison with break-even, advance-payment warning with a balance range, recording a bill's key figures at the bill check, and a read-only deadlines calendar; planned after 0.5.0, each specified before it is built | Chosen on 2026-12-14 from a comparison with similar projects (`docs/comparison.md`); all fit the scope, none needs documents, bank data or notifications | Chapter 1.3 (calendar no longer excluded); roadmap |
| F-51 | Scope of release 0.6.0 | Offer comparison and deadline calendar | Chosen by the owner, two of the four F-50 candidates | Chapter 1.2, DAT-17, CAL-19 to CAL-21, DLN-10, ARC-10, IFC-20 to IFC-23, CFG-17 to CFG-19, SEC-10; the offer comparison removed in 0.10.0 by F-87 |
| F-52 | Are offers stored? (release 0.6.0) | Not stored: held in the panel's memory and computed per request; not stored per service in the store, nor in the browser's storage | An offer is valid for days and is checked once; storing it needs a store version, an export format and limits, and browser storage contradicts SEC-08. Storing can be added later as a compatible change | DAT-17, IFC-20, CFG-17, SEC-10 |
| F-53 | Consumption basis of an offer (release 0.6.0) | The meter's consumption of the last 365 days, laid on the calendar days from the offer start, with an optional typed annual consumption that scales the profile; not the CAL-13 projection of the 12 months from the start, nor the last complete calendar year | The most recent full year of real consumption, the window already used for the cost change of a price notice (CAL-10); laying it on calendar days lets a price change in the window weigh the right season. A projection adds a step the user cannot check, and the last calendar year can be up to 23 months old. The typed value covers services without a meter (heat, or before a meter is bound) | CAL-19 |
| F-54 | How do bonuses and the minimum term enter? (release 0.6.0) | The saving per year without bonuses as the headline, plus the saving over the minimum term with bonuses and the break-even month; not only the first year with bonuses, as comparison portals show it, nor only the total over the term | Bonuses are one-off and paid once (F-47); counted into a year they make an offer look cheaper than it stays. The term total shows what the bonus is worth while the household is bound, and the break-even month shows when a bonus is used up | CAL-21, CFG-17 |
| F-55 | Can an offer become a contract draft? (release 0.6.0) | Yes: "Take as follow-up contract" puts the offer into the service's draft, saved only through the normal preview | The offer already holds every field of the follow-up contract; it reuses CFG-11, the draft and the save path of IFC-16 and IFC-17, so there is no new write path | CFG-18, IFC-20 `contract` |
| F-56 | One calendar or one per service? (release 0.6.0) | One calendar for all services, on the hub | Matches the one open-deadlines entity; one entity to show on a card or to use in a calendar trigger; the service name is in every event title. Per-service calendars would add an entity per service that most services rarely fill | IFC-21 |
| F-57 | Which deadlines appear in the calendar? (release 0.6.0) | Open and completed deadlines, completed ones marked "done" with their decision; not skipped ones | A calendar is also looked back on: when a guarantee ended and what was decided. Skipped deadlines were never decided and mostly come from imported history, so they would crowd the past. Consequence: completed deadlines and their decisions become visible to every user who sees the calendar | IFC-22, SEC-10 |
| F-58 | Scope of release 0.7.0 | The two remaining candidates of F-50: the advance-payment warning with a balance range, and recording the bill | Follows from F-51, whose chosen option left the two billing topics for release 0.7.0 | Chapter 1.2, DAT-18, CAL-22 to CAL-26, DLN-11, IFC-25, IFC-26, CFG-20 to CFG-24, STO-08, SEC-11, PAR-20 to PAR-25 |
| F-59 | How does the warning surface? (release 0.7.0) | A deadline of the new kind `advance_check` per billing period, plus warning and range attributes on the existing entity "Expected balance"; not a binary sensor of device class `problem` per service, nor both | The task system already turns deadlines into tasks, shows them in the calendar and records the decision with `complete_deadline`, without a change of the consumer (D-31); the attributes serve dashboards and automations. A problem entity per service adds an entity that most services never use (no billing data) and a second signal to keep in step, and it cannot be ticked off | DLN-11, IFC-12, IFC-26 |
| F-60 | Threshold and trigger of the warning (release 0.7.0) | The larger of a percentage of the period's advances and a minimum amount, as hub options for all services; raised when the whole range lies beyond it; not raised on the expected balance alone, nor an absolute amount per contract | A percentage scales with the size of the contract, and the minimum keeps small contracts from flagging trivial amounts. The range trigger avoids warnings early in a period, when the projection is still uncertain, while a clear case is still caught early. Hub options leave the contract form unchanged; a per-contract override can be added later as a compatible change | CAL-24, CFG-23, PAR-20 to PAR-22 |
| F-61 | How is the range computed? (release 0.7.0) | Shares per projection source applied to the projected consumption costs, widened to the consumption drift of the period so far against the previous year; not the shares only, nor the service's own error (CAL-13 repeated for the previous period at the same point and compared with its actual costs) | Only projected days carry uncertainty, so the range narrows as the period elapses; the shares come from the backtest of 18.1, and the drift catches a structural change (R-14) from this period's actual days, which the shares alone ignore and the service's own error sees only a year late. The own error also needs a closed previous period with meter data and doubles the computation | CAL-22, CAL-23, PAR-24, PAR-25 |
| F-62 | Are recorded bills stored? (release 0.7.0) | Stored per contract as `bills` with the key figures of DAT-18 (store 1.5, export key, limit in PAR-07); not typed in and compared in the panel's memory only, as an offer (F-52), nor stored as figures of the bill check's deadline state | A bill is a lasting fact of its period, unlike an offer: stored, its comparison can be seen again, it marks the period as settled (D-92), and it moves with export, import and backups like advances and bonuses. Figures in the deadline state would tie it to a deadline that may be skipped or absent for imported history. Key figures only, no document (F-04) | DAT-18, STO-08, IFC-06, SEC-11 |
| F-63 | Where are bills entered? (release 0.7.0) | In the panel only, as an item of the contract's billing section saved through the draft, and through `import_history`; the bill check row links to it; not additionally in the reconfigure menu (CFG-03), nor as optional fields of `complete_deadline` for a `bill_check` | It reuses the draft and save path, so there is no new write path (ARC-09), and the panel can show the comparison while typing. The reconfigure menus stay unchanged as the fallback (F-41), and a flow cannot show the comparison. `complete_deadline` is open to every user (D-09) and part of interface version 1; amounts would pass through the task system | CFG-21, IFC-15, IFC-25 |
| F-64 | What does a recorded bill change? (release 0.7.0) | Nothing by itself: "Take new advance" adds a pre-filled advance payment entry to the draft, saved through the normal preview; the bill's balance enters no other figure. Not an advance payment entry created automatically on save, nor a recalibration of the next period (the balance carried into the next expected balance, or the billed consumption scaling the projection) | No silent changes (GRD-05): the new advance may already be entered from the supplier's plan, or the household may agree another one; one click costs little. A carry-over is a payment, which stays with the bank records (F-31), and each period's balance is settled by its own bill. A scaling from billed consumption would change the backtested projection (CAL-13) without a backtest of its own | CFG-22; chapter 1.3 |
| F-65 | Gas consumption of a bill in kWh (release 0.7.0) | The bill form accepts kWh or m³ for a gas service in m³ and converts kWh with the conversion factor of CAL-05; not m³ only, with the household adding up the meter-reading segments | Raised by the REF check of the owner's bills (18.1): the gas bill states the period's consumption in kWh only; the household types what the bill states | DAT-18 `consumption`, `consumption_unit`; CFG-21; CAL-25 |
| F-66 | First due date of the new advance shifted to a working day (release 0.7.0) | The taken entry keeps the schedule day of the existing entry and starts in the month of the bill's first due date; "taken" is recognised by amount and month; not an entry starting on the date printed on the bill | Raised by the REF check (18.1): a due date moved from a Sunday would otherwise move every later instalment and hide the entry already entered from the schedule | CFG-22 |
| F-67 | Reductions and fees on separate bill lines (release 0.7.0) | Part of `total`, the sum of all cost lines; `credits` only for bonuses and credits not priced as cost components; the form says so; not entered as credits | Raised by the REF check (18.1): the integration prices such reductions and fees as cost components, so as credits they would show as a deviation | DAT-18 `total`, `credits`; CFG-21 |
| F-68 | How far does the restructuring of 0.8.0 go? | Completely: the defects first, then every duplicated rule merged and the target structure of the review built, including the generic collection editor of the service flow and type checking in CI; behaviour unchanged; the look and feel follows in 0.9.0. Not without the package move, nor the defects only | The duplicated rules and the oversized modules make every further change slower and riskier; a layer that is only a convention erodes again, while folders and an architecture test keep it. Separating structure from look and feel keeps each release checkable: 0.8.0 changes nothing the user sees except the fixes | Chapter 1.2, ARC-11 to ARC-15, chapter 13 (0.9.0) |
| F-69 | How is the lost save (review B-01) corrected? | One write path under the runtime's lock for every writer; the recomputation writes only the states it changed. Not only the state write-back with the three write paths kept | It removes the cause, not one case of it, and merges the three ways of writing a record into one, which also makes ARC-09 true for flows and actions | ARC-12, ARC-09, T-ARC-08 |
| F-70 | Upper bound of entered amounts (review B-03) | Below 10⁹ in absolute value, as `invalid_value`; not 10⁶ | Far above any household amount, quantity or price, and far below the size that breaks the computation; 10⁶ could exclude quantities in small units or large bills | PAR-26, DAT-12, T-DAT-07 |
| F-71 | Who may complete a deadline (review B-23)? | As D-09: every user, also with a contract end; the effect is documented. Not the contract end for administrators only | The task system completes deadlines for the whole household; restricting the end would break tasks completed by a non-admin. An administrator can undo it | IFC-04 (D-09 confirmed), `services.yaml`, README; who may undo it amended by F-105 |
| F-72 | The period end in deadline keys (review B-24) | The keys stay; diagnostics and logs replace the date part by a running number. Not SEC-07 relaxed for keys | The keys are part of interface version 1 and of the task system's records; diagnostics are shared with others, so SEC-07 should hold there without exception | SEC-07 amended, T-SEC-09 |
| F-73 | Limits of imports and panel drafts (review B-25) | 20 components per price period, 100 tax and 100 conversion periods per service, 1 MiB per import or draft; unknown keys kept. Not unknown keys dropped as well | Bounds the store against a mistaken or malformed import; dropping unknown keys would lose data of a newer release's export (STO-02) | PAR-07, IFC-06, IFC-16 |
| F-74 | Type checking of the Python code | `mypy`, as Home Assistant Core uses it, strict for the core, basic for the rest, in the local check and CI; not `pyright`, nor none | The annotations are almost complete but unchecked; the same tool as Core means the same rules and stubs | ARC-15, QAS-01, T-ARC-11 |
| F-75 | Tests of the panel's elements | `happy-dom` as a development dependency; not logic tests only | The dialogs, required fields and the leave guard are element behaviour, and the dialog shell of 0.9.0 needs tests that run without a browser | ARC-08, ARC-15, T-ARC-10 |
| F-76 | Comment style | Why instead of what; module purpose in one or two sentences; docstrings as contracts; requirement IDs kept, gathered at the end of a docstring. Not IDs removed | IDs connect the code to the specification and its decisions, but an ID is no explanation; the reviewer found IDs everywhere and the why missing where the code depends on the recorder, locks or rounding | ARC-14 |
| F-77 | A failed live comparison (release 0.8.0, review U-29): sent again or treated as answered? | Sent again after the next change, in the bill form and the offer alike (the offer's former behaviour); not left as the bill form had it, a failed input treated as answered | An error is not an answer, and the usual failures (`not_loaded`, a lost connection) pass; one rule for both forms | CFG-17, CFG-21; the rule lives once in `draft/latest-request.ts`; supersedes D-127 |
| F-78 | Scope of 0.9.0 | Complete: dialog shell, own controls in Home Assistant's style, grouped forms, cards on narrow screens, draft bar, readable charts, touch sizes, visible explanations, asking before input is dropped. Not the phone basics only, nor the forms only | The forms are long on every screen and the layout fails on a phone; doing only one half would leave either problem | Chapter 1.2, CFG-25 to CFG-33 |
| F-79 | Dialogs on a phone | Full screen below 600 px with a fixed header and footer; a centred window with a fixed footer above. Not a bottom sheet, nor the window with a fixed footer only | Long forms need the whole height, and the actions must never scroll away; a full-screen dialog is the pattern phones and Home Assistant's own dialogs use | CFG-25, PAR-27 |
| F-80 | Structure of long forms | Collapsible groups with summaries, essential fields open, groups with findings open by themselves; compact component rows. Not a step-by-step wizard, nor tabs | Most edits change one field of an existing item; groups keep every field one tap away and show what is set, while a wizard makes editing slow and tabs get cramped on a phone | CFG-27 |
| F-81 | The bill form | Key figures open, other fields in "More details", the comparison as one expandable summary line; the offer view in the same shape. Not three steps | Correcting one figure of a recorded bill should not mean paging through steps; the summary line keeps the live comparison visible without its table | CFG-29 |
| F-82 | Lists | Cards below 600 px, tables above, one overflow menu per row everywhere; cost cards per service. Not cards everywhere, nor tables only | Tables are the clearest view on a wide screen with many periods; on a phone they cannot reflow; one menu instead of several small buttons is cleaner on both | CFG-30, PAR-27 |
| F-83 | Save and discard | A fixed draft bar at the bottom while the draft is dirty. Not a fixed page head | The state and the actions stay in reach without taking the top of a small screen | CFG-31; superseded by F-90 and F-96 in 0.10.0 |
| F-84 | Help texts | Behind an info button per field; the notes needed to enter correctly stay visible. Not always visible | Twelve always-visible help texts double the length of the contract form; the info button keeps them one tap away and accessible | CFG-28 |
| F-85 | Typed input in an open form (review U-24) | Ask before discarding a changed form, also on Escape and the back gesture; counted by the leave guard. Not keeping the input silently for the next opening | A half-entered bill lost to a back gesture is the costliest failure on a phone; a question is clear, a silently kept input surprises | CFG-32 |
| F-86 | Look of the controls | Own controls in Home Assistant's style with Home Assistant's theme variables; F-37 holds. Not Home Assistant's internal elements | Home Assistant's internal elements broke with frontend 20261125.5 and can break again with any update; own controls with its theme variables look native without that risk | CFG-26, PAR-28 |
| F-87 | Features to drop (release 0.10.0) | The offer comparison only; recorded bills, the advance check with the expected balance, and the Costs tab with the previous-year comparison and the CSV stay | The owner does not use the offer comparison; the other features are wanted | REM-01; the offer page, its calculation and its texts are removed |
| F-88 | How are they removed? (release 0.10.0) | Completely: code, tests, texts and specification, the source references by a store migration; an import still accepts older exports with `source_ref` and drops the field. Not hidden | Hiding them would keep code nobody uses; the sources do not live in Home Assistant | REM-01, REM-02, STO-09, IFC-06 [D-165]; a backup export before the installation on REF |
| F-89 | Editor of the subentry flow (release 0.10.0) | Contracts and everything under them are edited only in the panel; the service's subentry flow keeps creation (name, category, gas unit), renaming, the meter and deletion | Two complete editors double every field and rule | REM-03, CFG-03; about forty flow steps, their texts and tests removed; if the panel does not load, the data is read and written through `export_history` and `import_history` until a fix; supersedes F-41 |
| F-90 | Save (release 0.10.0) | One step: a form saves directly (its preview replaced by F-96) | Draft plus save is one step too many for a single change | CFG-12; the draft bar and the page-wide discard go, errors appear in the form, and a change that touches several items is saved as one change; supersedes F-39 and F-83 |
| F-91 | Overview (release 0.10.0) | A compact list with one row per service, a card of three lines on a phone: the service, the contract, the average cost per month, the next open deadline and, only when there is one, a problem; single-entry category headings, the meter badge and the intro text go (refined by F-98) | It answers the three questions of the strategy at a glance; the details belong on the service page | CFG-09, IFC-14 (`monthly_cost`); the price per unit, the fixed price per year, the balance range and the guarantee move to the service page |
| F-92 | Service page (release 0.10.0) | Ordered by the owner's tasks: the current contract, the open deadlines, the price, advances and bills when present, then "History" and "Advanced" collapsed; empty sections not shown; prices gross only (items 1 and 2 replaced by F-97, the "Add" menu by F-95, the timeline in "History" by F-100) | It follows the strategy's points 2 to 4 | CFG-10, CFG-36; net amounts only in the forms [D-170] |
| F-93 | Tax periods (release 0.10.0) | Per service, collapsed under "Advanced", prefilled for a new service (the source corrected by F-99 and refined by F-102) | A single household rate would be wrong for gas from October 2022 to March 2024 (7 %) | CFG-02, CFG-36; nobody has to type the rate for a new service |
| F-94 | Lead times (release 0.10.0) | In the hub options only; the "Reminders" group of the contract form goes, and a migration removes the lead times stored per contract | Seven settings repeated in every contract are overload; on REF no contract has lead times of its own | REM-04, DLN-05, STO-09; no change on REF |
| F-95 | Entry (release 0.10.0) | Four task forms as visible buttons, "Preisänderung", "Rechnung", "Abschlag ändern" and "Neuer Vertrag", each writing all the records it needs in one save; rare records in a ⋮ menu. Not F-92's generic "Add" menu | A price-change letter took about 11 clicks and 7 entries: the same date was typed twice, the link to the period was picked by hand, and a forgotten notice silently lost the special-cancellation deadline | CFG-37; prefills from the current contract; a price change creates the period, the notice and their link together; the bill form takes over the new advance at once |
| F-96 | Deadline effect (release 0.10.0) | Shown as lines inside the form while it is filled in; "Save" stores at once and a message confirms it; only deletion still asks first; no undo. Not F-90's preview dialog | With task forms nearly every entry touches a deadline, so a preview would come almost every time | CFG-12; the save-preview dialog goes; the form calls the existing validation while the owner types |
| F-97 | Page top (release 0.10.0) | One "Current" block: the contract, its price, then "Next" with the open deadlines split into "now" and "later", each with a relative time and the task button that settles it; the columns reminder, state and contract go; no "done" button | Separate blocks repeated dates, such as the guarantee end in the terms and in the deadlines | CFG-35; completing deadlines stays with the task system; items 3 to 5 of F-92 stay |
| F-98 | Overview details (release 0.10.0) | One "Next" cell per service, a problem before the next deadline; a total row "Gesamt ≈ … €/Monat"; the monthly cost is the projected cost of the next 12 months at current prices ÷ 12, without a meter the fixed costs only, marked as such; the list centred, at most about 1040 px wide, in the style of Home Assistant's lists | A cost figure needs a stated basis, and two columns for problem and deadline split one answer | CAL-27, IFC-14, CFG-09, PAR-29; refines F-91 |
| F-99 | Source of copied tax periods (release 0.10.0) | By category, not the most recently changed service: from a service of the same category, else from a service that is not gas or heat, else 19 % prefilled (refined by F-102) | Copying from the most recently changed service could give a new service the reduced gas rate of 2022 to 2024, unseen | CFG-02; corrects F-93 |
| F-100 | Timeline (release 0.10.0) | Removed; "History" lists the earlier contracts with their period, supplier, outcome and the numbers of price periods and bills, each entry opening | With only open deadlines and the history collapsed, the timeline showed one to three bars and was the most complex view | REM-05, CFG-36; timeline code, tests and texts go |
| F-101 | Price units (release 0.10.0) | Unit prices shown and typed as on suppliers' letters, in ct/kWh; fixed components shown summed as "Grundkosten €/Monat"; reductions such as the grid-fee reduction only in the expanded breakdown; amounts stored in euros as before | Converting 35,69 ct into 0,3569 € invites decimal errors, and a negative "fixed price" puzzles | CFG-34, CFG-35; only display and entry change; water stays in €/m³, as its tariffs are stated [D-166] |
| F-102 | Tax copy, refined (release 0.10.0) | Only between categories with the same statutory rate (electricity, internet and mobile; gas and heat; water, insurance, feed-in and other only from their own category), else the category's pre-fill (DAT-03); made when the service is created, in a last step that shows the rate and links to the panel | F-99's "a service that is not gas or heat" would give a new insurance (0 %) or water service (7 %) the 19 % of electricity | CFG-02; the creation flow gains one step; the panel needs no knowledge of other services; refines F-99 |
| F-103 | Negative fixed components in the price line (release 0.10.0, after T-CFG-25) | The grid-fee reduction (§ 14a EnWG) and the smart-meter refund stay in the supply contract, because they are on the supplier's bill and in its total; the price line of the "Current" block shows "Grundkosten" (the positive fixed components per month) and, when there are negative ones, "Gutschriften" (their absolute sum per month), both without a minus sign | Owner on 2026-12-20: a negative "Grundkosten" contradicts F-101. The owner first asked whether the refunds belong to a separate contract (feed-in); the stored data showed they are not feed-in compensation but grid-fee and metering credits passed through by the supplier, set by the grid operator (equal at both suppliers, changing with the grid tariffs); a separate service would make the bill comparison deviate by these amounts | The monthly cost (CAL-27) is unchanged; CFG-35's price line is amended |
| F-104 | Negative fixed components in the Costs tab (release 0.10.1, after T-CFG-25) | As F-103: the "Fixed costs" column shows only the positive fixed components; the credits (the absolute sum of the negative ones) appear as a separate sub-line of the service; the service total, the subtotals, the household total and the bill comparison are unchanged | Owner on 2026-12-20: the electricity row showed negative fixed costs for the year so far, the same contradiction F-103 removed from the price line | The costs command and its CSV carry the credits separately; CFG-20 is amended |
| F-105 | Interface for a task system (release 0.11.0) | The open deadlines carry the decisions they take; the entity names services whose deadlines are missing; `reopen_deadline` is open to every user for seven days while the contract still holds what the completion set, afterwards to administrators only | Relayed on 2026-12-24 from the owner's work on the task system, whose design the owner accepted there, and confirmed by the owner here the same day with the approval of the release: a mistaken tick must be correctable by whoever made it, a task must offer the right buttons without its own copy of the rules, and a missing deadline must not close a task | IFC-27 to IFC-29, DAT-11, STO-10, PAR-30; amends F-19, F-71 and D-09 |

### 17.2 Developer decisions

D-26 to D-30 were taken on 2026-12-13 while implementing release 0.1, D-31 to D-34 on 2026-12-13 in the specification of release 0.2, D-35 to D-43 on 2026-12-13 while building release 0.2, D-44 and D-45 on 2026-12-13 in the specification of release 0.3, D-46 to D-51 on 2026-12-13 while building release 0.3 (D-46 by the coordinating session), D-52 to D-54 on 2026-12-14 in the specification of release 0.4.0, D-55 to D-64 on 2026-12-14 while building release 0.4.0, D-65 and D-66 on 2026-12-14 in the specification of release 0.5.0, D-67 to D-74 on 2026-12-14 while building release 0.5.0 (D-74 accepted by the coordinating session), D-75 to D-81 on 2026-12-14 in the specification of release 0.6.0, D-82 to D-85 on 2026-12-14 while building release 0.6.0, D-86 to D-97 on 2026-12-14 in the specification of release 0.7.0, D-98 to D-101 on 2026-12-14 while building release 0.7.0 (D-98 accepted by the coordinating session), D-102 to D-136 on 2026-12-14 while building release 0.8.0: D-102 to D-123 by the backend session, D-124 to D-136 by the panel session, which numbered them D-120 to D-132; because both sessions used D-120 to D-123, the panel's decisions were renumbered by adding 4 when the release was merged (version 0.13), in the code comments and tests that cite them as well. D-127 is superseded by F-77. D-137 to D-155 were taken on 2026-12-14 while building release 0.9.0, by the panel session. D-159 to D-172 were taken on 2026-12-19 in the specification of release 0.10.0, D-173 to D-183 on 2026-12-19 while building it by the backend session, and D-190 to D-209 on the same day by the panel session; D-184 to D-189 were never assigned, and the gap is kept so that no identifier is reused. D-118, D-119 and D-145 are void from 0.10.0 with the features they decided (REM-01, REM-03), and so is the timeline part of D-149 (REM-05). D-128 and D-132, deferred to 0.9.0, are done (CFG-33, chapter 13). From D-26 on the affected IDs follow each decision; from D-102 on the consequence follows the reason.

| ID | Decision | Reason |
|---|---|---|
| D-01 | `Decimal` storage, `Fraction` computation, float only at output | Exact sums over years |
| D-02 | Proration by the days of the actual month or year | Full periods sum exactly; leap years handled (R-06) |
| D-03 | Tax rates as a dated series per service | A statutory tax change is no price change and happens inside periods |
| D-04 | Gas conversion values dated per service, factor not rounded | They come from the grid operator, not the contract |
| D-05 | Date rules of §§ 187, 188 BGB, no weekend shift | Statute wording; the lead time covers the margin |
| D-06 | Deadline keys without dates | A corrected date updates a task instead of duplicating it |
| D-07 | Deadlines already past are skipped, without decision | Backfilling must not flood the task system or invent decisions |
| D-08 | One event type with a `change` field | One trigger covers all changes |
| D-09 | `complete_deadline` for all users; other writing actions admin-only. Confirmed by F-71 (0.8.0): also with `cancelled` or `switched` and an `end`; who may undo it: until 0.10.2 administrators only, from 0.11.0 IFC-29 [F-105] (IFC-04, IFC-08) | Every household member ticks tasks; data entry stays with admins |
| D-10 | Import replaces a service as a whole; export in the same format | Deterministic round trip |
| D-11 | Daily gross rows, one statistic per service | Fixed costs accrue per day; gross is what is paid |
| D-12 | `deadlines` attribute not recorded | No history value; recorder attribute limit |
| D-13 | Diagnostics and logs without amounts, labels, references or dates | Diagnostics are attached to public issues |
| D-14 | No notifications from the integration | Notification rules stay in the user's configuration |
| D-15 | No external Python dependencies; `probatio` | Home Assistant 2026.12 standard |
| D-16 | Identifiers from UUIDs and running numbers; fixed English entity ID for the open-deadlines entity | Interface independent of names and language |
| D-17 | Several `unit_price` components summed; no time-of-use prices | One Energy dashboard price covers energy plus grid, water plus wastewater |
| D-18 | Subentry holds master data only; everything else in one store file | Config entries are not for growing histories |
| D-19 | Periods after a new contract end become inactive instead of being deleted | A non-admin action must not delete data, and IFC-08 can restore the end without restoring periods (review B-3) |
| D-20 | `special_cancellation` defaults to false for a decrease | A decrease rarely leads to a cancellation; legally the right exists for energy (§ 41 Abs. 5 S. 4 EnWG), so the user can set it |
| D-21 | Gross entries stored as net rounded half-even to 10 decimal places | Shown gross equals the entry at display precision |
| D-22 | Events from setup fired after the start | Automations arm their triggers only after setup |
| D-23 | Subentry changes reload the hub; store changes recompute directly | Simplest correct way to add and remove entities |
| D-24 | `complete_deadline` takes the contract's last day (`end`), not an effective date | One meaning for every kind; avoids off-by-one between kinds |
| D-25 | Term as `minimum_term` or `first_term_end` | Contracts with a fixed end date and insurances with a main renewal date (§ 11 VVG) |
| D-26 | Checks in stages: an import over a limit is refused without further checks; relations (overlaps, gaps, deadlines) are checked only when every field check passed; "all findings" are those of the last stage reached (DAT-12, IFC-06) | An oversized import is not examined; relations of malformed items are meaningless |
| D-27 | Reconfigure flow: each confirmed change returns to the menu, "Done" ends the flow; rename ends it without confirmation; a contract takes two steps; price-period components are edited one at a time and saved with one check; inapplicable menu entries are hidden, a single contract is chosen automatically (CFG-03) | Short forms, one validation per saved change; a rename changes no dates and reloads the hub |
| D-28 | `updated` compares with the records last fired, kept in memory across hub reloads but not restarts; a key whose contract was deleted fires `removed` from these records (IFC-02, DLN-06) | No copy of every record in the store; record changes come from flows, actions and the core configuration while Home Assistant runs |
| D-29 | A service whose data cannot be read or calculated is skipped with a warning (service ID, error class): its entities show `unknown`, its statistic stays unchanged; a failing statistic update is logged by error class and stops nothing else (ARC-02, ENE-02, SEC-03) | One faulty record must not stop the household's other deadlines and entities |
| D-30 | Before reading statistics, the recorder's internal `SynchronizeTask` is queued and awaited while Home Assistant runs (ENE-05, ARC-03) | `async_block_till_done` returns before the last queued job finishes; internal interface, checked on every pin update (R-02) |
| D-31 | New deadline kinds are compatible additions; consumers must accept unknown kinds (IFC-05, IFC-09) | A version bump for each new kind would break every consumer without need; consumers key tasks by `key` and show `title` |
| D-32 | `compute_costs` is not admin-only (IFC-03, IFC-10) | It changes nothing; every household member can already see prices and statistics |
| D-33 | The meter is subentry master data and not exported (DAT-13, IFC-06) | It names a statistic of one installation; an export moved to another installation must not carry it |
| D-34 | The consumption cost statistic has rows only for hours in which the meter has a row (ENE-07) | Fewer rows for sparse imported history; the sum changes only there |
| D-35 | A bonus check keeps the common title rule, so bonuses of one contract share a title; its errors are field-specific: `bonus_before_contract`, `received_too_early` (DAT-14, also for an early `keep`) and `decision_not_allowed` (`switched` or `cancelled`) (DLN-02, DLN-07, IFC-04) | One title rule for every kind; `key` and `bonus_id` tell bonuses apart. The bonus label can be added to the title later as a compatible change (an `updated` event per check) |
| D-36 | The meter step has an optional statistic selector and a boolean "no meter": a cleared selector sends no key, so it cannot express the choice. Choosing the current meter again ends the flow without a change. A meter change clears the consumption cost statistic in the flow before the subentry is updated (CFG-06, DAT-13, ENE-08) | Without the clear, a stored last row could match the new meter by chance and the setup comparison would skip the full rewrite |
| D-37 | A meter is checked against the recorder's list of statistic IDs, with the recorder's effective unit class: the stored class if the unit belongs to it, else the class of the unit (DAT-13) | Sensor statistics not yet compiled are valid meters; meters recorded before unit classes existed keep working |
| D-38 | Changes to the consumption cost statistic are found per day by comparing price segments (contract starts and ends, period spans, tax and conversion dates) before and after a change; a changed first contract start, meter or time zone rewrites in full. An update on a new day outside the hourly job rewrites from the last day written. A partial rewrite clears from the first full hour of its day, because the recorder's ranged clear also deletes a row starting up to an hour before its bound (ENE-08) | No stored copy of prices; vanished meter rows vanish from the cost statistic too |
| D-39 | The setup catch-up reads the meter's whole history and computes it in the executor; it compares only the last stored row (start and sum) and the name, as ENE-05 (ENE-08, ARC-03) | Reading and comparing the whole cost statistic at every start costs more than a rare full rewrite; consequence: meter rows changed further back than the previous day are picked up only by a rewrite from their day or in full |
| D-40 | A day whose price raises a calculation error, which DAT-12 prevents, counts as unpriced instead of skipping the service (CAL-09) | As D-29: one faulty day must not stop the whole statistic |
| D-41 | One text for both causes of `meter_missing`; the cause is in the diagnostics. The hourly job raises and removes the issue itself, the recomputation inside its issue refresh. Diagnostics per meter service: `meter` with `meter_bound`, `unit_class`, `meter_problem`, `rows` (rows written by the running runtime, 0 before its first write) and `last_write`. Statistic names come from the translation keys `entity.sensor.consumption_costs.name` and `entity.sensor.feed_in_revenue.name`, although no such entities exist (IFC-11, SEC-06, ENE-07, CFG-05) | The repair has one remedy, the meter step; the cause helps support without exposing the statistic ID; names use the same translation lookup as the fixed-cost statistic (ENE-02) |
| D-42 | The consumption C of CAL-10 is read once per meter and local day and cached. The recomputation at midnight may run before the recorder has compiled the last hour of yesterday, so that hour can be missing from Δ until the next day (CAL-10, DLN-08) | Δ is an estimate and one hour in 8,760 does not change a decision; reading a year of hourly rows at every recomputation would cost more |
| D-43 | `compute_costs` reads the meter once for the range and computes the report in the executor (IFC-10, ARC-03) | Up to PAR-12 days of hourly rows must not block the event loop |
| D-44 | Billing periods by first end and length, no list of ends (DAT-16) | Covers contract-year and calendar-year billing; an interim bill is rare and representable by editing |
| D-45 | The forecast is computed in the executor, reading the meter once per evaluation, as D-43 (CAL-12 to CAL-14, IFC-12, IFC-13, ARC-03) | Up to two years of hourly data |
| D-46 | An advance payment entry dated after the contract's known last day is accepted and kept inactive, without instalments; only an entry before the start is rejected (DAT-15, IFC-04) | As D-19 for price periods: a price notice with a new advance from day X followed by a special cancellation with end X − 1 would otherwise make the `switched` or `cancelled` completion fail validation |
| D-47 | Without `billing_first_end`, a billing period lasts `billing_months` from the contract start, not a fixed 12 months (DAT-16) | A monthly-billed contract without a first end would otherwise get 12-month periods but 3-week bill checks; with the default 12 the rule is unchanged |
| D-48 | Bill checks exist for the billing periods started by today; the next appears when its period starts (DLN-09) | An open-ended contract has endless periods; one check per started period is enough to remind in time, because the check's `date` lies after the period end |
| D-49 | The balance is available only for a contract with an advance payment entry or a `billing_first_end` (CAL-12, IFC-12, IFC-13), as DLN-09 | Otherwise every insurance or internet contract would show the negated total of its costs as a "balance" |
| D-50 | The entity "Expected balance" exists for every service, `unknown` without a contract with billing data (IFC-12) | Contracts and billing data are added without a reload (ARC-02), so the entity must exist before they are entered |
| D-51 | `forecast_balance` rejects a `date` after today (`date_in_future`, IFC-13) | The actual costs between today and that date would be missing, so the figures would mix projection and gaps |
| D-52 | Gross entry of a price component is converted on the server (IFC-16, CFG-11) | One implementation of CFG-04; the browser only displays |
| D-53 | Optimistic concurrency by a revision hash of the service data, no locking; changes from elsewhere are announced, never merged (IFC-15, IFC-17, IFC-18, CFG-12) | Single household, rare conflicts; a lock could stay behind in a closed browser |
| D-54 | Panel commands are not part of interface version 1 (IFC-05, IFC-14 to IFC-18) | They serve the panel only; external consumers use actions and events |
| D-55 | Saving an invalid draft is a successful result with `saved` false and the IFC-16 payload, not an error; `stale` stays an error (IFC-17) | Websocket errors carry no structured data, and the panel needs the findings with their paths |
| D-56 | Validate and save take an optional `language` for the finding messages, default the system language; the panel passes the user's language (IFC-16, IFC-17, CFG-13) | A websocket connection has no language of its own, and a user's language can differ from the system language |
| D-57 | A component's `gross` counts only with `includes_tax` true and then replaces `net`; otherwise it is ignored, and neither key is stored (IFC-15, IFC-16, CFG-11) | The service read sends `gross` for display; sending it back unchanged must neither change data nor add unknown keys, and an untouched amount keeps its stored net (CFG-04) |
| D-58 | The revision is the first 32 hexadecimal digits of SHA-256 over the canonical JSON of the service's store record, deadline states included (IFC-15, IFC-17, IFC-18) | Stable, cheap and independent of the model code. Consequence: the daily tick and deadline events, which write deadline states, change it too, so a draft open across them is reported as changed elsewhere |
| D-59 | The overview's `fixed_per_year` annualises the gross fixed components of today's period by their basis (`per_day` × days of the year, `per_month` × 12, `per_year` × 1), not prorated by days of the month (IFC-14) | IFC-14 asks for a price per year, also for categories without unit prices; a year of today's prices, not a sum of differing months |
| D-60 | The link to a service is the integration page of the hub entry, with `entry_id` and `subentry_id` beside it (IFC-14, IFC-15, CFG-09, CFG-10) | Home Assistant has no stable deep link to one subentry; with the IDs the panel can build its own |
| D-61 | The sidebar title is a fixed English "Contracts"; the panel's own texts follow the user's language (ARC-07, CFG-08) | `async_register_panel` takes one title for all users, Home Assistant translates only the titles of its own panels, and the system language would be wrong for other users (18.1). Consequence: German users see "Contracts" in the sidebar and "Verträge" in the panel |
| D-62 | The static path is served without cache headers; the version query `?v=` busts caches across versions (ARC-07) | A reinstalled bundle of the same version loads at once; the browser revalidates a bundle of a few tens of kB compressed (37 kB gzipped at release 0.5.0) |
| D-63 | Place P tests replace the `hass_frontend` package with a stand-in module instead of installing `home-assistant-frontend` (QAS-01, T-ARC-05) | The wheel is about 119 MB, and only the panel registry and static routes are needed; no change to the test requirements or CI |
| D-64 | Frontend unit tests run with Node's built-in test runner and type stripping; the sources use erasable TypeScript only (ARC-08, T-CFG-04) | No test framework as a further npm dependency (R-15) |
| D-65 | No stored aggregates; years are computed on demand, with past years cached in memory (IFC-19) | A year per service is computed in well under 0.1 s on REF (18.1); stored aggregates would need their own invalidation and migration |
| D-66 | The months of a year reuse the CAL-11 day figures of `compute_costs` per month (CAL-11, CAL-15) | One cost implementation; the sum of the months equals the year by construction (T-CAL-14) |
| D-67 | A service with no contract on any day of a year is left out of that year's overview, and its previous value is null when it had no contract in Y − 1; days without a contract inside a year with a contract still count (CAL-15, CAL-17) | Otherwise every contract taken out later, such as an insurance, would mark all earlier household years incomplete with 365 days without contract |
| D-68 | In the current year, coverage counts and completeness cover the actual days; a projected part is complete when its projection is available. Each month is projected on its own with CAL-13, and the year's projection value is the weakest of its months (CAL-16) | Projected days have no readings; a gap in one month must not make the whole rest of the year unavailable |
| D-69 | IFC-19 accepts `language` and does not use it: the response holds codes (groups, kinds, projection values, error codes), which the panel translates (IFC-19, CFG-16) | Keeps the response language-independent and its bases cacheable |
| D-70 | A service whose stored data cannot be read, whose meter cannot be read, or whose figures cannot be computed, is left out of the overview and listed in `errors` (codes `unreadable`, `meter_unreadable`, `calculation_failed`; `meter_unreadable` added on 2026-12-14 after a failing meter read was found to fail the whole command); the panel names it in a notice above the table (IFC-19, CFG-14) | One faulty service must not fail the household's whole overview (as D-29); the notice keeps the totals from looking complete |
| D-71 | The cache holds the bases of past years (actual month figures and bonuses) per service and revision, not responses; the current year is never cached; the cache lives on the runtime and is dropped by statistic rewrites and time zone changes (IFC-19, PAR-16) | Bases are what depends on stored data and meters; a response also depends on today and on Y − 1 |
| D-72 | The panel sums group subtotals and household rows and compares the differences itself from the service figures, with the same arithmetic as the command (floats summed, shown rounded to cents); it does not use the command's `groups`, `household`, top-level `previous` and `delta` fields, which stay in the response (CFG-14, IFC-19) | The panel was built in parallel against the backend's working draft, which had only the service figures settled; consequence: two implementations of the sums, both tested (T-CAL-14, T-CFG-06) |
| D-73 | One selector "Totals: Before bonuses / After bonuses", default before, switches the Total, Previous year and Difference columns and the month view, instead of showing both totals side by side (CFG-14) | Both totals of F-47 stay available while the table keeps its width, also in the narrow layout |
| D-74 | The CSV uses `;` and a decimal comma in a locale with a decimal comma, such as German, and `,` and `.` otherwise (CFG-15) | Spreadsheet programs in such locales open it directly; a fixed `,`/`.` format would open as one column there |
| D-75 | The current contract is continued with its stored periods, and beyond them with the last active period unchanged, marked as assumed (CAL-20) | "Continued at its current prices" must include an announced price change that is already stored, and must not count zero fixed costs after the last period, as CAL-13 does for the balance |
| D-76 | The comparison is computed on the server in one command, not in the browser (IFC-20) | It needs the meter's days and the exact arithmetic of CAL-01 to CAL-13; one implementation |
| D-77 | No entities, attributes or statistics with comparison results, as F-48 (chapter 1.3) | A comparison is a one-off calculation with values typed in; entities would record amounts |
| D-78 | Offer components use the component model of DAT-09 and the gross entry of IFC-16, and IFC-20 returns the offer as a contract in the export format (DAT-17, IFC-20, CFG-18) | The offer converts into a follow-up contract without a second conversion, and gross entry behaves as in the flows |
| D-79 | A calendar event's summary is the DLN-02 title; its description holds the kind, dates, contract and decision, without amounts and `source_ref` (IFC-22) | The title is the text every consumer already shows; the calendar is visible to every user, so it shows no more than the open-deadlines entity |
| D-80 | Release 0.6.0 keeps interface version 1; the calendar's texts are not part of the interface (IFC-23) | A new entity is a compatible addition (IFC-05); the texts follow language and names |
| D-81 | The calendar shows only deadlines that exist by DLN-01 and DLN-04, no anticipated future cycles of a `fixed` renewal or future bill checks, and no completed deadline whose basis is gone (IFC-22) | Anticipated events would have no key state and would appear and vanish; a gone basis has no date (IFC-15) |
| D-82 | The counts `days_without_price`, `assumed_days`, `days_beyond_guarantee` and `basis_days` of a comparison cover the whole horizon H, not only the first year (CAL-19, CAL-20, IFC-20) | The panel's marks then cover everything the result and the chart show; the first-year figures are a part of that |
| D-83 | A typed annual consumption without a meter profile, also with a bound meter that has fewer than 30 days of data, is spread evenly over the days of the first year, with source `typed` and `scale` null (CAL-19) | A typed value always gives a result; refusing it because of a young meter would leave the user without a comparison although the user supplied the consumption |
| D-84 | The calendar's own texts (the mark "done" and the description labels) are in a top-level `common` section of the backend translations, not in `config_panel` (CFG-19, IFC-22) | The backend reads them in the system language, as it does the deadline kind labels; hassfest accepts flat keys there (18.1), while `config_panel` is the panel's category |
| D-85 | "Take as follow-up contract" asks for the current contract's end whenever it has none, also with renewal `none`, pre-filled with the day before the offer's start (CFG-18) | The literal rule of F-55: the offer's start fixes the end the switch needs, which for renewal `none` can differ from E₁; with the pre-filled date it is one click. Consequence: unlike the follow-up shortcut of CFG-11, the panel also asks for a contract with renewal `none` |
| D-86 | The range is symmetric around the unchanged CAL-12 balance; the drift widens it and is reported, but does not move the centre (CAL-22, CAL-23) | The balance stays the value checked by T-CAL-13; a centre moved by the drift would be a second projection method without a backtest. The sign of the drift is shown, so the user sees the likely direction |
| D-87 | Only projected consumption costs carry uncertainty; fixed costs, actual days and advances count as exact, and assumed prices are marked, not widened (CAL-22) | They follow from stored data by the rules of chapter 4; the backtest measured the error of the projected consumption only |
| D-88 | The meter read of the balance reaches back to one year before the period start (CAL-23) | The drift needs the counterparts of the period's actual days; the read of release 0.6.0 started at the earlier of the period start and t − 365 days (18.1) |
| D-89 | The advance check is evaluated with the balances of the same recomputation, which are therefore computed before the deadlines; it is not part of any deadline preview (DLN-06, DLN-11) | Release 0.6.0 updated the balances after the deadline events (18.1); a check computed from yesterday's balance would lag a day behind an edit. A preview has no meter reading, as for `annual_cost_change` (DLN-08) |
| D-90 | A raised advance check is withdrawn only when the balance itself is back within PAR-22 of the threshold, or its basis is gone (CAL-24, DLN-11) | Without hysteresis a balance near the threshold would add and remove a task day by day |
| D-91 | The `date` of an advance check is the due date of the period's first instalment after the day it was raised, else the period end; the day raised is stored in the deadline state (DLN-11, DAT-11) | It is the last day to change the advance before the next collection; the stored day keeps the date a function of stored data (GRD-03), also after a restart |
| D-92 | A matched bill settles its period: the bill check is no longer listed, removed with `removed` like a bonus check when `received` is set (DLN-09, DLN-07) | Recording the bill is the check; the task closes itself, as for a received bonus [F-27], and the consumer needs no change |
| D-93 | A bill identifies its period by `period_end`; a bill that no longer matches a period is kept as unmatched (DAT-18) | Editing billing data or the contract end must never fail on a bill, as for advances after the end (D-46) |
| D-94 | The bill comparison is a panel command computed on demand; nothing derived from a bill is stored (IFC-25) | One cost implementation (CAL-11); stored deviations would go stale with every price or meter correction (as D-65, D-76) |
| D-95 | Without a meter, a billed consumption is spread evenly over the days of the range to price it (CAL-25) | As D-83: the user supplied the consumption, so a service without a meter (heat) still gets the costs at the billed consumption and the price effect |
| D-96 | The balances of a bill comparison include credits (the bill's and the bonuses received in the range); CAL-12 stays without bonuses (CAL-25, CAL-26) | The bill's balance contains its credits; comparing it with a balance without them would show every bonus as a deviation |
| D-97 | Release 0.7.0 keeps interface version 1 (IFC-26) | A new kind, a record field and attributes are compatible additions (IFC-05, D-31) |
| D-98 | A category with unit prices whose projection is `fixed_only` (no meter, as heat always) has no balance range and therefore no warning; only a category without unit prices gets the range U = 0 (CAL-22, CAL-24) | Its balance lacks every consumption cost, so a range equal to the balance would raise a surplus warning for every such contract. Consequence: heat and unmetered energy services show "No range available" and never raise an advance check; this corrects the specification of 0.7.0, which gave every `fixed_only` balance U = 0 |
| D-99 | The deadline state of an advance check stores `balance_direction` next to `raised` (DAT-11, STO-08) | The direction is needed for the release level, the record and a direction change after a restart, also after the period has ended, when the balance of that period is no longer computed |
| D-100 | A failed computation of the balance keeps the listed advance checks as they are, like an `unavailable` projection; only a balance that is not available by the data (no contract, no billing data) withdraws them (DLN-11) | A transient error, such as a meter read that fails, must not remove a task and add it again on the next day |
| D-101 | An advance check of a period that has ended, or of a contract no longer in force, is not compared with the release level and stays listed until both its `date` and its `effective` have passed; only the check of today's period follows the release level (DLN-11) | The balance of today belongs to another period then, so it cannot resolve the old warning, while the check's `date` can still lie ahead (an in-arrears instalment due after the period end), as for `cancel_by` (F-24). Without arrears the check ends with its period, and the bill check takes over |
| D-102 | A service that cannot be evaluated is left out of the runtime's models for that recomputation, and its error class is logged (ARC-02) | One bad record must not stop the household. Consequence: its entities show unavailable; its fired records are kept |
| D-103 | The repair issue `service_not_evaluated` is raised also for a service whose stored data cannot be read; a skipped service keeps its fired records (ARC-02, IFC-07) | A record the release cannot read is the same case for the user. Consequence: no `removed` events for a skipped service; its deadlines return without a gap |
| D-104 | The collection limits of PAR-07 apply to whole-service writes only (imports and panel drafts); flows add one item at a time (IFC-06, PAR-07) | The size check belongs to whole-service writes. Consequence: the store is never checked on reading |
| D-105 | The `today` check of bills applies to imports only; an unchanged result stores nothing and does not recompute; the recomputation's write-back normalises the record (ARC-12, DAT-18) | It keeps the behaviour of 0.7.0. Consequence: none visible |
| D-106 | "Continue the last price" is not unified between forecast and offer (ARC-11, CAL-13, CAL-20) | D-75: their horizons differ on purpose. Consequence: two small functions remain |
| D-107 | The pure consumption pricing of `core/` takes a function for the local date; the recorder-side wrapper supplies Home Assistant's time zone (ARC-11) | Keeps the core free of Home Assistant. Consequence: tests use the wrapper |
| D-108 | The model's field readers are public (`core/model/parsing.py`); billing periods live in `core/billing.py` (ARC-11) | Offer and history used them as private names. Consequence: no private imports across modules |
| D-109 | An unknown category's policy allows nothing; the meter unit is a plain text (ARC-11, DAT-03) | It is the safe default for a category of a newer release. Consequence: none visible |
| D-110 | The balance's meter hours are cached per day (ARC-03, CAL-12) | Review B-05: the hourly rows were read at every recomputation. Consequence: rows the recorder writes late within a day are used from the next day on, as D-42 allows for the annual consumption |
| D-111 | The fixed-cost writer reads the runtime's models; for a service skipped by the evaluation it parses the record, and a service removed during an await writes no rows (ARC-11, ENE-02) | One model source and no race with deletion. Consequence: none visible |
| D-112 | The counter of "clear all statistics" lives in `hass.data`, and both statistic writers observe it (ARC-11, ENE-04, ENE-08) | Clearing can happen while the hub is unloaded. Consequence: both writers rewrite in full after a clear |
| D-113 | `async_meter_changed` is a module function of the runtime module (ARC-11, ENE-08) | The meter flow also runs while the hub is not loaded. Consequence: the flow does not reach into recorder statistics |
| D-114 | The runtime keeps the balances, the annual consumption and the timers; settings, events, issues and cache are modules of their own (ARC-11) | A further split would only pass the runtime around. Consequence: `infra/runtime/runtime.py` (about 850 lines) stays the largest module of `infra/` |
| D-115 | The store is the module `infra/store.py`, not a package (ARC-11) | It has about 80 lines. Consequence: none |
| D-116 | Each test module requests its local time through its own autouse fixture; the test that the architecture allowlist only shrinks is removed (ARC-11, T-ARC-07) | pytest runs autouse fixtures before argument fixtures, while `usefixtures` ran too late for the hub-setup fixtures; the allowlist belonged to the first build step only and is empty. Consequence: same assertions; one test of the first build step is gone |
| D-117 | Only the offer comparison and the bill's own figures are split by case; the deadline evaluation, the overview, `plan_import` and the forecast keep their long functions (ARC-11) | Their length follows the specification's case list; splitting would scatter one rule over helpers without simplifying it. Consequence: four functions keep 85 to 100 lines |
| D-118 | The collection editor of the service flow covers tax periods, conversion periods, bonuses and advance payments; contracts (two forms), price periods (with the component sub-collection and the gross entry) and notices (the period choice and special cancellation) keep their own steps (ARC-11, CFG-03) | Their extra steps would need hooks in the editor that are longer than the steps they replace. Consequence: eight collections in the flow, four of them on one implementation. (Void from 0.10.0: REM-03.) |
| D-119 | Editing an item of a service-level collection (tax or conversion period) that was deleted meanwhile aborts the flow with `item_gone`, as contract items already did, instead of adding it again (CFG-03) | The generic editor treats all collections the same, and re-adding a deleted item was unintended. Consequence: a small change of behaviour of the reconfigure flow. (Void from 0.10.0: REM-03.) |
| D-120 | `mypy` is pinned at 2.4.1 and configured in `pyproject.toml`: strict for `core/`; elsewhere the defaults plus `check_untyped_defs`, `warn_redundant_casts` and `warn_unused_ignores` (ARC-15, QAS-01) | "Basic" in ARC-15 was read as the defaults of mypy; checking untyped bodies costs nothing at zero errors. Consequence: CI and the local check run `mypy` between Ruff and pytest |
| D-121 | The per-service failure log is one function in `core/errors.py` (ARC-02, SEC-03) | It only formats the error class and needs no Home Assistant. Consequence: the five per-service messages keep their wording, so existing log assertions are unchanged |
| D-122 | The masked key of SEC-07 is `<contract_key>.<kind>_p<n>`, numbered per contract by distinct period end over the listed deadlines and every stored state, so a bill check and an advance check of the same period share `n`; the debug log numbers among the same keys plus the fired records; unparsable keys stay as they are (SEC-07) | F-72 gives `…_p1`, `…_p2` without fixing the separator or the set. Consequence: a period with a settled earlier period that has a state gets `_p2` |
| D-123 | IDs that stood alone in parentheses or brackets in a docstring moved to a closing `Spec: …` line (script-driven, 330 docstrings); IDs inside prose and line comments stay; a few module docstrings whose IDs fill whole lines keep their form (ARC-14) | ARC-14 with the least risk of changing meaning. Consequence: some comments still carry IDs inline |
| D-124 | One number rule for every answer the panel reads (`core/read.ts`): numbers and numeric strings count (ARC-13) | The bill and offer answers send decimals as text, and the cost overview sends numbers only, so it is unaffected. Consequence: one reader for every answer |
| D-125 | Integer fields of the panel accept digits only, the offer's rule (CFG-11) | One parser for all forms. Consequence: the item form no longer accepts `1e2`, `12.0` or `0x10`; an out-of-range number reports `invalid_value` |
| D-126 | The shared field controls add accessibility attributes only: the help text has an ID and is in `aria-describedby`, required inputs carry `required` (the forms stay `novalidate`), the duration number input gets the field ID, and a duration pair has the class `pair` everywhere (CFG-11, CFG-08) | One field renderer. Consequence: no visible change |
| D-127 | (Superseded by F-77.) A failed live comparison, treated as answered by the bill form and sent again by the offer (review U-29), was left unchanged for the owner to decide, with the recommendation to send it again (CFG-17, CFG-21) | It changes behaviour beyond the corrections of 0.8.0. Consequence: decided as F-77 |
| D-128 | One balance format for the overview card and the service page (review U-39) is deferred to 0.9.0 (chapter 13) | Unifying changes what the overview card shows, and 0.8.0 keeps the look. Consequence: two formats remain until 0.9.0; done in 0.9.0 (CFG-33) [D-153] |
| D-129 | New panel modules were created in their ARC-13 folders at once; moved functions stayed importable from the old module until the tests moved, and all such re-exports are removed (ARC-13) | Existing tests kept working at every step. Consequence: no re-export left |
| D-130 | One price-component editor means one layout: the offer's component rows take the item form's two-grid layout, with one list of messages per row and the amount `aria-required` in both. The gross/net switch rounds the other amount to PAR-10 places, the offer's rule; without a tax rate the typed text stays (CFG-11, CFG-17) | The item form showed up to 10 places, which then failed PAR-10 on submit, and cleared the text without a tax rate. Consequence: the offer's component rows look like the item form's |
| D-131 | Taking an offer stays as event wiring in the service page, with its shared date dialog (ARC-13, CFG-18) | It only sets page state and calls the offer module. Consequence: `features/offer/` holds the logic, view and saving chart; the page holds no offer logic |
| D-132 | The service page ends at about 800 lines, not the review's target of under 400: the dialog switch (page state), the date dialog and the element's styles remain (ARC-13) | Moving the dialog switch needs a callback interface for a dozen page actions without a gain in clarity, and 0.9.0 redesigns the dialogs. Consequence: revisited with 0.9.0 (chapter 13); done in 0.9.0: the dialog switch, the date questions and the styles in their own modules, the page 617 lines [D-145] |
| D-133 | Element names stay `household-contracts-*` (ARC-08); the review's `hc-<thing>` names are not applied; type names are prefixed by their feature instead (ARC-13) | The names are fixed by ARC-08, and 0.8.0 changes nothing visible. Consequence: element names unchanged |
| D-134 | The leave guard is in `src/leave-guard.ts` next to `panel.ts`, its only user; the revision tracker is in `draft/revision.ts`; the option `validate` of the latest-request helper is renamed `request`, because it also sends the offer and bill comparisons (ARC-13) | Each module next to its user and named for what it does. Consequence: none visible |
| D-135 | The button row (`.buttons`) is in the base style sheet with the dialog values; the form sheet narrows it; the service page does not take the form sheet and keeps its own field styles for its date dialog; the timeline's data-driven positions stay inline (ARC-08, ARC-13) | The date dialog's form is not a grid, and the positions depend on data. Consequence: 5 inline styles remain, all data-driven |
| D-136 | Comment pass of the panel: every module header states its responsibility, and what it is not where a neighbour is easily confused, and ends with `Spec: <IDs>.`; function docs written or touched in 0.8.0 follow ARC-14, older ones keep their inline references where the ID names the rule they implement (ARC-14) | Converting every docstring is churn without new information. Consequence: a later pass can finish it |
| D-137 | Each form renders its own dialog shell; its footer buttons are slotted, and Apply submits the form through the `form` attribute (CFG-25, CFG-32) | The form knows whether it is changed and must intercept the cancel; one shell per form keeps that in one element. Consequence: the bill form dialog and the item dialog are the form element only; `happy-dom` does not resolve `form` across slots, so the tests dispatch the submit on the form, and the browser check covers Apply (T-CFG-17) |
| D-138 | "Changed" is a snapshot of the form's typed values at opening compared with the current ones; opening groups or rows does not count (CFG-32) | CFG-32 is about typed input; the state of the display must not raise the question. Consequence: typing a value back closes the form without asking |
| D-139 | Whether a help text is shown is held in the page's markup (the `hidden` attribute), not in the form's state (CFG-28) | It belongs to one field and nothing reads it, so it needs no new rendering. Consequence: a new rendering keeps an opened help open |
| D-140 | The layout switches by a controller and a class in each element that switches (`full`, `fit`, cards or table), not by media queries in each style sheet; only `--hc-touch-min` uses a media query (CFG-08, PAR-27) | Testable in `happy-dom` and the same in every element. Consequence: those elements hold a `NarrowController`; Home Assistant's own `narrow` (870 px) stays only for the menu button and the page padding |
| D-141 | An action that is not possible stays in the overflow menu, focusable with `aria-disabled`, with its reason as text below its label (CFG-30) | CFG-30 wants the reason visible and reachable, which `disabled` prevents. Consequence: choosing such an action does nothing |
| D-142 | Whether a price component's row is expanded is a flag of the row for the display only, left out of the payload and of the snapshot of D-138; rows with a problem are forced open (CFG-27) | The rows are the form's model; a separate map would drift when rows are added or removed. Consequence: new rows start open; T-CFG-15 checks the sent draft unchanged |
| D-143 | The bill's comparison line sits at the end of the form body, not pinned in the footer (CFG-29) | The footer holds the actions; a pinned line would take height on a phone. Consequence: the browser check T-CFG-17 shows whether it should stay visible while scrolling (chapter 13) |
| D-144 | The segmented balance direction cannot be reset to "not set"; an empty balance ignores the direction (CFG-29) | Radio groups cannot be unchecked, and the backend reads the direction only with an amount. Consequence: the same payload as 0.8.0 for the same input |
| D-145 | The date questions of the service page (the end before a follow-up contract, the new `valid_from` of a copied period, the end before an offer is taken) are the element `household-contracts-date-dialog` with change tracking (CFG-32, ARC-08) | They are forms too (CFG-32) and were inline in the service page. Consequence: part of reducing the service page (D-132). (Void from 0.10.0: the three questions are removed, REM-01, CFG-11.) |
| D-146 | The contract head keeps "Edit contract" as a button; "Follow-up" and "Delete contract" go into its overflow menu (CFG-30, CFG-10) | Editing is the main action; the head is not a list entry, and three buttons do not fit a phone. Consequence: the tests reach "Delete contract" through the menu |
| D-147 | One `ListEntry` description renders both the table row and the card; entries without a form (a billing period without a bill, a deadline) cannot be selected and get a menu only when they have actions (CFG-30) | The two views cannot drift apart. Consequence: the former row actions are gone; `entryActions()` builds Edit to Delete |
| D-148 | The marks of the costs table are `<details>` disclosures, a summary "!" with the text as its name; on cards the marks are notes (CFG-33, CFG-14) | Native, operable by keyboard and touch, without IDs or state. Consequence: the note opens below the amount in its cell |
| D-149 | Below PAR-27 every timeline bar is labelled with its supplier, not measured per bar, and at most five year ticks are drawn; above PAR-27 the costs table keeps its minimum width of 720 px and the timeline its 560 px track (CFG-30, CFG-08) | `happy-dom` cannot measure, and the supplier alone fits a bar of one or two years at 320 px. Consequence: above PAR-27 the full label stays, and a window between PAR-27 and about 770 px scrolls the costs table and the timeline sideways (chapter 13). (The timeline part void from 0.10.0: REM-05.) |
| D-150 | The draft bar is a sticky last child of the page; "ready" means checked without findings and without a check error; the "saved" message stays in the head (CFG-31) | Sticky at the end never covers the last section, and the message appears when the bar has gone. Consequence: Save is no longer in the head |
| D-151 | Charts measure their figure (ResizeObserver); until measured they take 720 px, 320 px below PAR-27, never below 280 px; month labels all from 36 px per month, every second from 24 px, otherwise quarters (CFG-33) | One SVG unit per pixel keeps 12 px text at 12 px. Consequence: a closed result line of the offer measures 0 and keeps the stand-in width until it is opened |
| D-152 | The timeline's marks, gaps and today's line are 24 px buttons whose text shows in a status line below the track; today's line passes clicks to the bars; the legend is a labelled list (CFG-33) | Visible and reachable text instead of `title`. Consequence: no `title` attribute is left in the panel |
| D-153 | One balance format `{amount} ({direction})` (key `billing.balance.directed`), zero without a direction, a range with a direction at each end; the helpers moved to `core/balance.ts` and are re-exported by `billing.ts` (CFG-33, CFG-20) | Review U-39 asks for one display, and a range can cross zero. Consequence: the overview card, the billing section and the bill list show the same text |
| D-154 | The narrow context is `Ws` (`callWS`, `connection` and `language` of `hass`), made by `pageWs()` in `core/api.ts`; commands go through the newest `hass`; a new object only with a new connection or language; the panel's `shouldUpdate` drops updates that change only `hass` (CFG-08, ARC-13) | Review U-23; the source scan of SEC-10 allows `callWS` only in `api.ts`, and the draft controller subscribes again on a new object. Consequence: the pages get the currency as a property, and the tests mount pages with `ws` |
| D-155 | Deadline rows and cards other than "open" are dimmed through `deadlineState()`, so older answers with only `completed` are dimmed too (CFG-30) | One rule for the state everywhere. Consequence: cosmetic only |
| D-156 | Questions (`confirmDialog`, `discardFormDialog`) stay a small window on a phone instead of filling the screen (CFG-25), found by T-CFG-17 on 2026-12-14 | A one-line question over a full screen of empty space reads like a new page, not a question about the form behind it; a short dialog needs no fixed header and footer to stay usable | The attribute `compact` on the dialog shell; forms, previews and comparisons stay full screen |
| D-157 | On a phone the footer's buttons share one row, each half the width, and a long label wraps (CFG-25), found by T-CFG-17 on 2026-12-14 | "In den Entwurf übernehmen" pushed Cancel onto its own line above it, which wastes height and puts the secondary action above the primary | `::slotted(button)` in `dialog.full footer` with `flex: 1 1 0` |
| D-158 | The fixed-cost bars use a light tint of the primary colour instead of the theme's accent colour (CFG-15), found by T-CFG-17 on 2026-12-14 | On REF the theme's accent colour equals its primary colour, so fixed and consumption costs looked the same since 0.5.0 | `color-mix` of `--primary-color` with the card background; `--hc-cost-fixed-color` still overrides it |
| D-159 | The monthly cost reuses the consumption profile of CAL-19 and the "continued" pricing of CAL-20 (CAL-27, REM-01) | Both exist, are tested, and answer exactly "what will the next 12 months cost at the prices known today". Consequence: those parts stay as cost-projection code when the offer goes |
| D-160 | Feed-in income is subtracted in the total, and its row shows "Einnahme" (CFG-09, CAL-27) | The total answers what the household pays per month. Consequence: matches "Haushalt nach Einnahmen" of the Costs tab |
| D-161 | The kind of a price change is a visible toggle, preselected from the direction of the amounts (CFG-37) | The kind decides the special-cancellation right, which must not be hidden; preselection keeps it to zero clicks in the usual case. Consequence: mixed or unchanged amounts need a choice |
| D-162 | On `stale`, a form keeps its input, applies it to the new data and asks to save again (CFG-12) | Rejecting and losing the input is the costliest outcome; merging silently could hide a conflict. Consequence: one extra click in a rare case |
| D-163 | IFC-15 keeps returning every deadline state (IFC-15, CFG-10) | The bill list of past periods shows their check state. Consequence: the panel filters; the command is unchanged |
| D-164 | Interface version 1 stays although `source_ref` goes (IFC-01, DLN-02, IFC-05) | It was optional and absent when unset; no consumer may rely on it; the owner's task system ignores it. Consequence: no change for consumers |
| D-165 | `source_ref` and `lead_days` in imports and drafts are dropped, not kept as unknown keys (IFC-06, REM-02, REM-04) | Keeping them would let removed data come back through an old export. Consequence: the exception to "unknown keys are kept" is named in IFC-06 |
| D-166 | Only kWh prices are shown in ct; water stays in €/m³ (CFG-34) | Water tariffs are stated in €/m³. Consequence: two display rules |
| D-167 | Earlier contracts expand in place, using the entry lists of the "Current" block (CFG-35, CFG-36) | One list component for every contract; no extra page. Consequence: the ⋮ actions are the same everywhere |
| D-168 | "New contract" sets the predecessor's outcome to `switched`, and "Cancelled" sets `cancelled`, unless an outcome is set; the outcome field shows only for ended contracts (CFG-11, CFG-37) | The outcome follows from the task; an open contract has none. Consequence: the outcome drops out of the usual contract form |
| D-169 | Gas conversion values stay under "Advanced", not in the bill form (CFG-36, CFG-37) | A bill states several calorific values over its period; mapping them to conversion periods is a feature of its own. Consequence: no change to conversion periods |
| D-170 | Amounts are typed gross by default; net entry is under "More" (CFG-11, CFG-10) | Letters state gross prices for households. Consequence: the gross/net toggle leaves the visible form |
| D-171 | The first contract of a service gets default components per category: energy and water a unit price and a base fee per month; feed-in a unit price; internet, mobile and other a fee per month; insurance a premium per year (CFG-37) | The owner types amounts, not structures. Consequence: components can still be added or removed under "More" |
| D-172 | The "Next" cell of the overview shows exactly one entry, problems before deadlines (CFG-09) | One answer per row; a problem matters more than a date. Consequence: further problems show on the service page |
| D-173 | Several tax sources: the same category first, then the group's other categories in category order, then the name (case-folded), then the service ID (CFG-02) | Deterministic and closest match first. Consequence: the step names the source service |
| D-174 | A changed rate in the tax step replaces the rate of the period in force today; other copied periods stay; with none in force, a period from 2000-01-01 is added (CFG-02) | The step asks for today's rate only. Consequence: future or past copied periods are kept |
| D-175 | The translations of flow-only selectors (advance interval, duration unit, renewal, guarantee type, special preset, component kind, basis, notice kind, special cancellation, flow label) are removed (REM-03, CFG-05) | No flow uses them after REM-03. Consequence: the panel has its own texts |
| D-176 | A recorder failure while reading the basis of the monthly cost logs a warning with the error class and uses `fixed_only` (CAL-27, SEC-03) | The overview must not fail. Consequence: the cost is still shown, the fixed part only |
| D-177 | `monthly_cost.incomplete` is true only when days of the 365 have no price; a `fixed_only` basis is not "incomplete" (CAL-27, IFC-14) | `basis` already says so. Consequence: the panel shows both independently |
| D-178 | The create flow aborts with `hub_not_loaded` when the hub is not loaded (CFG-02) | The tax periods are written to the store. Consequence: the same text as for reconfigure |
| D-179 | Removed keys are dropped centrally in the reading of extra keys (`REMOVED_KEYS` in `core/model/parsing.py`) (IFC-06, D-165) | One place for imports, drafts, saves and the bill input of IFC-25. Consequence: D-165 holds everywhere |
| D-180 | The option sections are `Required(default={})`, and the entry stores the flat keys (CFG-23) | Values and defaults unchanged (CFG-23). Consequence: older options read as before |
| D-181 | `monthly_cost.unit` is the consumption unit (kWh, m³) for categories with unit prices, else null (CAL-27, IFC-14) | Matches `consumption_per_year`. Consequence: the panel can format the consumption |
| D-182 | The panel link (`/household-contracts`) is also in the user step and the reconfigure menu, not only in the tax step (CFG-02, CFG-03) | Every remaining flow screen points to where the data is edited. Consequence: the placeholder `{panel}` in three steps |
| D-183 | The abort `finished` is reworded to "Nothing was changed." / "Es wurde nichts geändert." (CFG-02, CFG-03) | The old text referred to removed editors. Consequence: none |
| D-190 | An open form finds its entry again after a reload by the entry's ID field (`contract_id`, `period_id`, …), else by its value, else by its index (CFG-12) | D-162 needs the form to survive a change elsewhere. Consequence: an entry deleted elsewhere closes the form with a message (`form.gone`) |
| D-191 | "Nur Bedingungen" with unchanged amounts writes the notice alone, with `period_id` null; with changed amounts it writes a period too (CFG-37) | A terms-only letter has no new prices. Consequence: no empty duplicate period |
| D-192 | The page head's ⋮ (rename, meter, delete) reaches the panel as an `hc-page-head` event; its items open the integration page (CFG-10) | The panel owns the heading and the top bar. Consequence: no deletion in the panel itself (REM-03) |
| D-193 | The new period of a price change gets `period_id = crypto.randomUUID()` in the panel; the same ID is used for every check and the save, and the notice links to it (CFG-37) | The backend keeps client IDs. Consequence: the link holds from the first save |
| D-194 | The contract form edits the contract's own fields; its lists come from the data read last (`withListsOf`) (CFG-11, CFG-12) | A stale form must not overwrite child entries changed elsewhere. Consequence: the contract and its entries stay independent |
| D-195 | "Now" means `remind_on` reached, overdue, due, or a date before today (CFG-35) | This is the rule of CFG-35 plus the backend's flags. Consequence: the order is now first, then later, each by date |
| D-196 | The outcome is shown with an end, or when one is already stored (CFG-11) | A stored outcome without an end must survive an unchanged save. Consequence: the rule of D-168 holds for new input |
| D-197 | "verschoben" appears only when the date changes; the annual cost change is one extra line (CFG-12) | Fewer lines. Consequence: none |
| D-198 | The expected balance shows only with a contract in force today (CFG-10, CFG-20) | Without one there is no billing period to project. Consequence: empty and past-only services have no balance card |
| D-199 | "Take new advance" in a bill's ⋮ opens the advance form prefilled; the user saves it there (CFG-22) | A direct save without a dialog would bypass the effect lines. Consequence: one more click in that rare path |
| D-200 | The entry lists have no add buttons; adding goes through the tasks, the block's ⋮ ("Bonus erfassen") and "Advanced" (CFG-35) | CFG-35 lists ⋮ "Bearbeiten" and "Löschen" only. Consequence: the copy of a price period of CFG-11 is gone; a new price goes through "Preisänderung" |
| D-201 | "Als Abschlag übernehmen" starts checked for a new bill and unchecked when a stored bill is edited (CFG-37) | Editing an old bill should not add an advance by default. Consequence: `takeAdvance` still refuses a duplicate |
| D-202 | "Neuer Vertrag" copies renewal, `renewal_notice`, `renewal_months`, the special preset and window and `billing_months` from the predecessor; the initial term stays empty; the guarantee type comes from the predecessor, else "eingeschränkt" for electricity, gas and heat (CFG-37, CFG-11) | The task should need only what changes. Consequence: without a predecessor, the components of D-171 and a notice period of 1 month apply |
| D-203 | "Erstlaufzeit" writes the chosen field and clears the other; a stored contract with both shows both until a mode is chosen (CFG-11) | An unchanged save must change nothing. Consequence: none (the fix `4194368` keeps both on an unchanged save) |
| D-204 | In German, the Costs column "Leistung" becomes "Bezeichnung"; the other uses of "Leistung" stay, because it is the integration's name for a service (CFG-40, CFG-38) | It could read as power next to kWh (CFG-40). Consequence: the config-flow texts are untouched |
| D-205 | The Costs tab's average price per kWh is shown in ct (CFG-34, CFG-14) | CFG-34 covers the displays of the panel. Consequence: statistics and export stay in euros |
| D-206 | The sticky "Erfassen" sits at page level at the bottom, not inside the "Current" card, and shows only with a contract in force (CFG-39) | It stays visible while "History" is open. Consequence: the empty state keeps its own button |
| D-207 | The bill comparison's deviation note and the unmatched-bill note go behind info buttons (CFG-21, CFG-40) | CFG-40: no explanatory paragraphs. Consequence: none |
| D-208 | The date questions "Gekündigt …" and "Bonus erhalten" show the contract name or the bonus label as their question, with no extra sentence (CFG-37, CFG-25) | Fewer texts; the heading says the task. Consequence: none |
| D-209 | `help.renewal_notice`, `price.includes_tax`, `price.excludes_tax`, `kind.service` and `outcome.none` are removed as unused (CFG-40, CFG-13) | T-CFG-24. Consequence: none |
| D-210 | One table of the decisions per kind, `core/deadlines/decisions.py`, serves the check of `complete_deadline` and the record; error codes and their order stay as they were (IFC-04, IFC-27) | Two copies would drift apart. Consequence: a new kind needs one entry |
| D-211 | `completed_end` is written by every completion, null for an open-ended contract; a missing key means a completion of an earlier release (DAT-11, STO-10) | Without the null, a completion that leaves the contract open-ended could not be told from an old one. Consequence: none for other readers |
| D-212 | A `received` changed after a `bonus_check` was completed also leaves the reopening to administrators (IFC-29) | Reopening clears `received`, so a day corrected by hand would be lost, as with a changed `end`. Consequence: slightly stricter than F-105 as relayed, which names only `end` and `outcome` |
| D-213 | A contract that no longer holds the completion's `end` or `outcome` does not matter for a completion with `keep`, because reopening it restores neither (IFC-29) | Nothing can be lost. Consequence: none |

## 18 Status and risks

### 18.1 Verified facts

**Home Assistant Core 2026.12.2** (tag `2026.12.2`, commit `9bb855b`), source read on 2026-12-12 and 2026-12-13; `HA/` = `homeassistant/`.

| Fact | Source |
|---|---|
| Version 2026.12.2, Python ≥ 3.14.2, `probatio==0.13.0`, `voluptuous` banned by lint | `pyproject.toml:7, 24, 91, 876` |
| The Energy cost sensor (`monetary`, `total`) adds (reading − last reading) × current price; the price unit is the part after `/`, unknown units fall back to the default; prices are converted between units of the same kind | `HA/components/energy/sensor.py:456-457, 602-635, 637-685` |
| With a non-numeric price the cost sensor returns without advancing its last reading; after a restart it continues from the last priced reading | `sensor.py:536-553, 686-693` |
| Energy validation: non-numeric price entity, unit suffix check, `entity_gas_price_unit_mismatch` | `HA/components/energy/validate.py:63, 305-356` |
| `async_add_external_statistics`: ID `<domain>:<id>`, `source` = domain, `mean_type` and `unit_class` required (`None` allowed), aware hour-aligned starts | `HA/components/recorder/statistics.py:484, 2797-2806, 2809-2867, 2895-2917` |
| Import updates rows with an existing `start` | `statistics.py:2920-2957` |
| `async_clear_statistics` with both bounds or none; ranged clear | `HA/components/recorder/core.py:612-629`, `statistics.py:1003-1026` |
| Days are grouped by the local date of `start` | `statistics.py:1303` |
| `get_last_statistics`, `statistics_during_period` | `statistics.py:2367, 2262` |
| Recorder drops state attributes above 16384 bytes | `HA/components/recorder/db_schema.py:90` |
| `monetary` allows only state class `total`; device class `date` exists | `HA/components/sensor/const.py:109, 849` |
| A subentry is added only after its create flow returns `CREATE_ENTRY`; `async_create_entry` only for source `user` | `HA/config_entries.py:3941-3970, 4000-4003` |
| Update listeners run only when the entry or a subentry changed; `async_schedule_reload` | `config_entries.py:2897-2908, 2933-2977, 2665` |
| Subentry flows, reconfigure, `async_show_menu` | `config_entries.py:3283, 3979-4160`; `HA/data_entry_flow.py:940` |
| `Store` migration: a newer minor version passes through on `NotImplementedError` and is saved with the older minor version; higher major raises `UnsupportedStorageVersionError` | `HA/helpers/storage.py:480-515` |
| Automations arm their triggers in a startup job after setup; `async_at_started` | `HA/components/automation/entity.py:739-745`; `HA/helpers/start.py:76` |
| Admin actions, response support, `async_track_time_change`, `EVENT_CORE_CONFIG_UPDATE`, `async_get_translations` | `HA/helpers/service.py:1022`; `HA/core.py:2611, 2788`; `HA/helpers/event.py:1741`; `HA/const.py:273`; `HA/helpers/translation.py:367` |
| Entity ID suggestion by setting `entity_id`; entities and issues linked to a subentry | `HA/helpers/entity_platform.py:147-151, 1011-1040`; `HA/helpers/issue_registry.py:657-673` |
| hassfest validates `translations/en.json` of a custom integration and skips a missing `strings.json`; manifest categories such as `energy.energy_prices`, `finance` | `script/hassfest/translations.py:773-795`; `script/hassfest/manifest.py:333, 413-475` |
| `statistics_during_period` with period `day` or `hour`, type `change` and a `units` mapping by unit class converts the change to the requested unit; day groups follow the local date (release 0.2, read on 2026-12-13) | `statistics.py:386-413, 2072-2127, 2262-2286, 1303-1337` |
| The `change` of the first returned row is relative to the last sum before the range, or to 0 without an earlier row | `statistics.py:2096-2127` |
| The Energy validation checks a cost statistic only for existence when it is not an entity; any statistic with metadata passes | `HA/components/energy/validate.py:396-435` |
| Energy sources `grid`, `gas`, `water` carry `stat_cost`, the grid export `stat_compensation`; the source types are grid, solar, home, battery, gas, water (no heat) | `HA/components/energy/data.py:39-260, 361, 379` |
| A statistic selector exists (`selector: statistic`) | `HA/helpers/selector.py:2155-2175` |

**Home Assistant frontend** (branch `dev`, read on 2026-12-13, informative): the gas editor offers the cost statistic through a statistic picker restricted only to statistics with a sum. The branch also has editors for a heat source and for fixed costs in the Energy dashboard, which are not part of Core 2026.12 (R-11).

**Home Assistant Core 2026.12.2 and frontend 20261125.5, for release 0.4.0** (read on 2026-12-14; frontend 20261125.5 is the version Core 2026.12.2 pins):

| Fact | Where |
|---|---|
| `panel_custom.async_register_panel` takes `require_admin` and `config_panel_domain`, and one `sidebar_title` for all users; the frontend translates only the titles of its own panels (D-61). Registering a panel path twice raises an error; `frontend.async_remove_panel` removes a panel; with `require_admin` the panel list omits the panel for non-admin users | `HA/components/panel_custom/`, `HA/components/frontend/` |
| `hass.http.async_register_static_paths` cannot be undone. Registering the same path again raises an error or adds a duplicate route, depending on the router state; integrations guard it with a flag in `hass.data`. `StaticPathConfig` sets cache headers per path (D-62) | `HA/components/http/` |
| A custom panel element receives `hass`, `narrow`, `route` and `panel`; `hass.callWS`, `hass.connection.subscribeMessage`, `hass.loadBackendTranslation` and `hass.localize` are available | Frontend 20261125.5 |
| Home Assistant's frontend elements are loaded lazily by route. The known ways to reach them use private names; one of them, used by a widely used custom integration, no longer works with 20261125.5 (ARC-08) | Frontend 20261125.5 |
| hassfest allows free-form translation keys only in the category `config_panel`, which the frontend can load for a custom integration (CFG-08) | `script/hassfest/translations.py` |
| Websocket commands: `@websocket_command`, `@require_admin` (error `unauthorized`) and `@async_response`; schemas use `probatio`. hassfest requires `http` in `dependencies` when `StaticPathConfig` is imported. The marketplace checks do not limit JavaScript files | `HA/components/websocket_api/`, `script/hassfest/` |
| The `frontend` integration needs the `hass_frontend` package (the `home-assistant-frontend` wheel, about 119 MB) to set up (D-63) | `HA/components/frontend/` |

**Home Assistant Core 2026.12.2, for release 0.6.0** (read on 2026-12-14 while building; resolves R-20):

| Fact | Where |
|---|---|
| A `CalendarEntity` provides the `event` property and `async_get_events(hass, start_date, end_date)`; `state` and `state_attributes` are final in the base class | `HA/components/calendar/` |
| The state is `on` while the current event's local start ≤ now < its local end, else `off`; the base class schedules updates at the event's start and end and pushes changes to `calendar/event/subscribe` clients (debounced by 1 s) | `HA/components/calendar/` |
| The state attributes are `message`, `all_day`, `start_time`, `end_time`, `location` and `description`. The component excludes only `description` from the recorder (`_entity_component_unrecorded_attributes`); an integration's `_unrecorded_attributes` is merged with it (IFC-21) | `HA/components/calendar/` |
| `CalendarEvent(start, end, summary, description, location, uid, recurrence_id, rrule, status)`; an all-day event uses `date` values with an exclusive end and is validated on creation; local midnight via `dt_util.start_of_local_day` | `HA/components/calendar/` |
| Features `CREATE_EVENT` = 1, `DELETE_EVENT` = 2, `UPDATE_EVENT` = 4. Without them, the action `calendar.create_event` raises an error, and the websocket commands `calendar/event/create`, `delete` and `update` answer `not_supported` | `HA/components/calendar/` |
| `/api/calendars`, `/api/calendars/{entity_id}` and `calendar/event/subscribe` need read permission on the entity; the response-only action `calendar.get_events` returns start, end, summary, description, location and status, without `uid` | `HA/components/calendar/` |
| The `calendar` integration depends on `http`. hassfest's `ALLOWED_USED_COMPONENTS` contains every `Platform` value, so an integration with a calendar platform needs no `calendar` dependency (ARC-10) | `HA/components/calendar/manifest.json`; `script/hassfest/dependencies.py` |
| hassfest accepts a top-level `common` section in an integration's translations with flat keys and text values; `config_panel` stays the only category with free-form nested keys (D-84) | `script/hassfest/translations.py` |
| Unloading the entry makes the calendar entity `unavailable` with its registry entry kept; removing the entry removes state and registry entry (ARC-10) | Entity platform of Core; checked in T-IFC-17 |

**Reference installation for release 0.2** (checked on 2026-12-13, aggregated statements only): the meters the categories of DAT-13 need are recorder statistics with a sum. Their daily values cover the whole contract history without gaps; hourly rows in older, imported years are sparse. Two comparisons with bills show that the meter statistics are good enough to price consumption. For gas over eight months, HA and the bill differ by 0.2 % in total and by up to 1.7 % per quarter; the supplier split the consumption between price periods differently. For electricity over one year the difference is 1.5 %; the household's statistics come from a different meter than the billing meter (R-12).

**Reference installation for release 0.3** (checked on 2026-12-13, aggregated statements only): the owner's documents show monthly advances on a fixed day of the month. A plan states the advances as gross amounts; when the tax rate changed, the plan changed the net amount and kept the gross amount (hence DAT-15 stores gross). Billing periods are annual and follow the contract year; one feed-in billing period follows the calendar year, with monthly advances from the grid operator, and one period was split by an interim bill (D-44).

Three projection methods and one variant were backtested against the meter statistics on REF: for each billing period, the projected consumption of the whole period was computed on the first day of each month and compared with the actual consumption.

- Same days of the previous year: in a year without a structural change, mean error 4 % and at most 10 % (gas).
- Average of the last 365 days: mean errors of 19 % to 37 %, because heating is seasonal.
- Linear extrapolation of the period so far: mean errors of 45 % to 57 %.
- Scaled to the ratio against the previous year: helped electricity in one year, but was unstable early in a gas period (errors above 100 %).
- Years with a structural change in the household defeat every method: the gas consumption changed by about 40 % between two years, and the grid import changed after a change of the household's installation (R-14).

**Reference installation for release 0.5.0** (checked on 2026-12-14, aggregated statements only):

- `compute_costs` for a whole calendar year returns in about 0.04 to 0.09 s per service beyond the websocket round trip, so the overview can compute every year on demand without stored aggregates (D-65).
- The calendar-year totals of the two energy services cover every day with a price and a meter reading from 2024 on. One service has no price for most of its earliest year, because its contract history begins in that year's fourth quarter. Coverage marks are therefore required, not optional (CAL-15).
- Annual consumption changed by up to about 40 % between years. The previous-year comparison is informative, and the projection for the current year carries the limits of R-14.

**Reference installation for release 0.6.0** (checked on 2026-12-14, aggregated statements only): the `calendar` integration is loaded on REF, so the deadline calendar appears in Home Assistant's calendar view without further configuration. How completely the meters cover the basis window of CAL-19, and how many deadlines are open, completed and skipped (the calendar's size and its share of history under F-57), were not checked; they are seen with T-CFG-09 and T-IFC-18.

**Code of release 0.6.0, for release 0.7.0** (read on 2026-12-14 in the specification of 0.7.0):

- `expected_balance` (`balance.py`) uses `project` (`forecast.py`), whose projected days carry their source and consumption costs, so CAL-22 needs no second projection.
- `HouseholdRuntime.async_balance` (`runtime.py`) read the meter from the earlier of the period start and t − 365 days; hence D-88.
- In the recomputation, deadlines were evaluated and their events fired before the balances were updated (`runtime.py`); hence D-89.
- The `bill_check` completion rules (`keep` only, no `end`) are shared by kind in `deadlines.py` and can take `advance_check`; keys are parsed against the known kinds (`parse_key`).
- Deadline states and contract entries keep unknown keys on save (`model.py`, `extra`), as STO-08 assumes.
- The hub sets up the `sensor` and `calendar` platforms only; no binary sensor exists (F-59).

**Reference installation for release 0.7.0** (checked on 2026-12-14 with read access only, before building, aggregated statements only):

- *Method:* `forecast_balance` of release 0.6.0 at each month start of the closed period 2025/26, at its last day, at the first three month starts of the current period and today, for both energy services (34 calls); CAL-22 to CAL-24 computed offline with the release 0.6.0 code (`expected_balance`, `project`) on the service data and the daily meter statistics read from REF. The offline balance equals the one of `forecast_balance` at every date, so the offline projection is the one of REF. Every projected day used the previous-year source; no day used the average, so PAR-25 was checked by projecting every day from the average instead and without drift, as for a meter in its first year.
- *Today:* no warning for either service, with the first and with the current values of chapter 11. Range width in percent of the period's advances: electricity 25 %, gas 23 % (24 % with PAR-24 at 20 %); the drift (+21 % and −19 % after 74 paired days) sets the share of both services with PAR-24 at 10 %, and of electricity with 20 %.
- *Actual balance of the closed period:* the integration's own figure at the period end and the bill's balance without its bonus (F-28) differ by 0.3 % (electricity) and 2.3 % (gas) of the billed total, as in T-CAL-13. Both periods ended with a surplus beyond the threshold of CAL-24 (1.2 and 2.4 times the threshold).
- *T-CAL-21, previous-year source:*
  - Gas (no structural change): the share the range needs to contain the actual balance was 8 % to 16 % at the month starts from October to April, and 50 % to 100 % from May to September, when little consumption remains. CAL-22 applies the share to the projected remaining days, whose relative error grows as fewer days remain; the backtest of release 0.3 above measured the error of the whole period's consumption. The misses of the summer month starts are at most 2 % of the period's advances and a fifth of the threshold (3.5 % and a third against the bill).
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

**Statutes** (gesetze-im-internet.de): read on 2026-12-12: § 41 Abs. 5 and 6, § 41a Abs. 4 (S. 4: no § 41 Abs. 5 right for agreed pass-through increases), § 14a EnWG; §§ 56, 57 TKG; § 309 Nr. 9 BGB. Checked by the review on 2026-12-13: §§ 187, 188 BGB; Art. 229 § 60 EGBGB (§ 309 Nr. 9 BGB in its present form for contracts from 2022-03-01, hence `fixed` renewal); § 12 Abs. 2 and Anlage 2 UStG (7 % on tap water), § 28 Abs. 5 and 6 UStG; §§ 11, 40 VVG (renewals of at most one year; one month after receipt of a premium increase). Read on 2026-12-13 for release 0.3: § 40c Abs. 2 S. 1 EnWG (the bill is due no later than six weeks after the end of the billing period; a final bill six weeks after the end of supply), § 40c Abs. 2 S. 2 (three weeks for monthly billing), § 40b Abs. 1 (the billing period is at most one year; monthly, quarterly or half-yearly billing must be offered); §§ 40b and 40c contain no rule on the amount of advance payments.

### 18.2 Open work

Release 0.1 is built (2026-12-13): all tests of 16.1 in places P and CI are in place and CI is green. With the owner's approval the release `v0.1.0` was published and installed on REF on 2026-12-13, and the REF parts of T-ENE-01, T-ENE-02 and T-SEC-01 passed. Remaining: T-QAS-02 in own operation, then T-QAS-03.

Release 0.2 is built (2026-12-13): all place P tests of 16.2 are in place and the check passes (485 tests). With the owner's approval the release `v0.2.0` was published and installed on REF on 2026-12-13, the meters were bound, and the REF parts of T-ENE-07, T-SEC-04 and T-CAL-09 passed. Remaining: T-QAS-02 and T-QAS-03 in own operation.

Release 0.3 is built (2026-12-13), during own operation: all place P tests of 16.3 are in place and the check passes. Version `0.3.0` was released and installed on REF on 2026-12-13 with the owner's approval: store 1.3, an expected-balance entity per service (`unknown`, as no advance payments are entered yet, D-49), `forecast_balance` rejects with the translated `no_billing_period` error, diagnostics without names or dates, no repair issue and no log entry. Remaining: the REF parts of T-SEC-05 and T-CAL-13, once advance payments and billing periods of real contracts are entered on REF.

Release 0.3.1 is built (2026-12-14): owner decision F-36 (advance payments collected in arrears, store 1.4); the amended place P tests of 16.3 are in place and the check passes. Version `0.3.1` was released and installed on REF on 2026-12-14 with the owner's approval (store 1.4, no repair issue, no log entry). The advance payment schedules of the two current energy contracts were then entered on REF through the reconfigure flow, both collected in arrears; each closed annual period counts 12 instalments, as the suppliers' bills do, and the bill check of the current periods is listed.

- **T-SEC-05 (REF part) passed:** the downloaded diagnostics with advance payments entered contain no amount, label or contract date; only the advance count, the `projection` value and the statistics' last write time.
- **T-CAL-13 passed:** `forecast_balance` for days inside the closed period 2025/26, compared with the actual bills (bonuses left out, F-28). Gas, a year without a structural change: the projected period costs were within 8 % of the actual costs from the first month on and within 4 % from the sixth month on, as in the backtest of 18.1. Electricity, a year with a structural change in consumption: 32 % too low after two months, 11 % after six months and 7 % after eight, as in the backtest for such years (R-14). With the date on the period's last day, the computed costs were within 0.3 % (electricity) and 2.3 % (gas) of the bills, and the recommended advance was within 8 % of the one the suppliers set.

Release 0.4.0 is built (2026-12-14), during own operation: the websocket commands and the panel registration in three commits, the panel sources, texts, bundle, CI job and developer notes in five. All place P and CI tests of 16.4 are in place: the check passes with 620 pytest tests and 56 frontend unit tests, the built bundle equals the committed one, and CI is green. The panel was also tried in a browser with a stand-in for `hass` and synthetic data, not yet against a real Home Assistant. Remaining:

- Version `0.4.0` was released and installed on REF on 2026-12-14 with the owner's approval: the panel is registered for administrators with its link on the integration page, no repair issue and no log entry.
- **T-CFG-05, done on REF on 2026-12-14:** the overview and the service pages show the real data; editing a price period of a closed contract, the save preview (one changed period, no deadline change) and the save work; a save from a second tab makes the first tab show "changed elsewhere" with saving blocked until it reloads; the edit was then reverted through the panel, and the stored service data, its deadlines and its revision equal the state before the test; dark theme and the narrow layout with the menu button work.
- **Postponed (the owner's decision on 2026-12-14, to be done when the owner is at the computer):** the leave guard through Home Assistant's own sidebar (part of T-CFG-05), and the REF part of T-SEC-06 (the browser's network log while using the panel).

Release 0.5.0 is built (2026-12-14), during own operation [F-44]: the panel's texts, logic, Costs tab and bundle in seven commits, the range figures of CAL-11 and the command IFC-19 in two. The place P and CI tests of 16.5 are in place: the check passes with 634 pytest tests and 68 frontend unit tests, the built bundle equals the committed one, and CI is green. A test added afterwards completes T-IFC-15: a service with malformed stored data and one whose computation fails are listed in `errors` with their codes (D-70), the other services and the totals are still returned, and the logs carry no amount; the panel's tests cover reading such a list. The panel was also tried in a browser with a stand-in for `hass` and synthetic data (light and dark, English and German, wide and narrow, CSV download), before the command was final, not against a real Home Assistant. Remaining:

- Version `0.5.0` (manifest, tag and `frontend-src/package.json`) was released and installed on REF on 2026-12-14 with the owner's approval: configuration check valid, Home Assistant running again after about 90 s, the entry loaded, the panel bundle served as version 0.5.0, no repair issue and no log entry.
- **IFC-19 on REF (2026-12-14):** the command answers for a past and the current year without entries in `errors`; every service of the past year is complete, and its twelve months add up to the year figures of the earlier `compute_costs` check (D-66); the current year carries the actual months, one `mixed` month and a projection of the remaining days, with the year-to-date comparison against the previous year.
- **Postponed (the owner is not at the computer):** T-CFG-07 in the browser (Costs tab, chart, month view and CSV with the real data).
- The postponed REF checks of 0.4.0 above (leave guard through the sidebar, REF part of T-SEC-06) stay open.

Release 0.6.0 is built (2026-12-14), during own operation [F-51]: the panel's texts, offer logic, comparison view and bundle with two follow-ups in six commits (the follow-ups: a result for an earlier input stays outdated after an answer with findings, and the projected days of the basis are read by source), the command IFC-20 with CAL-19 to CAL-21 and DLN-10 in one, the deadline calendar in one, and a panel test against the backend's real answer in one. A fix of release 0.5.0 came with it in one more commit: the Costs tab's hidden value table widened a narrow page (CFG-15). The place P and CI tests of 16.6 are in place: the check passes with 682 pytest tests and 84 frontend unit tests, the built bundle equals the committed one, and CI is green. The panel reads the backend's real IFC-20 answer, dumped from a test, in its unit tests; it was tried in a browser with a stand-in for `hass` and synthetic data (light and dark, English and German, wide and narrow), not against a real Home Assistant. Remaining:

- Version `0.6.0` (manifest, tag and `frontend-src/package.json`) was released and installed on REF on 2026-12-14 with the owner's approval: configuration check valid, Home Assistant running again after about 80 s, the entry loaded, the panel bundle served as version 0.6.0, no repair issue and no log entry.
- **IFC-20 on REF (2026-12-14):** an invented offer against a real metered service is answered as valid and complete, without findings; the basis is the meter's consumption with no projected or assumed days; the switch dates follow the service's existing deadline calculation, and the default start is the day after the current contract's earliest end. Nothing about the offer was stored.
- **IFC-21/IFC-22 on REF (2026-12-14, API part of T-IFC-18):** the calendar entity exists with its fixed entity ID, is `off` on a day without deadline, and lists exactly one all-day event per open deadline on its date, matching the open-deadlines entity; no deadline is completed yet, so no completed event was seen.
- **Postponed (the owner is not at the computer):** T-CFG-09 in the browser, the calendar view and card of T-IFC-18, and the REF part of T-SEC-07 (downloaded diagnostics, the calendar entity's recorded history).
- The postponed REF checks of 0.4.0 (leave guard through the sidebar, REF part of T-SEC-06) and of 0.5.0 (T-CFG-07) stay open.

Release 0.7.0 is built (2026-12-14), during own operation [F-58]: the panel's texts, bill draft and IFC-25 adapter, billing views, bundle, the direction of an advance check in the deadlines table, a follow-up reading the billed consumption in the service unit, a test against the backend's real IFC-25 answers and the panel's README in eight commits; the bills, the bill comparison, the balance range and the advance check in one, and their tests, diagnostics and the reconfigure override in three. T-CAL-21 ran on REF before building (18.1) and set PAR-24 and PAR-25. The place P and CI tests of 16.7 are in place: the check passes with 753 pytest tests and 106 frontend unit tests, the built bundle equals the committed one, and CI is green. The downgrade behaviour of release 0.6.0 with a 1.5 file is recorded (STO-08). The panel reads the backend's real IFC-25 answers, dumped from a test, in its unit tests; the save preview with a removed bill check is the generic preview and is unit-tested through its payload only. Remaining:

- Version `0.7.0` (manifest, tag and `frontend-src/package.json`) was released and installed on REF on 2026-12-14 with the owner's approval, after an export of every service (`export_history`) as a backup outside the repository: configuration check valid, Home Assistant running again after about 90 s, the entry loaded, the store migrated to 1.5 (the service read lists the closed billing period of each energy contract, without a bill), the panel bundle served as version 0.7.0, no repair issue and no log entry.
- **CAL-22 to CAL-24 on REF (2026-12-14):** each energy service's "Expected balance" carries the range, the drift and the threshold; the range agrees with the offline computation of the pre-build check (with PAR-24 = 20 %), no warning is raised, and no `advance_check` is listed; the open deadlines are unchanged.
- **Postponed (the owner is not at the computer):** T-CFG-12 (a real bill recorded in the panel, its comparison, "Take new advance" up to the save preview) and the REF part of T-SEC-08 (downloaded diagnostics).
- **Browser check not yet done:** the billing views (balance block, bill list, bill form, comparison, "Take new advance") have not been seen in a browser, neither with a stand-in for `hass` nor on REF: light and dark theme, the narrow layout and German are unverified. A run with a stand-in for `hass` and synthetic data before the installation is advisable; on REF it is part of T-CFG-12.
- The postponed REF checks of 0.4.0 (leave guard through the sidebar, REF part of T-SEC-06), of 0.5.0 (T-CFG-07) and of 0.6.0 (T-CFG-09 in the browser, the calendar view and card of T-IFC-18, the REF part of T-SEC-07) stay open.

Release 0.8.0 is built (2026-12-14), during own operation [F-68], by a backend and a panel session in parallel:

- *Backend, 26 commits:* the safety-net tests first, as strict expected failures; five corrections (an unevaluable service, a recorder error per service, the amount and import limits, the lost save with the one write path, the period end in diagnostics and logs); then constants and error codes, the pure core, the model, deadlines and offer as packages, the application layer with one query helper, the runtime and both statistic writers under `infra/`, the tests on shared fixtures and builders, the collection editor of the service flow, `mypy`, and the comment pass. The architecture test's allowlist of violations was emptied and removed; no re-export is left. The module with the websocket commands went from 1,241 to 786 lines, the service flow from 1,939 to 1,709.
- *Panel, 37 commits:* recursive source scans and `happy-dom` with a fake `hass` first; eight corrections; then shared readers, domain values, formatting and error texts, shared parsers and field controls, one price-component editor, one dialog module, the draft controller, section render modules, the billing feature, shared style sheets, the folders of ARC-13, closed answer types and the comment pass; last F-77. The service page went from 1,492 to 793 lines (D-132), inline styles from 36 to 5 (D-135). After each restructuring step 28 states of every element were rendered in `happy-dom` and their markup and computed styles compared before and after: identical apart from the deliberate changes of D-126 and D-130, and one chart line now stating SVG's initial `stroke-width`. Not checked in a browser.
- *Evidence:* the place P and CI tests of 16.8 are in place. The check passes with 781 pytest tests (753 at 0.7.0) and 151 panel tests (106 at 0.7.0), `mypy` reports no error, and the built bundle equals the committed one: `panel.js` is 196,834 bytes (201,832 at 0.7.0), its licence file unchanged. CI is green on `main`. The assertions of 16.1 to 16.7 are unchanged (T-QAS-04) except one diagnostics test, which reads the masked key of SEC-07, and one test reading the error codes from `core/errors.py` instead of collecting them, with the same assertion.
- *Remaining:* version `0.8.0` (manifest, tag and `frontend-src/package.json`) is not yet set, released or installed; an installation on REF only with the owner's approval (QAS-05). The README states the effect of a contract end given to `complete_deadline`, which IFC-04 requires (F-71), since commit `bfe7650`, made after version 0.13; the action's description in both languages does too. The comment pass of ARC-14 moved the IDs by script and wrote the "why" comments the review asked for; it was not a line-by-line rewrite of every docstring (D-123, D-136). The postponed REF checks of 0.4.0 to 0.7.0 above stay open.

Release 0.9.0 is built (2026-12-14), during own operation [F-78], by the panel session, in ten commits on `main` (`d4855be` to `1b448d0`), each with a green CI run: the dialog shell; the own controls; the forms in their own shells asking before typed input is dropped; grouped forms with help behind info buttons and compact component rows; the bill form and the offer view; one overflow menu per entry, cards, cost cards and a fitting timeline; the draft bar; charts at their width, visible marks and one balance format; the narrow context (CFG-08); and the service page reduced to its wiring (D-132, 834 to 617 lines).

- *Evidence:* the place P and CI tests of 16.9 are in place: 193 panel tests pass (151 at 0.8.0), in new test files for the dialog, the menu, the controls, cancelling forms, grouped forms, the bill's comparison line, the lists, the explanations and the panel context, and in additions to the tests of the offer view, the service page, the bill form and the balance. The 781 pytest tests are unchanged and pass: the changes since the release 0.9.0 specification touch only `frontend-src/`, the bundle and `translations/` (`config_panel`), which is T-QAS-05. The bundle `panel.js` grew from 196,834 to 235,764 bytes (+19.8 %); the built bundle equals the committed one. 37 translation keys were added in English and German with equal key sets; none was removed or changed. CI is green on `main`.
- *Installation (2026-12-14):* with the owner's approval version `0.9.0` was set (`324d352`, CI green) and released as `v0.9.0`; it contains release 0.8.0, which was not released on its own. Before it, both services were exported as a backup outside the repository. Installed through the marketplace; the configuration check was valid and Home Assistant ran again 94 s after the restart. The hub loaded with no repair issue and no log entry of the integration, the panel loads `panel.js?v=0.9.0`, the overview reads both services, the open-deadlines entity, the calendar and the range on the expected-balance entities are as before, and the export of each service after the update equals the export before it (T-QAS-04 on REF).
- *T-CFG-17 (2026-12-14), in the browser at 375 × 812 and at 1280 × 800, light and dark, German:* the overview, the service page, the cards with their overflow menu (opening under its button), the contract form with its groups and summaries, the bill form, the Costs tab with its cards and chart (text readable, quarter labels) and the desktop form in three columns work as specified. Escape on a changed form asks and "keep editing" keeps the input; an unchanged form closes at once; Apply in the footer submits the item form into the draft (D-137); the draft bar shows "ready to save" with Discard and Save, and discarding through it restores the service. Nothing was stored. Three findings, fixed in `3e719e2` (D-156 to D-158): wide dialogs (contract form, bill form) stopped 32 px short of the screen's right edge on a phone, because `:host([wide]) dialog` outranked `dialog.full`; the questions filled the whole screen; the footer stacked Cancel above a long primary label. And on REF's theme the fixed-cost bars had the colour of the consumption-cost bars. They were released as `v0.9.1` (`5fb445a`, CI green) and installed on REF on 2026-12-14 with the owner's approval; Home Assistant was restarted by the owner. Afterwards the hub loaded with no repair issue and no log entry of the integration, the panel loads `panel.js?v=0.9.1`, the export of each service equals the export after 0.9.0, and in the browser at 375 × 812 the wide contract form fills the screen (375 px), its two footer buttons share one row, the question before a changed form is dropped is a small window over the form, discarding it leaves no draft, and the fixed-cost bars differ from the consumption-cost bars in light and dark.
- *Not checked by T-CFG-17:* the back gesture of a real phone (the emulation raises no `cancel` event of its own; Escape raises the same event), English texts, the offer view, the draft bar at the very end of a long page, and the width range between 600 and about 770 px (D-149). They are checked with the next installation.
- The postponed REF checks of 0.4.0 to 0.7.0 above stay open; they are listed with T-CFG-17 for the installation of 0.8.0 and 0.9.0 (chapter 15).

Release 0.10.0 is built (2026-12-19), during own operation [F-87 to F-102], by a backend and a panel session in parallel, in eleven commits on `main` (`63946ed` to `4194368`); the README followed in `f22ad37`:

- *Backend, three commits:* `1bc7942` the monthly cost (CAL-27, IFC-14) and the removal of the offer comparison (REM-01); `ea5bf79` the service flow with the tax step, rename and meter only, and the options in sections (CFG-02, REM-03, CFG-23); `370fbf8` the removal of the source references and the lead days per contract, with store 1.6 (REM-02, REM-04, STO-09). The last two were rebased onto the panel commits `888993b` and `cb5a2d2`.
- *Panel, eight commits:* `63946ed` the offer comparison, the source references and the lead days removed from the panel (REM-01, REM-02, REM-04); `888993b` the overview as one list with the monthly cost, one "Next" entry and a total (CFG-09); `cb5a2d2` the service page with the "Current" block, "Next", "History" and "Advanced", and direct saving (CFG-10, CFG-12, CFG-35, CFG-36, REM-05); `1cb6f50` the task forms (CFG-37); `a2f29ba` kWh prices in ct, "Erstlaufzeit" as one control and the contract form's "Mehr" (CFG-11, CFG-34); `02cccd0` "≈ erwartet" in the Costs tab, the sticky "Erfassen" menu and the bill comparison as a list on the phone (CFG-38, CFG-39); `2b94d8b` texts with "du", no unused keys, explanations behind info buttons (CFG-40, T-CFG-24); `4194368` a fix: a contract with both a minimum term and a first term end keeps both on save (CFG-11, D-203).
- *Evidence:* the place P and CI tests of 16.10 are in place, and `scripts/check.ps1` passes (Ruff, `mypy`, the private-data check, pytest, the panel tests, the bundle up to date).
  - Python: 742 pytest tests pass (781 at 0.9.x). New: `tests/test_monthly_cost.py` (9 tests, T-CAL-22, T-IFC-21), `tests/test_removed_keys.py` (4, T-STO-06), 13 service flow tests (T-CFG-23) and an options section test in `test_config_flow.py`. Removed with their features: `test_offer.py` (16), `test_offer_input.py` (11) and `test_offer_switch.py` (8) (REM-01), whose consumption-profile and "continued" pricing cases are rewritten against CAL-27 in `test_monthly_cost.py` [D-159]; the contract, period, notice, bonus, advance, tax-period, conversion and gross-entry tests of the service flow, 30 → 20 tests in `test_service_flow.py` (REM-03); the field-rule cases of `source_ref` and `lead_days` in `test_model.py`, `test_advances.py`, `test_bonuses.py` and `test_bill_data.py`, with `test_lead_days_default_override_and_hub_default` replaced by `test_lead_days_hub_option_else_default` (REM-02, REM-04); the reconfigure-flow part of `test_websocket.py::test_subscription_reports_every_change`; in `test_amount_limits.py`, `test_flow_rejects_large_amounts` (the flow has no amounts any more; the tax rate's range is tested in `test_service_flow.py`), and the offer part of the comparison test, now `test_bill_comparison_rejects_large_amounts`.
  - Panel: 203 tests pass (194 at 0.9.1). New test files `test/draft/service-controller.test.ts`, `test/features/service/task-builders.test.ts` (T-CFG-20) and `test/features/service/task-forms.test.ts` (T-CFG-20, CFG-39); `service-page.test.ts` rewritten (T-CFG-19, T-CFG-21); `grouped-form.test.ts` (CFG-11, T-CFG-22), `costs-view.test.ts` (CFG-38), `billing.test.ts` (CFG-39) and `texts.test.ts` (T-CFG-24) extended. The timeline, preview, draft and offer tests went with their features.
  - The bundle `panel.js` shrank from 236,565 to 228,152 bytes; the built bundle equals the committed one. `config_panel` went from 614 to 488 keys in each language: 94 added, 220 removed, with equal key sets; five formal German texts were rewritten with "du", `summary.billing_every` is lower case, and the German Costs column reads "Bezeichnung" [D-204].
  - CI (Validate) is green on `main` after each push, among them `1bc7942` (run 50478524749), `370fbf8` (run 50481048885) and, last of the build, `4194368` (run 50482135252).
- *Deviations, with their reasons:*
  - The "Mehr" summary of the contract form shows the end when set, the renewal and the billing; the special-cancellation preset is not in it, and its select's empty option reads "Standard der Kategorie", not "Standard (<category>)", because the form values do not carry the category's name (CFG-11).
  - The defaults of the guarantee type and of `renewal_notice` apply to new contracts, created through "Neuer Vertrag" or "Vertrag erfassen". The contract form edits stored contracts only and shows their stored values, because a prefill there would change unchanged saves (CFG-11, D-202).
  - "Leistung" is replaced only where it could read as power (CFG-40, D-204).
  - The copy of a price period and "Edit billing" went with the entry lists' ⋮ ("Bearbeiten", "Löschen") and the page's findings list, which the release specification did not name as removals (CFG-11, CFG-27, D-200).
  - Clarified, not changed: "Rechnung" opens for the latest billing period without a bill from IFC-15 `billing_periods`, else empty (CFG-37).
  - Test level: T-ARC-08 uses the create flow's tax step as the flow writer, and the hub reload that a new subentry triggers is recorded, not run, so the held recomputation finishes on the same runtime. The backend has no deviation from the specified behaviour.
- *Installation (2026-12-20):* with the owner's approval version `0.10.0` was set (`2963bb0`, CI green) and released as `v0.10.0`. Before it, both services were exported as a backup outside the repository (STO-09). Installed through the marketplace; the configuration check was valid and Home Assistant ran again 105 s after the restart. The hub loaded with no repair issue and no log entry of the integration, and the panel loads `panel.js?v=0.10.0`. The overview command reads both services with a contract, `monthly_cost` on the basis `previous_year`, not incomplete, a next deadline and no gaps. The open-deadlines entity is unchanged (4) and its records carry no `source_ref`. The export of each service after the update equals the backup with `source_ref` and `lead_days` removed and nothing else changed (STO-09, T-QAS-04 on REF).
- *T-CFG-25 (2026-12-20), in the browser at 1400 × 900 light and at 375 × 812 dark, German:* the overview list (one row per service with the monthly cost, the next deadline and the total), the service page ("Current" with price line, "Preis im Detail", how the contract runs, the four task buttons, "Next" with two open deadlines and their task buttons, the balance line, "History" and "Advanced" collapsed), the "Preisänderung" form (prefilled components, kind not preselected for unchanged amounts, D-161), and on the phone the sticky "Erfassen" button with its menu and the "Neuer Vertrag" form full screen with the predecessor's end and the start prefilled work as specified. Forms were opened and closed unchanged; nothing was stored. Findings: a negative "Grundkosten" in the price line (F-103); disclosures without a visible open/closed indicator; euro amounts with four decimal places in the price-change form and its "bisher" hints; kind and relative time of a deadline row running together; the balance line's info button wrapping onto its own line on the phone. Fixes follow in 0.10.1.
- *Release 0.10.1 (2026-12-20):* the five findings fixed (`eac6fa8`: "Grundkosten" and "Gutschriften" per F-103, a chevron and `aria-expanded` on every disclosure, euro amounts with two decimal places, "kind · relative time" in deadline rows, the balance line's info button kept on its first line; 212 panel tests), version `0.10.1` set (`dd13cfc`, CI green) and released. With the owner's approval, after an export of both services, installed on REF through the marketplace: configuration valid, Home Assistant running again after 92 s, hub loaded, no repair issue, no log entry, panel `?v=0.10.1`, open deadlines unchanged (4), and each export equal to the one before the update. In the browser at 1024 × 768 light and 375 × 812 dark the five fixes show as intended; the price-change form was opened and closed unchanged.
- *Rest of T-CFG-25 (2026-12-20, on `v0.10.1`):* **English** (the owner's profile language switched to English with the owner's approval and back to German afterwards): the overview, the service page, the "Record bill" form and the Costs tab show English texts throughout, with no German left and no truncated short kind names; amounts and dates follow the English locale. **Screen reader** (checked in the DOM): a polite status region announces "Gespeichert." after a save; after save, cancel and discard the focus returns to the control that opened the form; every disclosure carries `aria-expanded`; a modal form names itself by its heading. The initial focus of a form lands on its close button, which the specification does not fix. **Round trip:** the current electricity contract's tariff was saved with a test suffix and saved back; the exports of both services afterwards equal those before, and the open deadlines are unchanged (4). **600 to 770 px:** nothing overflows the viewport at 600, 680 and 770 px; the Costs table scrolls inside its card at 600 px. Findings: at 600 px the overview's "Next" cell cuts "Preisgarantie endet" mid-word without an ellipsis; at 770 px the unit select of the notice period in the contract form shows "Wocher"; and the Costs tab shows negative fixed costs for electricity (F-104). Fixes follow in 0.10.2. T-CFG-25 is otherwise passed.
- *Fixes for 0.10.2 (2026-12-20, not yet released):* `4272a2a` (credits apart from fixed costs in the costs command, the Costs tab and the CSV, F-104) and `638bd7f` (the overview's "Next" cell wraps date and kind onto two lines when narrow; the duration unit select keeps the width of its longest option and moves below the number when both do not fit); 744 pytest and 221 panel tests, CI green.
- *Release 0.10.2 (2026-12-20):* version `0.10.2` set (`771ab4f`, CI green) and released. With the owner's approval, after an export of both services, installed on REF through the marketplace: configuration valid, Home Assistant running again after 135 s, hub loaded, no repair issue, no log entry, panel `?v=0.10.2`, open deadlines unchanged (4), each export equal to the one before. In the browser: at 600 px the overview's next deadline wraps into date and kind, whole; at 1280 px the Costs tab shows the electricity fixed costs positive with "davon Gutschriften" lines under the service and the subtotal, fixed costs minus credits equal to the former net amount and the totals unchanged; at 770 px the notice-period unit of the contract form shows "Wochen" uncut. The form was closed unchanged. T-CFG-25 is passed.
- *Release 0.11.0 (2026-12-24):* `e08a660`: IFC-27 to IFC-29, STO-10. New test module `tests/test_task_interface.py` (24 tests, T-IFC-22 to T-IFC-24, T-STO-07); 767 pytest and 221 panel tests, the panel unchanged. With the code of `v0.10.2` in the test container, a 1.7 file loads, the new key survives a save, an export and a re-import, and the completion can be reopened and repeated (STO-10). Version `0.11.0` is set (`21efd65`). CI had failed since the scheduled run of 2026-12-21, on unchanged code: a new release of `habluetooth`, which the test requirements did not pin, lacks a function that `pytest-homeassistant` patches; it is now pinned to the version Core pins (`cd752ac`, QAS-03). *Installation:* released as `v0.11.0` and, with the owner's approval, installed on REF through the marketplace after an export of both services. REF runs Core 2026.12.3 by now; all 767 tests also pass against that version. Configuration valid, Home Assistant running again after 117 s, hub loaded, no repair issue, no log entry, panel `?v=0.11.0`, each export equal to the one before; the 4 open deadlines are unchanged apart from `decisions`, which match the table of IFC-27 for the kinds present (`price_guarantee_end`, `bill_check`) with German labels, and `unevaluated_services` is empty. Not tried on REF: completing and reopening a deadline as a user without administrator rights (T-IFC-24 covers it in place P); the first real case is part of T-QAS-02.
- *Points listed for the check (for reference):*
  - at 375 × 812: the sticky "Erfassen" button above the safe area and its menu opening upward; task forms full screen with the footer visible over the keyboard; the decimal keypad in amount fields; each task within two taps;
  - at desktop width: the three lines and the task buttons of the "Current" block, the "Preis im Detail" disclosure, and "History" expanding in place;
  - light and dark: the colours of the "now" and "later" rows, the warning icon of the balance line, the gradient behind the sticky button;
  - with a screen reader: the saved message and the effect lines announced (`aria-live`), the focus returning to the opener after save, cancel and delete;
  - the overview's total and monthly costs plausible against the Costs tab;
  - German and English: no truncated short kind names, "≈" visible in Costs;
  - a round trip: one harmless change saved and undone by a second save, leaving nothing changed.

  Of the points T-CFG-17 did not check, the back gesture of a real phone, the English texts and the width between 600 and about 770 px remain; the offer view and the draft bar no longer exist. The postponed REF checks of 0.4.0 to 0.7.0 that still apply stay open (chapter 15).

### 18.3 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-01 | The Energy dashboard never recalculates: corrected prices do not change booked costs, and gap or downtime consumption is priced with the next price | Documented (ENE-01); the integration's own statistics follow corrections; from 0.2 the consumption cost statistic can be chosen as the Energy dashboard's cost statistic, which follows corrections and covers the history (ENE-09) | Accepted |
| R-02 | Energy or recorder interfaces change between minor versions | Contract tests T-ENE-05 on every pin update, and a check of the `SynchronizeTask` use (D-30); minimum version = tested version | Ongoing |
| R-03 | `probatio` is new and may change | Use only what Core's integrations use | Ongoing |
| R-04 | `pytest-homeassistant` lags behind a release | Exact pins; fallback: install it from the Core tag archive | Ongoing |
| R-05 | Legal rules change, or other countries need other rules | Presets only fill defaults; `window` preset; everything editable | Ongoing |
| R-06 | Small differences to bills (365-day division, rounded gas factor, rounded gross prices) | Exact documented rules; from 0.2 `compute_costs` computes a bill period for comparison (CAL-11, IFC-10) | Accepted |
| R-07 | Entering a long history is laborious | Import with dry run, export round trip | Handled |
| R-08 | Insurance termination rules | § 40 VVG checked: `window` with one month as insurance default | Closed |
| R-09 | Removing the hub deletes the store and statistics | Documented; Home Assistant backups contain the file | Accepted |
| R-10 | Real data leaks into the public repository | SEC-03, SEC-05; local denylist [F-17] | Ongoing |
| R-11 | A later Core adds fixed costs or heat to the Energy dashboard and overlaps with ENE-02 or makes a heat price entity worthwhile | Check the Energy integration on every pin update (QAS-03); decide then whether to offer an entity for it | Ongoing |
| R-12 | The household's meter differs from the billing meter (REF: about 1.5 % for electricity, 18.1) | `compute_costs` accepts the billed consumption and scales the profile (CAL-11); the deviation is documented | Accepted |
| R-13 | A long hourly history makes the first write large (about 9,000 rows per year and service) | Chunked imports (ENE-08); the full rewrite only when the setup comparison fails, on a meter change, a change of the first contract start or a time zone change | Accepted |
| R-14 | A structural change in the household (new generator, heat pump, vehicle) makes every history-based projection wrong for up to a year (18.1) | Documented, with the method and basis reported in each result (CAL-13); the balance-neutral advance updates daily as actual consumption arrives (CAL-14); from 0.7.0 the consumption drift widens the balance range and is shown next to it (CAL-23, R-21) | Accepted |
| R-15 | A JavaScript toolchain enters a Python repository (Node, npm packages with their own updates and advisories) (0.4.0) | Exact pins and a lock file, build only in CI and by the developer, bundle committed and compared in CI (T-ARC-05), no test framework (D-64); from 0.8.0 `happy-dom` as one pinned development dependency for element tests, not bundled (ARC-15); no runtime dependency | Accepted |
| R-16 | Own form and table elements look and feel slightly different from Home Assistant's (0.4.0) | Theme variables only, simple layout, REF review in both themes (T-CFG-05); from 0.9.0 own controls in Home Assistant's style with its theme variables for colours, radii, font sizes, spacing and shadows (CFG-26) [F-86], checked on REF with T-CFG-17 | Accepted |
| R-17 | A year comparison of the cost overview is read as a trend although the household changed (R-14) (0.5.0) | Marks for incomplete and projected values; the consumption and the average price per unit are shown next to the costs, so a cost change can be told from a consumption change (CFG-14) | Accepted |
| R-18 | An offer comparison is read as advice, or misleads because prices after a guarantee are unknown, consumption changes (R-14) or the offer has conditions not modelled (one-off fees, deposits, online-only terms) (0.6.0) | All inputs visible next to the result; marks for assumed prices, days beyond a guarantee and the basis; the fixed note of CFG-17; the switch dates name the existing deadlines they come from | Closed: the offer comparison is removed in 0.10.0 (REM-01) |
| R-19 | Calendar texts reach users or the recorder history they did not reach before (0.6.0) | Same content as the open-deadlines entity, less amounts and `source_ref`; event texts not recorded (IFC-21); completed deadlines shown only with F-57 | Accepted |
| R-20 | The calendar facts assumed in the specification of 0.6.0 differ from Core 2026.12.2 (0.6.0) | The Core source was read before building (18.1): only `description` is left out of the recorder by Core, so the entity lists the other event attributes itself (IFC-21); no manifest dependency is needed (ARC-10); read access follows entity permissions (SEC-10). Contract tests in T-IFC-17 | Closed |
| R-21 | The warning comes too early, too late or not at all: the shares rest on one backtest of two services, the drift is noisy early in a period or in a season of low consumption, and a structural change can begin after the days already seen (R-14) (0.7.0) | Range trigger and release level (CAL-24, D-90); shares set and checked by T-CAL-21 before building; the drift and the projection shown next to the warning; completion with `keep` ends it for the period. T-CAL-21 on 2026-12-14 (18.1): the warning was right from the first month start for both services; with PAR-24 at 20 % the range contained the actual balance at the gas month starts from October to April, missed the summer month starts by at most a fifth of the threshold, and missed every month start for electricity in a year with a structural change | Open |
| R-22 | A recorded bill is taken for a payment record, or its balance for money owed now (0.7.0) | No paid status and no carry-over [F-31, F-64]; the panel's wording "recorded bill", the form's note that a recorded bill is no proof of payment, and the note of CFG-20 | Accepted |
| R-23 | Bills do not fit the billing periods (meter-reading dates, estimated readings, an interim bill, a final bill after a switch), and release 0.6.0 meets `advance_check` states and settled periods after a downgrade (0.7.0) | Billed dates, unmatched bills, the consumption and price effect (CAL-26). Checked on 2026-12-14 (18.1): the bills of the period 2025/26 match their billing periods and the advances counted; older bills include final bills and one bill ending within a contract year; the gas consumption unit, the shifted first due date of the new advance and reductions stated as separate lines were decided as F-65 to F-67. The downgrade behaviour was recorded while building (STO-08, T-STO-05): no action is needed. A real bill is entered with T-CFG-12 | Open |

## 19 Glossary

| Term | German | Meaning here |
|---|---|---|
| Service | Versorgung, Dienst | A supply or subscription served by successive contracts; one subentry |
| Contract | Vertrag | One agreement with one supplier |
| Base fee | Grundpreis | Fixed amount per day, month or year |
| Unit price | Arbeitspreis | Price per kWh or m³ |
| Metering charge | Entgelt für den Messstellenbetrieb | Fixed charge for the meter |
| Grid-fee reduction | Netzentgeltreduzierung (§ 14a EnWG) | Reduction for controllable devices |
| Feed-in remuneration | Einspeisevergütung | Payment per kWh fed into the grid |
| Price guarantee | Preisgarantie | `full`: everything fixed except value-added tax; `restricted`: taxes, levies and surcharges may change; `energy_only`: only the supplier's share fixed; `fixed_price`: statutory fixed-price contract (§ 41a Abs. 4 EnWG), supplier's share fixed, pass-through of other components allowed without a cancellation right |
| Minimum term | Mindestlaufzeit, Erstlaufzeit | Initial term |
| Notice period | Kündigungsfrist | Time before a term end by which a cancellation must arrive |
| Special cancellation | Sonderkündigung | Termination without notice after a unilateral change |
| Price notice | Preisänderungsmitteilung | Letter announcing a price or terms change |
| Calorific value, z-number | Brennwert, Zustandszahl | Gas conversion from m³ to kWh |
| Deadline | Frist | Last day to act, with key, kind and reminder date |
| Bonus | Bonus, Prämie | One-off credit promised with a contract, such as a new-customer bonus (DAT-14) |
| Meter | Zähler | Here: a long-term statistic with a sum that counts a service's consumption (DAT-13) |
| Advance payment | Abschlag, Abschlagszahlung | Planned instalment toward the costs of a billing period (DAT-15) |
| Paid in arrears | Nachträglich abgebucht | An advance payment whose instalment pays for the interval before its due date; attributed to the start of that interval (DAT-15) |
| Billing period | Abrechnungszeitraum | Period settled by one bill (DAT-16) |
| Expected balance | Erwarteter Saldo | Advances minus the costs of a billing period, projected to its end; positive is a refund (CAL-12) |
| Panel | Panel "Verträge" | The sidebar page "Contracts" for viewing and editing the contract data (CFG-08) |
| Draft | Entwurf | The unsaved edits of one service in the panel, validated as a whole and saved at once; until 0.10.0, replaced by direct saving (CFG-12) |
| Revision | Revision | A hash of a service's stored data; a save with an outdated one is rejected as stale (IFC-15, IFC-17) |
| Follow-up contract | Folgevertrag | The contract after the selected one, starting the day after its end (CFG-11); from 0.10.0 entered with the task "New contract" (CFG-37) |
| Cost overview | Kostenübersicht | The household's costs of a calendar year per service, group and month, with the previous year and, for the current year, a projection (CAL-15 to CAL-18, CFG-14) |
| Offer | Angebot | A contract offered by another supplier, typed in to be compared with the current contract; not stored (DAT-17); the comparison is removed in 0.10.0 (REM-01) |
| Break-even | Gewinnschwelle | The first month from which the cumulative saving of an offer stays at or above zero (CAL-21); removed in 0.10.0 (REM-01) |
| Deadline calendar | Fristenkalender | The read-only calendar entity with the deadlines as all-day events (IFC-21) |
| Balance range | Spanne des erwarteten Saldos | The low and high value around the expected balance, from the uncertainty of the projected consumption (CAL-22) |
| Consumption drift | Verbrauch gegenüber dem Vorjahr | The period's consumption so far against the same days of the previous year, in percent (CAL-23) |
| Advance check | Abschlagsprüfung | The deadline raised when the whole balance range lies beyond the threshold: a back-payment (shortfall) or a refund (surplus) is expected (CAL-24, DLN-11) |
| Recorded bill | Erfasste Rechnung | The key figures of a bill that settles one billing period; not a payment record (DAT-18) |
| Consumption effect, price effect | Verbrauchseffekt, Preiseffekt | The parts of a bill's deviation from the integration's costs caused by the billed consumption and by everything else (CAL-26) |
| Write path | Schreibpfad | The one function through which every change of the store content goes, under the runtime's write lock (ARC-12) |
| Layer | Schicht | A folder of the integration package whose modules import only from their own and lower layers (ARC-11) |
| Dialog shell | Dialograhmen | The one frame of every dialog of the panel: header, scrolling body, fixed footer, full screen below PAR-27 (CFG-25) |
| Draft bar | Entwurfsleiste | The bar at the bottom of the service page with the draft's state, Discard and Save, shown while the draft is dirty (CFG-31); removed in 0.10.0 |
| Overflow menu | Aktionsmenü | The menu (⋮) of a list entry or the contract head with its actions (CFG-26, CFG-30) |
| Monthly cost | Kosten pro Monat | The projected cost of a service for the 365 days from today at the prices known today, divided by 12; for feed-in the income (CAL-27) |
| "Current" block | Block "Aktuell" | The card at the top of the service page with the contract in force today, its price, how it runs and its open deadlines (CFG-35) |
| History | Verlauf | The collapsed list of the contracts that ended before today, each expanding in place (CFG-36) |
| Task form | Aufgabenformular | A form for one of the household's tasks (price change, bill, change of advance, new contract) that writes every record it needs in one save (CFG-37) |

## 20 References

- Home Assistant Core, tag `2026.12.2`: files named in 18.1.
- Home Assistant frontend, version `20261125.5` (18.1).
- Lit: https://lit.dev/ (ARC-08).
- Statutes: https://www.gesetze-im-internet.de/ (EnWG, TKG, BGB, EGBGB, UStG, VVG).
- Review of version 0.1: `docs/reviews/specification-0.1-review.md`.
- Independent code review of release 0.7.0, with the findings B-01 to B-30 and U-01 to U-39 that release 0.8.0 addressed: `docs/reviews/code-review-0.7.0-backend.md`, `docs/reviews/code-review-0.7.0-frontend.md` (its section "Layout and usability", with U-23, U-24 and U-39, is the input of release 0.9.0).
- Usability review of release 0.9.1 with the strategy and the owner decisions F-87 to F-102 of release 0.10.0: `docs/reviews/usability-review-0.9.1.md`; the independent design review it took up: `docs/reviews/ux-design-review-0.10.0.md`.
- mypy: https://mypy-lang.org/; happy-dom: https://github.com/capricorn86/happy-dom (ARC-15).
- Tariffy wiki (ideas only): https://github.com/weskona/tariffy/wiki

## 21 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-12 | First version; owner decisions F-10 to F-16 |
| 0.2 | 2026-12-13 | Consolidated after the independent review: blocking and major findings fixed (denylist local only, create flow with master data only, inactive periods after a contract end, events after startup, Energy dashboard gap behaviour, `complete_deadline` table, deadline truth table, `reopen_deadline`, `first_term_end`, § 41a EnWG, test coverage); cuts C-1 to C-22 except as listed in the review's disposition; Part B moved to the roadmap; owner decisions F-17 to F-22 |
| 0.3 | 2026-12-13 | Implementation decisions of release 0.1: developer decisions D-26 to D-30; owner decisions F-23 to F-25 (DLN-04, DLN-05, IFC-02); clarifications in ARC-05, DAT-04 to DAT-12, CAL-06, DLN-05, DLN-06, IFC-01 to IFC-08, ENE-04, ENE-05, CFG-03 to CFG-05, STO-01 (store content, key `contract_numbers`) and T-ENE-05; status and open work updated |
| 0.4 | 2026-12-13 | Release 0.2 merged from its own specification (document versions 0.1 and 0.2 of 2026-12-13, now removed): DAT-13, DAT-14, CAL-08 to CAL-11, DLN-07, DLN-08, IFC-09 to IFC-11, ENE-07 to ENE-10, CFG-06, STO-05, SEC-06, PAR-11, PAR-12, tests of 16.2 (T-CFG-02 added for CFG-06); owner decisions F-26 to F-30; developer decisions D-31 to D-34 and, from the build of 0.2, D-35 to D-43; clarifications from the build in ARC-03 (executor for meter history), DAT-11 (`set_received`), DAT-13, DAT-14 (`label` required), CAL-08, CAL-10, CAL-11 and IFC-10 (error codes `consumption_without_meter`, `scale_not_possible`, `calculation_failed`; response details), DLN-07, DLN-08, ENE-07, ENE-08, ENE-10, IFC-08, CFG-06 ("no meter"), STO-05 (0.1 downgrade) and PAR-07 (bonuses); 0.2 additions to DAT-01 to DAT-03, DAT-12, ARC-05, ARC-06, DLN-01 to DLN-05, IFC-03 to IFC-07, ENE-01, CFG-01, CFG-03, STO-01, STO-04, QAS-05, R-01 and R-06; risks R-11 to R-13; chapters 1, 13, 15, 16 and 18 updated; release 0.2 built |
| 0.5 | 2026-12-13 | Release 0.3 merged from its own specification (document versions 0.1 and 0.2 of 2026-12-13, now removed): DAT-15, DAT-16, CAL-12 to CAL-14, DLN-09, IFC-12, IFC-13, CFG-07, STO-06, SEC-07, PAR-13, PAR-14, tests of 16.3 (T-CFG-03 added for CFG-07); owner decisions F-31 to F-35; developer decisions D-44, D-45 and, from the build of 0.3, D-46 to D-51; clarifications from the build in DAT-15 (error codes, advances after the end inactive), DAT-16 (month ends, `billing_first_end` after the end, period length), CAL-12 (`costs_so_far`, feed-in fixed components), CAL-13 (counterparts beyond a year, 29 February, all-or-nothing `unavailable`, assumed price, weakest source), CAL-14 (current interval, windows, balance-neutral formula), DLN-09 (periods started by today, title, rejected `end`), IFC-12, IFC-13 (error codes `date_in_future`, `no_billing_period`, `calculation_failed`; response details), CFG-07, STO-06 (0.2 downgrade), SEC-07 (period end in events) and PAR-07 (advances); 0.3 additions to ARC-03, ARC-05, DAT-01, DAT-06, DAT-12, DLN-01, DLN-03, DLN-05, IFC-01, IFC-03, IFC-04, IFC-06, IFC-09, CFG-01, CFG-03, STO-01, QAS-05; Part A renamed to releases 0.1 to 0.3; risk R-14; chapters 1, 13 (release 0.4 management panel as outlook), 15, 16 (16.3 Release 0.3, later tests now 16.4), 18 and 19 updated; release 0.3 built |
| 0.6 | 2026-12-14 | Owner decision F-36 of 2026-12-13 (advance payments collected in arrears, release 0.3.1): DAT-15 (`in_arrears`, attributed day, contract end by attributed day, activity), CAL-12 (assignment by the attributed day), CAL-14 (instalments still due of the period), IFC-06 (additive key), IFC-13 (`covers`), CFG-07 ("Paid in arrears"), STO-01 and new STO-07 (store 1.4); tests T-DAT-04, T-CAL-10, T-CAL-12, T-IFC-11, T-STO-04 and T-CFG-03 amended; chapters 15, 17.1, 18.2 and 19 updated; release 0.3.1 built |
| 0.7 | 2026-12-14 | Release names with three parts from 0.4.0 on (F-43, chapter 0) |
| 0.8 | 2026-12-14 | Release 0.4.0 merged from its own specification (document versions 0.1 to 0.3 of 2026-12-14, now removed): ARC-07 to ARC-09, IFC-14 to IFC-18 with the common rules of the websocket commands, CFG-08 to CFG-13, SEC-08, PAR-15, tests of 16.4; owner decisions F-37 to F-42; developer decisions D-52 to D-54 and, from the build of 0.4.0, D-55 to D-64; clarifications from the build in ARC-07 (setup order, existing panel, static path flag), ARC-08 (esbuild, licence file, element names, `npm test`), ARC-09 (one code path with the import), IFC-14 (field list, sorting, `readable`, `gaps`, `issues`, `fixed_per_year`), IFC-15 (field list, `gross`, deadline states, sorting), IFC-16 (draft rules, finding paths and messages, failed gross entry, malformed fields), IFC-17 (result shape, unchanged draft), IFC-18 (no fields, removed service, reload), CFG-08 to CFG-12 (narrow layout, badges, hidden contract fields, follow-up fields, copy, delete, validation while a form is open, leave guard) and SEC-08 (no other requests, no session storage); 0.4.0 additions to ARC-04 (dependencies), IFC-05 (commands outside interface version 1), CFG-03 (menus kept), QAS-01 (frontend job, stand-in package) and QAS-05; T-CFG-05 checks the leave guard through the sidebar, T-ARC-05 covers ARC-04; risks R-15 and R-16; Part A renamed to releases 0.1 to 0.4.0; chapters 1, 13 (no further release planned), 15 (0.4.0, its installation, 1.0.0), 16 (16.4 Release 0.4.0, later tests now 16.5), 18 and 19 updated; release 0.4.0 built |
| 0.9 | 2026-12-14 | Owner decision F-50: candidates from the comparison with similar projects; the deadlines calendar is no longer excluded (1.3) |
| 0.10 | 2026-12-14 | Release 0.5.0 merged from its own specification (document versions 0.1 and 0.2 of 2026-12-14, now removed): CAL-15 to CAL-18, IFC-19, CFG-14 to CFG-16, SEC-09, PAR-16, tests of 16.5; owner decisions F-44 to F-49 (placed before F-50); developer decisions D-65, D-66 and, from the build of 0.5.0, D-67 to D-74; clarifications from the build in CAL-11 (days without contract, IFC-10 unchanged), CAL-15 (services without a contract in the year, groups and their order, totals after bonuses for costs and income, average price over complete actual months), CAL-16 (each month projected, coverage of actual days, completeness of a projected part), CAL-17 (formula of `delta_percent`, month comparisons by `expected_total`, year to date with 29 February), CAL-18 (`net`), IFC-19 (errors `invalid_format` and `year_out_of_range`, `first_year`, `errors`, field list, meter reading window, cache and its drops), CFG-14 (tabs, totals selector, subtotal and household rows, marks, two-line current-year cells, month view, notice of left-out services), CFG-15 (chart details, CSV columns and format) and CFG-16 (`_one` keys); 0.5.0 additions to chapter 0, ARC-03, ARC-08, ARC-09, IFC-05 and QAS-05; T-IFC-15 covers PAR-16; risk R-17; Part A renamed to releases 0.1 to 0.5.0; chapters 1, 13 (F-50 candidates as the outlook), 15, 16 (16.5 Release 0.5.0, later tests now 16.6), 18 and 19 updated; release 0.5.0 built |
| 0.11 | 2026-12-14 | Release 0.6.0 merged from its own specification (document versions 0.1 and 0.2 of 2026-12-14, now removed): DAT-17, CAL-19 to CAL-21, DLN-10, ARC-10, IFC-20 to IFC-23, CFG-17 to CFG-19, SEC-10, PAR-17 to PAR-19, tests of 16.6; owner decisions F-51 to F-57; developer decisions D-75 to D-81 and, from the build of 0.6.0, D-82 to D-85; clarifications from the build in DAT-17 (`supplier` required, amounts as numbers or strings, default start not limited, finding paths, codes `offer_start_out_of_range`, `offer_months_out_of_range`, `offer_too_many_bonuses`, failed gross entry, malformed fields), CAL-19 (typed consumption without a profile, `basis_days` of a typed basis, typed consumption ignored without unit prices), CAL-20 (causes of days without price, counts over the horizon), CAL-21 (`consumption_costs` null when not compared, `term_total`, month records, bonuses after the horizon, no contract today), DLN-10 (`earliest_start` from the next possible end, the reachable end of an `indefinite` contract, open special cancellation and its end, gap and overlap 0, no `offer_first_cancel_by` for renewal `none`), ARC-10 (unavailable after unload, no manifest dependency), IFC-20 (`consumption` input, error placeholders, `term_total`, month records, `contract` components with `net`, `gross` and `includes_tax`, meter reading window), IFC-21 (icon, unrecorded attributes listed by the entity), IFC-22 (summary suffix " – done", description labels), CFG-17 (header action, form defaults, sending only a new input without own problems, outdated results, table row after bonuses, "cheaper"/"dearer", marks, chart only with a current contract), CFG-18 (end asked also with renewal `none`), CFG-19 (`entity.calendar` and `common`) and SEC-10 (`calendar_events`); CFG-11 states the known last day of the follow-up shortcut; CFG-15 gets the 0.5.0 fix of the hidden value table, found while building 0.6.0; 0.6.0 additions to chapter 0, ARC-01, ARC-03, ARC-08, ARC-09, IFC-01, IFC-05 and QAS-05; Core facts of the calendar in 18.1 (R-20 closed); risks R-18 to R-20; Part A renamed to releases 0.1 to 0.6.0; chapters 1, 13 (remaining F-50 candidates as the outlook), 15, 16 (16.6 Release 0.6.0, later tests now 16.7), 18 and 19 updated; release 0.6.0 built |
| 0.12 | 2026-12-14 | Release 0.7.0 merged from its own specification (document versions 0.1 to 0.4 of 2026-12-14, now removed): DAT-18, CAL-22 to CAL-26, DLN-11, IFC-25, IFC-26, CFG-20 to CFG-24, STO-08, SEC-11, PAR-20 to PAR-25, tests of 16.7; amendments of DAT-11 (`raised`, `balance_direction`), DAT-12, DLN-01, DLN-02, DLN-03, DLN-05, DLN-06, DLN-09 (settled periods), IFC-02, IFC-04, IFC-06 (`bills`), IFC-12, IFC-13, IFC-14, IFC-15 (`billing_periods`), IFC-16 and PAR-07 in place; owner decisions F-58 to F-67; developer decisions D-86 to D-97 and, from the build of 0.7.0, D-98 to D-101; CAL-22 and CAL-24 corrected by D-98 (no range and no warning for a category with unit prices without a meter); clarifications from the build in DAT-18 (amounts as strings, codes `negative`, `not_positive`, `range_too_long`, `duplicate_id`, `import_limit`, `bill_period_not_closed` on writes only, unknown keys kept), CAL-25 (metered kWh of a bill in kWh, `scale`, credits of all contracts of the service), CAL-26 (consumption compared in the service unit), DLN-11 (failed computation, ended periods, reopen, option off), IFC-15 (ties, running period not listed), IFC-25 (amounts as numbers or strings, no duplicate check, malformed fields, extra response fields `consumption_kwh`, `consumption_in_unit`, `bill_id`; null `period.start`, `range`, `own` and `days_without_meter`), CFG-20 (balance from IFC-14, texts without range, threshold or drift, direction in the deadlines section), CFG-21 (list also for a contract with bills but no billing data, "Record bill" at the section head, direction required once an amount is typed, unchanged amounts keep their stored text, comparison only for a saved contract, dimmed earlier result), CFG-22 (entry added to the draft before its form opens), CFG-23 (whole numbers), CFG-24 (flow errors, `warning` states, `selector.balance_direction`), STO-08 (downgrade behaviour of 0.6.0 recorded, R-23) and SEC-11 (diagnostics fields); 0.7.0 additions to chapter 0, ARC-03, ARC-05, ARC-08, ARC-09, IFC-01, IFC-05, CFG-01, CFG-10, CFG-11, STO-01, PAR-08, PAR-10, PAR-12, PAR-15, QAS-05 and R-14; IFC-24 recorded as never assigned (chapter 14); code and REF facts of 0.7.0 in 18.1; risks R-21 to R-23; Part A renamed to releases 0.1 to 0.7.0; chapters 1, 13 (all F-50 candidates built; outlook own operation and 1.0.0), 15, 16 (16.7 Release 0.7.0, later tests now 16.8), 18 and 19 updated; release 0.7.0 built |
| 0.13 | 2026-12-14 | Release 0.8.0 merged from its own specification (document version 0.1 of 2026-12-14, now removed): ARC-11 to ARC-15 with the layout as built, PAR-26, tests of 16.8 (the PAR-26 test numbered T-DAT-07); amendments of ARC-02 (each service evaluated on its own, `service_not_evaluated`, statistics per service, write-back of changed states only), ARC-03 (fixed-cost series in the executor, balance hours cached per day, copies for executor jobs), ARC-08 (one element per file, `happy-dom`, `confirmDialog` and style sheets in `ui/`), ARC-09 (one write path for flows and actions too), SEC-07 (masked period end `<contract_key>.<kind>_p<n>` in diagnostics and logs) and PAR-07 (tax and conversion periods, components, 1 MiB) in place; D-09 confirmed in IFC-04; owner decisions F-68 to F-76 and F-77 (a failed live comparison is sent again); developer decisions D-102 to D-136 from the build of 0.8.0, the panel's D-120 to D-132 renumbered to D-124 to D-136 (also in the code comments and tests that cite them), D-127 superseded by F-77; the corrections of the review placed where their behaviour is specified: DAT-12, CFG-04 and IFC-16 (PAR-26, arithmetic errors of the gross entry as `invalid_value`), IFC-03 and the common rules of the websocket commands (PAR-26, one query with one meter rule and one error mapping), IFC-06 and IFC-16 (new limits, finding paths, `import_limit` at `data`, whole-service writes only), IFC-07 (`service_not_evaluated_<service_id>`), IFC-10 (`meter_unreadable`, consumption bound), IFC-14 (`readable` for a skipped service), IFC-19 (any calculation error of one service listed in `errors`), CFG-08 (error texts by code in `config_panel.error`, malformed route, same-origin links), CFG-09, CFG-10 (reset on a change of service), CFG-11 (shared form rules: digits-only integers, accessibility attributes, rounding of the gross/net switch), CFG-12 (latest load and preview, subscription retry, draft controller), CFG-13, CFG-14, CFG-15 (CSV guard, download disabled after a failed load), CFG-03 (collection editor; a tax or conversion period deleted meanwhile aborts its edit with `item_gone`, D-119), CFG-17 and CFG-21 (resend after a failed comparison, F-77; one component editor); 0.8.0 additions to chapter 0, QAS-01 (`mypy`, element tests), QAS-05 and R-15; the architecture diagram shows the write path, and a second diagram the layers; Part A renamed to releases 0.1 to 0.8.0; chapters 1, 13 (release 0.9.0, look and feel, planned next, with its input), 15, 16 (16.8 Release 0.8.0, later tests now 16.9), 18, 19 and 20 updated; release 0.8.0 built |
| 0.14 | 2026-12-14 | Release 0.9.0 merged from its own specification (document version 0.1 of 2026-12-14, now removed): CFG-25 to CFG-33 as built, PAR-27 and PAR-28 (the constants of `ui/viewport.ts` and `--hc-touch-min`), tests of 16.9 (T-CFG-13 to T-CFG-17, T-QAS-05; CFG-26 added to T-CFG-14, and CFG-08 with the unchanged context to T-CFG-16, as built); CFG-08 amended (cards instead of horizontal scrolling below PAR-27, the layout switch by controller and class, the minimum widths of the costs table and the timeline above PAR-27, the narrow context instead of `hass`); short "(0.9.0)" notes in CFG-10 (sections as cards with a menu, the contract head's menu, Save in the draft bar), CFG-11 (forms in their own shell, grouped, help on demand, asking before input is dropped), CFG-12 (draft bar, leave guard, findings opening groups), CFG-13 (37 new keys), CFG-14 (cost cards, "!" disclosures, the table's minimum width), CFG-15 (measured width), CFG-16, CFG-17 (the offer view's shape, its table staying a table), CFG-20 (one balance format) and CFG-21 (the bill form's shape, its comparison table staying a table); ARC-08 (elements `-menu` and `-date-dialog`, the shell and the controls in Home Assistant's style) and ARC-13 (new modules, the layout as built); owner decisions F-78 to F-86; developer decisions D-137 to D-155 from the build of 0.9.0; D-128 and D-132 marked done; 0.9.0 additions to chapter 0, QAS-05 and R-16; Part A renamed to releases 0.1 to 0.9.0; chapters 1, 13 (no further release planned; the points left open by the build), 15 (0.9.0 and the installation of 0.8.0 and 0.9.0 with T-CFG-17 and the postponed browser checks), 16 (16.9 Release 0.9.0, later tests now 16.10), 18 (0.9.0 built, T-CFG-17 open with its points to check; the README statement of F-71 for 0.8.0), 19 and 20 updated; release 0.9.0 built |
| 0.15 | 2026-12-19 | Release 0.10.0 merged from its own specification (document version 0.1 of 2026-12-19, now removed): REM-01 to REM-05 (chapter 14), CAL-27, CFG-34 to CFG-40, STO-09, PAR-29, tests of 16.10 (T-STO-06, T-CAL-22, T-IFC-21, T-CFG-18 to T-CFG-25, T-QAS-06; as built, CFG-39 added to T-CFG-20, CFG-11 and CFG-38 to T-CFG-22, CFG-23 to T-CFG-23, and REM IDs to the tests that cover them); CFG-09, CFG-10 and CFG-12 replaced, each with a one-line summary of what it replaced; amendments of CFG-02, CFG-03, CFG-04, CFG-05, CFG-06, CFG-07, CFG-08, CFG-11 (contract form, "Mehr", "Erstlaufzeit", follow-up and copy ended), CFG-13, CFG-14, CFG-19 (calendar texts kept), CFG-20, CFG-21, CFG-22, CFG-23, CFG-25, CFG-27 to CFG-30, CFG-32, CFG-33, IFC-01, IFC-03, IFC-05, IFC-06 (removed keys dropped on import, D-165), IFC-14 (`monthly_cost`), IFC-15 (unchanged, D-163), the common rules of the websocket commands, DLN-02, DLN-05 (hub option only), DLN-07, DLN-09, DLN-11, CAL-19 and CAL-20 (kept for CAL-27), GRD-02, ARC-03, ARC-08, ARC-09, ARC-11 and ARC-13 (layouts as built with 0.10.0), DAT-08, DAT-15, STO-01, SEC-08, SEC-11, PAR-10, PAR-15, PAR-26, PAR-27 and QAS-05; removed and kept as stubs: DAT-17, CAL-21, DLN-10, IFC-20, CFG-17, CFG-18, CFG-31, SEC-02, PAR-08, PAR-17 to PAR-19, the offer part of SEC-10 and CFG-29, the flow parts of CFG-03, CFG-06 and CFG-07, the timeline parts of CFG-30 and CFG-33, and the tests T-DAT-05, T-CAL-16, T-CAL-17, T-DLN-08, T-IFC-16, T-CFG-08 and T-CFG-09; `source_ref` and `lead_days` removed from DAT-04 to DAT-18 and from the requirements that described them; owner decisions F-87 to F-102; developer decisions D-159 to D-172 and, from the build of 0.10.0, D-173 to D-183 (backend) and D-190 to D-209 (panel), D-184 to D-189 never assigned; F-39, F-41, F-51 and F-83 marked superseded, D-118, D-119, D-145 and the timeline part of D-149 void; the removal-stub rule and REM in chapter 0; chapter 14 lists the identifiers removed in 0.10.0; T-IFC-20, which the release specification listed among the removed tests, kept as the test of IFC-25; R-18 closed; 0.10.0 additions to chapter 0 and QAS-05; Part A renamed to releases 0.1 to 0.10.0; chapters 1, 13, 15 (0.10.0 and its installation), 16 (16.10 Release 0.10.0, later tests now 16.11), 18 (0.10.0 built, its deviations, T-CFG-25 open with its points to check), 19 and 20 updated; release 0.10.0 built |
| 0.16 | 2026-12-24 | Release 0.11.0: IFC-27 to IFC-29, STO-10, PAR-30, tests of 16.11; amendments of DAT-11, DLN-02, IFC-01, IFC-03, IFC-04, IFC-08 and QAS-05; F-105, which amends F-19, F-71 and D-09; developer decisions D-210 to D-213 |
