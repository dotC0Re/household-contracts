# Household Contracts – Specification

| | |
|---|---|
| **Version** | 0.1 (document version, independent of the software version) |
| **Date** | 2026-12-12 |
| **Status** | Binding specification for phase 0 and release 0.1. No code exists yet. All decisions needed for 0.1 are made (chapter 17). The Home Assistant interfaces this document relies on were checked against the source code of Home Assistant Core 2026.12.2; the legal rules against the statute texts (18.1). |
| **Integration domain** | `household_contracts` |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0 [F-11] |
| **Scope of use** | Private households; one household per Home Assistant installation |
| **Language** | Everything in the repository is English. The user interface is English with a German localization. |

**Contents**

- 0 Conventions · 1 Foundations
- **Part A – Release 0.1:** 2 Architecture · 3 Data model · 4 Calculation · 5 Deadlines · 6 Interface for task systems and automations · 7 Energy dashboard and statistics · 8 Configuration UI · 9 Storage and migrations · 10 Privacy and security · 11 Parameters · 12 Quality assurance
- **Part B – Later releases:** 13 Costs from meters (0.2) · 14 Advance payments and forecast (0.3, optional)
- **Part C – Release and evidence:** 15 Releases · 16 Test catalogue · 17 Decisions · 18 Status and risks · 19 Glossary · 20 References · 21 Change history

---

## 0 Conventions

**ID scheme**

| Kind | Format | Example | Rule |
|---|---|---|---|
| Requirement | `ARE-NN` | `DLN-03` | One area code per chapter, numbered with two digits |
| Test | `T-ARE-NN` | `T-DLN-03` | Code of the area mainly tested; numbers independent of requirement numbers |
| Parameter | `PAR-NN` + name | `PAR-01 lead_cancel_by` | All initial values only in chapter 11 |
| Owner decision | `F-NN` | `F-12` | Confirmed by the owner (17.1); marked [F-NN] in the text |
| Developer decision | `D-NN` | `D-03` | Made, justified, revisable; marked [D-NN] |
| Risk | `R-NN` | `R-01` | Known risk with its handling (18.3) |

| Code | Chapter | Code | Chapter |
|---|---|---|---|
| GRD | 1 Foundations | IFC | 6 Interface |
| ARC | 2 Architecture | ENE | 7 Energy dashboard and statistics |
| DAT | 3 Data model | CFG | 8 Configuration UI |
| CAL | 4 Calculation | STO | 9 Storage and migrations |
| DLN | 5 Deadlines | SEC | 10 Privacy and security |
| | | QAS | 12 Quality assurance |
| | | MCO | 13 Costs from meters |
| | | ADV | 14 Advance payments and forecast |

**Obligation**

- Requirements are binding (MUST) unless marked *SHOULD*, *MAY* or *optional*. Optional functions are not a release condition and are only tested if implemented.
- Part A is the binding implementation specification for release 0.1. Part B is binding for its function but is refined into an implementation specification of its own before it is built.
- Content marked *informative* (examples, package layout) is a proposal; the corresponding requirements are binding.

**Places of verification** (used in chapters 12 and 16)

| Code | Place | Allowed |
|---|---|---|
| P | In-process tests (pytest) against the real state machine, recorder, registries and flow managers of the target version, without a running Home Assistant instance; Linux only: in CI on GitHub-hosted Ubuntu runners, locally in a throwaway `python:3.14` container [F-10] | Everything, with synthetic data only |
| R | The reference installation: the owner's production Home Assistant | Observing through the UI and the public API, downloading diagnostics. Installation, update and restart only with the owner's approval each time (QAS-05). No test data is entered on R |

---

## 1 Foundations

### 1.1 Product goal

Household Contracts is a custom integration for Home Assistant, distributed through the Marketplace (HACS), that keeps the household's supply and service contracts – electricity, gas, water, district heating, internet, mobile, insurance and similar – with a dated price history, exposes the price in force to the Energy dashboard, books the fixed costs (base fee and other fixed cost lines) into the long-term statistics, and reports the deadlines that need a decision: the end of a price guarantee, the last day to cancel, and the window for a special cancellation after a price change. Deadlines are offered through a generic interface (entity, event, action) that any task system or automation can use [F-08]. Own public repository, MIT licence, local data only [F-02].

### 1.2 Scope of release 0.1

- Services (one per supply or subscription) with a chain of successive contracts.
- Per contract: term, notice period, renewal, price guarantee, legal preset for special cancellation, dated price periods with net amounts, and recorded price change notices.
- Per service: dated tax rates; for gas, dated conversion values (calorific value, z-number).
- Price entity per metered service for the Energy dashboard, including feed-in remuneration and gas volume meters.
- Fixed costs per service as a rewritable long-term statistic from the first contract start [F-13].
- Deadline computation, the open-deadlines entity, deadline events and the action to complete a deadline with a decision.
- Configuration through config flow and subentries; import and export of a service's history through actions; storage with versioned migrations; diagnostics; English and German texts.

### 1.3 Out of scope

Not part of the product:

- A second record of the household's documents: contract documents, invoices, letters, customer, contract, meter or market location numbers, bank details. The owner's records stay authoritative; the integration keeps only what it calculates with and, optionally, a reference to the source document [F-04].
- Tariff comparison, tariff catalogues, internet price feeds, dynamic or time-of-use prices (HT/NT), tiered prices.
- Sending notifications. The integration fires events; notifications stay in the user's configuration [D-14].
- A code dependency on any task or to-do integration [F-08].
- Legal advice. Legal presets are defaults for computing dates; the user can change every computed input.
- Changes to the Energy dashboard's own cost calculation or retroactive correction of its costs (R-01).
- Multiple households per installation, multiple currencies, a separate Home Assistant instance for development [F-10].
- Its own backup and restore; data is in the Home Assistant configuration directory and in regular Home Assistant backups.

### 1.4 Principles

- **GRD-01 Works with Home Assistant:** Prices reach the Energy dashboard as price entities, and Home Assistant keeps calculating consumption costs itself [F-07]. The integration adds what Home Assistant lacks: price periods, fixed costs and contract deadlines.
- **GRD-02 One source of truth per fact:** The owner's records are authoritative for documents and evidence; the integration stores only the numbers and dates it calculates with, each optionally with a reference to the source document (`source_ref`), never a copy [F-04].
- **GRD-03 Exact and explainable:** Amounts are computed exactly and rounded only for output (CAL-01). Every computed date can be traced to the inputs and the rule that produced it (DLN-02).
- **GRD-04 Stable interfaces:** Entity unique IDs, statistic IDs and deadline keys never depend on names or the user interface language (ARC-05, DLN-03). The deadline interface is versioned (IFC-05).
- **GRD-05 No silent changes:** Stored data changes only through the user's flows and actions. Computed results (deadlines, statistics) follow the stored data deterministically.
- **GRD-06 No real data in the repository:** The repository, its issues, fixtures, logs and documentation contain no customer, contract, meter or market location numbers, no supplier invoices, prices or consumption of the owner's household, no addresses, tokens or details of the owner's home. Test data is synthetic.

---

# Part A – Release 0.1

## 2 Architecture

```mermaid
flowchart LR
  U[Config flow, subentry flows] --> S[(Store: .storage/household_contracts)]
  A[Actions: import, record price change, complete deadline] --> S
  S --> M[Model: services, contracts, periods]
  M --> C[Calculator: prices, fixed costs, dates]
  C --> E[Entities: price, fixed costs, contract, deadlines]
  C --> T[Recorder: external statistic per service]
  C --> V[Events: household_contracts_deadline]
  E --> ED[Energy dashboard price]
  E --> TS[Task system / automations]
  V --> TS
  TS -->|complete_deadline| A
```

**ARC-01 Configuration model [F-12, F-16]:** One config entry, the hub ("Household"), per installation (`single_config_entry`). It owns the store, the calculator, the open-deadlines entity and the actions. Each **service** (for example "Electricity", "Gas", "Internet", "Car insurance") is a config subentry of type `service` with its own device. A service holds the chain of its successive contracts; a supplier switch adds a contract to the same service and changes no entity.

