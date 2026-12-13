# Household Contracts – Specification

| | |
|---|---|
| **Version** | 0.3 (document version, independent of the software version) |
| **Date** | 2026-12-13 |
| **Status** | Binding specification for release 0.1, which is built (18.2). Version 0.3 adds the decisions taken while implementing 0.1 (D-26 to D-30) and the clarifications found there. Home Assistant facts are checked against Core 2026.12.2 (18.1). |
| **Integration domain** | `household_contracts` |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0 [F-11] |
| **Scope of use** | Private households; one household per Home Assistant installation |
| **Language** | Everything in the repository is English. The user interface is English with a German localization. |

**Contents:** 0 Conventions · 1 Foundations · **Part A – Release 0.1:** 2 Architecture · 3 Data model · 4 Calculation · 5 Deadlines · 6 Interface · 7 Energy dashboard and statistics · 8 Configuration UI · 9 Storage · 10 Privacy and security · 11 Parameters · 12 Quality assurance · **Part B – Outlook:** 13 Later releases · 14 Removed identifiers · **Part C – Release and evidence:** 15 Required tests per release · 16 Test catalogue · 17 Decisions · 18 Status and risks · 19 Glossary · 20 References · 21 Change history

---

## 0 Conventions

| Kind | Format | Rule |
|---|---|---|
| Requirement | `ARE-NN` | Area code of the chapter: GRD 1, ARC 2, DAT 3, CAL 4, DLN 5, IFC 6, ENE 7, CFG 8, STO 9, SEC 10, QAS 12 |
| Test | `T-ARE-NN` | Code of the area mainly tested; numbers independent of requirement numbers |
| Parameter | `PAR-NN` + name | Initial values only in chapter 11 |
| Owner decision / developer decision / risk | `F-NN` / `D-NN` / `R-NN` | Chapter 17.1 / 17.2 / 18.3; marked [F-NN], [D-NN] in the text |

Identifiers are never reused; removed ones are listed in chapter 14.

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

Household Contracts is a custom integration for Home Assistant, distributed through the Marketplace (HACS), that keeps the household's supply and service contracts – electricity, gas, water, district heating, internet, mobile, insurance and similar – with a dated price history. It exposes the price in force to the Energy dashboard, books the fixed costs into the long-term statistics, and reports the deadlines that need a decision: end of a price guarantee, last day to cancel, special cancellation after a price change, and the end of a contract without a follow-up. Deadlines are offered through a generic interface (entity, event, actions) for any task system or automation [F-08]. Own public repository, MIT licence, local data only [F-02].

### 1.2 Scope of release 0.1

- Services (one per supply or subscription), each with a chain of successive contracts [F-16].
- Per contract: term, notice period, renewal, price guarantee, special-cancellation preset, dated price periods with net amounts, price notices.
- Per service: dated tax rates; for gas measured in m³, dated conversion values.
- Price entity for electricity, feed-in, gas and water services (Energy dashboard).
- Fixed costs per service as a rewritable long-term statistic [F-13].
- Deadlines with the open-deadlines entity, events, and actions to complete and reopen them.
- Config flow and subentries, history import and export, versioned storage, diagnostics, English and German texts.

### 1.3 Out of scope

- A second record of the household's documents: no copies of contracts, invoices or letters, no customer, contract, meter or market location numbers, no bank details. The owner's records stay authoritative [F-04].
- Binding a meter entity and costs from meter readings (0.2, chapter 13); tariff comparison or catalogues; dynamic, time-of-use or tiered prices.
- Sending notifications [D-14]; a code dependency on any task integration [F-08]; a deadlines calendar.
- Legal advice: presets only fill defaults, every computed input is editable.
- Changing the Energy dashboard's own cost calculation (R-01).
- Several households or currencies per installation; a separate development instance [F-10]; own backup and restore (data is in the configuration directory and in Home Assistant backups).

### 1.4 Principles

- **GRD-01 Works with Home Assistant:** Prices reach the Energy dashboard as price entities; Home Assistant keeps calculating consumption costs [F-07]. The integration adds price periods, fixed costs and deadlines.
- **GRD-02 One source of truth per fact:** The integration stores only the numbers and dates it calculates with, each optionally with a reference to the source document (`source_ref`), never a copy [F-04].
- **GRD-03 Exact and explainable:** Amounts are computed exactly and rounded only for output (CAL-01); every computed date follows from stored inputs and a rule in chapter 4 or 5.
- **GRD-04 Stable interfaces:** Unique IDs, statistic IDs and deadline keys never depend on names or the UI language (ARC-05, DLN-03).
- **GRD-05 No silent changes:** Contract data changes only through the user's flows and actions; deadline state and statistics follow the stored data deterministically.

---

# Part A – Release 0.1

