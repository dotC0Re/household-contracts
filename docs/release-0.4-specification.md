# Household Contracts – Release 0.4.0 specification: management panel

| | |
|---|---|
| **Version** | 0.2 (document version) |
| **Date** | 2026-12-14 |
| **Status** | Specified; owner decisions F-37 to F-42 taken on 2026-12-14 (chapter 8). Binding for building release 0.4. It extends `docs/specification.md` version 0.6, whose conventions, identifiers and rules apply unless this document says otherwise. Once release 0.4.0 is built, this document is merged into `docs/specification.md` and removed. |
| **Target platform** | Home Assistant Core 2026.12.x, minimum 2026.12.0 (unchanged); frontend 20261125.5 as pinned by Core 2026.12.2 |

**Contents:** 1 Scope · 2 Architecture · 3 Interface · 4 Panel · 5 Privacy and security · 6 Parameters · 7 Tests · 8 Decisions · 9 Facts and risks · 10 Change history

---

## 1 Scope

Today all contract data is entered through the reconfigure menus of a service: one item at a time, chosen from lists, with no overview of a service's contract chain. The alternative is the JSON of `import_history`. Both work, but keeping the data current is laborious. Release 0.4.0 adds a sidebar panel "Contracts" for that.

**In release 0.4.0**

- A sidebar panel for administrators (CFG-08, F-38).
- An overview of all services: the current contract, the next deadline, the price today and the expected balance (CFG-09).
- A service page with a timeline of the contract chain and gaps, and tables of contracts, price periods, notices, bonuses, advance payments, tax periods and conversion periods (CFG-10).
- Forms for adding, editing and deleting each of these items (CFG-11). They include a "follow-up contract" shortcut that pre-fills the new contract after the selected one.
- A draft per service: findings shown while editing, and a preview of the deadline changes before one save (CFG-12, F-39).
- Websocket commands that reuse the import path of IFC-06, so the panel validates exactly as flows and actions do (IFC-14 to IFC-17).

**Not in release 0.4.0** [F-40, F-41, F-42]

- Creating, renaming and deleting services, binding the meter, and the hub options. These stay in Home Assistant's integration page. The panel links to it.
- Completing or reopening deadlines. That stays with the task system and the actions of IFC-04 and IFC-08. The panel lists deadlines with their state, read-only.
- Charts of costs or consumption (the Energy dashboard and the statistics cover them), and document uploads.
- Removing the reconfigure menus. They stay unchanged as the fallback.

## 2 Architecture

**ARC-07 Panel registration:**

- The integration serves the directory `custom_components/household_contracts/frontend/` at `/household_contracts_static/`. It is registered once per Home Assistant run, guarded by a flag in `hass.data`, because a static route cannot be removed and registering it twice fails or duplicates it (18.1).
- With the hub's setup, it registers the panel through `panel_custom.async_register_panel` with:
  - URL path `household-contracts`;
  - element `household-contracts-panel`;
  - `module_url` `/household_contracts_static/panel.js?v=<manifest version>` (cache busting);
  - sidebar title "Contracts" ("Verträge");
  - icon `mdi:file-document-multiple-outline`;
  - `require_admin` true [F-38];
  - `config_panel_domain` = the domain, which adds an "Open" button on the integration page.
- Unloading the hub removes the panel (`frontend.async_remove_panel`, without a warning when absent).
- `manifest.json` `dependencies` become `frontend`, `http`, `panel_custom` and `recorder` (hassfest requires `http` for `StaticPathConfig`).

**ARC-08 Frontend build [F-37]:**

- The panel is a set of web components in TypeScript with Lit 3, bundled by a build step into one ES module `frontend/panel.js` with its licence notices. The bundle is committed, so installation through the marketplace needs no build.
- Sources live in `frontend-src/`, outside the integration package. `package.json` and `package-lock.json` pin the tool versions.
- The panel uses none of Home Assistant's internal frontend elements (`ha-form`, `ha-data-table` and similar). They are loaded lazily and can only be reached through private names, which changed in frontend 20261125.5 (18.1). It brings its own small form, table, timeline and dialog elements, styled only with the theme's CSS variables.
- No new Python dependency. Lit is a build-time dependency of the frontend only and is justified here (AGENTS.md).

