# Roadmap

`docs/specification.md` (version 0.1) is authoritative. This file only tracks
where the project stands and what comes next; it repeats no requirements.

## Phases

| Phase | Scope | Status |
|---|---|---|
| Specification | Version 0.1: requirements, data model, interfaces, test strategy, phases | Done on 2026-12-12 |
| 0 Repository setup | Tooling, CI (hassfest, HACS action, Ruff, pytest), private-data check (SEC-05), integration skeleton with the hub flow (CFG-01) and an empty store (STO-01), texts in step (ARC-04) | **Next** |
| 0.1 Contracts, prices and deadlines | Specification Part A; all tests of chapter 16.1 in place P | Planned |
| First installation on R | Only with the owner's approval (QAS-05); the owner enters or imports the real data | Planned |
| Own operation | At least two months, including a month change and a real deadline event (T-QAS-02) | Planned |
| 0.2 Costs from meters | Specification chapter 13, refined into an implementation specification first | Later |
| 0.3 Advance payments and forecast | Specification chapter 14, optional | Later |
| 1.0 | One year of own operation without manual correction (T-QAS-03) | Later |

## Next step: phase 0, repository setup

Done when, in this repository:

- `custom_components/household_contracts/` holds a manifest as ARC-04
  (version `0.0.0` until the first release), brand assets, `strings.json`,
  `translations/en.json` and `translations/de.json`, and a hub config flow
  that creates the entry "Household" with the currency and an empty store;
- `hacs.json` names the minimum version 2026.12.0;
- `requirements_test.txt` pins `homeassistant` and `pytest-homeassistant` to
  2026.12.2 and Ruff; a local script runs Ruff, the private-data check and
  pytest in a throwaway `python:3.14` container;
- GitHub Actions run hassfest, the HACS action, the private-data check, Ruff
  and pytest on push, pull request, weekly and on demand, with actions pinned
  to commit SHAs;
- T-ARC-01, T-QAS-01 and T-SEC-03 pass; the repository description, topics
  and issues are set for the Marketplace validation.

## Decisions

Owner decisions are recorded with date, reason and consequence in the
specification, chapter 17.1: F-01 to F-09 (handed over on 2026-12-12) and
F-10 to F-16 (decided on 2026-12-12 for the specification).

## Deviations

| Date | Deviation | Reason |
|---|---|---|
| 2026-12-12 | The price entity belongs to a service (a chain of contracts), not to a single contract as worded in the inputs (F-16) | A supplier switch must not require reconfiguring the Energy dashboard; costs and statistics run on across contracts |