**ARC-02 Runtime object:** A small runtime object in `entry.runtime_data` holds the loaded model, the calculator, the scheduled daily tick and the entity references. It is created with the setup of the hub and ends with its unload. Standard library and Home Assistant only.

**ARC-03 Event loop only:** All computation runs in the event loop and is small (tens of contracts, thousands of days). No threads of its own. Recorder reads (last statistic row) run through the recorder's executor; statistic writes are queued through the recorder's import functions, which do not block (7.2).

**ARC-04 Package and dependencies [D-15]**

- No external Python dependencies (`requirements: []`). Schemas use `probatio`, which replaced `voluptuous` in Home Assistant 2026.12 (18.1).
- `manifest.json`: `domain`, `name` "Household Contracts", `config_flow: true`, `integration_type: "hub"`, `single_config_entry: true`, `iot_class: "calculated"`, `dependencies: ["recorder"]`, `after_dependencies: []`, `codeowners`, `documentation`, `issue_tracker`, `version` equal to the release tag (QAS-04).
- Brand assets in the package: `brand/icon.png` (256 × 256) and `brand/icon@2x.png` (512 × 512).
- `hacs.json` in the repository root with `name` and `homeassistant: "2026.12.0"` [F-11].
- Texts: `strings.json` (English source), `translations/en.json` (identical copy), `translations/de.json` (same keys). A test keeps the three files in step.

*Package layout (informative)*

| File | Responsibility |
|---|---|
| `manifest.json`, `brand/`, `strings.json`, `translations/`, `services.yaml`, `icons.json` | Metadata, texts, action descriptions, icons |
| `const.py` | Domain, kinds, categories, presets |
| `__init__.py` | Setup and unload of the hub, action registration (`async_setup`), daily tick, update listener |
| `model.py` | Data classes for services, contracts, periods, notices; validation |
| `store.py` | Store with migrations (chapter 9) |
| `calc.py` | Pure functions: dates, proration, prices, fixed costs, deadlines (chapter 4, 5) |
| `statistics.py` | External statistic per service (chapter 7) |
| `config_flow.py` | Hub flow, options, service subentry flow with its menus |
| `actions.py` | Import, export, price change, complete deadline (6.3) |
| `sensor.py`, `calendar.py` (optional) | Entities (6.1) |
| `diagnostics.py`, `repairs.py` | Redacted diagnostics, repair issues |

**ARC-05 Stable identifiers [D-16]:** Every service, contract, price period and notice has a UUID assigned once. Entity unique IDs are `<service_uuid>_<entity_key>`; the hub entities use `<entry_id>_<entity_key>`. Statistic IDs are derived from the service UUID (ENE-03). Renaming anything never changes an identifier. Each contract also gets a short, human-readable `contract_key` (slug, unique per installation, assigned once at creation, editable only while the contract has no listed deadline) used in deadline keys (DLN-03).

**ARC-06 Dates and time:** Contract data uses calendar dates (no time of day) in the Home Assistant time zone. "Today" is the local date of `hass.config.time_zone`. A date-based change (new price period, new tax rate) takes effect at local midnight at the start of that date.

## 3 Data model

### 3.1 Overview

```mermaid
erDiagram
  HOUSEHOLD ||--o{ SERVICE : "subentry"
  SERVICE ||--o{ TAX_PERIOD : has
  SERVICE ||--o{ CONVERSION_PERIOD : "gas only"
  SERVICE ||--o{ CONTRACT : "chain"
  CONTRACT ||--o{ PRICE_PERIOD : has
  PRICE_PERIOD ||--|{ COMPONENT : has
  CONTRACT ||--o{ PRICE_NOTICE : has
  CONTRACT ||--o{ DEADLINE_STATE : has
```

The subentry holds only the service master data (DAT-02). Everything else lives in the store (chapter 9).

### 3.2 Requirements

**DAT-01 Household (hub):** Currency (ISO 4217, taken from `hass.config.currency` at setup and stored), default lead times per deadline kind (PAR-01 to PAR-04, changeable in the hub options).

**DAT-02 Service (subentry data)**

| Field | Type | Rule |
|---|---|---|
| `service_id` | UUID | Assigned once; also the subentry's `unique_id` |
| `name` | text ≤ PAR-09 | The subentry title |
| `category` | enum | `electricity`, `electricity_feed_in`, `gas`, `heat`, `water`, `internet`, `mobile`, `insurance`, `other`; fixes the defaults of DAT-03 |
| `metered` | bool | Derived from the category; only metered services have a price entity |
| `billing_unit` | unit | Metered only: `kWh` (electricity, feed-in, gas, heat) or `m³` (water) |
| `meter_entity` | entity ID, optional | Metered only: a sensor with state class `total` or `total_increasing`; used for its unit in 0.1 and its statistics from 0.2 |
| `meter_unit` | unit | Unit of the meter (from `meter_entity`, or chosen when no meter is bound): any energy unit, or a volume unit for gas and water |

**DAT-03 Category defaults**

| Category | Metered | Billing unit | Legal preset (DAT-07) | Energy dashboard use |
|---|---|---|---|---|
| `electricity` | yes | kWh | `energy_de` | Grid import price |
| `electricity_feed_in` | yes | kWh | `none` | Grid export price |
| `gas` | yes | kWh | `energy_de` | Gas price (7.1) |
| `heat` | yes | kWh | `none` | – (statistics only) |
| `water` | yes | m³ | `none` | Water price |
| `internet`, `mobile` | no | – | `telecom_de` | – |
| `insurance`, `other` | no | – | `none` | – |

Water cannot be switched; a fee change by statute is entered as a new price period without a price notice.

**DAT-04 Tax period (per service):** `valid_from` (date), `rate` (percent, Decimal, 0 to 100). The rate in force on a day is the one with the latest `valid_from` on or before it. A service whose components are taxed needs a tax period covering every priced day (validation, DAT-12). A change of the tax rate is not a price change: it creates no price period and no special cancellation (§ 41 Abs. 6 EnWG; D-03).

**DAT-05 Conversion period (gas, per service):** `valid_from`, `calorific_value` (kWh/m³, Decimal), `z_number` (Decimal). Factor = calorific value × z-number, not rounded [D-04]. Required for a gas service whose meter measures volume.

**DAT-06 Contract**

| Field | Type | Rule |
|---|---|---|
| `contract_id`, `contract_key` | UUID, slug | ARC-05 |
| `supplier`, `tariff` | text ≤ PAR-09 | Labels only; `tariff` optional |
| `start` | date | First day of supply or service |
| `end` | date, optional | Last day; set when known (fixed end, cancellation, switch) |
| `minimum_term` | months, optional | Initial term; term end E₁ = `start` + `minimum_term` months − 1 day (CAL-06) |
| `notice_period` | number + unit (`days`, `weeks`, `months`) | Notice before a term end |
| `renewal` | `indefinite`, `fixed`, `none` | After the initial term: open-ended with `renewal_notice`; extended by `renewal_months`; or ends |
| `renewal_notice` | number + unit | For `indefinite`; default 1 month (§ 309 Nr. 9 BGB, § 56 Abs. 3 TKG) |
| `renewal_months` | months | For `fixed` |
| `guarantee_type` | `none`, `full`, `restricted`, `energy_only`, `fixed_price` | Informative (glossary); shown and passed with the deadline |
| `guarantee_until` | date, optional | Last day covered by the price guarantee |
| `legal_preset` | DAT-07 | Default from the category |
| `lead_days` | per kind, optional | Overrides of the hub defaults (DLN-05) |
| `outcome` | `keep`, `switched`, `cancelled`, unset | Set by completing a deadline (IFC-04) |
| `source_ref` | text ≤ PAR-08, optional | Reference to the source document (GRD-02) |

Contracts of one service must not overlap; gaps are allowed (DAT-12).

**DAT-07 Legal presets for special cancellation** (checked against the statute texts, 18.1)