## 2 Architecture

```mermaid
flowchart LR
  U[Config and subentry flows] --> S[(.storage/household_contracts)]
  A[Actions] --> S
  S --> C[Calculator: prices, fixed costs, deadlines]
  C --> E[Entities]
  C --> T[Recorder: statistic per service]
  C --> V[Event household_contracts_deadline]
  E --> ED[Energy dashboard]
  E --> TS[Task system, automations]
  V --> TS
  TS -->|complete_deadline| A
```

**ARC-01 Configuration model [F-12, F-16]:** One config entry, the hub ("Household"), per installation (`single_config_entry`); it owns the store, the calculator, the open-deadlines entity and the actions. Each service ("Electricity", "Car insurance") is a config subentry of type `service` with its own device and holds the chain of its contracts; a supplier switch adds a contract and changes no entity.

**ARC-02 Runtime and recomputation [D-23]:** A runtime object in `entry.runtime_data` holds the model, the calculator, the daily tick and the entities; it lives from setup to unload of the hub. A store change made by a flow or an action triggers recomputation of deadlines, entities and statistics directly. Adding, changing or removing a subentry reloads the hub entry (`async_schedule_reload`). A service's `category` cannot be changed after creation.

**ARC-03 Event loop only:** All computation runs in the event loop and is small. Statistic writes are queued through the recorder's import functions; recorder reads run in the recorder's executor. No threads of its own.

**ARC-04 Package and distribution [D-15]**

- No external Python dependencies; schemas use `probatio` (18.1).
- `manifest.json`: `domain`, `name` "Household Contracts", `config_flow: true`, `integration_type: "hub"`, `single_config_entry: true`, `iot_class: "calculated"`, `dependencies: ["recorder"]`, `categories: ["energy.energy_prices", "finance"]`, `codeowners`, `documentation`, `issue_tracker`, `version` equal to the release tag (SemVer, tag `v<version>`).
- Brand assets `brand/icon.png` (256 × 256) and `brand/icon@2x.png` (512 × 512).
- Texts in `translations/en.json` and `translations/de.json` with equal key sets; no `strings.json` (18.1).
- `hacs.json` with `name` and `homeassistant: "2026.12.0"` [F-11]. The repository has a description, topics, issues enabled and the licence, as the Marketplace validation requires. Installation as a custom repository in the Marketplace.

**ARC-05 Stable identifiers [D-16]:** Services, contracts, price periods and notices get a UUID once. Entity unique IDs are `<service_uuid>_<entity_key>` (hub entities: `<entry_id>_<entity_key>`). Each contract gets a `contract_key` `<category>_<n>` with a running number per category and installation, assigned at creation, never changed and never reused, also after a deletion (STO-01). A notice's short ID is the first 8 hex digits of its UUID, extended by further digits on a collision within the contract. Keys and short IDs are identifiers, not labels (SEC-03).

**ARC-06 Dates and time:** Contract data uses calendar dates in the Home Assistant time zone. "Today" is the local date. A dated change takes effect at local midnight at the start of its date. The daily tick runs at 00:00:00 local time.

## 3 Data model

```mermaid
erDiagram
  SERVICE ||--o{ TAX_PERIOD : has
  SERVICE ||--o{ CONVERSION_PERIOD : "gas in m3"
  SERVICE ||--o{ CONTRACT : chain
  CONTRACT ||--o{ PRICE_PERIOD : has
  PRICE_PERIOD ||--|{ COMPONENT : has
  CONTRACT ||--o{ PRICE_NOTICE : has
  CONTRACT ||--o{ DEADLINE_STATE : has
```

The subentry holds only the service master data (DAT-02); everything else is in the store (chapter 9) [D-18].

**DAT-01 Household:** Currency (ISO 4217, from `hass.config.currency` at setup, stored) and default lead days per deadline kind (PAR-01 to PAR-04, hub options).

**DAT-02 Service (subentry data):** `service_id` (UUID, also the subentry `unique_id`), `name` (≤ PAR-09, the subentry title), `category` (DAT-03, immutable), and for gas `gas_unit` (`kWh` or `m³`: what the gas meter counts).

**DAT-03 Categories**

| Category | Unit prices | Price entity unit | Special-cancellation preset | Tax pre-fill (country DE) | Energy dashboard |
|---|---|---|---|---|---|
| `electricity` | yes | `<currency>/kWh` | `energy_de` | 19 % | Grid import price |
| `electricity_feed_in` | yes | `<currency>/kWh` | `none` | 0 % | Grid export price |
| `gas` | yes | `<currency>/<gas_unit>` | `energy_de` | 19 % | Gas price |
| `heat` | yes (used from 0.2) | none in 0.1 | `none` | 19 % | – |
| `water` | yes | `<currency>/m³` | `none` | 7 % | Water price |
| `internet`, `mobile` | no | – | `telecom_de` | 19 % | – |
| `insurance` | no | – | `window`, 1 month | 0 % (amounts gross) | – |
| `other` | no | – | `none` | 0 % | – |

