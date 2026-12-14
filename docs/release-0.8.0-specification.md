# Household Contracts – Release 0.8.0 specification: restructuring

| | |
|---|---|
| **Version** | 0.1 (document version) |
| **Date** | 2026-12-14 |
| **Status** | Binding for release 0.8.0. It extends `docs/specification.md` version 0.12, whose conventions, identifiers and rules apply unless this document says otherwise. The scope was set by owner decision F-68 (2026-12-14), following the owner's request for a restructuring and the independent code review of release 0.7.0 ([backend](reviews/code-review-0.7.0-backend.md), [frontend](reviews/code-review-0.7.0-frontend.md)); owner decisions F-69 to F-76 were taken on the same day (chapter 8). Once release 0.8.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0; frontend 20261125.5 (unchanged) |

**Contents:** 1 Scope · 2 Architecture · 3 Corrections · 4 Limits and privacy · 5 Code conventions · 6 Build order · 7 Tests · 8 Decisions · 9 Change history

---

## 1 Scope

Releases 0.2 to 0.7.0 each added their feature to the module nearest at hand. The independent review found the arithmetic sound and the privacy rules applied, but the code layered by convention only, the same rule implemented in up to four places, five modules on each side grown past 900 lines, three defects in the backend and six small ones in the panel. Release 0.8.0 unifies, structures and simplifies the code [F-68].

**In release 0.8.0**

- The defects of chapter 3, each with a test that fails before the fix.
- The limits of chapter 4 and the masked period end in diagnostics and logs [F-70, F-72, F-73].
- The layered package structure of ARC-11, the single write path of ARC-12 and the panel structure of ARC-13, with every duplicated rule defined once (chapter 2).
- The generic collection editor of the service flow (review P12).
- Comments, docstrings and types to the conventions of chapter 5 [F-74, F-76]; a DOM test environment for the panel's elements [F-75].
- Tests reorganised: shared fixtures and builders, no imports between test modules.

**Not in release 0.8.0**

- Any change of behaviour beyond chapters 3 and 4: the store format (stays 1.5), the export and import format, the actions and their responses, the events, the entities and their attributes, the websocket commands and their responses, the translation keys and the texts stay as they are. A user of 0.7.0 sees no difference except the corrected defects and the new limits.
- The look and feel of the panel: the dialog shell, grouped forms, cards on narrow screens, the sticky draft bar and responsive charts belong to release 0.9.0, as does asking before dropping typed input in an open form (review U-24). Release 0.8.0 only prepares them: shared form controls and one place for dialogs and styles.
- New features.

## 2 Architecture

**ARC-11 Layers (0.8.0) [F-68]:** The integration package is divided into layers. A module imports only from its own layer and the layers below it.

| Layer | Folder | Holds | May import |
|---|---|---|---|
| Core | `core/` | The model with parsing and validation, dates, money and pricing, categories, deadlines, billing, balance, forecast, costs, offers, bills, history; all constants and error codes of the domain | The standard library only; no `homeassistant`, no `voluptuous` |
| Infrastructure | `infra/` | The store, recorder reads and statistic writes, the runtime with its lock, timers, events, issues and caches | Core, Home Assistant |
| Application | `api/` | The write path (ARC-12), shared queries (meter read, executor job, error mapping), gross entry, the action and websocket handlers | Core, infrastructure, Home Assistant |
| Flows | `flows/` | The service subentry flow with one generic collection editor, selectors and form errors | Core, infrastructure, application, Home Assistant |
| Platforms | package root | `__init__.py`, `config_flow.py`, `sensor.py`, `calendar.py`, `diagnostics.py`, `panel.py`, `const.py` (names Home Assistant sees: domain, option keys, entity keys, action and event names) | All layers |

- Every value, key and error code is defined once; option keys of lead days are derived from the one table of deadline kinds.
- What a category allows (unit prices, price entity, meter unit class, unit, offer, income) is one table in `core/categories.py`.
- The pricing rules (gross of a taxed amount, unit price on a day, tax rate on a day, day costs of a period, consumption basis of a projection) are one implementation each, shared by costs, statistics, forecast, offer and bill comparison.
- A test fails when a module under `core/` imports Home Assistant (T-ARC-07).
- Module and file names say what the module does: for example `fixed_costs.py` and `consumption_costs.py` for the two statistic writers, `calendar_events.py` for the deadline calendar's events. The layout of the review's target structure is the starting point; the developer may deviate where a move would not simplify, recorded as a developer decision.