| Preset | Window opens | Last day to declare (`special_cancel_by`) | Takes effect |
|---|---|---|---|
| `energy_de` | Receipt of the notice | Day before the change takes effect (§ 41 Abs. 5 S. 4 EnWG: termination without notice "zum Zeitpunkt des Wirksamwerdens") | Date the change takes effect |
| `telecom_de` | Receipt of the notice | Receipt + 3 months (§ 57 Abs. 1 S. 2 TKG; CAL-06) | Not before the date the change takes effect |
| `window` | Receipt of the notice | Receipt + `window_months` months or `window_days` days | Date the change takes effect |
| `none` | – | No special cancellation | – |

**DAT-08 Price period (per contract)**

| Field | Type | Rule |
|---|---|---|
| `period_id` | UUID | |
| `valid_from` | date | Inclusive; within the contract |
| `valid_to` | date, optional | Inclusive; open means until the day before the next period of the contract, or the contract end |
| `components` | list of DAT-09 | At least one |
| `source_ref` | text, optional | |

Periods of one contract must not overlap. A closed `valid_to` followed by a gap inside the contract is reported (DAT-12).

**DAT-09 Component**

| Field | Type | Rule |
|---|---|---|
| `kind` | `unit_price`, `base_fee`, `metering`, `grid_reduction`, `other_fixed` | `unit_price` is per billing unit; the others are fixed amounts |
| `net` | Decimal, ≤ PAR-10 decimal places | Amount without tax, in the household currency; `grid_reduction` is negative |
| `basis` | `per_unit` (only for `unit_price`), `per_day`, `per_month`, `per_year` | Proration (CAL-03) |
| `taxed` | bool | Default true; tax from DAT-04 |
| `label` | text, optional | For `other_fixed` |

Several `unit_price` components of one period are summed (for example energy and grid share, or fresh water and wastewater per m³) [D-17]. `metering` covers a metering charge billed with the contract; a separately billed metering operator is a service of category `other`. `grid_reduction` covers a flat reduction such as module 1 under § 14a EnWG; percentage or time-variable reductions are out of scope for 0.1.

**DAT-10 Price notice (per contract):** `notice_id`, `received` (date the notice reached the household), `effective` (date the change takes effect), `kind` (`increase`, `decrease`, `terms`, `tax_only`), `special_cancellation` (bool, default from the legal preset; false for `tax_only` and for `decrease`), `period_id` (the price period it introduces, optional for `terms`), `source_ref`. A notice with `special_cancellation` opens a deadline `special_cancel_by` (DLN-01).

**DAT-11 Deadline state (per contract):** For each deadline key that was ever listed: `first_listed` (date), `due_fired` (bool), `completed` (date), `decision`, `completed_by` (context user ID, not shown in diagnostics). The deadlines themselves are computed (chapter 5); only this state is stored.

**DAT-12 Validation:** On every write through a flow or action, the affected service is validated as a whole: no overlapping contracts or periods; periods within their contract; components complete; tax coverage for taxed components; conversion coverage for gas volume meters; dates in range 2000-01-01 to 2099-12-31; text limits. Errors reject the write with a translated message naming the field. Gaps (between contracts of a metered service, or between periods inside a contract) are allowed but raise a repair issue (IFC-07).

## 4 Calculation

**CAL-01 Exact arithmetic [D-01]:** Amounts are entered and stored as `Decimal` strings, computed as exact fractions (`fractions.Fraction`) and rounded only for output: entity states and statistic values to floats, display through `suggested_display_precision`. No intermediate rounding, so the sum of the daily amounts of a full year equals the annual amount exactly.

**CAL-02 Gross amounts:** gross = net × (1 + rate/100) for taxed components, with the rate in force on the respective day (DAT-04). A tax change inside a price period therefore changes the gross amount from its date on, without a new price period. Example (synthetic): net unit price 0.25 per kWh; rate 19 % until 2022-09-30, 7 % from 2022-10-01, 19 % again from 2024-04-01; the price entity shows 0.2975, 0.2675 and 0.2975 on the respective days.

**CAL-03 Proration by calendar days [D-02]**

| Basis | Amount on day d |
|---|---|
| `per_day` | net |
| `per_month` | net ÷ number of days of the calendar month containing d |
| `per_year` | net ÷ number of days of the calendar year containing d (365 or 366) |

A full calendar month or year therefore sums exactly to the monthly or annual amount, in leap years too; a partial month or year is prorated by its days. Example (synthetic): base fee 120.00 per year, period 2028-02-15 to 2028-12-31: 321 days × 120/366 = 105.245901… ; 2028 is a leap year.

**CAL-04 Unit price in force:** For a metered service on day d: the contract in force on d, its price period covering d, the sum of its `unit_price` components, gross per CAL-02. No contract or no period on d: no price (the price entity is `unknown`).

**CAL-05 Gas conversion:** For a gas service whose meter unit is a volume unit, the price per meter unit is the gross price per kWh × factor (DAT-05) of day d, converted from m³ to the meter's volume unit with Home Assistant's volume converter. For a meter in an energy unit no factor applies; the price is per kWh. (The Energy dashboard cannot convert between energy and volume units, 18.1.)

**CAL-06 Date arithmetic [D-05]**

- *Adding months:* d + n months keeps the day of month; if the target month is shorter, the last day of that month (as § 188 Abs. 3 BGB).
- *Term ends:* E₁ = start + `minimum_term` months − 1 day; for `fixed` renewal Eₖ₊₁ = start + (`minimum_term` + k × `renewal_months`) months − 1 day, computed from the start each time so that month-end clamping does not drift.
- *Period after receipt:* "within N months of receipt" ends on receipt + N months (§§ 187 Abs. 1, 188 Abs. 2 and 3 BGB).
- *Last day to give notice* for an end E and a notice period N: the latest date R with R + N (days, weeks or months, as above) ≤ E. Example: E = 2027-02-28, N = 1 month gives R = 2027-01-31.
- No shift for weekends or public holidays: a cancellation must reach the other party in time, and the lead time (DLN-05) covers the margin.

**CAL-07 Fixed costs:** The fixed costs of a service on day d are the gross sum of all non-`unit_price` components of the period in force on d (CAL-02, CAL-03). They feed the statistic (7.2) and the entity "Fixed costs this month" (IFC-01).

## 5 Deadlines

**DLN-01 Kinds**

| Kind | When it exists | `date` (last day to act) | `effective` |
|---|---|---|---|
| `cancel_by` | Contract with `minimum_term` and no `end` yet: for E₁; for `fixed` renewal also for each later Eₖ | CAL-06 from Eₖ and `notice_period` | Eₖ |
| `special_cancel_by` | Price notice with `special_cancellation` (DAT-10) | DAT-07 | Notice `effective` |
| `price_guarantee_end` | `guarantee_until` set | `guarantee_until` | Day after `guarantee_until` |
| `term_end` | `renewal: none`: the contract ends by itself at E₁ or at a set `end`, and a follow-up must be arranged | Contract end | Contract end |

For `indefinite` renewal there is no regular deadline after E₁: the contract can be cancelled at any time with `renewal_notice`, which the contract entity shows (IFC-01).

**DLN-02 Deadline record:** Every deadline exposes `key`, `kind`, `title`, `date`, `remind_on`, `effective`, `service`, `service_id`, `contract`, `contract_key`, `contract_id`, `guarantee_type` (for `price_guarantee_end`), `notice_id` (for `special_cancel_by`), `source_ref` (if set), `due` (`remind_on` ≤ today), `overdue` (`date` < today). Dates are ISO 8601 strings (`YYYY-MM-DD`). `title` is built in the Home Assistant system language (English or German) from the integration's translations, for example "Electricity: last day to cancel (Supplier A)"; consumers may build their own from `kind` and `service`.

**DLN-03 Stable keys [D-06]:** `<contract_key>.<kind>` for one-off kinds, `<contract_key>.cancel_by.<k>` for the k-th term end (1-based), `<contract_key>.special_cancel_by.<notice short id>` for a notice. A key never changes when the date of its deadline changes (a corrected notice period updates the existing deadline, it does not create a new one). Keys are unique per installation.