Water cannot be switched; a fee change by statute is a new price period without a notice. The tax pre-fill applies only when the Home Assistant country is `DE` and is always editable.

**DAT-04 Tax period (per service):** `valid_from` (unique per service, identifies the period), `rate` (percent, Decimal, 0 to 100), `source_ref`. The rate on a day is the one with the latest `valid_from` on or before it. A tax change is not a price change: no price period, no notice, no special cancellation (§ 41 Abs. 6 EnWG) [D-03].

**DAT-05 Conversion period (gas in m³):** `valid_from` (as in DAT-04), `calorific_value` (kWh/m³), `z_number`, `source_ref`. Factor = calorific value × z-number, not rounded [D-04].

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
| `lead_days` | Optional overrides per kind (DLN-05) |
| `outcome` | `keep`, `switched`, `cancelled` or unset; set by IFC-04 |
| `source_ref` | ≤ PAR-08, optional (GRD-02) |

Contracts of one service must not overlap; gaps are allowed (DAT-12).

**DAT-07 Special-cancellation presets** (statutes: 18.1)

| Preset | Last day to declare (`date`) | Earliest contract end |
|---|---|---|
| `energy_de` | Day before the change takes effect (§ 41 Abs. 5 S. 4 EnWG) | Day before the change takes effect |
| `telecom_de` | Receipt + 3 months (§ 57 Abs. 1 S. 2 TKG) | Day before the change takes effect (§ 57 Abs. 1 S. 3 TKG: not before it) |
| `window` | Receipt + `special_window` | Day before the change takes effect |
| `none` | No special cancellation | – |

**DAT-08 Price period (per contract):** `period_id`, `valid_from` (on or after the contract start), `valid_to` (inclusive, optional; open means until the day before the next period or the contract end), `components` (at least one), `source_ref`. Periods of a contract must not overlap. A period starting after the contract end is kept but inactive; it counts for nothing and is marked as inactive in the flow [D-19].

**DAT-09 Component:** `kind` (`unit_price`, `base_fee`, `metering`, `grid_reduction`, `other_fixed`), `net` (Decimal, entered with ≤ PAR-10 decimal places, stored and imported with ≤ 10 (CFG-04); `grid_reduction` negative), `basis` (`per_unit` for `unit_price` only; `per_day`, `per_month`, `per_year` for the others), `taxed` (default true), `label` (for `other_fixed`). `unit_price` is allowed only for categories with unit prices (DAT-03) and is per kWh (gas included, CAL-05) or per m³ (water); several are summed (energy plus grid share, fresh water plus wastewater) [D-17]. `grid_reduction` is a flat reduction such as module 1 under § 14a EnWG.

**DAT-10 Price notice (per contract):** `notice_id`, `received`, `effective` (date the change takes effect), `kind` (`increase`, `decrease`, `terms`), `special_cancellation`, `period_id` (optional), `source_ref`. Unset `special_cancellation` means the default: true for `increase` and `terms` unless the preset is `none`; false for `decrease` (a practical default; the user may set it) [D-20]; false for an `increase` effective on or before `guarantee_until` of a `fixed_price` contract (§ 41a Abs. 4 S. 4 EnWG).

**DAT-11 Deadline state (per contract):** Per deadline key: `first_listed`, `due_fired`, `completed` (date), `decision`, `skipped` (DLN-04), and for a completion that changed the contract the previous `end` and `outcome` (IFC-08).

**DAT-12 Validation:** Every write through a flow or action validates the affected service as a whole.

- *Rejected* with a translated message naming the field: overlapping contracts or periods; an ID, `contract_key` or tax or conversion `valid_from` used twice (IDs and keys across all services); a period starting before its contract; a taxed component on an active day without a tax period; a gas service in m³ with an active priced day without a conversion period; `unit_price` on a category without unit prices; renewal rules of DAT-06 violated; dates outside 2000-01-01 to 2099-12-31; text limits.
- *Accepted with a repair issue* (IFC-07): days without an active price period inside a contract (before the first, between or after the last period), and gaps between contracts of a service with a price entity.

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

## 5 Deadlines

**DLN-01 Kinds**

| Kind | `date` (last day to act) | `effective` |
|---|---|---|
| `cancel_by` | Last day to give `notice_period` before Eₖ (CAL-06) | Eₖ |
| `special_cancel_by` | DAT-07 | Notice `effective` |
| `price_guarantee_end` | `guarantee_until` | Day after `guarantee_until` |
| `term_end` | Known last day: `end`, else E₁ for renewal `none` | Same day |

