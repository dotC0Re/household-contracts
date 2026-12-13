# Roadmap

`docs/specification.md` (version 0.2) is authoritative. This file only tracks
where the project stands and what comes next; it repeats no requirements.

## Phases

| Phase | Scope | Status |
|---|---|---|
| Specification | Version 0.1 (2026-12-12), independent review, version 0.2 (2026-12-13) | Done |
| 0 Repository setup | Tooling, CI, private-data checks, integration skeleton with the hub flow and an empty store | **Next** |
| 0.1 Contracts, prices and deadlines | Specification Part A; all tests of chapter 16.1 in places P and CI | Planned |
| First installation on REF | Only with the owner's approval (QAS-05); the owner enters or imports the real data | Planned |
| Own operation | At least two months, including a month change and a real deadline event (T-QAS-02) | Planned |
| 0.2 Costs from meters | See below; implementation specification first | Later |
| 0.3 Advance payments and forecast | See below, optional; implementation specification first | Later |
| 1.0 | One year of own operation without manual correction (T-QAS-03) | Later |

## Next step: phase 0, repository setup

Done when, in this repository:

- `custom_components/household_contracts/` holds a manifest as ARC-04
  (version `0.0.0` until the first release), brand assets,
  `translations/en.json` and `translations/de.json` with equal key sets, and
  a hub config flow that creates the entry "Household" with the currency and
  an empty store;
- `hacs.json` names the minimum version 2026.12.0;
- `requirements_test.txt` pins `homeassistant` and `pytest-homeassistant` to
  2026.12.2 and Ruff; a local script runs Ruff, the private-data checks and
  pytest in a throwaway `python:3.14` container;
- the private-data check runs generic patterns locally and in CI; the local
  denylist is checked only by a pre-commit hook and the local script and
  never leaves the machine; output names file and line only (SEC-05, F-17);
- GitHub Actions run hassfest, the HACS action, the generic private-data
  check, Ruff and pytest on push, pull request, weekly and on demand, with
  actions pinned to commit SHAs;
- T-ARC-01, T-QAS-01 and T-SEC-03 pass; the repository description, topics
  and issues are set for the Marketplace validation.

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
- **0.3 Advance payments and forecast (optional):** dated advance payments
  per contract; expected balance at the end of a billing period with a
  documented projection method; recommended advance payment.

## Decisions

Owner decisions are recorded with date, reason and consequence in the
specification, chapter 17.1: F-01 to F-09 (handed over on 2026-12-12),
F-10 to F-16 (2026-12-12) and F-17 to F-22 (2026-12-13, on the review).
The review's findings and their disposition are in
[`reviews/specification-0.1-review.md`](reviews/specification-0.1-review.md).

## Deviations

| Date | Deviation | Reason |
|---|---|---|
| 2026-12-12 | The price entity belongs to a service (a chain of contracts), not to a single contract as worded in the inputs (F-16) | A supplier switch must not require reconfiguring the Energy dashboard; costs and statistics run on across contracts |
| 2026-12-12 | The tax rate is a dated series per service, not a field of each price period as worded in F-05 (D-03) | A statutory tax change is not a price change and happened inside price periods; the purpose of F-05, representing a tax change, is met |
| 2026-12-13 | Meter binding moved from 0.1 to 0.2 (F-22) | Not needed for prices and fixed costs; it serves only consumption costs |