**ARC-12 One write path (0.8.0) [F-69]:** Every change of the store content goes through one function of the application layer, which holds the runtime's write lock while it reads the current record, applies the change, validates the service as a whole (DAT-12), writes the record and saves the store. Flows, the panel (IFC-17), `import_history` and the actions use it; none of them changes `runtime.data` or the runtime's models directly. The recomputation (ARC-02) computes without the lock and writes only the deadline and advance-check states it changed, under the lock, into the current record; it never writes a whole record back. A change made while a recomputation is running is therefore never lost (T-ARC-08). Executor jobs receive copies of the models they read, not the shared objects. ARC-09 ("exactly the effects of the same change made by import") now holds for flows and actions as well.

**ARC-13 Panel structure (0.8.0) [F-68]:** The panel's sources in `frontend-src/src/` are divided into `core/` (commands, response readers, wire types, domain constants, formatting, translation), `draft/` (draft operations, contract rules, findings, revision, a draft controller with load, subscription, validation, preview and save), `forms/` (shared parsers, field controls and the price-component editor used by the item form and the offer), `ui/` (dialog, chart helpers, shared style sheets) and `features/` (overview, service, billing, offer, costs). One element per file; element names stay as in ARC-08. The bundle stays one module, `frontend/panel.js`. Logic that decides something (form building, gross and net switch, comparison status, routing) is a pure function or part of the draft controller and has a unit test; the elements render.

**ARC-02 amended (0.8.0):** The recomputation evaluates each service on its own. When a service's stored data can be read but not evaluated (for example a value a newer release wrote), that service is skipped, its error class is logged and a repair issue is raised; the other services are recomputed and setup does not fail. The same holds for each service in the writing of the statistics: a recorder error for one service does not stop the others.

**ARC-03 amended (0.8.0):** The fixed-cost series of a service runs in the executor, or only from the first changed day, so that the recomputation's time on the event loop does not grow with the years of contract history (review B-04). The hourly meter rows of the balances are cached per day as the annual consumption already is (review B-05).

## 3 Corrections

Each correction is a `fix:` commit with a test that fails before it.

| Finding | Correction |
|---|---|
| B-01 | A change made during a running recomputation is lost: ARC-12 |
| B-02, B-06 | One service that cannot be evaluated, or one recorder error, stops the recomputation or the statistics of all services: ARC-02 amended |
| B-03 | Amounts without an upper bound crash flows, panel and store: PAR-26; `ArithmeticError` in the gross and net conversion is reported as `invalid_value` |
| B-07 | The five "read meter, compute in the executor" paths map errors differently: one query helper, one rule for choosing the meter, one mapping to error codes; an error of one service gives its own error in the cost overview, as for a computation error |
| U-20 | The selected contract carries over when the service page switches to another service: selection, dialog and revision are reset on a change of service |
| U-21 | `not_loaded` is never recognised in the bill form: the panel maps errors on their `code` |
| U-22, U-26 | A slower, older save preview or service load can overwrite a newer one: each request carries a sequence number and only the latest is applied |
| U-25 | A failed change subscription is retried on every state change: retried after a delay, and after a reconnect |
| U-27 | After a failed load of another year, "Download CSV" downloads the previous year: disabled while an error is shown |
| U-28 | Errors of loading, validation, saving, the costs and the overview are shown in English in the German panel: all command errors are shown with the panel's translated text for their code |
| U-30 | A malformed address in the panel's route breaks the panel: it opens the overview |
| U-31 | The CSV formula guard misses `-`, tab and carriage return: all are guarded |

## 4 Limits and privacy

**PAR-26 `amount_max` (0.8.0) [F-70]:** Every amount, price, quantity and factor that is entered (flows, panel, `import_history`, `compare_offer`, `compare_bill`, the actions) is below 10⁹ in absolute value; a larger value or an exponent that cannot be written as a plain decimal is reported as `invalid_value`, like too many decimal places (PAR-10). Values already in the store are not checked on reading.

**PAR-07 amended (0.8.0) [F-73]:** In addition, per service at most 100 tax periods and 100 conversion periods, and per price period at most 20 components; an import or a panel draft is at most 1 MiB as JSON (`import_limit`). Keys unknown to this release are still kept (STO-02), so an export of a newer release loses nothing on import.

**SEC-07 amended (0.8.0) [F-72]:** The keys of `bill_check` and `advance_check` contain the period end. They stay unchanged in events, entity attributes and the calendar, which the task system needs. In diagnostics and logs the date part of such a key is replaced by a running number per contract (`…_p1`, `…_p2`, ordered by date), so no period end appears there.

**D-09 confirmed (0.8.0) [F-71]:** `complete_deadline` stays open to every user, also with `cancelled` or `switched` and an `end`, which changes the contract's end and with it its deadlines and statistics; only an administrator can undo it (`reopen_deadline`). The action's description in `services.yaml`, the README and the code say so.