Which deadlines a contract has (M = `minimum_term` or `first_term_end` given):

| Renewal | M | `end` set | Deadlines |
|---|---|---|---|
| `indefinite` | yes | no | `cancel_by` for E₁ |
| `indefinite` | no | no | none (cancellable any time with `renewal_notice`) |
| `fixed` | yes | no | `cancel_by` for each Eₖ (DLN-04) |
| `none` | yes | no | `term_end` at E₁ |
| any | – | yes | `term_end` at `end` |

In addition: `special_cancel_by` per notice with `special_cancellation` whose `effective` is not after the contract's known last day; `price_guarantee_end` when `guarantee_until` is set and not after the known last day. `term_end` exists only while the service has no contract starting after it [F-20].

**DLN-02 Deadline record:** `key`, `kind`, `title`, `date`, `remind_on`, `effective`, `service`, `service_id`, `contract`, `contract_key`, `contract_id`, `guarantee_type` (for `price_guarantee_end`), `notice_id` (for `special_cancel_by`), `source_ref` (if set), `due` (`remind_on` ≤ today), `overdue` (`date` < today). Dates as `YYYY-MM-DD`. `title` is "<service>: <kind label> (<supplier>)", composed in code with the kind label from the integration's translations (`selector.deadline_kind`) in the system language; a change of language, service name or supplier gives an `updated` event.

**DLN-03 Stable keys [D-06]:** `<contract_key>.<kind>` for one-off kinds, `<contract_key>.cancel_by.<k>` for the k-th term end, `<contract_key>.special_cancel_by.<notice short ID>`. A key never changes when its dates change.

**DLN-04 Lifecycle**

- A deadline is listed when it exists (DLN-01) and is not completed or skipped.
- A deadline whose `date` is already past when it is first computed (history, import) is stored as `skipped`, without decision and without event [D-07]. For `fixed` renewal only cycles from the first one whose `date` is not past are considered; earlier cycles get no record. Only the next cycle is listed; the following one appears when it is completed or removed.
- A listed deadline stays listed, `overdue`, after its `date`. `cancel_by` and `special_cancel_by` are removed when both their `date` and their `effective` have passed (the chance is gone; with `telecom_de` or `window` the `date` can lie after `effective`) [F-24]; the others stay until completed.
- A deadline is removed without completion when its basis disappears (contract or notice deleted, `guarantee_until` cleared, `end` set before it, a following contract entered for `term_end`).
- A completed key is listed again only through IFC-08.

**DLN-05 Lead time [F-15]:** `remind_on` = `date` − lead days (contract override, else hub default PAR-01 to PAR-04; each 0 to 3650 days). For `special_cancel_by`, `remind_on` is not before the notice's `received` date [F-23]. A deadline first listed with `remind_on` already reached gets `added` and then `due` in the same evaluation. Changing the lead time after `due` fired fires no second `due`.

**DLN-06 Evaluation [D-22]:** Deadlines are recomputed after every store change, at setup and at the daily tick. Differences to the previous result produce events (IFC-02). Events from the evaluation at setup are fired through `async_at_started`, after automations have armed their triggers (18.1). `first_listed` and `due_fired` are stored when the event is fired, so a `due` reached while Home Assistant was down is fired once after the start; likewise a key that stopped being listed meanwhile fires `completed` or `removed`.

## 6 Interface

**IFC-01 Entities**

| Entity | Device | State | Notes |
|---|---|---|---|
| Open deadlines | Hub | Number of listed deadlines | Attributes `deadlines` (DLN-02 records sorted by `date`, then `key`; not recorded [D-12]) and `interface_version`. Entity ID `sensor.household_contracts_open_deadlines` in every language [D-16] |
| Price | Service with a price entity (DAT-03) | Gross price per unit in force today (CAL-04, CAL-05); `unknown` without one | Unit from DAT-03; state class `measurement`; display precision 4; attributes `valid_from`, `contract_key`, `net`, `tax_rate`, `factor` (gas in m³) |
| Contract | Service | `supplier` + `tariff` of the contract in force; `unknown` without one | Attributes `contract_key`, `start`, `end`, `next_possible_end`, `notice_period`, `guarantee_type`, `guarantee_until`, `outcome`, `source_ref` |
| Next deadline | Service | `date` of the service's earliest listed deadline | Device class `date`; attributes `key`, `kind` |

`next_possible_end` is the earliest last day a cancellation given today can reach: `end` if set; otherwise the next Eₖ whose `cancel_by` date is not past; otherwise, for `indefinite`, the later of E₁ and today + `renewal_notice` (CAL-06). Entity names come from translation keys; the service device carries the service name. The Price entity has no device class (`monetary` allows only `total`, 18.1), the open-deadlines entity no state class; numeric attributes are floats, `notice_period` is `{number, unit}`; Price and Contract attributes are empty while the state is `unknown`.