**ARC-09 Data path:** The panel holds no data of its own. It reads a service through IFC-15, edits a draft in the browser and sends the whole draft to IFC-16 for validation and to IFC-17 for saving. IFC-17 is `import_history` without `dry_run` (IFC-06): one validation (DAT-12), one atomic replacement, one store write, recomputation (ARC-02) and the deadline events (IFC-02). A change made by the panel therefore has exactly the effects of the same change made by import.

## 3 Interface

All commands are websocket commands of type `household_contracts/<name>`. They are for administrators only (`require_admin`) [F-38], and an unloaded hub gives the error `not_loaded`. Errors carry a translation key of the domain. Inputs are bounded by PAR-07 to PAR-10 and PAR-12, as for the actions.

**IFC-14 `household_contracts/overview`:** for each service:

- `service_id`, name, category, `gas_unit`;
- whether a meter is bound (no meter id);
- the contract today (key, supplier, tariff, start, end, next possible end, guarantee);
- the price today (gross per unit and per year, as the price entity);
- the next open deadline (DLN-02 record) and the count of open deadlines;
- the expected balance (IFC-12 state, or none).

**IFC-15 `household_contracts/service`:** field `service_id`. Returns:

- `data`: the `export_history` mapping of the service (IFC-06), with the gross value of every price component next to its net value.
- `revision`: a hash of the stored service data.
- `deadlines`: all deadline records of the service, open, completed and skipped ones included.
- `tax_rates`: the tax periods, so the form can show gross and net while typing.
- `link`: the subentry's link on the integration page.

**IFC-16 `household_contracts/validate`:** fields `service_id` and `data` (a draft in the export format). It runs the dry run of `import_history` and returns:

- `valid`;
- the findings, each with `path` (for example `contracts[2].price_periods[0].valid_from`), `code` and translated `message`;
- `gaps`;
- `changes`;
- the deadlines that would be `added`, `changed` and `removed`, past ones excluded as in CFG-03.

A price component in the draft may carry `gross` instead of `net` together with `includes_tax` true. The server converts it as in CFG-04 (tax rate on `valid_from`, rounded half-even to 10 decimal places), so gross entry behaves exactly as in the flows [D-52].

**IFC-17 `household_contracts/save`:** fields `service_id`, `data` and `revision`.

- If `revision` no longer matches the stored service, because a flow, an action, an import or another browser changed it meanwhile, the save is rejected with `stale` and nothing changes [D-53].
- Otherwise it applies the draft as IFC-16 validated it and returns the new `revision`.
- An invalid draft is rejected with the findings of IFC-16.

**IFC-18 `household_contracts/subscribe`:** sends `{service_id, revision}` whenever the store data of a service changes, from any source. An open page uses it to show "changed elsewhere, reload" [D-53].

**Changes to existing requirements:** none to the actions, events, entities or interface version 1. The commands are a new, separate interface for the panel only. They are not part of interface version 1 and may change with the panel.

## 4 Panel (Configuration UI)

**CFG-08 Panel basics:**

- The panel opens at `/household-contracts`.
- In the narrow layout (phones), a menu button opens the sidebar (event `hass-toggle-menu`).
- Texts come from the category `config_panel` of `translations/en.json` and `de.json`, loaded with `hass.loadBackendTranslation`. They are shown in the user's language; dates and amounts are formatted with the user's locale and the household currency.
- Colours follow the theme (light and dark).
- Every control can be reached and operated with the keyboard, and has a label.

**CFG-09 Overview:** one card per service, grouped by category, with the data of IFC-14:

- Services without a contract today are marked "no contract".
- A service with a gap of DAT-12 or a repair issue is marked.
- Opening a card opens the service page.
- The page has a link to add a service on the integration page.

**CFG-10 Service page:**

- **Header:** the service name, its category, and a link to the subentry for rename, meter and deletion.
- **Timeline:** each contract is a bar from start to end, or to today plus 12 months when it is open-ended. It is labelled with supplier and tariff and coloured by `outcome`. Gaps between contracts are marked. The guarantee end and the deadlines are shown as marks. Selecting a bar selects the contract.
- **Sections** for the selected contract:
  - price periods, as a table with the components gross and net;
  - price notices;
  - bonuses;
  - advance payments, marked "in arrears" and "inactive" (DAT-15);
  - billing.