**DLN-04 Lifecycle**

- A deadline is **listed** once it is computed and not completed. A deadline whose `date` was already before the day it would first be listed (backfilled history, import) is not listed and is stored as completed with decision `keep` and no event [D-07].
- For `fixed` renewal only the next cycle's `cancel_by` is listed; the following cycle's appears when the listed one is completed or its `date` has passed.
- A listed deadline stays listed when its date passes (`overdue`) until it is completed. It is removed without completion only when its basis disappears (contract or notice deleted, `guarantee_until` cleared, contract ended before the deadline by another decision).
- Completion is stored (DAT-11) and survives restarts; a completed key is never listed again.

**DLN-05 Lead time [F-15]:** `remind_on` = `date` − lead days, where lead days come from the contract's override or else the hub default for the kind (PAR-01 to PAR-04). For `special_cancel_by`, `remind_on` is never later than the day the notice is recorded, so a new window is due at once.

**DLN-06 Evaluation:** Deadlines are recomputed after every change of stored data, at setup, and daily at local midnight (PAR-06). Changes against the previous result produce events (IFC-02). After a restart, `due` transitions that happened while Home Assistant was down are caught up once (`due_fired`).

## 6 Interface for task systems and automations

### 6.1 Entities

**IFC-01 Entities**

| Entity | Device | Platform | State | Notes |
|---|---|---|---|---|
| Open deadlines | Hub | sensor | Number of listed deadlines | Attribute `deadlines` (list of DLN-02 records, sorted by `date`, then `key`) and `interface_version`. Suggested entity ID `sensor.household_contracts_open_deadlines` in every language [D-16]. `deadlines` is excluded from the recorder (`_unrecorded_attributes`) [D-12] |
| Price | Service (metered) | sensor | Gross price per meter unit in force today (CAL-04, CAL-05) | Unit `<currency>/<meter unit>`; state class `measurement`; no device class; display precision 4; attributes `valid_from`, `contract_key`, `net`, `tax_rate`, `factor` (gas) |
| Fixed costs this month | Service | sensor | Gross fixed costs of the current calendar month (CAL-07) | Device class `monetary`, unit currency, no state class (not a statistic source; the statistic is ENE-02) |
| Contract | Service | sensor | Label of the contract in force (`supplier` + `tariff`), `unknown` without one | Attributes `contract_key`, `start`, `end`, `term_end`, `notice_period`, `cancellable_from` (`indefinite`), `guarantee_type`, `guarantee_until`, `outcome` |
| Price guarantee end | Service | sensor | `guarantee_until` of the contract in force | Device class `date` |
| Next deadline | Service | sensor | `date` of the service's earliest listed deadline | Device class `date`; attributes `key`, `kind` |
| Deadlines calendar | Hub | calendar | *Optional* | All-day events on `date` for listed deadlines |

Entity names come from translation keys (`has_entity_name`); the service device carries the service name.

### 6.2 Events

**IFC-02 Event `household_contracts_deadline` [D-08]:** fired on the Home Assistant bus with data `{"change": …, "deadline": <DLN-02 record>, "interface_version": 1}`:

| `change` | When |
|---|---|
| `added` | A deadline is listed for the first time [F-15] |
| `due` | `remind_on` is reached (once per key, caught up after a restart) [F-15] |
| `updated` | `date`, `remind_on`, `effective` or `title` of a listed deadline changed |
| `completed` | Completed through IFC-04; data also carries `decision` |
| `removed` | Unlisted without completion (DLN-04) |

Events carry no amounts.

### 6.3 Actions

Actions are registered in `async_setup` and fail with a translated `ServiceValidationError` when the hub is not loaded or the input is invalid.

**IFC-03 Action overview**

| Action | Admin | Response | Purpose |
|---|---|---|---|
| `household_contracts.complete_deadline` | no | optional | Record a decision for a deadline (IFC-04) |
| `household_contracts.record_price_notice` | yes | optional | Record a price notice and, optionally, the price period it introduces (DAT-10) |
| `household_contracts.import_service` | yes | optional | Replace a service's tax periods, conversion periods and contracts with the given data; `dry_run` validates only (IFC-06) |
| `household_contracts.export_service` | yes | only | Return a service's data in the import format |
| `household_contracts.list_deadlines` | no | only | Return listed deadlines, optionally filtered by service, kind or `due`; with `include_completed` also completed ones |

`complete_deadline` is not admin-only, because a task system calls it on behalf of whoever ticks the task; all other writing actions are admin-only [D-09].

**IFC-04 `complete_deadline`**