**IFC-02 Event `household_contracts_deadline` [D-08]:** data `{"change": …, "deadline": <DLN-02 record>, "interface_version": 1}`, with `decision` for `completed`. `change` is `added` (listed for the first time, or again after IFC-08 or after a removal), `due` (`remind_on` reached, once per key), `updated` (`date`, `remind_on`, `effective` or `title` changed, compared with the records last fired [D-28]), `completed` or `removed` (DLN-04). `first_listed` (DAT-11) is set when `added` fires and cleared when `completed` or `removed` fires; `due_fired` is kept. Events carry no amounts. A `completed` or `removed` event whose basis is gone after a restart (for example a deleted notice) carries only the identifying fields `key`, `kind`, `service`, `service_id`, `contract_key` and, while the contract exists, `contract` and `contract_id`; a service removed while the hub was unloaded has an empty `service` [F-25].

**IFC-03 Actions:** registered in `async_setup`; invalid input or an unloaded hub gives a translated `ServiceValidationError`; inputs are bounded by PAR-07 to PAR-10, `key` and `service` to 1 to 200 characters; `service` is the service UUID or its device ID. Responses carry `interface_version`.

| Action | Admin only | Response | Purpose |
|---|---|---|---|
| `household_contracts.complete_deadline` | no [D-09] | optional | IFC-04 |
| `household_contracts.reopen_deadline` | yes [F-19] | optional | IFC-08 |
| `household_contracts.import_history` | yes | optional | IFC-06 |
| `household_contracts.export_history` | yes | only | IFC-06 |