- **Sections** for the service: tax periods; conversion periods (gas in m³); deadlines (read-only, with state and decision) [F-42].
- Entries after a contract's end are shown as inactive (DAT-08, DAT-15).

**CFG-11 Forms:**

- Each item has a dialog form with the fields of chapter 3, the same limits as the flows, and native date inputs.
- Amount entry follows CFG-04. Price components can be entered gross or net (per component, default gross). The other value is shown while typing, using the tax rate on `valid_from` from `tax_rates`. Bonus and advance payment amounts are entered as paid.
- **Follow-up contract:** creates a contract starting the day after the selected contract's end. When that contract has no end yet, it asks for it first, as completing a switch does. Supplier, tariff and the term fields are copied, and the price periods are left empty.
- **Copy price period:** creates a new period from the selected one with a new `valid_from`.
- Deleting asks for confirmation and names what is deleted with it. For example, a contract is deleted with its periods, notices, bonuses and advances.

**CFG-12 Draft, validation and save [F-39]:**

- Changes go to a draft of the open service. Nothing is stored until "Save".
- While editing, the draft is validated through IFC-16 at most once per PAR-15. The findings appear at their fields (by `path`) and in a list at the top.
- "Save" shows a preview: what changes (`changes`), the deadlines added, changed and removed, and the gaps. "Confirm" calls IFC-17.
- "Discard" drops the draft. Leaving the page or the service with unsaved changes asks first.
- On `stale`, or when IFC-18 reports a change from elsewhere, the page offers to reload. The draft is not merged.

**CFG-13 Texts:** All panel texts, field labels, finding messages and confirmations in English and German (CFG-05). Finding messages reuse the error texts of the flows.

## 5 Privacy and security

**SEC-08 Panel:**

- The commands are for administrators only, like the flows. Non-admin users do not see the panel (F-38).
- The bundle loads nothing from outside Home Assistant: no CDN, fonts or analytics.
- Contract data reaches only the browser of the signed-in administrator. The panel keeps no copy after it is closed: no local storage, the draft lives in memory only.
- Logs and diagnostics follow SEC-03. Commands log neither drafts nor findings with values, only counts and error codes.

## 6 Parameters

| ID | Name | Initial value | Used in |
|---|---|---|---|
| PAR-15 | `panel_validate_delay` | 500 ms after the last change | CFG-12 |

## 7 Tests

| ID | Covers | Place | Check | Expectation |
|---|---|---|---|---|
| T-ARC-05 | ARC-07, ARC-08 | P, CI | Setup registers the static path once and the panel; reload and unload of the hub; a non-admin panel list; manifest dependencies; CI builds the bundle from `frontend-src/` and compares it with the committed `panel.js` | Panel present after setup and reload, absent after unload; no error on reload; hidden for non-admins; built bundle equals committed bundle |
| T-IFC-12 | IFC-14, IFC-15, SEC-08 | P | Overview and service read for all categories, with and without contract, meter and balance; non-admin call; unloaded hub | Data as specified; `unauthorized` for non-admins; `not_loaded` |
| T-IFC-13 | IFC-16, IFC-17, ARC-09 | P | Validate and save of drafts that add, edit and delete each item kind; gross entry; an invalid draft; a stale revision; save compared with the same change through `import_history` | Findings with paths; preview as for import; stale rejected without change; identical store and events as import |
| T-IFC-14 | IFC-18 | P | Subscription receives changes from the panel, a flow and an action; unsubscribes on close | One message per change with the new revision |
| T-CFG-04 | CFG-08 to CFG-13 | P (frontend unit tests) | Draft handling, gross/net display, follow-up contract and copy, finding placement by path, unsaved-changes guard, language switch | As specified |
| T-CFG-05 | CFG-08 to CFG-12 | REF | On REF, in the browser at 1920×1200 and in the narrow layout, light and dark: open the overview, edit a real price period and save, cancel a draft, provoke a stale save from a second tab | Works as specified; the store change equals the edit; no log entry |
| T-SEC-06 | SEC-08 | P, REF | Command logs with debug on; the browser's network log while using the panel | No values in logs; no request leaves Home Assistant |

Required for release 0.4.0: all tests above in places P and CI. T-CFG-05 and the REF part of T-SEC-06 run after an installation approved by the owner.

## 8 Decisions

### 8.1 Owner decisions

F-37 to F-42 were decided by the owner on 2026-12-14, each presented on its own with a recommendation; every recommendation was accepted.