## 5 Code conventions

**ARC-14 Comments and docstrings (0.8.0) [F-76]:** Python and TypeScript follow the same rules.

- Each module starts with one or two sentences on what it is responsible for and, where a neighbour is easily confused with it, what it is not (`billing` periods, `bills` comparison, `balance` expected balance).
- A docstring states the contract: what the function returns, what it expects, what it raises, the edge cases. It does not retell the body.
- A comment explains why, where the code alone does not: recorder behaviour, ordering and locking, rounding, a rule of Home Assistant that forces a pattern, a trade-off. Obvious statements are not commented; commented-out code is removed.
- Requirement and decision IDs stay for tracing, gathered at the end of a docstring (`Spec: CAL-12, D-43.`), not in place of an explanation and not repeated on every line.
- The ownership and concurrency rules are written down once where they are enforced: who may change the store content and the models, under which lock, and what the executor receives (ARC-12).
- Wrong or stale comments found by the review (B-29, U-36, U-37) are corrected.

**ARC-15 Types and tools (0.8.0) [F-74, F-75]:**

- `mypy` checks the Python package in the local check and in CI: strict for `core/`, the basic mode for the rest. It is a development dependency of the test environment only; the integration still has no Python dependency (ARC-04). `Any` is used only where a value really is untyped (Home Assistant's service data before validation).
- The panel's tests run with Node's test runner as before (D-64) and, for elements, with `happy-dom` as a development dependency pinned like the other tools (ARC-08). The bundle does not change because of it.
- The source scans of the panel's tests (text keys, no browser storage, no console output) read `src/` recursively.

## 6 Build order

The build keeps all tests green after every step and commits each step on its own (`fix:` for chapter 3, `refactor:` for moves and merges, `test:` for tests only). A moved function stays importable from its old place until the tests are moved, so that existing patches keep working; these re-exports are removed in the step that moves the tests.

**Backend**

1. Safety net: the tests of chapter 7 for B-01 to B-03 (as expected failures), concurrency, unknown stored values, recorder errors per service, the architecture rule with an allowlist of today's violations.
2. Corrections B-02, B-06, B-03, then B-01 with the write path of ARC-12; the expected failures pass.
3. One source of constants and error codes; dead code removed.
4. `core/` with dates, money, pricing and categories; the copies redirected to it.
5. The pure core: the recorder-free parts of `consumption` and the money helpers of the flow forms move to `core/`; the allowlist of the architecture test is empty.
6. The model and the deadlines as packages under `core/`.
7. The application layer: write path, queries (B-07), gross entry; thin action and websocket handlers.
8. The runtime split (settings, events, issues, cache); both statistic writers as classes under `infra/`; ARC-03 amended.
9. The remaining core modules (offer, bills, overview, forecast, balance, costs, history); `offer.compare` split into computation and response.
10. Tests: shared fixtures in `conftest.py`, builders in `tests/builders/`, imports from the new places, re-exports removed.
11. The generic collection editor of the service flow, one collection per commit; the flow tests are the safety net.
12. Types (`mypy`) and the comment pass of ARC-14 over every module.

**Panel**

1. Recursive source scans; `happy-dom` and a fake `hass` for element tests.
2. Corrections U-20 to U-31 of chapter 3.
3. Shared readers, domain constants, formatting and error texts.
4. Shared parsers and field controls; the bill form, the offer and the item form moved onto them one at a time.
5. One price-component editor for the item form and the offer.
6. One dialog module with the confirm dialogs (behaviour unchanged; the shell of 0.9.0 replaces its layout).
7. The draft controller, its tests first; `dirty` and the translator computed once per change, not per render.
8. Section modules; the billing UI out of the service page.
9. Shared style sheets, inline styles removed; then the move into the folders of ARC-13 with the names of the review (U-06).
10. Types: closed view-model types, fewer casts; the comment pass of ARC-14.

Backend and panel are independent and can be built in parallel; the specification is merged after both.

## 7 Tests

| ID | Requirement | Place | Test | Expected |
|---|---|---|---|---|
| T-ARC-07 | ARC-11 | P, CI | Every module under `core/` scanned for imports | No import of `homeassistant` or `voluptuous` |
| T-ARC-08 | ARC-12, B-01 | P | A recomputation held at an await while a flow, the panel and an import each save a change; the recomputation then writes changed deadline states | Every saved change is in the store and the models afterwards, with the deadline states of the recomputation |
| T-ARC-09 | ARC-02 amended, B-02, B-06 | P | Two services, one with a stored unknown duration unit or renewal value; then a recorder error for the first of two services while writing statistics | The other service is recomputed and its statistics written; setup succeeds; a repair issue for the bad service; the error class in the log |
| T-ARC-10 | ARC-13, ARC-15 | P, CI | Panel tests | Source scans recursive; the item form, the bill form, the offer view, the dialog and the service page tested as elements; the draft controller tested against a fake `hass` (load, a validation race, save, stale, a change message during a save, the preview sequence) |
| T-ARC-11 | ARC-15 | P, CI | `mypy` over the package | No error |
| T-DAT-xx | PAR-26, PAR-07 amended | P | `1E+80`, `1E+999999`, a 60-digit integer and 10⁹ through import, panel validation and save, flows, `compare_offer`, `compare_bill`; 21 components in one price period; 101 tax periods; a 1 MiB + 1 byte import | `invalid_value` or `import_limit`; nothing saved; 999,999,999.999999 accepted |
| T-SEC-09 | SEC-07 amended | P | Diagnostics and debug log with an open `bill_check` and `advance_check` | No period end in either; keys with running numbers; the keys in events and attributes unchanged |
| T-QAS-04 | Chapter 1 "not in 0.8.0" | P, CI | All tests of 16.1 to 16.7 unchanged in their assertions; an export of a store written by 0.7.0, imported and exported again | Pass; equal exports |

The test of PAR-26 gets its number in the test catalogue when this document is merged. Every finding of chapter 3 has its own test besides those listed here, named in the commit of its fix.

## 8 Decisions

All decided by the owner on 2026-12-14, each presented on its own with a recommendation; every recommendation was accepted.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-68 | How far does the restructuring of 0.8.0 go? | Completely: the defects first, then every duplicated rule merged and the target structure of the review built, including the generic collection editor of the service flow and type checking in CI; behaviour unchanged; the look and feel follows in 0.9.0. Not without the package move, nor the defects only | The duplicated rules and the oversized modules make every further change slower and riskier; a layer that is only a convention erodes again, while folders and an architecture test keep it. Separating structure from look and feel keeps each release checkable: 0.8.0 changes nothing the user sees except the fixes | ARC-11 to ARC-15, chapter 6 |
| F-69 | How is the lost save (B-01) corrected? | One write path under the runtime's lock for every writer; the recomputation writes only the states it changed. Not only the state write-back with the three write paths kept | It removes the cause, not one case of it, and merges the three ways of writing a record into one, which also makes ARC-09 true for flows and actions | ARC-12, T-ARC-08 |
| F-70 | Upper bound of entered amounts (B-03) | Below 10⁹ in absolute value, as `invalid_value`; not 10⁶ | Far above any household amount, quantity or price, and far below the size that breaks the computation; 10⁶ could exclude quantities in small units or large bills | PAR-26 |
| F-71 | Who may complete a deadline (B-23)? | As D-09: every user, also with a contract end; the effect is documented. Not the contract end for administrators only | The task system completes deadlines for the whole household; restricting the end would break tasks completed by a non-admin. An administrator can undo it | D-09 confirmed, `services.yaml`, README |
| F-72 | The period end in deadline keys (B-24) | The keys stay; diagnostics and logs replace the date part by a running number. Not SEC-07 relaxed for keys | The keys are part of interface version 1 and of the task system's records; diagnostics are shared with others, so SEC-07 should hold there without exception | SEC-07 amended, T-SEC-09 |
| F-73 | Limits of imports and panel drafts (B-25) | 20 components per price period, 100 tax and 100 conversion periods per service, 1 MiB per import or draft; unknown keys kept. Not unknown keys dropped as well | Bounds the store against a mistaken or malformed import; dropping unknown keys would lose data of a newer release's export (STO-02) | PAR-07 amended |
| F-74 | Type checking of the Python code | `mypy`, as Home Assistant Core uses it, strict for the core, basic for the rest, in the local check and CI; not `pyright`, nor none | The annotations are almost complete but unchecked; the same tool as Core means the same rules and stubs | ARC-15, T-ARC-11 |
| F-75 | Tests of the panel's elements | `happy-dom` as a development dependency; not logic tests only | The dialogs, required fields and the leave guard are element behaviour, and the dialog shell of 0.9.0 needs tests that run without a browser | ARC-15, T-ARC-10 |
| F-76 | Comment style | Why instead of what; module purpose in one or two sentences; docstrings as contracts; requirement IDs kept, gathered at the end of a docstring. Not IDs removed | IDs connect the code to the specification and its decisions, but an ID is no explanation; the reviewer found IDs everywhere and the why missing where the code depends on the recorder, locks or rounding | ARC-14 |

## 9 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-14 | First version, from the independent code review of 0.7.0 and owner decisions F-68 to F-76 |