- Fields: `key` (required), `decision` (`keep`, `switched`, `cancelled`, required), `effective` (date, optional; default the deadline's `effective`).
- `keep`: the deadline is completed; the contract continues. For `cancel_by` of a `fixed` renewal the next cycle's deadline is listed.
- `cancelled` / `switched`: the contract's `end` becomes the day before `effective` for `special_cancel_by` and `price_guarantee_end`, or `effective` itself for `cancel_by` and `term_end` (a term end is the last day of supply); `outcome` is set; all listed deadlines of that contract after the new end are removed (event `removed`). The follow-up contract is entered by the user (CFG-03); for a metered service without a following contract a repair issue appears once the end has passed (IFC-07).
- Repeating the call with the same decision returns the stored result unchanged; a different decision for a completed key is rejected.
- Response: the completed deadline and the resulting contract `end` and `outcome`.

**IFC-05 Interface version:** The deadline record, the event data and the action fields form interface version 1. Adding fields is compatible; removing or renaming a field, a kind or a decision increases `interface_version` and is announced in the release notes one release ahead.

**IFC-06 Import and export [D-10]:** The format is a mapping with `format_version`, `service` (by `service_id` or exact name), `tax_periods`, `conversion_periods` and `contracts` with their periods, components and notices, using the field names of chapter 3. Import replaces the service's stored data as a whole after full validation (DAT-12) and keeps the UUIDs, `contract_key`s and deadline states of entries whose IDs are given; entries without IDs get new ones. Deadlines whose date is in the past at import are not listed (DLN-04). The response lists what changed (contracts, periods, deadlines added or removed) and, for `dry_run`, all validation findings. Limits PAR-07.

**IFC-07 Repair issues (warnings, not fixable):** currency changed in Home Assistant after setup; metered service without a contract or price on today's date; gap between price periods inside a contract or between contracts of a metered service; gas service with a volume meter but no conversion value for a priced day. Each issue is linked to the config subentry and removed when its cause is gone.

*Consumer example (informative):* a template macro in the user's configuration reads `state_attr('sensor.household_contracts_open_deadlines', 'deadlines')` and creates one task per record with `key` as the task key, `title` as the title and `remind_on` as the date; ticking the task calls `household_contracts.complete_deadline` with the key and a decision. No code of either side imports the other.

## 7 Energy dashboard and statistics

### 7.1 Prices

**ENE-01 Price entity:** Each metered service provides the price entity of IFC-01. Its unit is `<currency>/<meter unit>`, which the Energy dashboard reads by the part after the `/` (18.1). The user selects it as "use an entity with the current price" for the grid import (`electricity`), grid export (`electricity_feed_in`), gas or water source. Because the entity belongs to the service, a supplier switch needs no change in the Energy dashboard [F-16]. The state changes at local midnight when a new period, tax rate or conversion value takes effect, and immediately after an edit that affects today.

The Energy dashboard prices each meter reading with the price in force at that moment and never recalculates the past (R-01). Prices entered late or corrected afterwards therefore do not change Energy dashboard costs already booked; the integration's own cost figures (ENE-02, chapter 13) do follow corrections.

### 7.2 Fixed-cost statistic

**ENE-02 One external statistic per service [F-13, D-11]:** The integration writes the gross fixed costs (CAL-07) of each service as an external long-term statistic through `recorder.statistics.async_add_external_statistics`:

| Metadata | Value |
|---|---|
| `statistic_id` | `household_contracts:fixed_costs_<service_uuid hex>` (ENE-03) |
| `source` | `household_contracts` |
| `name` | "<service name> fixed costs" (updated on rename) |
| `unit_of_measurement` | Household currency |
| `unit_class` | `None` (no converter exists for money) |
| `mean_type` | `StatisticMeanType.NONE` |
| `has_sum` | true |

- One row per day d, from the first contract start of the service up to today: `start` = local midnight of d converted to UTC and floored to the full hour (for time zones with a non-whole-hour offset); `sum` = cumulative gross fixed costs from the first contract start through d; `state` = `sum`. Days without a contract add nothing.
- No rows in the future.
- Shown in statistics graph and statistic cards (period day, week, month, year; type "change"); it is not an entity and not part of the Energy dashboard's own cost view.

**ENE-03 Identifier:** The statistic ID uses only the service UUID, so it contains no name and survives renames.

**ENE-04 Rewrite on change:** Any change that affects day d (contract, period, component, tax period, removal) rewrites all rows from d through today in one import (import updates rows with an existing `start`, 18.1). If the first contract start moves later, rows before the new start are cleared with `recorder.async_clear_statistics(…, start_time, end_time)`. A full rewrite of one service is at most a few thousand rows.

**ENE-05 Daily append and catch-up:** At the daily tick (PAR-06) the row of the new day is written. At setup, rows missing since the last stored row (read with `get_last_statistics` in the recorder's executor) are written, so downtime leaves no gap.

**ENE-06 Removal:** Removing a service leaves its statistic in the recorder; the user can delete it under Developer tools → Statistics. Documented in the README.

## 8 Configuration UI

**CFG-01 Hub flow:** One step: shows the currency taken from the Home Assistant configuration and creates the entry "Household". A second hub is refused (`single_config_entry`). Options: default lead days per kind (PAR-01 to PAR-04).

**CFG-02 Service subentry flow (create):** Steps: name and category (select); for metered categories the meter entity (entity selector filtered on state class `total`/`total_increasing` and a matching device class; optional) or else the meter unit; tax rate from a date (pre-filled only when the Home Assistant country is `DE`: 19 % for all categories except `insurance` and `other`, which start at 0 % and are entered gross; always editable, may be 0); for gas with a volume meter the first conversion values. Then the menu of CFG-03 offers to add the first contract.

**CFG-03 Service menu (subentry reconfigure):** A menu (`async_show_menu`) with: edit service; add, edit, delete contract; add, edit, delete price period of a contract; record price notice; edit tax periods; edit conversion periods (gas). Selections of contracts and periods use select selectors labelled by key and dates. Every step validates the whole service before writing (DAT-12) and shows the affected deadlines on the confirmation step.

**CFG-04 Amount entry:** Amounts are entered with number selectors (box mode, any step) and converted with `Decimal(repr(value))`; a toggle "amounts include tax" (default on for consumer categories) converts gross entries to net with the tax rate in force on `valid_from` and stores the net value with up to PAR-10 decimal places. The confirmation step shows net and gross.

**CFG-05 Texts:** All flow steps, menus, errors, entity names, repair issues, action descriptions and deadline titles exist in English and German. Field descriptions say that `source_ref` is an ID of the user's own records and not a customer or contract number (SEC-02).

## 9 Storage and migrations

**STO-01 Store:** One file `.storage/household_contracts` through `homeassistant.helpers.storage.Store` with `version` and `minor_version`, holding services (keyed by `service_id`) with their tax and conversion periods, contracts, periods, notices and deadline states [D-18]. Writes from flows and actions are saved immediately; deadline state changes from the daily tick use `async_delay_save` (PAR-05). The file is part of every Home Assistant backup.

**STO-02 Versions:** Additive, backward-compatible changes raise `minor_version`; an older release still reads such a file (Home Assistant's `Store` passes a newer minor version through, 18.1). Breaking changes raise `version`; the integration overrides `_async_migrate_func` and migrates step by step from every earlier version. A file with a higher major version than supported fails setup with a clear error (Home Assistant raises `UnsupportedStorageVersionError`) and is never overwritten.

**STO-03 Migration tests:** Every migration has a test that loads a synthetic file of each earlier version and compares the result with an expected file (T-STO-02).

**STO-04 Consistency with subentries:** At setup and on every update listener call (fired when subentries are added or removed, 18.1) the store is reconciled with the subentries: a new subentry gets an empty service record; the record of a removed subentry is deleted together with its deadlines (events `removed`). Removing the hub entry deletes the store file (`async_remove_entry`); the README says so.

## 10 Privacy and security

**SEC-01 Data minimization [F-04]:** There are no fields for customer, contract, meter or market location numbers, addresses or bank details. Supplier and tariff are labels chosen by the user.

**SEC-02 Source reference:** `source_ref` is free text limited to PAR-08 characters, meant for the ID of an entry in the user's own records. It appears in entity attributes and deadline records but never in logs or diagnostics.

**SEC-03 Outputs:** Logs (also at debug level) contain no amounts, names, labels, references or dates of the user's contracts; they contain IDs, counts and error classes. Diagnostics contain versions, counts, categories, validation findings, deadline kinds and states, and no amounts, names, labels, references or dates [D-13]. Events carry no amounts (IFC-02).

**SEC-04 Actions:** Data-changing actions except `complete_deadline` are admin-only (IFC-03). Inputs are validated by schema and size limits (PAR-07 to PAR-10).

**SEC-05 Repository:** GRD-06 applies to code, fixtures, test names, documentation, issues and CI logs. A private-data check (generic patterns plus a local, uncommitted denylist `.private-denylist`, supplied to CI as a secret) runs locally and in CI; it fails on pushes and pull requests from this repository when the secret is missing, and runs with generic patterns only for pull requests from forks.

## 11 Parameters

All values are initial values; changes are documented here.

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-01 | `lead_cancel_by` | 42 days | DLN-05 |
| PAR-02 | `lead_special_cancel_by` | 14 days | DLN-05 |
| PAR-03 | `lead_price_guarantee_end` | 56 days | DLN-05 |
| PAR-04 | `lead_term_end` | 56 days | DLN-05 |
| PAR-05 | `save_delay` | 1 s | STO-01 |
| PAR-06 | `daily_tick` | 00:00:05 local time | DLN-06, ENE-05 |
| PAR-07 | `import_limits` | 100 contracts, 500 price periods, 100 notices per service; 256 KiB per action call | IFC-06, SEC-04 |
| PAR-08 | `source_ref_max` | 200 characters | DAT-06, SEC-02 |
| PAR-09 | `label_max` | 100 characters | DAT-02, DAT-06 |
| PAR-10 | `decimals_max` | 6 decimal places of the currency unit | DAT-09, CFG-04 |

## 12 Quality assurance

**QAS-01 Tools:** pytest in-process (place P) with `homeassistant` and `pytest-homeassistant` pinned to the same target version in `requirements_test.txt`, and Ruff (lint and format). Home Assistant tests run on Linux only (Core 2026.12 needs Python ≥ 3.14.2); locally a script runs Ruff, the private-data check and pytest in a throwaway `python:3.14` container. GitHub Actions on every push and pull request, weekly and on demand: hassfest, Marketplace (HACS) validation, private-data check, Ruff, pytest; on a release tag also the check that the tag equals the manifest version. Third-party actions are pinned to commit SHAs. No coverage quota.

**QAS-02 Test strategy [F-10]:** No separate Home Assistant instance. Tests in P run against the real state machine, recorder (in-memory SQLite), registries, config and subentry flow managers and the energy integration of the target version, with synthetic data only (GRD-06).

- *Calculation:* pure-function tests with table-driven cases for proration (month and year ends, leap years 2024/2028, year 2100 not leap), tax changes inside periods, gas conversion, date arithmetic (month-end clamping, CAL-06 examples) and every deadline kind and preset; each case states its expected value computed independently by hand in the test.
- *Integration:* flows end to end, actions with their errors, entities and their states across a simulated midnight (`freezer`, `async_fire_time_changed`), events, statistic rows read back from the recorder, the Energy dashboard's validation and cost sensor fed with the price entity (18.1), store migrations, restart catch-up.
- *R:* observation only, after an approved installation (QAS-05): entities, the Energy dashboard's validation of the chosen price entities, statistics cards, diagnostics, log without warnings from this integration.

**QAS-03 Release update procedure for a new Home Assistant version:** pin both packages to the new version, run the local script and CI; on a new minor version also run the contract tests (T-ENE-05, T-ARC-02) before raising the tested version in the README. `hacs.json` (`homeassistant`) moves only when support for an older minor version ends.

**QAS-04 Distribution:** Installation through the Marketplace ("Add custom repository" with the public URL). `hacs.json` is required; the Marketplace validation requires brand assets, a repository description and topics, issues enabled, a licence and a valid manifest with `categories`. The version in `manifest.json` equals the release tag (SemVer, tag `v<version>`).

**QAS-05 Deployment to the reference installation:** The first installation on R happens only after all 0.1 tests of place P have passed. Every installation, update and restart on R requires the owner's approval each time. Data on R is entered by the owner (or with the owner's approval through the import action) from the owner's records; nothing of it enters the repository. Rollback: reinstall the previous release; a rollback across a store major version needs the Home Assistant backup taken before the update.

---

# Part B – Functional requirements for later releases

## 13 Costs from meters (0.2)

Refined into an implementation specification before it is built.

- **MCO-01 Consumption costs per price period:** For metered services with a bound meter, the consumption per day is taken from the meter's long-term statistics (`statistics_during_period`, type `change`), priced with the unit price of that day (CAL-04, CAL-05) and written as a second external statistic per service (`variable_costs`), rewritten on change like ENE-04. Together with ENE-02 it gives the complete cost of a service, retroactively correct (R-01).
- **MCO-02 Cost of a price change:** For a price notice, the extra cost from `effective` on is computed from the real consumption since then (new minus old price), shown per notice and in the response of `export_service`.
- **MCO-03 Bonuses:** Per contract: amount, condition text, expected date (date or months after start), status (`expected`, `received`, `forfeited`); a deadline kind `bonus_due` to check receipt.
- **MCO-04 Bill reconciliation:** An action returns the computed costs (fixed, variable, bonuses, tax) for a date range, so the user can compare them with an annual bill.
- **MCO-05 Feed-in remuneration:** Computed like MCO-01 from the export meter, as income.
- **MCO-06 Further cost lines:** Percentage and time-variable grid-fee reductions (§ 14a EnWG modules 2 and 3) if a real case requires them.

## 14 Advance payments and forecast (0.3, optional)

- **ADV-01 Advance payments:** Dated advance payment amounts per contract with their interval.
- **ADV-02 Balance and forecast:** Expected balance at the end of a billing period from MCO-01 and ADV-01, with a documented projection method (linear and same period of the previous year), and a recommended advance payment.

---

# Part C – Release and evidence

## 15 Releases

| Phase / release | Scope | Required tests |
|---|---|---|
| Specification | This document, version 0.1 | – |
| 0 Repository setup | Tooling and CI (QAS-01), private-data check (SEC-05), integration skeleton with the hub flow (CFG-01) and an empty store (STO-01), texts in step (ARC-04) | T-QAS-01, T-SEC-03, T-ARC-01 |
| 0.1 Contracts, prices and deadlines | Part A | All tests of 16.1 in place P |
| First installation on R | With the owner's approval (QAS-05); owner enters or imports the real data | R parts of T-ENE-01, T-ENE-02, T-SEC-01 |
| Own operation | At least two months on R, including one month change and the first real deadline event | T-QAS-02 |
| 0.2 Costs from meters | Chapter 13 | T-MCO (defined with the implementation specification) |
| 0.3 Advance payments and forecast (optional) | Chapter 14 | T-ADV |
| 1.0 | Own operation through one full year of the reference history without manual correction of computed dates or costs | T-QAS-03 |

## 16 Test catalogue

All results are open. Test data in P is synthetic (GRD-06).

### 16.1 Release 0.1

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-ARC-01 | ARC-04, CFG-05 | P | Manifest, `hacs.json`, hassfest; `strings.json`, `translations/en.json`, `translations/de.json` | Valid; identical key sets; `en.json` equals `strings.json` |
| T-ARC-02 | ARC-01, ARC-05 | P | Hub and two services set up; services renamed; contract switched | One hub; one device per service; unique IDs and entity IDs unchanged after rename and switch |
| T-ARC-03 | ARC-03 | P | Setup, edits and daily tick with blocking-call detection | No blocking call in the event loop |
| T-DAT-01 | DAT-12 | P | Overlapping contracts, overlapping periods, period outside contract, missing tax or conversion coverage, text and date limits | Write rejected with the field-specific translated error; nothing stored |
| T-DAT-02 | DAT-12, IFC-07 | P | Gap between periods and between contracts of a metered service | Write accepted; repair issue; issue removed after the gap is closed |
| T-CAL-01 | CAL-01, CAL-03 | P | Per-year and per-month components over full and partial months and years, 2027, 2028, 2100 | Sums equal the hand-computed values exactly; a full year sums to the annual amount |
| T-CAL-02 | CAL-02 | P | Tax rate changes inside a period (synthetic 19 → 7 → 19 %) | Gross values change on the tax dates only; no price period created |
| T-CAL-03 | CAL-05 | P | Gas service with m³ meter, kWh meter, litre meter; factor changes on a date | Price per meter unit as hand-computed; no factor for the kWh meter |
| T-CAL-04 | CAL-06 | P | Month-end clamping, term ends, receipt + N months, last day to give notice (days, weeks, months) | All examples of CAL-06 and a table of edge cases hold |
| T-DLN-01 | DLN-01 | P | Contracts with each renewal type and each legal preset, guarantee, notices of each kind | Exactly the expected deadlines with expected `date`, `effective` |
| T-DLN-02 | DLN-03 | P | Correct notice period, guarantee date and notice date of listed deadlines | Same keys; event `updated`; no duplicates |
| T-DLN-03 | DLN-04 | P | Import of a history with past dates | No past deadline listed, no events; future ones listed with `added` |
| T-DLN-04 | DLN-05, DLN-06 | P | Hub default and contract override of lead days; time advanced over `remind_on`; restart across `remind_on` | `remind_on` correct; one `due` event per key, also after the restart |
| T-IFC-01 | IFC-01 | P | Open-deadlines entity in an English and a German installation | Entity ID `sensor.household_contracts_open_deadlines` in both; records sorted; `deadlines` not in the recorder |
| T-IFC-02 | IFC-02, IFC-05 | P | Event subscription during add, due, update, complete, remove | Event data as specified, with `interface_version`, without amounts |
| T-IFC-03 | IFC-04 | P | `complete_deadline` with each decision on each kind; repeated call; conflicting call; unknown key; non-admin user | Contract `end` and `outcome` as specified; idempotent repeat; errors translated; non-admin allowed |
| T-IFC-04 | IFC-03, SEC-04 | P | Admin-only actions called by a non-admin user | Rejected with `Unauthorized` |
| T-IFC-05 | IFC-06 | P | Export → import round trip; dry run with errors; import over limits | Round trip leaves the store unchanged; dry run writes nothing and lists all findings; limits enforced |
| T-ENE-01 | ENE-01 | P, R | P: Energy dashboard preferences with the price entity for grid import, export, gas (m³ and kWh) and water; energy validation run; cost sensor fed with meter changes. R: validation in the Energy dashboard after installation | No validation issue; cost increments equal consumption × price in force |
| T-ENE-02 | ENE-02, ENE-03 | P, R | P: statistic rows after setup with a history of several contracts; read back with `statistics_during_period`. R: statistics card for one service | One row per day from the first start; `sum` equals the hand-computed cumulative gross fixed costs; metadata as specified |
| T-ENE-03 | ENE-04 | P | Correct a past period, change a past tax rate, move the first start later | Rows from the affected day rewritten; rows before the new start cleared; later sums consistent |
| T-ENE-04 | ENE-05 | P | Time advanced over midnight; restart after a simulated downtime of several days | One new row per day; missing days written at setup; no duplicates |
| T-ENE-05 | 18.1 | P | Contract tests on the target version: price unit parsing, gas unit mismatch validation, `async_add_external_statistics` metadata keys, import update of existing rows, ranged clear, subentry update listener | Behaviour as recorded in 18.1 |
| T-CFG-01 | CFG-01 to CFG-04 | P | All flow steps, menus and errors; gross entry with conversion | Data stored as specified; net value exact to PAR-10 |
| T-STO-01 | STO-01, STO-04 | P | Save, reload, subentry removal, hub removal | Data survives reload; removed service data and deadlines gone with `removed` events; store file deleted with the hub |
| T-STO-02 | STO-02, STO-03 | P | Synthetic files of each earlier version; a file with a higher major version | Migrated as expected; higher major fails setup and the file is unchanged |
| T-SEC-01 | SEC-03 | P, R | P: diagnostics and debug logs of a populated synthetic household. R: downloaded diagnostics | No amount, name, label, reference or date of a contract |
| T-SEC-02 | SEC-01 | P | Flow and import schemas | No field for customer, contract, meter or market location numbers |
| T-SEC-03 | SEC-05 | P | Private-data check with planted patterns; CI without secret on push and on a fork pull request | Planted patterns found; push fails without secret; fork PR runs with generic patterns and a notice |
| T-QAS-01 | QAS-01, QAS-04 | P | CI on a push and on a release tag | All jobs green; tag check fails on a version mismatch |

### 16.2 Later releases

| ID | Covers | Place | Expectation |
|---|---|---|---|
| T-QAS-02 | Own operation | R | Deadlines, events and the task macro worked for at least one real deadline; fixed-cost statistic matches the owner's records for a closed month |
| T-QAS-03 | 1.0 | R | One year without manual correction of computed dates or costs |

## 17 Decisions

### 17.1 Owner decisions

F-01 to F-09 were decided on 2026-12-12 in the planning of the owner's Home Assistant configuration and handed to this repository through `docs/roadmap.md`; F-10 to F-16 were decided on 2026-12-12 for this specification.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-01 | Existing integration or own? | Own integration; Tariffy serves as a reference for ideas only | Price periods, price guarantee and a stable interface to a task system are missing there in principle | No test of Tariffy; ideas taken: follow-up contract, history backfill, forecast (Part B) |
| F-02 | Where and how? | Separate public repository, MIT, English with German UI, HACS, no real data | Nothing household-specific; usable by other households | GRD-06, SEC-05, ARC-04 |
| F-03 | Which contracts? | All household contracts: electricity, gas, water, internet, mobile, insurance and similar | One place for all deadlines | Categories DAT-03 |
| F-04 | Source of truth | The owner's records stay authoritative; the integration keeps only what it calculates with, with an optional reference, never a copy | No two sources drifting apart | GRD-02, SEC-01, SEC-02 |
| F-05 | Price history | Dated periods with valid-from and valid-to, net amount and tax rate, base fee with unit, unit price; separate cost lines | A tax change must be representable; bills split cost lines | DAT-04, DAT-08, DAT-09 |
| F-06 | Ends and price changes | Two ends per contract (price guarantee with type; minimum term with notice period); a price change notice is an event opening a special cancellation window | These are the dates that need a decision | DAT-06, DAT-10, DLN-01 |
| F-07 | Energy dashboard | Unit prices as price entities; the base fee as its own cost series | Home Assistant keeps calculating consumption costs; it has no base fee | ENE-01, ENE-02 |
| F-08 | Task interface | Entity with all open deadlines, event when a deadline appears, action to complete with keep/switched/cancelled; no code dependency on a task integration | The owner's task system reads it generically, first by a template macro, later by a list rule | Chapter 6 |
| F-09 | Name | "Household Contracts", domain `household_contracts`, repository `dotC0Re/household-contracts` | Covers all categories; distinct from "Utility Tariffs" | – |
| F-10 | Test strategy | In-process tests only (place P); production is only observed after an approved installation; no separate instance | Same proven model as the owner's other integration; no second system to maintain | QAS-01, QAS-02, chapter 16 |
| F-11 | Minimum Home Assistant version | 2026.12.0 | Exactly the tested version; 2026.12 changed the schema library (`probatio`) and the Energy dashboard storage | `hacs.json`, ARC-04, QAS-03 |
| F-12 | Configuration model | Hub entry with a subentry per service; data in the integration's own store | One deadline list and one set of actions; same model as the owner's other integration | ARC-01, chapter 8, chapter 9 |
| F-13 | Form of the fixed-cost series | Rewritable external statistic, one row per day from the first contract start | Backfilled history and late corrections come out right; a sensor would start at installation and could not be corrected | ENE-02 to ENE-06 |
| F-14 | Scope of 0.1 and phases | 0.1: contracts, price periods, deadlines interface, price entities, fixed-cost statistic, import; 0.2 costs from meters; 0.3 advance payments and forecast (optional) | Deadlines and Energy dashboard prices are useful at once; costs build on them | Chapter 15 |
| F-15 | Lead time | The integration carries it: `remind_on` per deadline from per-contract overrides or hub defaults; events `added` and `due` | No contract-specific values in the user's configuration | DLN-05, IFC-02 |
| F-16 | What a subentry and its price entity stand for | A service with a chain of contracts; the price entity belongs to the service and stays the same across supplier switches | A switch must not require reconfiguring the Energy dashboard; costs and statistics run on across contracts | ARC-01, ENE-01; deviates from the brief's wording "price entity per contract" (roadmap, deviations) |

### 17.2 Open questions

None for release 0.1.

### 17.3 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-01 | `Decimal` for entry and storage, `Fraction` for computation, rounding only at output | Exact sums; no drift over years of daily amounts |
| D-02 | Per-month and per-year amounts prorated by the days of the actual calendar month or year | Full months and years sum exactly; leap years handled; a supplier dividing by 365 differs by at most one day's share (R-06) |
| D-03 | Tax rates as a dated series per service, not part of a price period | A statutory tax change is not a price change (§ 41 Abs. 6 EnWG) and happened inside price periods (gas 2022-10 to 2024-03) |
| D-04 | Gas conversion values dated per service, factor not rounded | They come from the grid operator, independent of the contract; rounding rules differ by supplier (R-06) |
| D-05 | Date arithmetic after §§ 187, 188 BGB, no weekend shift | Matches the statute texts; lead times cover practical margins |
| D-06 | Deadline keys from `contract_key`, kind and cycle or notice, never from dates | A corrected date updates the task instead of duplicating it |
| D-07 | Deadlines already past when first computed are not listed | Backfilling history must not flood the task system |
| D-08 | One event type with a `change` field | One trigger covers all changes; filters by `event_data` |
| D-09 | `complete_deadline` open to all users, other writing actions admin-only | Ticking a task must work for every household member; data entry stays with admins |
| D-10 | Import replaces a service as a whole; export in the same format | Deterministic round trip for backfilling and review; no merge rules |
| D-11 | Daily statistic rows, gross, one series per service | Fixed costs accrue per day; few rows; gross is what is paid |
| D-12 | `deadlines` attribute not recorded | No history value; avoids the recorder's 16 KiB attribute limit |
| D-13 | Diagnostics without amounts, names, references or dates | Diagnostics are attached to public issues |
| D-14 | No notifications from the integration | Notification rules stay in the user's configuration |
| D-15 | No external Python dependencies; schemas with `probatio` | Home Assistant 2026.12 standard |
| D-16 | Identifiers from UUIDs; fixed English entity ID suggestion for the open-deadlines entity | Language- and name-independent interface (Tariffy's entity IDs depend on name and language) |
| D-17 | Several `unit_price` components summed; no time-of-use prices in 0.1 | Covers energy plus grid share and water plus wastewater with one Energy dashboard price |
| D-18 | Subentry holds only service master data; everything else in one store file | Config entries are not meant for growing histories; one file migrates as a whole |

## 18 Status and risks

### 18.1 Verified facts (2026-12-12)

**Home Assistant Core 2026.12.2** (tag `2026.12.2`, commit `9bb855b`), source read:

- `pyproject.toml`: version 2026.12.2, `requires-python >= 3.14.2`; `probatio==0.13.0` is the schema library, `voluptuous` is banned by the lint rules.
- Energy (`components/energy`): store version 1.5; grid sources are unified (`stat_energy_from`, `entity_energy_price`, `entity_energy_price_export`); `cost_adjustment_day` was removed in 2026.12. The cost sensor (`EnergyCostSensor`, device class `monetary`, state class `total`) adds (reading − last reading) × price of the price entity's current state on every meter change, so past costs never change. The price unit is the part of the price entity's unit after `/`; unknown units are treated as the default unit. Validation reports a price entity whose unit does not end in an allowed unit, and a gas price per energy unit for a volume meter or vice versa (`gas_price_unit_mismatch`); volume units are converted, energy and volume are not.
- Recorder: `async_add_external_statistics(hass, metadata, statistics)` requires `statistic_id` `<domain>:<id>` with `source` equal to the domain, and metadata keys `mean_type` and `unit_class`; `unit_class` `None` is allowed (no converter for money); rows must start at the top of an hour and be time-zone aware. Import updates existing rows with the same `start` and inserts the others. `Recorder.async_clear_statistics(statistic_ids, start_time=…, end_time=…)` clears a range. `get_last_statistics` and `statistics_during_period` exist with the expected parameters.
- Sensor: device class `monetary` allows only state class `total`; device class `date` exists. Recorder state attributes larger than 16384 bytes are not stored.
- Config entries: `ConfigSubentryFlow`, `async_get_supported_subentry_types`, subentry reconfigure (`_get_reconfigure_subentry`), `async_update_and_abort`; adding, updating or removing a subentry fires the entry's update listeners. Entities are added to a subentry with `config_subentry_id`. `async_show_menu` exists in `data_entry_flow`.
- Storage: `Store(hass, version, key, minor_version=…)`; on a version mismatch `_async_migrate_func(old_major, old_minor, data)` is called; a newer minor version with the same major version is passed through when the migration raises `NotImplementedError`; a higher major version raises `UnsupportedStorageVersionError`.
- Core: `hass.services.async_register(…, supports_response=SupportsResponse.…)`, `hass.bus.async_fire`, `async_register_admin_service`, `issue_registry.async_create_issue(…, config_subentry_id=…)`, `async_track_time_change`; an entity may suggest its entity ID by setting `entity_id` before it is added.

**Statute texts** (gesetze-im-internet.de, read on 2026-12-12): § 41 Abs. 5 EnWG (price changes notified at least one month ahead to household customers; termination without notice effective when the change takes effect), § 41 Abs. 6 EnWG (no notice and no termination right for unchanged pass-through of statutory VAT changes), § 41a Abs. 4 EnWG (fixed-price contracts; no unilateral price change rights during the guarantee), § 56 TKG (initial term at most 24 months; after it, termination at any time with one month's notice), § 57 TKG (termination within three months of receipt of the change notice, effective not before the change; notice one to two months ahead), § 309 Nr. 9 BGB (at most two years initial term, tacit extension only for an indefinite period with at most one month's notice), § 14a EnWG (grid-fee reductions are set by the regulator, not by the statute). Not read: § 30 MsbG and the transitional rule of Art. 229 EGBGB (pages unavailable); neither is needed for a computed date in 0.1.

### 18.2 Open work

- Phase 0 (repository setup) is next. No code exists.
- Before 0.2: refine chapter 13 into an implementation specification with real-data checks on R (aggregated statements only).

### 18.3 Risks

| ID | Risk | Handling | Decided by |
|---|---|---|---|
| R-01 | The Energy dashboard prices readings at the time of reading; backfilled or corrected prices and days without a contract never change its costs | Documented (ENE-01); the integration's own figures (ENE-02, 0.2 MCO-01) follow corrections; a later option is a complete cost statistic usable as the Energy dashboard's cost statistic | Accepted for 0.1 |
| R-02 | Energy dashboard or recorder interfaces change between minor versions (2026.12 changed both) | Contract tests T-ENE-05 per minor version (QAS-03); minimum version pinned to the tested one [F-11] | Ongoing |
| R-03 | `probatio` is new in Core and may still change | Use only what Core's own integrations use; tests on every pin update | Ongoing |
| R-04 | `pytest-homeassistant` is young and may lag behind a release | Exact pins; fallback to installing it from the Core tag archive | Ongoing |
| R-05 | Legal rules change, or users outside Germany need other rules | Presets only fill defaults; every computed input is editable; `window` preset for other rules | Ongoing |
| R-06 | Computed amounts differ slightly from bills (365-day division, rounded gas factor, rounded gross prices) | Exact documented rules (CAL-03, D-04); 0.2 reconciliation (MCO-04) shows deviations; adjust if a real bill demands it | Accepted |
| R-07 | Entering a long history through flows is laborious and error-prone | Import with dry run and export round trip (IFC-06) | Handled |
| R-08 | The insurance contract law's own termination rules (VVG) were not checked | Insurance uses preset `none`; the user may choose `window`; checked before a dedicated preset is added | Open, not needed for 0.1 |
| R-09 | Removing the hub deletes the store | Documented; Home Assistant backups contain the file | Accepted |
| R-10 | Real data leaks into the public repository (fixtures, issues, logs) | GRD-06, SEC-03, SEC-05; diagnostics without amounts and names | Ongoing |

## 19 Glossary

| Term | German | Meaning here |
|---|---|---|
| Service | Versorgung, Dienst | A supply or subscription of the household served by successive contracts; one subentry |
| Contract | Vertrag | One agreement with one supplier, with term, prices and deadlines |
| Base fee | Grundpreis | Fixed amount per day, month or year |
| Unit price | Arbeitspreis | Price per billing unit (kWh, m³) |
| Metering charge | Messstellenbetrieb (Entgelt) | Fixed charge for the meter |
| Grid-fee reduction | Netzentgeltreduzierung (§ 14a EnWG) | Reduction for controllable devices |
| Feed-in remuneration | Einspeisevergütung | Payment per kWh fed into the grid |
| Price guarantee | Preisgarantie | Period in which prices do not change; `full` (all but taxes), `restricted` (taxes, levies and surcharges excluded), `energy_only` (only the energy share fixed), `fixed_price` (§ 41a Abs. 4 EnWG) |
| Minimum term | Mindestlaufzeit, Erstlaufzeit | Initial term of the contract |
| Notice period | Kündigungsfrist | Time before a term end by which a cancellation must arrive |
| Special cancellation | Sonderkündigung | Termination without notice after a unilateral change |
| Price notice | Preisänderungsmitteilung | Letter announcing a price or terms change |
| Calorific value, z-number | Brennwert, Zustandszahl | Gas conversion from m³ to kWh |
| Advance payment | Abschlag | Regular payment towards the annual bill (Part B) |
| Deadline | Frist | Last day to act, with key, kind and reminder date |

## 20 References

- Home Assistant Core source, tag `2026.12.2`: `homeassistant/components/energy/{data,sensor,validate}.py`, `homeassistant/components/recorder/statistics.py`, `homeassistant/components/recorder/core.py`, `homeassistant/components/sensor/const.py`, `homeassistant/config_entries.py`, `homeassistant/helpers/{storage,entity_platform,issue_registry,event,service}.py`.
- Statutes: EnWG §§ 14a, 41, 41a; TKG §§ 56, 57; BGB §§ 187, 188, 309 Nr. 9 – https://www.gesetze-im-internet.de/
- Tariffy wiki (ideas only): https://github.com/weskona/tariffy/wiki
- Marketplace (HACS) documentation for custom repositories.

## 21 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-12 | First version: scope, data model, calculation, deadlines, interface, Energy dashboard and statistics, configuration, storage, privacy, quality assurance, phases; owner decisions F-10 to F-16 |