| ID | Question | Decision | Reason | Consequence |
|---|---|---|---|---|
| F-37 | Frontend technology | TypeScript with Lit 3, bundled into one committed file; own elements, no Home Assistant internals | Lit is what Home Assistant's frontend uses, small (about 20 kB), and the build is only needed by the developer; HA's internal elements can only be loaded through private names that already changed in 20261125.5. Plain JavaScript without a build would avoid the toolchain but needs far more hand-written code | ARC-08, Node in CI |
| F-38 | Who may use the panel | Administrators only | The flows that edit the same data are admin-only; contract data is household-private | ARC-07, IFC-14 to IFC-18 |
| F-39 | Editing model | A draft per service, validated while typing, saved once with a deadline preview | One consistent validation of the whole service (DAT-12), one store write and one set of deadline events per save, just like import; a save per item would trip over interim states (for example, a new contract overlapping the old one until its end is set) | CFG-12, IFC-16, IFC-17 |
| F-40 | What the panel edits | Contract data of existing services; creating, renaming and deleting services, the meter and the hub options stay in Home Assistant's integration page | These are subentry and entry operations, which Home Assistant owns; the meter needs Home Assistant's statistic picker, an internal element | Scope (chapter 1) |
| F-41 | Reconfigure menus | Keep unchanged as the fallback | They work without the panel, for example from the mobile app's settings, and are tested; removing them gains nothing now | CFG-03, CFG-06, CFG-07 unchanged |
| F-42 | Deadlines in the panel | Read-only list with state and decision | Completing is the task system's job (IFC-04); two places to complete would confuse | CFG-10 |

### 8.2 Developer decisions

| ID | Decision | Reason |
|---|---|---|
| D-52 | Gross entry of a price component is converted on the server (IFC-16) | One implementation of CFG-04; the browser only displays |
| D-53 | Optimistic concurrency by a revision hash of the service data, no locking; changes from elsewhere are announced, never merged | Single household, rare conflicts; a lock could stay behind in a closed browser |
| D-54 | Panel commands are not part of interface version 1 | They serve the panel only; external consumers use actions and events |

## 9 Facts and risks

### 9.1 Verified facts (Core 2026.12.2, frontend 20261125.5)

- `panel_custom.async_register_panel` takes `require_admin` and `config_panel_domain`. Registering a panel path twice raises an error. `frontend.async_remove_panel` removes a panel. With `require_admin`, the panel list omits the panel for non-admin users.
- `hass.http.async_register_static_paths` cannot be undone. Registering the same path again raises an error or adds a duplicate route, depending on the router state. Integrations guard it with a flag in `hass.data`.
- A custom panel element receives `hass`, `narrow`, `route` and `panel`. `hass.callWS`, `hass.connection.subscribeMessage`, `hass.loadBackendTranslation` and `hass.localize` are available.
- Home Assistant's frontend elements are loaded lazily by route. The known ways to reach them use private names; one of them, used by a widely used custom integration, no longer works with 20261125.5.
- Translations: hassfest allows free-form keys only in the category `config_panel`, which the frontend can load for a custom integration.
- Websocket commands: `@websocket_command`, `@require_admin` (error `unauthorized`) and `@async_response`. Schemas use `probatio` in Core 2026.12. hassfest requires `http` in `dependencies` when `StaticPathConfig` is imported. The marketplace checks do not limit JavaScript files.

### 9.2 Risks

| ID | Risk | Handling | Status |
|---|---|---|---|
| R-15 | A JavaScript toolchain enters a Python repository (Node, npm packages with their own updates and advisories) | Pinned lock file, build only in CI and by the developer, bundle committed and compared in CI (T-ARC-05); no runtime dependency | Accepted |
| R-16 | Own form and table elements look and feel slightly different from Home Assistant's | Theme variables only, simple layout, REF review in both themes (T-CFG-05) | Accepted |

## 10 Change history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-14 | Draft; Home Assistant facts checked against Core 2026.12.2 and frontend 20261125.5; owner decisions F-37 to F-42 proposed |
| 0.2 | 2026-12-14 | Owner decisions F-37 to F-42 taken as recommended |
| 0.3 | 2026-12-14 | Release named with three parts, 0.4.0 (F-43, `docs/specification.md` chapter 0) |
