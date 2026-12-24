# Roadmap

`docs/specification.md` (version 0.15) is authoritative. This file only tracks
where the project stands and what comes next; it repeats no requirements.

## Phases

Releases are named with three parts, equal to version and tag (0.4.0; owner's decision F-43 on 2026-12-14); earlier phases keep their two-part names, which mean patch 0.

| Phase | Scope | Status |
|---|---|---|
| Specification | Version 0.1 (2026-12-12), independent review, version 0.2 (2026-12-13), version 0.3 with the implementation decisions of 0.1 (2026-12-13), version 0.4 with release 0.2 merged in (2026-12-13), version 0.5 with release 0.3 merged in (2026-12-13), version 0.6 with F-36 (2026-12-14), 0.7 with three-part release names (F-43), 0.8 with release 0.4.0 merged in, 0.9 with the feature candidates (F-50), 0.10 with release 0.5.0 merged in, 0.11 with release 0.6.0 merged in, 0.12 with release 0.7.0 merged in, 0.13 with release 0.8.0 merged in, 0.14 with release 0.9.0 merged in (all 2026-12-14) | Done |
| 0 Repository setup | Tooling, CI, private-data checks, integration skeleton with the hub flow and an empty store | Done on 2026-12-13 |
| 0.1 Contracts, prices and deadlines | Specification Part A; all tests of chapter 16.1 in places P and CI | Built on 2026-12-13 |
| First installation on REF | Only with the owner's approval (QAS-05); the owner enters or imports the real data | Installed and real data imported on 2026-12-13; all REF test parts passed; T-QAS-02 in own operation **next** |
| Own operation | At least two months, including a month change and a real deadline event (T-QAS-02) | Planned |
| 0.2 Costs from meters | See below; implementation specification first | Specified on 2026-12-13 (specification 0.4, owner decisions F-26 to F-30); built on 2026-12-13, parallel to own operation; installed on REF on 2026-12-13, meters bound, all REF test parts of 0.2 passed; own operation continues (T-QAS-02) |
| 0.3 Advance payments and forecast | See below, optional; implementation specification first | Specified on 2026-12-13 (specification 0.5, owner decisions F-31 to F-35); built on 2026-12-13, parallel to own operation (585 tests, CI green); installed on REF on 2026-12-13; 0.3.1 (F-36, advance payments in arrears) installed on 2026-12-14, advance payments of the energy contracts entered, all REF test parts of 0.3 passed; own operation continues (T-QAS-02 **next**); 0.4 management panel next to specify |
| 0.4.0 Management panel | A sidebar panel to view and edit services and contracts (overview, contract-chain timeline, forms, deadline preview), using the existing validation; owner's decision on 2026-12-13 after 0.3 | Specified on 2026-12-14 (specification 0.8, owner decisions F-37 to F-42); built on 2026-12-14, parallel to own operation (620 pytest and 56 frontend tests, CI green); installed on REF on 2026-12-14; panel checked on REF except the leave guard through the sidebar and the network log (T-CFG-05 part, T-SEC-06 REF part), postponed until the owner is at the computer |
| 0.5.0 Household cost overview | Costs of all contracts per calendar year in the panel, previous-year comparison, current-year projection (owner's decision F-44 on 2026-12-14) | Specified on 2026-12-14 (specification 0.10, owner decisions F-44 to F-49); built on 2026-12-14, parallel to own operation (CI green); released and installed on REF on 2026-12-14, the command checked there; the browser check T-CFG-07 is postponed until the owner is at the computer |
| 0.6.0 Offer comparison and deadline calendar | Price an offer typed in by the user against the last 365 days of consumption, with break-even and the last day to cancel, take it as follow-up contract draft; one read-only calendar entity with open and completed deadlines (owner's decision F-51 on 2026-12-14) | Specified on 2026-12-14 (specification 0.11, owner decisions F-51 to F-57); built on 2026-12-14, parallel to own operation (CI green); released and installed on REF on 2026-12-14, the command and the calendar checked there through the API; the browser checks are postponed until the owner is at the computer |
| 0.7.0 Billing: advance check and recorded bills | A deadline `advance_check` when the whole range of the expected balance passes a threshold, with the range on the expected-balance entity; bills' key figures recorded per contract in the panel with their deviation from the integration's own figures, and "take new advance" into the draft (owner decisions F-58 to F-67 on 2026-12-14) | Specified on 2026-12-14 (specification 0.12); REF checks done on 2026-12-14 (range shares raised); built on 2026-12-14, parallel to own operation (CI green); released and installed on REF on 2026-12-14 (store 1.5, range on the expected-balance entities checked through the API); recording a real bill and the browser checks are postponed until the owner is at the computer |
| 0.8.0 Restructuring | Unify, structure and simplify the code that grew release by release, with the defects the independent code review found; behaviour, store format and interfaces unchanged except those fixes; code comments as an experienced developer would write them (owner's request on 2026-12-14) | Independent code review done on 2026-12-14 ([backend](reviews/code-review-0.7.0-backend.md), [frontend](reviews/code-review-0.7.0-frontend.md)); specified on 2026-12-14 (owner decisions F-68 to F-77); built on 2026-12-14 in two parallel sessions, parallel to own operation (781 pytest and 151 panel tests, mypy clean, CI green) and merged into specification 0.13; released and installed on REF on 2026-12-14 as part of v0.9.0 |
| 0.9.0 Look and feel | Simpler dialogs and views that work on a phone: one dialog shell with sticky actions and a full-screen mode on narrow screens, grouped forms with progressive disclosure, cards instead of wide tables, readable charts, touch sizes (owner's request on 2026-12-14; input in the frontend review's layout section) | Specified on 2026-12-14 (owner decisions F-78 to F-86); built on 2026-12-14, parallel to own operation (193 panel tests, backend unchanged, CI green) and merged into specification 0.14; released as v0.9.0 (with 0.8.0) and installed on REF on 2026-12-14, exports before and after equal; browser check T-CFG-17 done at phone and desktop width, three layout findings and a chart colour fixed in v0.9.1 (D-156 to D-158), installed and checked on REF on 2026-12-14 |
| 0.10.0 Usability | Remove, hide and reorder what the owner does not need: only open deadlines, no internal keys or source references, fewer features, one editor, an overview that answers cost, next action and problems at a glance (strategy in `docs/reviews/usability-review-0.9.1.md`) | Strategy agreed on 2026-12-19 (owner decisions F-87 to F-102 after an independent design review); specified on 2026-12-19; built on 2026-12-19 by a backend and a panel session in parallel (742 pytest, 203 panel tests, CI green) and merged into specification 0.15; released as v0.10.0 and installed on REF on 2026-12-20, exports equal apart from the removed keys; browser check T-CFG-25 found five defects (one owner decision, F-103), fixed and installed as v0.10.1 the same day; the rest of T-CFG-25 (English, screen reader, saved round trip, 600–770 px) passed with three findings (one owner decision, F-104), fixed and installed as v0.10.2 the same day; T-CFG-25 passed |
| 0.11.0 Interface for a task system | Decisions per open deadline, services without evaluated deadlines, reopening for every user within seven days | Requested on 2026-12-24 from the owner's work on the task system (F-105); built, released as v0.11.0 and installed on REF on 2026-12-24, exports equal, the open deadlines unchanged apart from the new `decisions` |
| 1.0.0 | One year of own operation without manual correction (T-QAS-03) | Later |

## Phase 0 result (2026-12-13)

All five CI jobs (hassfest, HACS, tests, private-data, tag) pass on
`a655774`. Built: the private-data and tag checks with tests, the local
check script, the pre-commit hook, the validation workflow with pinned
actions, `hacs.json`, and the integration skeleton (manifest `0.0.0` then, brand
assets, hub flow, empty store, English and German translations) with tests
for the flow, the store and T-ARC-01. Beyond the phase: removing the hub
deletes the store (STO-04).

Carried into 0.1: the hub options with the default lead days (CFG-01) and
the STO-02 tests for a newer minor and a higher major store version.

## Release 0.1 result (2026-12-13)

Built to specification 0.3: all place P and CI tests of chapter 16.1 are in
place and CI is green. Decisions taken during the build are D-26 to D-30
and the clarifications listed in the specification's change history.

Manifest and `pyproject.toml` carry version `0.1.0` since 2026-12-13. The
release `v0.1.0` was published on 2026-12-13 with the owner's approval of
the installation.

## Release 0.2 result (2026-12-13)

Built to specification 0.4 in three parallel sessions (bonuses; meter and
consumption cost statistic; annual cost change and `compute_costs`), with the
specification merged by a fourth. All place P tests of chapter 16.2 are in
place; the local check passes with 485 tests. Developer decisions taken during
the build are D-35 onward in the specification.

Manifest and `pyproject.toml` carry version `0.2.0` since 2026-12-13; the
release `v0.2.0` is published with the owner's approval of the installation
on REF (QAS-05). After it
the owner binds the meters and, where wanted, selects the consumption cost
statistics in the Energy dashboard; then the REF parts of T-ENE-07, T-SEC-04
and T-CAL-09 follow.

**Installation (2026-12-13):** with the owner's approval `v0.2.0` was
published (CI including the tag check green) and installed through the
marketplace; Home Assistant asked for a restart, which followed after a
valid configuration check. Afterwards the hub is loaded, the store is at
version 1.2, prices and open deadlines are unchanged, there is no repair
issue and no log entry of the integration. The downloaded diagnostics hold
IDs, counts, kinds, states and the store version only (T-SEC-04 REF, before
any meter is bound; repeated after binding).

**Meters (2026-12-13):** with the owner's approval the electricity and gas
services were bound to the meter statistics the Energy dashboard already
uses. Both consumption cost statistics were written at once from the first
contract start, one value per month throughout, none negative; no repair
issue, no log entry. T-CAL-09 (REF) passed: `compute_costs` for a closed gas
billing period of eight months, with the billed consumption given, matched
the bill's consumption costs within 0.02 % (the bill rounds the consumption
per price period); without it the difference is the meter deviation of
0.2 %. T-SEC-04 (REF) passed: the diagnostics with bound meters show only
whether a meter is bound, its unit class, row counts and the last write
time.

**Energy dashboard (2026-12-13):** with the owner's approval grid import
and gas now use the consumption cost statistics as "statistic tracking the
total costs" instead of the price entities (preferences backed up outside
the repository first). The Energy validation reports no issue. T-ENE-07
(REF) passed: for the closed month of November the Energy dashboard's costs
of grid and gas equal the change of the respective statistic to the cent.
The price entities stay for automations.

## First installation on REF (prepared 2026-12-13)

REF runs Home Assistant 2026.12.2 (time zone `Europe/Berlin`, currency EUR)
with the recorder and the built-in marketplace, which installs custom
repositories. Each step that changes REF needs the owner's approval
(QAS-05).

1. Approval: publish the release `v0.1.0`, install it through the
   marketplace as a custom repository, restart if Home Assistant asks.
2. Add the integration: the hub "Household" (currency from Home Assistant).
3. Real data: the owner enters services, contracts and price periods through
   the flows, or approves an import prepared outside this repository.
4. Energy dashboard: the owner selects the price entities where wanted.
5. Read-only checks through the UI and the public API: T-ENE-01 (Energy
   validation), T-ENE-02 (statistics card), T-SEC-01 (downloaded
   diagnostics); no blocking-call warning or error of the integration in the
   log.
6. Record the result here with aggregated statements only (GRD-06).

Rollback: remove the integration (this deletes its store and statistics,
STO-04) and the repository; nothing else on REF depends on it.

Remaining test parts after that: T-QAS-02 and T-QAS-03 in own operation.

**Result (2026-12-13):** with the owner's approval, `v0.1.0` was published
and installed through the marketplace as a custom repository. Home Assistant
loaded it without a restart; the hub "Household" was created and is loaded,
the open-deadlines entity shows 0 with interface version 1, the downloaded
diagnostics hold only the store version, the lead days and empty lists, and
the log has no entry of the integration and no blocking-call report. Steps
3 to 5 follow with the real data: an import is being prepared outside this
repository and runs only with the owner's approval.

**Real data (2026-12-13):** with the owner's approval two services were
created through the flows and their histories imported with
`import_history`, after a dry run without findings: seven contracts in
gap-free chains (older contracts with undocumented prices stay out until
documents close the gaps). Read-only checks: the price entities show the
gross unit price in force with net, tax rate and factor; two
`price_guarantee_end` deadlines are listed, earlier ones were stored as
skipped; both fixed-cost statistics have one row per day from the first
contract start; no repair issue, no log entry of the integration, no
blocking-call report. T-SEC-01 (REF) passed: the downloaded diagnostics hold
IDs, counts, kinds and states only, no name, amount, date or reference.
With the owner's approval the price entities were then selected in the
Energy dashboard for grid import (kWh) and gas (m³ meter): T-ENE-01 (REF)
passed, the Energy validation reports no issue and the cost sensors were
created. T-ENE-02 (REF) passed on the same day: a core statistics-graph
card with both fixed-cost statistics (monthly change, bars) shows one bar
per month from each first contract start, including negative months where
a grid-fee discount exceeds the fixed components; a sampled leap-year month
matched the expected pro-rata value. Open: T-QAS-02 in own operation.

**Task connection on REF (2026-12-13):** the owner's configuration reads the
open-deadlines entity into its existing to-do list (an interim path until
its own task integration exists): a deadline appears from `remind_on`,
checking it off calls `complete_deadline` with `keep`, other decisions go
through the action directly. The first real deadlines fall due in February
2027, which is when T-QAS-02 can be completed.

## Later releases (outline)

Each is refined into an implementation specification, checked against real
data on REF (aggregated statements only), before it is built.

- **0.2 Costs from meters:** bind a meter entity per service; consumption
  costs per day from the meter's long-term statistics priced with the unit
  price of that day, as a second rewritable statistic per service; extra
  cost of a price change from real consumption; bonuses with an expected
  date and a deadline to check receipt; an action returning computed costs
  for a date range to compare with an annual bill; feed-in remuneration as
  income; price entity for heat; percentage or time-variable grid-fee
  reductions if a real case needs them.
  The draft specification (2026-12-13) was checked against REF: meter
  statistics cover the contract history, and priced consumption came within
  0.2 % (gas, eight months) and 1.5 % (electricity, one year) of the billed
  consumption. The owner cut the heat price entity and the percentage or
  time-variable grid-fee reductions for lack of Core support or a real case
  (F-30); the consumption cost statistic is written hourly so that it can
  serve as the Energy dashboard's cost statistic (F-26).
- **0.3 Advance payments and forecast (optional):** dated advance payments
  per contract; expected balance at the end of a billing period with a
  documented projection method; recommended advance payment.

- **0.4.0 Management panel (owner's decision, 2026-12-13):** entering and
  editing contract data through the reconfigure menus, one item at a time and
  without an overview, is laborious. A sidebar panel of the integration shows
  all services with the chain of their contracts, edits contracts, price
  periods, notices, bonuses and advances in forms, and previews the
  deadlines before saving, backed by websocket commands that reuse the
  validation of DAT-12. Planned after 0.3; specified before it is built.

- **Candidates after 0.5.0 (owner's decision F-50, 2026-12-14):** from a
  comparison with similar projects (`docs/comparison.md`): comparing an offer
  the user types in with the real consumption (yearly difference, break-even,
  last day to cancel); a warning when the expected balance passes a threshold,
  with a range; recording a bill's key figures at the bill check and showing
  the deviation; a read-only deadlines calendar entity. Each is specified
  before it is built.

## Decisions

Owner decisions are recorded with date, reason and consequence in the
specification, chapter 17.1: F-01 to F-09 (handed over on 2026-12-12),
F-10 to F-16 (2026-12-12), F-17 to F-22 (2026-12-13, on the review) and F-23 to F-25 (2026-12-13, on the implementation). F-26 to F-30 were decided on 2026-12-13, on release 0.2; F-31 to F-35 on the same day, on release 0.3; F-36 on 2026-12-14, on release 0.3.1; F-37 to F-42 on 2026-12-14, on release 0.4.0; F-43 (release names) on 2026-12-14; F-44 to F-49 on 2026-12-14, on release 0.5.0; F-50 (candidates from the project comparison) on 2026-12-14; F-51 to F-57 on 2026-12-14, on release 0.6.0; F-58 to F-67 on 2026-12-14, on release 0.7.0. F-68 to F-77 on 2026-12-14, on release 0.8.0 (restructuring). F-78 to F-86 on 2026-12-14, on release 0.9.0 (look and feel).
The review's findings and their disposition are in
[`reviews/specification-0.1-review.md`](reviews/specification-0.1-review.md).

## Deviations

| Date | Deviation | Reason |
|---|---|---|
| 2026-12-12 | The price entity belongs to a service (a chain of contracts), not to a single contract as worded in the inputs (F-16) | A supplier switch must not require reconfiguring the Energy dashboard; costs and statistics run on across contracts |
| 2026-12-12 | The tax rate is a dated series per service, not a field of each price period as worded in F-05 (D-03) | A statutory tax change is not a price change and happened inside price periods; the purpose of F-05, representing a tax change, is met |
| 2026-12-13 | Meter binding moved from 0.1 to 0.2 (F-22) | Not needed for prices and fixed costs; it serves only consumption costs |
| 2026-12-13 | Release 0.2 is built during own operation instead of after it | Owner's decision on 2026-12-13: building changes nothing on REF; own operation and T-QAS-02 continue with 0.1, and installing 0.2 on REF still needs the owner's approval (QAS-05) |
| 2026-12-13 | Release 0.3 is built during own operation as well | Owner's decision on 2026-12-13, as for 0.2; installing it on REF needs the owner's approval (QAS-05) |
| 2026-12-14 | Release 0.4 is built during own operation as well | Owner's decision on 2026-12-14, as for 0.2 and 0.3; installing it on REF needs the owner's approval (QAS-05) |
| 2026-12-14 | Release 0.5.0 is built during own operation as well | Owner's decision on 2026-12-14, as for the earlier releases; installing it on REF needs the owner's approval (QAS-05) |
| 2026-12-14 | Release 0.6.0 is built during own operation as well | Owner's decision on 2026-12-14, as for the earlier releases; installing it on REF needs the owner's approval (QAS-05) |
| 2026-12-14 | Release 0.7.0 is built during own operation as well | Owner's decision on 2026-12-14, as for the earlier releases; installing it on REF needs the owner's approval (QAS-05) |
| 2026-12-14 | Phases 0.8.0 Restructuring and 0.9.0 Look and feel inserted before 1.0.0, not in the outline | Owner's request on 2026-12-14: several features were added release by release without a plan for the overall structure, and the dialogs are overloaded and impractical on a phone; the independent code review confirmed both and found three defects (lost save during a recomputation, one bad service stops the recomputation, no bound on amounts) |
| 2026-12-14 | Release 0.8.0 is built during own operation as well | Owner's decision on 2026-12-14, as for the earlier releases; releasing it and installing it on REF need the owner's approval (QAS-05) |
| 2026-12-14 | Release 0.9.0 is built during own operation as well | Owner's decision on 2026-12-14, as for the earlier releases; releasing it and installing it on REF need the owner's approval (QAS-05) |
| 2026-12-19 | Phase 0.10.0 Usability inserted before 1.0.0 | Owner's request on 2026-12-19: the integration is overloaded, brings features the owner does not need, and the overview is poorly laid out; past deadlines, source references and internal contract keys are not wanted in the interface |
| 2026-12-19 | Release 0.10.0 is built during own operation as well | Owner's decision on 2026-12-19, as for the earlier releases; releasing it and installing it on REF need the owner's approval (QAS-05) |
| 2026-12-24 | Phase 0.11.0 Interface for a task system inserted before 1.0.0 | The task system on REF is being rebuilt; it needs the accepted decisions, a sign of missing deadlines and a way to correct a mistaken tick (F-105) |