**IFC-04 `complete_deadline` [D-24]:** fields `key`, `decision` (`keep`, `switched`, `cancelled`), `end` (date, optional: the contract's last day).

| Kind | `keep` | `switched` / `cancelled` |
|---|---|---|
| `cancel_by` | Contract continues; for `fixed` the next cycle is listed | `end` = given `end`, default Eₖ |
| `special_cancel_by` | Contract continues | `end` = given `end`, default the day before the later of the notice `effective` and tomorrow |
| `price_guarantee_end` | Contract continues | `end` required (a guarantee end gives no termination right) |
| `term_end` | Rejected | `end` unchanged (set to E₁ if unset); a given `end` is rejected |

`switched` and `cancelled` set `outcome`, `keep` leaves it unchanged; a given `end` must not lie before the contract start. After the change, deadlines are recomputed: those that no longer exist are removed, and a `term_end` appears if no following contract exists [F-20]. A repeated call with the same decision returns the stored result; another decision for a completed key is rejected. The response contains the completed deadline and the contract's `end` and `outcome`.

**IFC-05 Interface version:** Deadline record, event data and action fields form interface version 1. Adding fields is compatible; any other change raises `interface_version`.

**IFC-06 Import and export [D-10]:** `export_history` returns a service's tax periods, conversion periods and contracts with periods, components, notices, `outcome` and deadline states, in a mapping with `format_version` (1), `service_id`, `category` and the field names of chapter 3, unknown keys included. `import_history` (with `dry_run`) replaces that data of a service as a whole after full validation (DAT-12); `format_version` must be 1, a given `category` must match, `service_id`, `name` and `gas_unit` are ignored; entries with IDs keep them and their deadline states (taken from the store if left out), a known contract keeps its `contract_key`, entries without get new ones; past deadlines are skipped (DLN-04). An export imported unchanged leaves the store unchanged. The response has `dry_run` and `changes`; a dry run adds `valid`, all `findings` [D-26], `gaps` and the `deadlines` listed and skipped. Limits PAR-07.

**IFC-07 Repair issues** (not fixable, linked to the subentry, removed when the cause is gone): currency changed in Home Assistant after setup (`currency_changed`); a service with a price entity has no price today (`no_price_<service_id>`); a gap of DAT-12 (`period_gap_<service_id>`, `contract_gap_<service_id>`; one issue per service and gap kind lists all its gaps).

**IFC-08 `reopen_deadline` [F-19]:** field `key`. Clears the completion of a completed key, restores the contract's `end` and `outcome` stored at completion (DAT-11) if the completion changed them, validates the service and recomputes; the key is listed again with event `added` unless DLN-04 removes it. Skipped keys and listed keys are rejected. The response contains `key`, `restored_contract`, `end` and `outcome`.

*Consumer example (informative):* a template macro reads `state_attr('sensor.household_contracts_open_deadlines', 'deadlines')` and creates one task per record with `key` as task key, `title` and `remind_on` as task date; ticking the task calls `complete_deadline`. Neither side imports the other's code.

## 7 Energy dashboard and statistics

**ENE-01 Price entity:** The user selects the price entity (IFC-01) as the entity with the current price for grid import, grid export, gas or water. Because it belongs to the service, a supplier switch needs no change there [F-16]. Its state changes at local midnight when a period, tax rate or conversion value takes effect, and at once after an edit that affects today. The Energy dashboard converts between units of the same kind (m³ and litres, kWh and Wh) and prices each meter change with the price at that moment, never recalculating the past (18.1). Consequently: corrections of past prices do not change booked Energy dashboard costs (R-01); consumption during a gap (`unknown`) or a downtime is priced with the first price in force afterwards; during a gap the Energy validation reports the price entity as non-numeric.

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

## 8 Configuration UI

**CFG-01 Hub flow:** One step showing the currency from the Home Assistant configuration; creates "Household". A second hub is refused. Options: default lead days (PAR-01 to PAR-04).

**CFG-02 Service create flow [F-18]:** Name, category and, for gas, `gas_unit`. It creates only the subentry with this master data; everything else is added through "Reconfigure".

**CFG-03 Service reconfigure menu:** A menu with: rename service; add, edit, delete tax periods (the first pre-filled per DAT-03); conversion periods (gas in m³); contracts; price periods of a contract; price notices of a contract. Contracts and periods are chosen by key and dates. Each step validates the whole service (DAT-12) and shows the deadlines that will be added, changed or removed (past ones, which would be skipped, are not shown). Setting a contract `end` marks later periods as inactive (DAT-08). Reconfigure needs the loaded hub; flow shape [D-27].

**CFG-04 Amount entry [D-21]:** Number selectors (box mode, step `any`), converted with `Decimal(repr(value))`, at most PAR-10 decimal places. With "amounts include tax" (per component, default on, no effect for untaxed components) a gross entry is converted to net with the tax rate on `valid_from`, rounded half-even to 10 decimal places, so the gross shown afterwards equals the entry at display precision; without a tax rate on `valid_from` the entry is refused. Editing shows the stored net as gross; an unchanged amount keeps the stored net. The confirmation step shows net and gross with up to PAR-10 decimal places.

**CFG-05 Texts:** Flow steps, menus, errors, entity names, repair issues, action descriptions and deadline kind labels in English and German. Labels composed in code (deadline titles, item lists in flows) use the system language; flows do not know the browser language. The `source_ref` field description says it is an ID of the user's own records, not a customer or contract number.

## 9 Storage

**STO-01 Store:** One file `.storage/household_contracts` (`helpers.storage.Store` with `version` and `minor_version`) with all services' tax and conversion periods, contracts, periods, notices and deadline states, saved immediately after each change. It is part of every Home Assistant backup. Content: `services` (per `service_id` a record with `tax_periods`, `conversion_periods` and `contracts`, each contract with `price_periods`, `notices` and `deadline_states`; a missing collection is empty) and `contract_numbers` (highest number handed out per category, ARC-05). Store version 1.1; `contract_numbers` was added without a minor-version change because no release had been published.

**STO-02 Versions:** Additive changes raise `minor_version`: the migration override raises `NotImplementedError` for a newer minor version, so an older release reads the file; unknown keys are kept on save; minor migrations are idempotent, because a newer file saved by an older release is migrated again (18.1). Breaking changes raise `version` and migrate step by step from every earlier version, each with a test from the first migration on. A higher major version fails setup and the file stays unchanged.

**STO-04 Consistency with subentries:** At setup the store is reconciled with the subentries: a new subentry gets an empty service record; the record of a removed subentry is deleted with its deadlines (`removed` events) and its statistic (ENE-06). Removing the hub deletes the store file and clears all statistics of the integration (`async_remove_entry`); the README says so.

## 10 Privacy and security

**SEC-01 Data minimization [F-04]:** No fields for customer, contract, meter or market location numbers, addresses or bank details. Supplier and tariff are labels chosen by the user.

**SEC-02 Source reference:** `source_ref` is free text ≤ PAR-08 for an ID in the user's own records; it appears in entity attributes and deadline records, never in logs or diagnostics.

**SEC-03 Outputs [D-13]:** Logs (also debug) and diagnostics contain no amounts, names, labels, references or dates of the user's contracts; they may contain IDs (UUIDs, `contract_key`, deadline keys), counts, categories, kinds, states and error classes. Events carry no amounts.

**SEC-05 Repository [F-17]:** The repository, its issues, fixtures, test names, logs and documentation contain no customer, contract, meter or market location numbers, no supplier invoices, prices or consumption of the owner's household, no addresses, tokens or details of the owner's home; test data is synthetic. A private-data check with generic patterns runs locally and in CI. The owner's denylist `.private-denylist` stays on the owner's machine: it is checked only by a pre-commit hook and the local check script and never uploaded, also not as a secret. Every check reports file and line, never the matched text.

## 11 Parameters

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-01 | `lead_cancel_by` | 42 days | DLN-05 |
| PAR-02 | `lead_special_cancel_by` | 14 days | DLN-05 |
| PAR-03 | `lead_price_guarantee_end` | 56 days | DLN-05 |
| PAR-04 | `lead_term_end` | 56 days | DLN-05 |
| PAR-07 | `import_limits` | 100 contracts, 500 price periods, 100 notices per service | IFC-06 |
| PAR-08 | `source_ref_max` | 200 characters | DAT-06, SEC-02 |
| PAR-09 | `label_max` | 100 characters | DAT-02, DAT-06 |
| PAR-10 | `decimals_max` | 6 decimal places | DAT-09, CFG-04 |

## 12 Quality assurance

**QAS-01 Tools:** pytest with `homeassistant` and `pytest-homeassistant` pinned to the same target version, and Ruff (lint, format). A local script runs Ruff, the private-data checks and pytest in a throwaway `python:3.14` container (Core 2026.12 needs Python ≥ 3.14.2). GitHub Actions on push, pull request, weekly and on demand: hassfest, Marketplace (HACS) validation, generic private-data check, Ruff, pytest; on a release tag also the tag-equals-manifest check. Actions are pinned to commit SHAs. No coverage quota.

**QAS-02 Test strategy [F-10]:** No separate instance. Place P tests run against the real state machine, recorder (in-memory SQLite), registries, flow managers and the energy integration of the target version, with synthetic data. Calculation tests are table-driven, each expected value computed independently by hand. REF is observation only, after an approved installation.

**QAS-03 New Home Assistant version:** Pin both packages to the new version and run the local script and CI. `hacs.json` moves only when support for an older minor version ends.

**QAS-05 Deployment to REF:** The first installation follows only after all 0.1 tests of place P have passed. Every installation, update and restart requires the owner's approval each time. Real data is entered by the owner, or imported with the owner's approval, and never enters the repository. Rollback: reinstall the previous release; across a store major version, restore the backup taken before the update.

---

# Part B – Outlook

## 13 Later releases

Releases 0.2 (costs from meters: meter binding, consumption costs per period as a second rewritable statistic, extra cost of a price change, bonuses, bill reconciliation, feed-in revenue, price entity for heat) and 0.3 (advance payments and forecast, optional) are outlined in `docs/roadmap.md`. Each is specified in its own implementation specification before it is built; the draft for 0.2 is `docs/release-0.2-specification.md`.

## 14 Removed identifiers

| Removed in 0.2 | Where its content went |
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
| 1.0 | T-QAS-03 |

## 16 Test catalogue

The place P and CI tests of 16.1 passed on 2026-12-13; REF parts and 16.2 are open. Test data is synthetic.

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
| T-IFC-04 | IFC-03, SEC-01 | P | Admin-only actions as a non-admin; action schemas | `Unauthorized`; no field for customer, contract, meter or market location numbers |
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

### 16.2 Later

| ID | Place | Expectation |
|---|---|---|
| T-QAS-02 | REF | At least one real deadline went through event, task and `complete_deadline`; the fixed-cost statistic matches the owner's records for a closed month |
| T-QAS-03 | REF | One year without manual correction of computed dates or costs |

## 17 Decisions

### 17.1 Owner decisions

F-01 to F-09 were decided on 2026-12-12 in the planning of the owner's Home Assistant configuration and handed over in the first version of the roadmap (commit `03e8a13`). F-10 to F-16 were decided on 2026-12-12, F-17 to F-22 on 2026-12-13 on the open questions of the review.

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
| F-19 | Reopening (M-5) | Admin-only action `reopen_deadline`, which also reverts a contract-end change made by the completion | A mistaken tick must be correctable without manual data repair | IFC-03, IFC-08, DAT-11 |
| F-20 | Contract with a known end (M-4) | Every contract with a known end and no follow-up contract gets a `term_end` deadline | Reminder to arrange the follow-up, also after a cancellation | DLN-01, IFC-04 |
| F-21 | Removed service (ENE-06) | Its statistic is cleared together with its store data | An orphaned statistic could only be removed by hand | ENE-06, STO-04 |
| F-22 | Cuts C-1 to C-5 | Accepted: no meter binding in 0.1; entities "Price guarantee end" and "Fixed costs this month" removed; no calendar; no `record_price_notice`; no `list_deadlines` | Smaller interface without losing a decided function; meter binding returns in 0.2 | DAT-02, IFC-01, IFC-03, chapter 14 |
| F-23 | Reminder for special cancellation (implementation, 2026-12-13) | `remind_on` = `date` − lead days, not before the notice's `received` date | A long window (telecom, three months) would otherwise remind far too early | DLN-05 |
| F-24 | Removal of `cancel_by` / `special_cancel_by` (implementation, 2026-12-13) | Removed only when both `date` and `effective` have passed | With `telecom_de` or `window` the chance can remain open after `effective` | DLN-04 |
| F-25 | Event records after a vanished basis (implementation, 2026-12-13) | Accepted: such `completed`/`removed` events carry only the identifying fields | A task list needs only the `key` to close the task; storing last records costs more | IFC-02, DLN-02 |

### 17.2 Developer decisions

D-26 to D-30 were taken on 2026-12-13 while implementing release 0.1; the affected IDs follow each decision.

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
| D-09 | `complete_deadline` for all users; other writing actions admin-only | Every household member ticks tasks; data entry stays with admins |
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

**Statutes** (gesetze-im-internet.de): read on 2026-12-12: § 41 Abs. 5 and 6, § 41a Abs. 4 (S. 4: no § 41 Abs. 5 right for agreed pass-through increases), § 14a EnWG; §§ 56, 57 TKG; § 309 Nr. 9 BGB. Checked by the review on 2026-12-13: §§ 187, 188 BGB; Art. 229 § 60 EGBGB (§ 309 Nr. 9 BGB in its present form for contracts from 2022-03-01, hence `fixed` renewal); § 12 Abs. 2 and Anlage 2 UStG (7 % on tap water), § 28 Abs. 5 and 6 UStG; §§ 11, 40 VVG (renewals of at most one year; one month after receipt of a premium increase).

### 18.2 Open work

Release 0.1 is built (2026-12-13): all tests of 16.1 in places P and CI are in place and CI is green. Remaining test parts: the REF parts of T-ENE-01, T-ENE-02 and T-SEC-01, after the first installation, which needs the owner's approval (QAS-05); then T-QAS-02 and T-QAS-03. Version `0.1.0` is set; the release `v0.1.0` is published with the first installation.

### 18.3 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-01 | The Energy dashboard never recalculates: corrected prices do not change booked costs, and gap or downtime consumption is priced with the next price | Documented (ENE-01); the integration's own statistics follow corrections; 0.2 adds consumption costs | Accepted |
| R-02 | Energy or recorder interfaces change between minor versions | Contract tests T-ENE-05 on every pin update, and a check of the `SynchronizeTask` use (D-30); minimum version = tested version | Ongoing |
| R-03 | `probatio` is new and may change | Use only what Core's integrations use | Ongoing |
| R-04 | `pytest-homeassistant` lags behind a release | Exact pins; fallback: install it from the Core tag archive | Ongoing |
| R-05 | Legal rules change, or other countries need other rules | Presets only fill defaults; `window` preset; everything editable | Ongoing |
| R-06 | Small differences to bills (365-day division, rounded gas factor, rounded gross prices) | Exact documented rules; reconciliation in 0.2 | Accepted |
| R-07 | Entering a long history is laborious | Import with dry run, export round trip | Handled |
| R-08 | Insurance termination rules | § 40 VVG checked: `window` with one month as insurance default | Closed |
| R-09 | Removing the hub deletes the store and statistics | Documented; Home Assistant backups contain the file | Accepted |
| R-10 | Real data leaks into the public repository | SEC-03, SEC-05; local denylist [F-17] | Ongoing |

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

## 20 References

- Home Assistant Core, tag `2026.12.2`: files named in 18.1.
- Statutes: https://www.gesetze-im-internet.de/ (EnWG, TKG, BGB, EGBGB, UStG, VVG).
- Review of version 0.1: `docs/reviews/specification-0.1-review.md`.
- Tariffy wiki (ideas only): https://github.com/weskona/tariffy/wiki

## 21 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-12 | First version; owner decisions F-10 to F-16 |
| 0.2 | 2026-12-13 | Consolidated after the independent review: blocking and major findings fixed (denylist local only, create flow with master data only, inactive periods after a contract end, events after startup, Energy dashboard gap behaviour, `complete_deadline` table, deadline truth table, `reopen_deadline`, `first_term_end`, § 41a EnWG, test coverage); cuts C-1 to C-22 except as listed in the review's disposition; Part B moved to the roadmap; owner decisions F-17 to F-22 |
| 0.3 | 2026-12-13 | Implementation decisions of release 0.1: developer decisions D-26 to D-30; owner decisions F-23 to F-25 (DLN-04, DLN-05, IFC-02); clarifications in ARC-05, DAT-04 to DAT-12, CAL-06, DLN-05, DLN-06, IFC-01 to IFC-08, ENE-04, ENE-05, CFG-03 to CFG-05, STO-01 (store content, key `contract_numbers`) and T-ENE-05; status and open work updated |
