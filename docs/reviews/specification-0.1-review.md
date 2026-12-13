# Independent review of specification 0.1

| | |
|---|---|
| **Reviewed** | `docs/specification.md` version 0.1 (commit `7fbeca9`), with `AGENTS.md` and `docs/roadmap.md` |
| **Date** | 2026-12-13 |
| **Reviewer** | A different model than the author's, without access to the author's session |
| **Sources** | Home Assistant Core tag `2026.12.2` (commit `9bb855b`), read through the GitHub API; statutes on gesetze-im-internet.de, read on 2026-12-13; HACS validation code (`hacs/integration`, branch `main`); PyPI |
| **Changed** | Nothing but this file. The specification is consolidated in a separate step |

Core paths below are relative to the Core repository at tag `2026.12.2`;
`HA/` abbreviates `homeassistant/`. Statute links are given once in
[section 8](#8-sources).

## 1 Verdict

The specification is a sound base. Almost every Home Assistant fact it relies
on is correct at the 2026.12.2 tag, the date arithmetic matches §§ 187 and 188
BGB, and the examples compute as stated. It is **not yet ready to be built
from as written**: three points cannot be implemented or decided without
guessing, and eight more would produce wrong data, lost events or wrong legal
defaults in normal use.

- **Blocking (3):** the private-data check uploads the owner's denylist to
  GitHub (phase 0); the service create flow writes data for a subentry that
  does not exist yet; ending a contract through `complete_deadline` breaks the
  specification's own validation rule in its main use case.
- **Major (8):** deadline events fired during startup never reach
  automations; the stated Energy dashboard behaviour for days without a price
  is wrong; default contract ends written by `complete_deadline` are wrong
  for two kinds; the existence rules of `cancel_by` and `term_end` are
  ambiguous; a completed deadline cannot be reopened; a term given as a date
  (and every insurance with a fixed renewal date) cannot be entered; § 41a
  Abs. 4 EnWG is misread; a third of the requirements have no test.
- **Minor (21)** and **editorial (9)** findings follow.
- **Weight:** the document can lose roughly a quarter without losing a
  requirement. Section 6 names 22 cuts and merges; the largest are the meter
  binding in 0.1, three of seven entities, two of five actions and Part B.

No contradiction with the owner's fixed decisions was found, with one small
exception (N-21). No private data was found in the repository or its history
(section 7).

## 2 Blocking findings

### B-1 The private denylist would be uploaded to GitHub, and the check can print it

- **Location:** SEC-05, T-SEC-03; roadmap, phase 0.
- **Finding:** SEC-05 supplies `.private-denylist` "to CI as a secret". The
  denylist is, by its purpose, the list of the household's real identifiers.
  Storing it as an Actions secret puts exactly the data GRD-06 protects on a
  third-party service, and a check that reports *what* it matched writes that
  value into the public CI log. GitHub masks a secret in logs only when the
  whole secret value appears; single lines of a multi-line secret are not
  masked reliably.
- **Evidence:** SEC-05 as written; GRD-06 ("no … in the repository, its
  issues, fixtures, logs").
- **Proposed change:** CI runs the generic patterns only. The denylist check
  runs only locally (the local script and a pre-push hook) and never leaves
  the machine. In both places the check reports file and line number, never
  the matched text. Drop "fails on pushes when the secret is missing" and the
  fork distinction; T-SEC-03 shrinks to "planted generic patterns are found;
  output contains no matched text". If the owner wants the denylist in CI
  anyway, commit salted hashes of normalized tokens instead of the values.

### B-2 The service create flow writes data for a subentry that does not exist yet

- **Location:** CFG-02, CFG-03, DAT-02, STO-04, ARC-05.
- **Finding:** CFG-02 collects a tax period and gas conversion values and
  "then the menu of CFG-03 offers to add the first contract". All of that is
  store data (3.1: "The subentry holds only the service master data").
  A subentry is created only when the create flow returns its final result;
  until then there is no subentry, no `subentry_id`, and STO-04 would even
  delete a store record without a subentry at the next reconciliation.
  A create flow cannot continue into a menu after `async_create_entry`
  either: that call ends the flow and is allowed only for source `user`.
- **Evidence:** `HA/config_entries.py:3940-3975` (the subentry is added in
  `async_finish_flow` after a `CREATE_ENTRY` result), `:3991-4014`
  (`async_create_entry` only for `SOURCE_USER`), `:2897-2908` (listeners
  run as tasks after the change).
- **Proposed change:** decide one of two, and state it in CFG-02 and STO-04:
  1. *Recommended:* the create flow collects only what the subentry needs
     plus the initial tax rate and conversion values, returns them in the
     subentry `data` under an `initial` key, and the reconciliation moves
     them into the new store record and removes the key. Contracts are
     added afterwards through "Reconfigure". Delete the sentence about the
     menu in CFG-02.
  2. The flow writes the store record under the pre-assigned `service_id`
     just before `async_create_entry`; STO-04 then must tolerate a record
     without a subentry for the duration of a flow.

### B-3 Ending a contract through `complete_deadline` violates DAT-12 in the main use case

- **Location:** IFC-04, DAT-08, DAT-10, DAT-12.
- **Finding:** The typical special cancellation is: a notice announces a
  price period from date X, the user cancels, the contract ends on X − 1.
  The announced period then lies wholly outside its contract, which DAT-08
  and DAT-12 forbid ("periods within their contract"). IFC-04 says nothing
  about periods; the action is open to non-admin users and would either fail
  on validation or store an invalid service. The same happens for any open
  period that starts after a new `end`, and the notice keeps a `period_id`
  pointing at it.
- **Evidence:** IFC-04 second bullet against DAT-08 ("Inclusive; within the
  contract") and DAT-12.
- **Proposed change:** add to IFC-04: when a contract end is set, price
  periods starting after the end are removed, a period spanning the end is
  kept (its open `valid_to` already stops at the contract end), and
  `period_id` of the notice is cleared if its period was removed. State the
  same rule for setting `end` in the flow (CFG-03). Add the case to T-IFC-03.

## 3 Major findings

### M-1 Deadline events fired during startup never reach automations

- **Location:** DLN-06 ("at setup", "caught up once"), IFC-02 (`due` "once
  per key, caught up after a restart"), T-DLN-04.
- **Finding:** During startup, automations arm their triggers only after all
  listeners of `EVENT_HOMEASSISTANT_START` have run. A config entry is set
  up before that. A `due` or `added` event fired from setup is therefore
  seen by no event-triggered automation, and because `due_fired` is stored,
  it is never repeated. The lead time (F-15) silently fails exactly in the
  restart case the specification wants to cover. T-DLN-04 would pass,
  because a test listener on the bus is attached directly.
- **Evidence:** `HA/components/automation/entity.py:735-745` ("Arm the
  triggers in a startup job … This ensures automations do not fire during
  startup"); `HA/helpers/start.py:76` (`async_at_started`).
- **Proposed change:** events resulting from the evaluation at setup are
  fired through `homeassistant.helpers.start.async_at_started`; `due_fired`
  and `first_listed` are stored when the event is fired, not when it is
  computed. T-DLN-04 sets the core state to starting and asserts that the
  event arrives after `EVENT_HOMEASSISTANT_STARTED`.

### M-2 Days without a price are priced later, not never

- **Location:** ENE-01 second paragraph, CAL-04, R-01 ("days without a
  contract never change its costs"), 18.1 (Energy), T-ENE-01.
- **Finding:** With the price entity `unknown`, the Energy cost sensor
  returns without advancing its last reading. When a price appears again,
  the whole consumption since the last *priced* reading is multiplied by
  the new price. A gap is therefore not free; it is billed at the first
  price after the gap. The same mechanism prices the consumption during a
  Home Assistant downtime with the price at restart. In addition, the
  Energy validation reports `entity_state_non_numeric` for the price entity
  as long as it is `unknown`.
- **Evidence:** `HA/components/energy/sensor.py:536-553` (`ValueError` →
  `energy_price = None` → `return` before `_last_energy_sensor_state` is
  updated at `:635`), `:690-693` ("so the energy used while stopped is
  priced too"); `HA/components/energy/validate.py:317-321`.
- **Proposed change:** correct R-01, ENE-01 and 18.1: "consumption during a
  gap or a downtime is priced with the first price in force afterwards;
  Energy validation reports the price entity as non-numeric during a gap".
  Keep `unknown` for a gap (it is the more useful behaviour once the missing
  contract is entered) and say so in CAL-04. Add both cases to T-ENE-01.

### M-3 `complete_deadline` writes wrong contract ends by default; the decision matrix is incomplete

- **Location:** IFC-04, DLN-01, T-IFC-03 ("each decision on each kind").
- **Finding:**
  1. `price_guarantee_end` with `cancelled` or `switched` sets
     `end = guarantee_until`. The end of a price guarantee gives no right
     to terminate; the contract ends there only if a term end happens to
     coincide. A guessed end is written into stored data (against GRD-05).
  2. `telecom_de`: the termination takes effect "frühestens" when the
     change takes effect (§ 57 Abs. 1 S. 3 TKG). If the user completes
     after that date, the default `end` (day before `effective`) lies in
     the past.
  3. `term_end` with `keep` is undefined: a contract with `renewal: none`
     does not continue.
  4. "All listed deadlines of that contract after the new end are removed"
     is imprecise: a `cancel_by` whose `date` lies before the new end but
     whose term end lies after it is moot as well (DLN-01 already says
     `cancel_by` exists only without an `end`).
- **Evidence:** IFC-04 as written; § 57 Abs. 1 TKG.
- **Proposed change:** replace the prose of IFC-04 with a table of kind ×
  decision giving the resulting `end`, `outcome` and whether `effective` is
  required. Recommended content: for `price_guarantee_end`, `cancelled` and
  `switched` require `effective` and are rejected without it; for
  `special_cancel_by` the default end is the day before
  max(`effective`, today + 1); `term_end` accepts `switched` and
  `cancelled` (both keep the end) and rejects `keep`; after any change of
  `end` the deadlines are recomputed and whatever no longer exists is
  removed.

### M-4 The existence rules of `cancel_by` and `term_end` are ambiguous

- **Location:** DLN-01, DAT-06, T-DLN-01 ("exactly the expected
  deadlines").
- **Finding:** `cancel_by` exists for every "contract with `minimum_term`
  and no `end` yet", which includes `renewal: none`, where the contract
  ends by itself and `term_end` already covers it. `term_end` reads "at E₁
  or at a set `end`" and leaves open whether a contract of any renewal type
  that received an `end` (through a cancellation) gets a `term_end`
  deadline; for a service that must not lapse this is the reminder to
  arrange the follow-up. A contract without `minimum_term` has no rule at
  all for `renewal` and `notice_period`.
- **Proposed change:** `cancel_by` only for `renewal` `indefinite` or
  `fixed`. `term_end` for every contract with a known last day (E₁ with
  `renewal: none`, or a set `end`) that has no following contract in the
  service; it is removed when a following contract is entered. Without
  `minimum_term`, `renewal` must be `indefinite` and only `renewal_notice`
  applies. Add a truth table (renewal × `minimum_term` × `end` → kinds) to
  DLN-01; T-DLN-01 refers to it.

### M-5 A completed deadline cannot be reopened

- **Location:** IFC-04 ("a different decision for a completed key is
  rejected"), DLN-04 ("a completed key is never listed again"), D-09.
- **Finding:** Any household member can complete any deadline (D-09), the
  completion may change the contract end, and nothing can undo it: no
  action, no flow step. A mistaken tick on the wrong task permanently hides
  a deadline.
- **Proposed change:** add the admin-only action
  `household_contracts.reopen_deadline` (`key`): clears the completion,
  lists the deadline again with event `added`, and does not touch the
  contract (`end` and `outcome` are corrected in the flow). Alternatively
  the same as a step in CFG-03. Add to T-IFC-03.

### M-6 A term that ends on a given date cannot be entered

- **Location:** DAT-06 (`minimum_term` in months), CAL-06 (term ends),
  DLN-01, F-03.
- **Finding:** All term ends are derived from `start` plus whole months.
  Common contracts state the end as a date: an energy contract "until
  31 December", and nearly every insurance with a main renewal date, where
  a short first period is followed by yearly renewals (§ 11 Abs. 1 VVG
  allows renewals of at most one year). Such a contract has no
  representation; entering the nearest number of months gives wrong
  `cancel_by` dates for every later year.
- **Evidence:** DAT-06, CAL-06; § 11 VVG.
- **Proposed change:** allow either `minimum_term` or `first_term_end`
  (date). With `first_term_end`, Eₖ₊₁ = E₁ + k × `renewal_months`, computed
  from E₁ each time, with the rule that a month-end E₁ stays a month end.
  Add both forms to T-CAL-04 and T-DLN-01.

### M-7 § 41a Abs. 4 EnWG is misread; `fixed_price` gets the wrong default

- **Location:** glossary ("Price guarantee … `fixed_price` (§ 41a Abs. 4
  EnWG)"), 18.1 statutes ("no unilateral price change rights during the
  guarantee"), DAT-06 (`guarantee_type` "informative"), DAT-10.
- **Finding:** The statutory fixed-price contract fixes only the supplier's
  share ("Versorgeranteil") for at least twelve months (S. 1). The contract
  may allow price changes that pass on changes of all other components
  (S. 2). Beyond that the supplier cannot reserve unilateral changes
  (S. 3). And: "Für Preiserhöhungen aufgrund einer Vereinbarung nach Satz 2
  ist § 41 Absatz 5 nicht anzuwenden" (S. 4), so such an increase gives
  **no** special cancellation right. The specification states the opposite
  in two places and lets every `increase` notice of an `energy_de` contract
  open a `special_cancel_by` deadline.
- **Evidence:** § 41a Abs. 4 S. 1–4 EnWG.
- **Proposed change:** correct the glossary and 18.1. Define the guarantee
  types by what is fixed: `full` (everything except value-added tax),
  `restricted` (taxes, levies and surcharges may change), `energy_only`
  (only the supplier's share fixed), `fixed_price` (statutory contract
  under § 41a Abs. 4: supplier's share fixed, pass-through allowed without
  a cancellation right). In DAT-10 the default of `special_cancellation` is
  false for an `increase` whose `effective` is on or before
  `guarantee_until` of a `fixed_price` contract; `guarantee_type` is then
  no longer purely informative.

### M-8 A third of the requirements have no test; the release gate does not cover them

- **Location:** chapter 15 ("All tests of 16.1"), chapter 16.1.
- **Finding:** Requirements without a test in 16.1:
  - CAL-04 (contract in force across a chain, gap gives `unknown`);
  - CAL-07 and the entity "Fixed costs this month";
  - DLN-02 (record fields, `due`, `overdue`);
  - DLN-04 bullets 2 to 4 (next cycle of a `fixed` renewal, overdue stays
    listed, removal when the basis disappears);
  - IFC-01 except the open-deadlines entity (Contract, Price guarantee end,
    Next deadline, calendar);
  - IFC-03: `record_price_notice`, `list_deadlines`, `export_service` on
    their own;
  - IFC-07 except gaps (currency change, no price today, missing
    conversion);
  - ARC-06 (time zone, midnight), DAT-01 (hub options), SEC-02.

  T-ENE-05 "covers 18.1", which is not a requirement.
- **Proposed change:** after the cuts of section 6, add T-CAL-05 (price in
  force over a chain with a switch day, a gap and a midnight), T-DLN-05
  (lifecycle), T-IFC-06 (entities per service) and T-IFC-07 (repair
  issues); let T-ENE-05 cover ENE-01, ENE-02 and STO-04. Add a line to
  chapter 16: every requirement of Part A is named in at least one
  "Covers" cell, checked when the specification changes.

## 4 Minor findings

| ID | Location | Finding and evidence | Proposed change |
|---|---|---|---|
| N-1 | ENE-02, first bullet | `start` is "floored to the full hour". Home Assistant groups rows into days by the local date of `start` (`HA/components/recorder/statistics.py:1303-1335`). In a zone with a 30 or 45 minute offset, flooring moves the row to the previous local day | Round **up** to the next full hour. Add a zone such as `Asia/Kolkata` to T-ENE-02 |
| N-2 | STO-02, QAS-05 (rollback) | A newer minor version is passed through only if the overridden `_async_migrate_func` raises `NotImplementedError` for it, and the file is then saved again with the **older** minor version (`HA/helpers/storage.py:486-515`). After a downgrade and re-upgrade the minor migration runs a second time on already migrated data | State in STO-02: the override raises `NotImplementedError` for a newer minor version; unknown keys are kept on save; minor migrations are idempotent. T-STO-02 gets the downgrade and re-upgrade case |
| N-3 | STO-04, ARC-02, CFG-03 | Update listeners fire only when the entry or a subentry actually changed (`HA/config_entries.py:2933-2977`). Edits that change only the store fire nothing, and nothing says how entities are added for a new subentry or removed when `metered` changes | State: store edits trigger the recomputation directly; on a subentry change the listener reloads the hub entry (simplest), or entities are added with `config_subentry_id`. Make `category` immutable after creation |
| N-4 | DAT-07, DAT-06 | The `window` preset uses `window_months` or `window_days`; neither is a field of DAT-06 | Add one field `special_window` (number + unit, as `notice_period`) to DAT-06 |
| N-5 | DAT-10, DAT-04 | Notice kind `tax_only` contradicts DAT-04 (a tax change creates no price period and no notice is required, § 41 Abs. 6 EnWG); `period_id` is mandatory except for `terms`, but a tax change has no period | Remove `tax_only` |
| N-6 | DAT-10 | `special_cancellation` defaults to false for `decrease`. Under § 41 Abs. 5 S. 4 EnWG every exercised change right opens the termination right; excluded are only the pass-through cases of Abs. 6 (value-added tax, and reductions of the components of § 40 Abs. 3 Nr. 1–5). For telecom the default is right (§ 57 Abs. 1 S. 1 Nr. 1 TKG) | Default for `decrease`: false for `telecom_de`, true for `energy_de` with a field hint about Abs. 6; or keep false and state that this is a practical, not a legal default |
| N-7 | CFG-02 | Pre-filled tax rate "19 % for all categories except insurance and other". Tap water is taxed at 7 % (§ 12 Abs. 2 Nr. 1 UStG with Anlage 2 Nr. 34). A household feeding in under the small-business rule receives no value-added tax | Pre-fill 19 % for electricity, gas, heat, internet, mobile; 7 % for water; 0 % for feed-in, insurance, other |
| N-8 | DAT-12, T-CAL-01, QAS-02 | Dates are limited to 2099-12-31, yet the tests require the year 2100 | Drop 2100 from the tests, or extend the range to 2100-12-31 |
| N-9 | DAT-12, IFC-07 | DAT-12 rejects a write without conversion coverage; IFC-07 lists the same state as a repair issue, which then can never occur. The same for tax coverage | One rule per state: reject on write, or accept with an issue. Recommended: reject both; remove the conversion item from IFC-07 |
| N-10 | DLN-02, CFG-05 | `title` is built "from the integration's translations", but translation files allow only fixed categories; there is none for free texts (`script/hassfest/translations.py:372, 502-641`) | Name the category: kind labels under `selector.deadline_kind.options`, title composed in code as "<service>: <kind label> (<supplier>)". State that a language or name change produces `updated` events |
| N-11 | IFC-01, CAL-07 | "Fixed costs this month": the whole month or month to date? | Define (recommended: whole calendar month, known in advance), or cut the entity (C-2) |
| N-12 | DLN-04, DAT-11, D-07 | A deadline that is already past when first computed is "stored as completed with decision `keep`": a decision nobody made is recorded, `list_deadlines` with `include_completed` cannot tell it apart, and DAT-11 says state exists only for keys "ever listed". For a `fixed` renewal since years it is unclear whether every past cycle gets a record | Store `skipped: true` without decision; for `fixed` renewal compute only the first cycle whose `date` is not past, no records for earlier ones |
| N-13 | ARC-05, DLN-03, SEC-03 | `contract_key` is a "human-readable slug", but its source is not defined. If derived from supplier or service name it is a label, which SEC-03 bans from logs and diagnostics while allowing "IDs". "Notice short id" is undefined | Define: `<category>_<n>` with a running number per installation, or user-entered; say whether it may appear in logs. Define the short id (first 8 hex digits of `notice_id`, extended on collision) |
| N-14 | CFG-04, T-CFG-01 | Gross entry is converted to net and stored with at most six decimals; the rounding mode is not given, and the gross shown afterwards can differ from the entry in the seventh decimal, which CAL-01 calls exact | Name the mode (half-even) and state that the entered gross is reproduced exactly at display precision; or store the entered gross and derive the net as a fraction |
| N-15 | ENE-02, ENE-04, ENE-05 | Unspecified: no stored row at setup (new or replaced recorder database, statistic deleted by the user); the last contract of a service removed; change of the Home Assistant time zone (all row starts move); a service that never had a fixed component (an all-zero statistic) | State: no row or a last row that differs from the computed one → full rewrite; no contract left → clear the statistic; time zone change → clear and rewrite; no statistic for a service without fixed components |
| N-16 | CAL-01, T-ENE-02 | The statistic stores floats. "`sum` equals the hand-computed … exactly" holds only if each `sum` is converted from the exact cumulative fraction, not accumulated in floats | State that rule in ENE-02; T-ENE-02 compares with the float of the exact value |
| N-17 | ARC-06, ENE-01, PAR-06 | "Takes effect at local midnight", but the tick runs at 00:00:05; no reason is given | Tick at 00:00:00 |
| N-18 | DAT-08, DAT-09, DAT-12 | Unspecified: a gap before the first or after the last period of a contract; a `unit_price` component on a non-metered service | Treat leading and trailing gaps like inner gaps; reject `unit_price` on non-metered services |
| N-19 | DLN-05, IFC-02 | Unspecified: a deadline first listed with `remind_on` already reached (order of `added` and `due`); a lead time changed after `due` was fired | State: `added`, then `due`, in the same evaluation; no second `due` |
| N-20 | 0 Conventions (place P), T-SEC-03, T-QAS-01 | Both tests check CI runs, which are not in-process pytest; place P does not cover them | Add a place "CI" or redefine P; for T-QAS-01 state how "tag check fails on a mismatch" is exercised without publishing a wrong tag |
| N-21 | DAT-04, DAT-05, F-04 | The owner's fixed decision keeps a reference to the owner's record for each row. Tax and conversion periods have no `source_ref` | Add the optional `source_ref` to both, or record why they need none |

Further small points, each one sentence in the specification:

- IFC-01, Contract entity: `cancellable_from` and `term_end` are not defined
  for an `indefinite` contract after E₁.
- IFC-06: say whether `outcome` and deadline states are part of the export;
  T-IFC-05 expects a lossless round trip.
- ENE-02: the language of the statistic `name` is not stated.
- QAS-04 requires a manifest "with `categories`"; ARC-04 does not list the
  key. Both hassfest and HACS only warn when it is missing
  (`script/hassfest/manifest.py:332-346, 442-456`; HACS
  `validate/integration_categories.py`). Add `categories` to ARC-04 as
  recommended, and reword QAS-04.
- 18.1 names the validation error `gas_price_unit_mismatch`; the key is
  `entity_gas_price_unit_mismatch` (`HA/components/energy/validate.py:63`).
- R-08 can be closed: § 40 Abs. 1 VVG gives one month from receipt of the
  notice, effective at the earliest when the increase takes effect; the
  `window` preset with one month expresses it. § 11 VVG: renewals of at
  most one year, notice between one and three months.
- 18.1 says § 30 MsbG and Art. 229 EGBGB were unavailable. Both are online.
  Art. 229 § 60 EGBGB confirms that § 309 Nr. 9 BGB in its present form
  applies only to contracts made from 1 March 2022, which is why `fixed`
  renewal is still needed. § 309 Nr. 9 c) also caps the notice period
  before the end of the first term at one month and exempts insurance
  contracts; 18.1 omits both.

## 5 Editorial findings

| ID | Location | Finding | Proposed change |
|---|---|---|---|
| E-1 | 0 Conventions | `R` is both the reference installation and the prefix of risks ("R parts of T-ENE-01", "R-01") | Rename the place to `REF` or the risks to `RSK-NN` |
| E-2 | 17.1, roadmap | The specification says F-01 to F-09 were handed over "through `docs/roadmap.md`"; the roadmap says they are recorded in the specification. They were in the roadmap only in its first commit | "Handed over in the first version of the roadmap (commit `03e8a13`)" |
| E-3 | F-05, D-03 | F-05 lists the tax rate as part of a dated price period; D-03 moves it to a series per service. The reason of F-05 is met, the wording is not | Reword F-05, or list D-03 under the roadmap deviations like F-16 |
| E-4 | GRD-05 | "Stored data changes only through the user's flows and actions", yet the daily tick stores `due_fired` and skipped deadlines | "Contract data changes only …; deadline state follows the evaluation" |
| E-5 | ARC-04 layout | `repairs.py` is listed; issues that are not fixable need no repairs platform | Remove it from the layout |
| E-6 | whole document | "Service" means a supply here and an action in Home Assistant (`hass.services`, `ServiceValidationError`); `import_service` reads like importing an action | Keep the term (F-16) but name the actions `import_history` and `export_history` |
| E-7 | QAS-03 | "Also run the contract tests (T-ENE-05, T-ARC-02)": all tests run on every pin update, and T-ARC-02 is not a contract test | Delete the clause |
| E-8 | ENE-04 | "At most a few thousand rows": from 2000-01-01 it is about 9,900 | "About 10,000 rows at most" |
| E-9 | F-10, F-12 | "Same model as the owner's other integration" says nothing a reader can check and is a detail of the owner's setup | Delete the half-sentences |

## 6 Proposed cuts and merges

Each cut names what goes and what is lost. None removes an owner decision.

**Scope of 0.1**

| ID | Cut | Why it is safe |
|---|---|---|
| C-1 | `meter_entity` and a free `meter_unit` (DAT-02, CFG-02, CAL-05, T-CAL-03). Price entities always use `<currency>/kWh` or `<currency>/m³`; a gas service gets one choice, "meter counts m³ or kWh" | The Energy cost sensor converts between units of the same kind itself (`HA/components/energy/sensor.py:668-685`). The meter binding is needed only for 0.2 and returns there. Removes the entity selector, the volume converter clause and the litre test |
| C-2 | Entities "Price guarantee end" and "Fixed costs this month" | The first repeats an attribute of the Contract entity and the deadline `price_guarantee_end`; the second repeats the statistic and is ambiguous (N-11) |
| C-3 | The optional deadlines calendar | Optional, untested, no decision asks for it. Later release if wanted |
| C-4 | Action `record_price_notice` | The flow (CFG-03) and `import_service` both record notices; the action has no caller and no test |
| C-5 | Action `list_deadlines`, or reduce it to `include_completed` | The entity attribute is the decided interface (F-08); a second read path doubles the interface under version control (IFC-05) |
| C-6 | Notice kind `tax_only` (N-5) | Contradicts DAT-04 |
| C-7 | Editing `contract_key` (ARC-05) | "Assigned once" is enough; the exception needs its own rule and test |
| C-8 | `completed_by` (DAT-11) | No consumer; one personal datum less |
| C-9 | Price entity for `heat` in 0.1 | The Energy dashboard has no place for it (DAT-03 says so); it returns with 0.2 |
| C-10 | The year 2100 in tests (N-8) | Outside the allowed date range |

**Parameters and mechanisms**

| ID | Cut | Why it is safe |
|---|---|---|
| C-11 | PAR-05 and the two save modes (STO-01) | One rule: save immediately. The daily tick writes once a day |
| C-12 | PAR-06 as a parameter | Midnight is a rule (ARC-06), not a tunable |
| C-13 | The byte limit in PAR-07 | An action cannot measure its call size; the three counts bound the import |
| C-14 | `strings.json` plus the identical `translations/en.json` and the test that keeps them equal (ARC-04, T-ARC-01) | Home Assistant loads only `translations/*.json` of a custom integration; hassfest validates `translations/en.json` directly (`script/hassfest/translations.py:773-778`). Keep `en.json` and `de.json` with equal key sets |
| C-15 | STO-03 and the migration half of T-STO-02 for 0.1 | No earlier version exists. Keep the rule in STO-02 in one sentence; the test starts with the first migration |
| C-16 | SEC-05 secret handling and its fork cases (B-1) | Replaced by the local-only denylist |

**Text**

| ID | Merge or cut | Effect |
|---|---|---|
| C-17 | Part B (chapters 13, 14) into six lines of the roadmap; drop the MCO and ADV codes, the T-MCO and T-ADV rows and the glossary entry "Advance payment" | Part B is "refined into an implementation specification before it is built" anyway |
| C-18 | Chapter 15 against the roadmap's phase table: keep the phases in the roadmap, keep only "release → required tests" in the specification | One table instead of two that must stay equal |
| C-19 | 18.1 against the bracketed restatements in ARC-03, CAL-05, ENE-01, ENE-04, STO-02, STO-04: keep the facts once, in 18.1, each with file and line | The facts become checkable and the requirements shorter |
| C-20 | GRD-06 into SEC-05; SEC-04 into IFC-03; ENE-03 into ENE-02; QAS-04 into ARC-04; 17.2 ("None") removed | Five requirements fewer, no content lost |
| C-21 | The informative package layout in ARC-04 | Implementation detail that the code will show |
| C-22 | IFC-05 to one sentence ("adding fields is compatible; anything else raises `interface_version`") | The announcement policy belongs in the release notes |

## 7 Checks that passed

**Home Assistant Core 2026.12.2.** Confirmed at the tag:

- Version, Python ≥ 3.14.2, `probatio==0.13.0`, `voluptuous` banned
  (`pyproject.toml:7, 24, 91, 876`).
- Energy: store version 1.5, unified grid source with
  `entity_energy_price` and `entity_energy_price_export`,
  `cost_adjustment_day` removed (`HA/components/energy/data.py:26-27,
  124-148, 561-562`); cost sensor with device class `monetary` and state
  class `total`, increment (reading − last reading) × price, price unit
  taken after the first `/`, unknown unit falls back to the default
  (`sensor.py:456-457, 629-633, 655-666`); price validation and the gas
  mismatch check (`validate.py:305-356`).
- Recorder: `async_add_external_statistics` with the ID format, `source`,
  required `mean_type` and `unit_class`, `unit_class: None`, hour-aligned
  aware timestamps (`HA/components/recorder/statistics.py:481, 2797-2806,
  2843-2853, 2895-2917`); import updates rows with an existing `start`
  (`:2920-2957`); ranged clear (`:1003-1026`,
  `HA/components/recorder/core.py:612-629`, both bounds required);
  `get_last_statistics` and `statistics_during_period` (`:2367, :2262`);
  a first row counts from a sum of 0 (`:2108`); attribute limit 16384
  bytes (`db_schema.py:90`). The statistic ID
  `household_contracts:fixed_costs_<hex>` matches the ID pattern.
- Sensor: `monetary` allows only `total`; `date` exists
  (`HA/components/sensor/const.py:849, 833`).
- Config entries: subentry flows, supported subentry types, reconfigure,
  `async_update_and_abort`, listeners on add, update and remove
  (`HA/config_entries.py:3283, 3979-4079, 4146, 2897-2977`); entities and
  issues linked to a subentry (`HA/helpers/entity_platform.py:750-777`,
  `HA/helpers/issue_registry.py:273-310`); `async_show_menu`
  (`HA/data_entry_flow.py:940`).
- Storage: versions, migration hook, `UnsupportedStorageVersionError`,
  `async_delay_save` (`HA/helpers/storage.py:295-307, 486-515, 533`).
- Core: response-capable and admin actions
  (`HA/helpers/service.py:1022-1050`), `async_track_time_change`
  (`HA/helpers/event.py:1741`), entity ID suggestion through `entity_id`
  (`HA/helpers/entity_platform.py:1011-1040`), entity selector filter by
  capabilities and number selector with step `any`
  (`HA/helpers/selector.py:175-190, 1522-1524`).
- Packaging: `integration_type: hub`, `iot_class: calculated`,
  `single_config_entry` are valid manifest values
  (`script/hassfest/manifest.py:50, 228, 353`); local brand images
  `brand/icon.png` and `brand/icon@2x.png`
  (`HA/components/brands/const.py`, `HA/loader.py:1033-1035`; HACS
  `validate/brands.py`); `pytest-homeassistant` 2026.12.2 exists on PyPI.

**Statutes.** Confirmed in the wording: § 41 Abs. 5 S. 2 and S. 4, Abs. 6
EnWG; § 14a EnWG; § 56 Abs. 1 and 3, § 57 Abs. 1 and 2 TKG; §§ 187, 188
BGB and the date rules of CAL-06 built on them (the examples in CAL-03 and
CAL-06 were recomputed); § 309 Nr. 9 BGB; § 28 Abs. 5 and 6 UStG (7 % on
gas and district heating from 2022-10-01 to 2024-03-31, as in the example
of CAL-02). Not shifting a deadline at weekends (§ 193 BGB would allow a
later day) is the cautious choice and correct as a reminder date.

**Owner decisions.** The decision record of 2026-12-12 (private, outside
this repository) was compared with chapter 17.1. F-01 to F-09 match it.
The price entity per service instead of per contract is recorded as a
deviation. The only gap is N-21.

**Privacy.** Tracked files, the first roadmap version in the history and
all commit metadata were read. No identifier, amount, address, supplier or
consumption of a real household was found; commits use a GitHub no-reply
address; the dates in the examples are public statutory dates. Two
remarks: B-1 (the denylist must not go to GitHub), and E-9.

## 8 Sources

- Home Assistant Core, tag `2026.12.2`:
  https://github.com/home-assistant/core/tree/2026.12.2
- HACS validation: https://github.com/hacs/integration/tree/main/custom_components/hacs/validate
- EnWG § 14a, § 40, § 41, § 41a, § 41b:
  https://www.gesetze-im-internet.de/enwg_2005/__41.html (and `__14a`,
  `__40`, `__41a`, `__41b`)
- TKG § 56, § 57: https://www.gesetze-im-internet.de/tkg_2021/__57.html
  (and `__56`)
- BGB § 187, § 188, § 193, § 309:
  https://www.gesetze-im-internet.de/bgb/__188.html (and `__187`, `__193`,
  `__309`)
- EGBGB Art. 229 § 60:
  https://www.gesetze-im-internet.de/bgbeg/art_229__60.html
- UStG § 12, § 28, Anlage 2:
  https://www.gesetze-im-internet.de/ustg_1980/anlage_2.html (and `__12`,
  `__28`)
- VVG § 11, § 40: https://www.gesetze-im-internet.de/vvg_2008/__40.html
  (and `__11`)
- StromGVV § 5, § 20:
  https://www.gesetze-im-internet.de/stromgvv/__5.html (and `__20`)
- MsbG § 30: https://www.gesetze-im-internet.de/messbg/__30.html

## 9 Not verified

- The frontend: that the statistics graph and statistic cards show an
  external statistic without unit class as expected, and how the statistic
  card computes "change" for the very first row
  (`statistic_during_period`, a different code path than the one checked).
  T-ENE-02 should read the value back through that function as well.
- Image sizes required for local brand assets (256 and 512 pixels); only
  the file names were confirmed.
- The HACS validation was read on branch `main`, not at a release tag.
- GitHub's masking of multi-line secrets (B-1) is stated from its
  documented behaviour, not tested.
- Nothing was executed: no test, no Home Assistant instance. All Core
  findings come from reading the source.
- Statutes not read: AVBFernwärmeV (district heating has preset `none`),
  GasGVV (assumed parallel to StromGVV), the regulator's rulings under
  § 14a EnWG (modules 1 to 3). Price guarantee types other than
  `fixed_price` are market terms without a statutory definition.
- Default supply ("Grundversorgung"): StromGVV § 5 Abs. 3 gives the same
  termination right as `energy_de`, and § 20 a notice period of two weeks.
  The specification does not mention it; no error follows, the user enters
  the notice period.

## 10 Open questions for the owner

One at a time, each with a recommendation:

1. **Denylist (B-1):** local only, or hashed in the repository?
   Recommendation: local only.
2. **Create flow (B-2):** contracts only through "Reconfigure" after the
   service exists? Recommendation: yes.
3. **Reopening (M-5):** an admin action, a flow step, or none?
   Recommendation: admin action.
4. **Reminder for a cancelled contract (M-4):** should every contract with
   a known end and no follow-up get a `term_end` deadline?
   Recommendation: yes.
5. **Removed service (ENE-06):** keep its statistic, or clear it with the
   service? Recommendation: clear it; the store data is deleted as well,
   and an orphaned statistic can only be removed by hand.
6. **Cuts C-1 to C-5:** they shrink the 0.1 interface (entities, actions,
   meter binding). Recommendation: accept all five; C-1 and C-3 return in
   later releases if wanted.

## 11 Disposition (2026-12-13)

Applied in specification 0.2 (commit `ffd845f`). The owner decided the
questions of section 10 as recommended (F-17 to F-22). Findings not listed
below were accepted as proposed.

| Finding | Disposition | Reason or deviation |
|---|---|---|
| B-1 | Accepted | Owner decision F-17: denylist local only (pre-commit hook and local script), no secret on GitHub |
| B-2 | Accepted, variant | Owner decision F-18: the create flow stores only master data; no `initial` key, tax and conversion periods also go through "Reconfigure" |
| B-3 | Accepted, other fix | Periods starting after a new contract end are kept but inactive (DAT-08, D-19) instead of being removed: a non-admin action should not delete data, and `reopen_deadline` can restore the end without restoring periods |
| M-3 | Accepted, variant | The action takes the contract's last day (`end`) instead of `effective` (D-24), so the field means the same for every kind |
| M-5 | Accepted, variant | Owner decision F-19: `reopen_deadline` also reverts the contract-end change of the completion, unlike the proposal ("does not touch the contract") |
| N-6 | Partly rejected | `special_cancellation` stays false by default for a decrease, stated as a practical default with the legal note (D-20); a deadline for every decrease would mostly create tasks nobody acts on |
| N-9 | Accepted | Both coverage cases are rejected on write |
| N-14 | Accepted, variant | Net stored rounded half-even to 10 decimal places (D-21) instead of storing the gross |
| E-1 | Accepted | The place is renamed `REF`; risk IDs stay `R-NN` |
| E-3 | Accepted | F-05 is unchanged (owner wording); D-03 is listed as a roadmap deviation and referenced from F-05 |
| Further small point "R-08" | Accepted, extended | Insurance gets the `window` preset with one month as its default (DAT-03) instead of `none` |
| C-17 | Accepted | Chapters 13 and 14 keep their numbers as a pointer to the roadmap and a list of removed identifiers, so that the decision and status chapters keep theirs (17, 18) |

No finding was rejected outright. No finding needed an owner decision
beyond section 10.
