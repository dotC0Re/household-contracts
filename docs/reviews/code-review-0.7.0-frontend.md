# Review of the panel frontend (`frontend-src/`, release 0.7.0)

Reviewer: independent read-only review, 2026-12-14. Scope: `frontend-src/src/*.ts` (25 files, about 9,000 lines),
`frontend-src/test/`, build config, bundle size, and `websocket.py` / `panel.py` only where the panel depends on them.
Nothing in the repository was changed. The tests were not run: `node_modules` is not installed, and installing it would
have written into the repository. Every finding below was checked against the source at the cited line.

## Summary

1. The pure logic is good. `draft.ts`, `decimal.ts`, `dates.ts`, `paths.ts`, `guard.ts`, `timeline.ts`, `costs.ts`, `offer.ts` and `bill.ts` are DOM-free, well typed and unit-tested, and each IFC response is read in exactly one adapter.
2. The UI layer grew feature by feature without shared building blocks. Form-field rendering, finding messages, form CSS, the component (gross/net) editor, confirm dialogs, money and decimal-sign helpers and the contract label each exist two to four times.
3. `service-page.ts` (1,492 lines) holds the god element. It mixes the draft/save state machine, nine dialog types and every section, including about 270 lines of billing UI. The billing feature is split arbitrarily between `service-page.ts` and `bill-view.ts`.
4. Names do not follow a scheme. `forms.ts` vs `item-form.ts` vs `draft.ts`, a generic debouncer called `DebouncedValidator`, and the type names `Mark`, `Comparison` and `Basis` each defined two or three times with different meanings.
5. No defect blocks a release. I confirmed six small ones: the selected contract leaks across services, `not_loaded` bill errors never match, a stale save preview can show, the CSV formula guard misses `-`/tab, backend errors appear in English, and a failed subscription is retried on every `hass` update.
6. The panel re-renders on every `hass` update, which happens on every entity state change. Each service-page render serializes the whole draft up to ten times through `isDirty`.
7. Security is sound. There is no `unsafeHTML` or `innerHTML`, all text goes through Lit bindings, there is no browser storage, CSV is made locally with a formula guard, and all commands are admin-only.
8. Tests cover the pure logic well but no element at all. The source-scanning tests (texts, SEC-10, SEC-11) read only the top level of `src/`, so moving files into folders would silently reduce their coverage. Make them recursive first.
9. On a phone the dialogs are long single-column scrolls with up to about 25 controls, and the buttons scroll away. There are no breakpoints (`narrow` only changes padding), tables have fixed minimum widths of 560 and 720 px, chart text shrinks to about 5 px, touch targets are 28 px, and some information is tooltip-only.
10. Recommendation: first extract shared form controls, the dialog shell and the `DraftController`, then move into feature folders, then do a look-and-feel pass with progressive disclosure, a sticky action bar and cards on narrow screens.

## Findings

Severity: high, medium or low (impact × likelihood). Categories: Structure, Duplication, Quality, Reliability, Security,
Tests, Comments. Layout and usability are in their own section at the end.

| ID | Category | Sev. | Location (file:line) | Finding | Recommendation |
|---|---|---|---|---|---|
| U-01 | Structure | high | `service-page.ts:105-1459` | One element of 1,492 lines does all of this: load, IFC-18 subscription, draft, candidate validation, save/stale, nine dialog types (`DialogState` :92-101), the head, banners, findings, contract terms, five child tables, billing with balance and bills, tax, conversion, deadlines, preview and compare. About 860 of its lines are render code. | Extract a `DraftController` (Lit ReactiveController with load/subscribe/draft/validate/save/tracker) plus section render modules and a dialog module (see the target structure below). |
| U-02 | Structure | medium | `service-page.ts:937-1107, 1323-1376` and `bill-view.ts` | The billing UI is split. The section, balance, bill list, "Take new advance", compare-on-request and the bill-form dialog wrapper are in the service page; the form and comparison table are in `bill-view.ts`. The offer is similar: the view is in `offer-view.ts`, while take/end dialog are in `service-page.ts:513-533, 1288-1299`. | Use one feature folder per feature (`billing/`, `offer/`) holding the logic, the section renderer and the elements. The service page only wires events. |
| U-03 | Structure | medium | `service-page.ts:84`, `bill-view.ts:38` | The bill-form and bill-comparison elements are registered only as a side effect of `import { BILL_ERRORS } from "./bill-view.ts"`. If someone moves `BILL_ERRORS` into `bill.ts`, the dialog silently renders an unknown, empty element. The offer view, by contrast, has an explicit `import "./offer-view.ts"` (:87). | Add `import "./bill-view.ts";` explicitly and move `BILL_ERRORS` to the pure module. |
| U-04 | Structure | medium | `forms.ts:17-46`, `costs.ts:11-14`, `offer.ts:20,36-44`, `bill.ts:211-218` | Domain constants and predicates are scattered. `CATEGORIES`, `UNIT_PRICE_CATEGORIES`, `DEADLINE_KINDS` etc. sit in the form-spec module. `costs.ts` keeps its own copy of the unit-price set (`ENERGY_WATER`). One predicate has three names: `hasUnitPrices`, `billHasConsumption` and `UNIT_PRICE_CATEGORIES.has`. | Create a `domain.ts` (categories, units, kinds, limits, predicates) imported by forms, costs, offer and bill. |
| U-05 | Structure | low | `offer.ts:12`, `offer-view.ts:11`, `overview.ts:9` | Features import each other's internals. The offer uses `niceStep`/`linePath` from `costs.ts`; the overview uses `readBalance` from `bill.ts`. | Put chart helpers in `ui/chart.ts` and the balance reader in `api` adapters or `domain`. |
| U-06 | Structure (naming) | medium | file names; `bill.ts:558`, `offer.ts:536`, `timeline.ts:30`; `costs.ts:412`, `offer.ts:337`; `costs.ts:18`, `offer.ts:330` | Naming is inconsistent. Logic/view pairs are `offer.ts`/`offer-view.ts` and `costs.ts`/`costs-view.ts`, but `costs-chart.ts` is a render function, not a view. The item form's logic is `forms.ts` (plural, and it also holds app-wide enums). `draft.ts` also holds contract rules (`lastDay`, `firstTermEnd`, `rateOn`, `componentAmounts`). `paths.ts` places findings. `guard.ts` also holds `RevisionTracker`. `validator.ts` is a generic latest-only debouncer that the offer and bill comparisons use as `comparer`. Elements and classes also differ: `service-page.ts` defines `household-contracts-service`/`HcService`, the panel class is `HouseholdContractsPanel`, and `bill-view.ts` defines two elements. Type names collide: `Mark` (three different shapes), `Comparison` (two), `Basis` (a string union vs an interface), `comparisonMarks` (two different signatures). | Adopt one scheme: `<feature>/<feature>.ts` for pure logic, `<feature>/<thing>-view.ts` with one element per file, `hc-<thing>` element names, and feature-prefixed type names (`BillMark`, `OfferMark`, `TimelineMark`, `OfferComparison`, `CostsComparison`, `TotalsBasis`). Rename `DebouncedValidator` to `LatestRequest` (or similar), `paths.ts` to `findings.ts`, and split `RevisionTracker` into `revision.ts`. |
| U-07 | Duplication | high | `item-form.ts:312-438`, `bill-view.ts:457-501`, `offer-view.ts:415-485` | Field rendering exists three times: label + input + help + messages + `aria-invalid`/`aria-describedby`, with three `messages()` variants (only the bill one de-duplicates), three `input()` builders and two duration-field builders (`item-form.ts:364-388`, `offer-view.ts:459-485`). The ID schemes differ (`f1-…`, `b1-…`, `o1-…`). | Write one `forms/controls.ts` with render functions (`textField`, `dateField`, `decimalField`, `selectField`, `durationField`, `fieldMessages`, `generalMessages`) taking a small `FieldState` (value, own problems, findings, help, required, limits). |
| U-08 | Duplication | high | `item-form.ts:39-49, 216-260, 474-614`; `offer.ts:48-55`; `offer-view.ts:562-670` | The price-component editor (kind, basis, label, taxed, gross/net mode, amount, other value, remove) exists twice with different row types (`ComponentRow` vs `ComponentEntry`) and different mode-switch code. Item form: `switchMode` via `entryText`. Offer: an inline lambda at :619-624 using `displayDec(...).replace(".", sign)`. The item form also drops unknown kinds/bases into the option lists (:547-557), the offer does not. | Use one `components-editor` (render function or element) over one row model, with its pure part (row ↔ component, mode switch, other value) in `forms/component-entry.ts` and unit tests. |
| U-09 | Duplication | medium | `forms.ts:255-369` (fromFormValues), `bill.ts:261-319` (billInput), `offer.ts:120-231` (offerInput) | Input parsing and validation exist three times. Integers are checked with `Number.isInteger` in forms but with the regex `^\d+$` in the offer. Amount parsing plus the PAR-10 decimal check plus a sign rule is written three times. Text-length checks appear in three places. The `decimalText` helper is duplicated (`forms.ts:193`, `bill.ts:220`). | Put shared parsers in `forms/parse.ts` (`parseIntegerField`, `parseAmountField(rule)`, `parseTextField`, `parseDateField`) returning `{value, problem}`, and test them once. |
| U-10 | Duplication | medium | `bill.ts:17-29`, `offer.ts:363-381`, `costs.ts:189-195` | The response readers `obj`/`num`/`str`/`count` are copied. `num` differs: bill/offer accept numeric strings, costs does not. | Create a shared `api/read.ts`, and choose and document one rule. |
| U-11 | Duplication | medium | `bill-view.ts:152`, `offer-view.ts:732`, `costs-view.ts:261`; `costs-chart.ts:123`, `offer-view.ts:859`; `service-page.ts:1209`, `offer-view.ts:715`, `costs.ts:672`; `service-page.ts:1461`, `offer-view.ts:939`, `overview.ts:182`, `timeline-view.ts:161` | Formatting helpers are repeated: `money()` three times, `axisMoney` twice, the decimal-sign lookup three times, and the contract label (supplier + tariff) four times. | Add `decimalSign(locale)`, `formatAxisMoney` and `contractLabel` to `format.ts`. |
| U-12 | Duplication | medium | `bill-view.ts:50-115`, `item-form.ts:104-177`, `offer-view.ts:154-331`, `service-page.ts:194-311`, `costs-chart.ts:14-76` | Styles are copied. `.field`, `label/legend`, `fieldset`, `.messages`, `.hint`, `.buttons`, `.section-head`, `.terms` and `.table-wrap` repeat across three or four elements. The chart CSS of `offer-view.ts:280-329` re-implements `chartStyles`. There are 36 inline `style="..."` attributes (for example `service-page.ts:662, 982, 1012, 1039, 1246, 1347`). | Create `ui/styles/` with `base`, `form`, `table`, `chart` and `layout` sheets, and replace the inline styles with classes. |
| U-13 | Duplication | medium | `service-page.ts:1249-1262, 1304-1319`, `panel.ts:336-344` | The confirm dialogs (delete, discard, reload, leave) repeat the same markup four times. The delete confirmation uses `class="primary"`, not `danger` (:1260). | Add a `confirmDialog({heading, text, cancel, confirm, tone})` helper on a shared dialog shell (see Layout). |
| U-14 | Quality (typing) | medium | `types.ts:8` and every `extends Extra` | The index signature `[key: string]: unknown` on every wire type makes misspelled properties compile. An example is `draft.gas_unit` at `service-page.ts:1136`, which `ServiceData` does not declare. Combined with about 100 `as` casts (23 in `service-page.ts`, 19 in `item-form.ts`), the compiler catches little in the UI layer. | Keep `Extra` only where unknown keys must round-trip (the draft entries). Give view models closed types and replace `this.draft as ServiceData` patterns with narrowing at the top of each render. |
| U-15 | Quality | low | `api.ts:103-136` vs `:95-97` | Responses are typed two ways. `fetchCosts` returns an unchecked `CostsResult`, while `compareOffer`/`compareBill` return `unknown` and are read defensively. | Pick the defensive reader for all IFC responses, or document why costs is trusted. |
| U-16 | Quality | low | `draft.ts:55`, `bill.ts:189`, `costs-view.ts:56,69,85` | Dead code: `ID_KEY` and `BILL_AMOUNTS` are never used, and the `narrow` property of the costs view is accepted but never read. | Remove them, or use `narrow` (see Layout). |
| U-17 | Quality | low | `forms.ts:6,8` | The same module (`decimal.ts`) is imported twice. | Merge the imports. |
| U-18 | Quality (magic values) | low | `item-form.ts:403,423-424,565`, `bill-view.ts:489-491`, `offer-view.ts:447,611`, `service-page.ts:1402,944`, `forms.ts:99,123` | Limits that already exist as constants are typed again: `3650` (`LEAD_DAYS_MAX`), `"100"` (`LABEL_MAX`), `"200"` (`SOURCE_REF_MAX`), the date bounds `"2000-01-01"`/`"2099-12-31"` (three times), `max: 1200`, the default `billing_months` 12. The tolerances `0.005`/`1e-9` appear in five files, and the chart geometry 64/12/24/720 in two. `"m³"` is compared as a literal in two places (`bill.ts:217`, `service-page.ts:1137`). | Make them named constants in `domain.ts` and `ui/chart.ts`. |
| U-19 | Quality | low | `item-form.ts:92,180-183`, `bill-view.ts:308,375-379`, `offer-view.ts:139-146` | Three elements initialise their form state once, in `willUpdate`, and then ignore later `item`/`category` changes. This is correct today only because each dialog is a fresh element (a different template per dialog type). | Document this contract, or render the form inside `keyed(refKey(ref), …)` so a new entry always gets a new element. |
| U-20 | Reliability (defect) | low | `service-page.ts:398-400` with `panel.ts:325-333` | The selected contract leaks across services. The panel reuses the same `household-contracts-service` element when the route goes from service A to service B (history navigation, or "leave" towards another service). `load()` keeps `this.selected` whenever that index exists in B, so B opens on A's index instead of the contract in force today (CFG-10). | Reset `selected` (and `dialog`, `stale`, `tracker`) when `serviceId` changes, and keep it only for a reload of the same service. |
| U-21 | Reliability (defect) | low | `api.ts:51-54`, `bill-view.ts:38`, backend `websocket.py:104` | `errorCode` prefers `translation_key` over `code`. The backend sends code `not_loaded` with translation key `hub_not_loaded`, so `BILL_ERRORS` never matches `not_loaded`: the text `billing.error.not_loaded` is unreachable, and the user gets the generic text with the English backend message. | Map on `code` (the stable API), or list `hub_not_loaded`. Add a test with a fake error object. |
| U-22 | Reliability (defect) | low | `service-page.ts:537-548` | Preview race. `preview()` writes its result whenever the open dialog is any preview. If the user closes a slow preview, edits, and opens it again, the first, older result can fill the new dialog and enable "Confirm" for a list of changes that is not the one saved. The validator correctly drops it for `validation` (sequence check), but `preview()` uses the returned value regardless. | Give each preview a token (or compare the draft identity) and apply the result only if it is still the same preview. |
| U-23 | Reliability | medium | `panel.ts:156-158, 298-299, 326-331`; `service-page.ts:320-322` with uses at :651, 684, 696, 1166, 350 | Re-render cost. The `hass` object changes on every entity state change. The panel passes it down, and its `t` getter creates a new closure each render, so every child re-renders on every state change. A service-page render calls `isDirty` (two full `stableStringify` runs of the draft) four or five times, plus `buildTimeline`, `placeFindings` and `formContext`. The costs view rebuilds its whole table and chart. | Memoise `t` (rebuild only when `localize` changes), pass a narrow context object instead of `hass` (or use `shouldUpdate` to ignore `hass` changes that do not affect language, locale or currency), and compute `dirty` once in `willUpdate` when `draft`/`original` change. |
| U-24 | Reliability | medium | `dialog.ts:227-231`, `service-page.ts:1233, 1328, 463-476`; `panel.ts:229-238` | Input in an open form is lost without asking. Escape (and on Android Chrome the system back gesture, which cancels a modal `<dialog>`) calls `closeDialog` and drops typed but not yet applied input. On a phone this can drop a whole bill entry. Typed form input is also not part of `dirty`, so the leave guard does not cover it. The dialog's own comment says "the owner … may ask before dropping input", but no owner does. | Track `formDirty` in the item and bill forms. On cancel with changes, ask, or keep the input in the dialog. Include it in `hc-dirty`. |
| U-25 | Reliability | low | `service-page.ts:343, 356-371` | A failed subscription is retried on every `hass` change, because `subscribe()` is called from `willUpdate` whenever `hass` changes and nothing remembers the failure. With a persistent server error (for example the hub not loaded), that means one request per entity state change. | Remember the failure and retry with backoff, or only on reconnect. |
| U-26 | Reliability | low | `service-page.ts:374-406` | `load()` has no request sequence: only `serviceId` is compared. Two loads of the same service (save→load plus "Reload") can resolve out of order and leave an older revision in the tracker. The costs view already does this correctly (`costs-view.ts:219-234`). It also fetches the whole overview (IFC-14) only to read one service's balance (:382-388). | Add a request counter as the costs view does. Consider adding `balance` to IFC-15 (a backend change, so it is an owner decision). |
| U-27 | Reliability | low | `costs-view.ts:229-233, 247-249, 290` | After a failed load of another year, the year selector shows the new year, but "Download CSV" stays enabled and downloads the previous year's data, named after that previous year. | Clear `result`/`view` on error, or disable the download while `error` is set. |
| U-28 | Reliability (i18n) | medium | `service-page.ts:189, 404, 546, 577`, `costs-view.ts:231`, `overview.ts:123` | Backend errors are shown as the raw `message`, which is English (`websocket.py:114-124`), also in the German UI. Bill and offer errors are mapped to own texts, while load, validate, save, costs and overview errors are not. The translations already contain `exceptions.<key>` for every key. | Add one `describeError(error, t)` that maps `translation_key` to panel texts (or to `component.household_contracts.exceptions.<key>.message`), and use it everywhere. |
| U-29 | Reliability | low | `offer-view.ts:131-135` vs `bill-view.ts:337-344` | The twin elements handle a failed request differently. The bill form records the failed input as "answered" and will not send it again until something changes; the offer view will. | Decide once (spec CFG-17/21 says "the last one answered") and share the code (see U-08). |
| U-30 | Reliability | low | `panel.ts:36-39` | `decodeURIComponent` on the route path throws `URIError` on a malformed `%` sequence. This happens in `willUpdate`, so the panel breaks. | Wrap it in try/catch and fall back to the overview. |
| U-31 | Security | low | `costs.ts:678-680` | The CSV formula guard prefixes `=`, `+` and `@`, but not `-`, tab or CR, which OWASP also lists. Only names entered by the admin are affected, so the risk is small. | Extend the regex to `^[=+\-@\t\r]`, and add a test. |
| U-32 | Security | info | `service-page.ts:665`, `overview.ts:140`; backend `websocket.py:236` | `href=${result.link.url}`: Lit does not sanitise URLs. Today the value is a fixed backend path, so this is not exploitable. Everything else is safe: there is no `unsafeHTML`/`innerHTML`, all strings are text bindings, nothing goes to browser storage (also asserted by tests), every command is `require_admin`, and the panel sends only the draft, the offer or the bill plus `language`. | Optionally accept only same-origin relative URLs (start with `/`). No other action needed. |
| U-33 | Tests | medium | `test/texts.test.ts:62-64`, `test/offer.test.ts:433-449`, `test/bill.test.ts:473-477` | The source-scanning tests (every used text key exists, no storage APIs, no `console.`) use a non-recursive `readdirSync(src)`, and the bill scan only covers files whose name starts with `bill`. Moving files into folders would silently stop scanning them. | First step of any restructure: scan recursively, and select files by content rather than by name prefix. |
| U-34 | Tests | medium | elements in general; `item-form.ts:216-260, 474-482`; `offer-view.ts:578-586, 619-624`; `bill-view.ts:596-602`; `costs-view.ts:413-455`; `panel.ts:202-262`; `service-page.ts:374-591` | No element is tested. Logic still embedded in elements is therefore untested: the item form's `build`/`candidate`/`switchMode`, the offer's gross/net switch, the bill form's comparison status, which figure the costs table shows in the current year, the panel's `applyRoute`/`go`/`leave`, and the service page's save/stale/preview flows (only `RevisionTracker` is tested). | Move this logic into pure functions (it is then covered by the existing `node:test` setup), plus a `DraftController` tested with a fake `hass`. A DOM test runner (for example `happy-dom` as a dev dependency) is an owner decision; it is not needed for the bulk. |
| U-35 | Tests | low | `test/bill.test.ts:462-469` and similar | Each test builds its own fake `hass` inline, and there is only one data fixture (`fixtures.ts:5`, electricity). | Add `test/helpers/fake-hass.ts` (records `callWS`, scripted answers and errors) and fixtures for gas in m³, feed-in and a contract without an end. |
| U-36 | Comments | low | `dialog.ts:228`, `format.ts:76`, `bill-view.ts:387`, `validator.ts:1-3, 460-466` | Some comments are wrong or misleading. The dialog comment promises an owner that asks (none does, see U-24). "Short month names" describes a function that also returns long ones. "parseAmount reads a decimal comma" sits above a call that does not parse. The validator is documented as draft validation but also serves the offer and bill comparisons. | Fix them along with the renames. |
| U-37 | Comments | low | `item-form.ts:180`, `bill-view.ts:375`, `service-page.ts:427-443`, `api.ts:51`, `panel.ts:210-214`, `costs.ts:448-456` | Some comments are missing. An experienced reader would want the "why" in these places: the one-shot form initialisation and its dependency on fresh elements; why `openItem` uses `list.length` while `putItem` appends for any out-of-range index; why `errorCode` prefers `translation_key` and what that costs (U-21); how the route revert (`replaceState` + `location-changed`) interacts with HA's router; and that `counted` relies on the translator returning the key for a missing text. The many spec IDs (CFG-xx, PAR-xx) are valuable and should stay. | Add short "why" comments there. Remove redundant restatements when the code moves. |
| U-38 | Quality | low | `service-page.ts:1465`, `:1481` | `draft_category` and `term_` use snake_case and a trailing underscore in an otherwise camelCase code base. | Rename them to `draftCategory` and `termItem`. |
| U-39 | Consistency | low | `overview.ts:203-214` vs `service-page.ts:966-972` | The expected balance is shown in two ways. The overview card uses `formatMoney` with a minus sign and no direction word. The billing section uses `formatDelta` plus the direction text ("refund"/"back-payment"), which is the wording commit 7738a1d aligned. | Use one `formatBalance(view, category, t)` in both places. |

Bundle: `panel.js` is 201,832 bytes, 53,969 bytes gzipped. That is reasonable for Lit plus about 9,000 lines of TypeScript with
template and CSS strings, and no action is needed. Websocket use is good: all calls go through `api.ts`, debounced and
latest-only where they run while typing.

## Target structure

### Folder and module layout

```
frontend-src/src/
  panel.ts                      entry: element, routing, tabs, leave guard (unchanged role)
  core/
    api.ts                      commands (as today) + describeError (U-28)
    read.ts                     obj/num/str/count response readers (U-10)
    types.ts                    wire types; Extra only on round-trip entries (U-14)
    domain.ts                   categories, unit-price set, units, kinds, limits, date bounds, tolerances (U-04, U-18)
    i18n.ts                     LocalizeFunc/Translate (one type), makeTranslator, counted   (from format.ts, costs.ts)
    format.ts                   dates, money, decimals, delta, percent, quantity, decimalSign, contractLabel, formatBalance
    dates.ts, decimal.ts, define.ts
  draft/
    draft.ts                    draft operations (from draft.ts)
    contract-rules.ts           lastDay, firstTermEnd, inForce, contractInForce, defaultContract, currentIndex,
                                isAfterEnd, isAdvanceInactive, rateOn, componentAmounts (from draft.ts, bill.ts, offer.ts)
    findings.ts                 (paths.ts)
    revision.ts                 RevisionTracker (from guard.ts)
    latest-request.ts           DebouncedValidator renamed (validator.ts)
    draft-controller.ts         NEW ReactiveController: load, subscribe, draft, candidate, validate, preview, save (U-01, U-22, U-26)
  forms/
    field-specs.ts              FORMS, emptyItem, toFormValues/fromFormValues (forms.ts)
    parse.ts                    shared field parsers (U-09)
    component-entry.ts          one row model + mode switch for price components (U-08)
    controls.ts                 render functions for fields and messages (U-07)
    components-editor.ts        shared editor used by item form and offer (U-08)
    item-form.ts                element (slimmer)
  ui/
    dialog.ts                   dialog shell with header/body/sticky footer; confirmDialog helper (U-13, Layout)
    chart.ts                    niceStep, linePath, axis helpers (from costs.ts)
    styles/ base.ts form.ts table.ts chart.ts layout.ts (U-12)
  features/
    overview/overview-view.ts
    service/service-page.ts     element: wires DraftController, sections and dialogs (target < 400 lines)
    service/contract-section.ts terms + price periods/notices/bonuses/advances (render functions)
    service/service-sections.ts tax, conversion, deadlines
    service/save-preview.ts     preview body
    service/timeline.ts, timeline-view.ts
    billing/billing.ts          (bill.ts) pure
    billing/billing-section.ts  balance, bill list, take-advance, compare-on-request (from service-page.ts)
    billing/bill-form.ts, bill-comparison.ts   (split bill-view.ts, one element per file)
    offer/offer.ts, offer-view.ts, saving-chart.ts
    costs/costs.ts, costs-csv.ts, costs-view.ts, costs-chart.ts
frontend-src/test/  mirrors the folders; helpers/fake-hass.ts, fixtures/*.ts
```

What merges: the three field renderers become `forms/controls.ts`, and the two component editors become `forms/components-editor.ts`.
The three response readers become `core/read.ts`, the four confirm dialogs one helper, and the copied CSS the `ui/styles/*` sheets.
What splits: `service-page.ts` (into controller, sections, billing section and dialogs), `bill-view.ts` (one element per file),
`draft.ts` (operations vs contract rules), `guard.ts` (leave guard vs revision), and `costs.ts` (the CSV gets its own file).

### Proposals with value and effort

| # | Proposal | Value | Effort |
|---|---|---|---|
| P1 | Make the source-scanning tests recursive and content-based (U-33) | high (it protects every later step) | S |
| P2 | Fix the confirmed defects U-20, U-21, U-22, U-27, U-30, U-31, with tests | medium | S |
| P3 | `core/read.ts`, `domain.ts`, one `Translate` type, format helpers, constants (U-04, U-10, U-11, U-17, U-18, U-38) | medium | S |
| P4 | `forms/parse.ts` + `forms/controls.ts`, then migrate the bill form, the offer form and the item form one at a time (U-07, U-09) | high | M |
| P5 | Shared component row model and editor for the item form and the offer (U-08) | high | M |
| P6 | Dialog shell with sticky footer and a narrow full-screen mode; confirm helper; ask before dropping typed input (U-13, U-24, Layout) | high | M |
| P7 | `DraftController` with tests on a fake `hass`, and memoised `dirty`/`t`/context (U-01, U-23, U-25, U-26, U-34) | high | L |
| P8 | Split the rest of `service-page.ts` into section modules, and move the billing UI into `features/billing` (U-01, U-02, U-03) | medium | M |
| P9 | Folder move with `git mv` and the renames of U-06; update the README file list | medium | M |
| P10 | `describeError` for every command error (U-28) | medium | S |
| P11 | Shared style sheets; remove inline styles (U-12) | medium | S |
| P12 | Narrow typing: closed view-model types, fewer casts (U-14, U-15) | low | M |

### Order of steps (tests green after each)

Each step is one or more small commits. After each one, run `npm test` and `npm run build`, and commit the rebuilt bundle (CI compares
it byte for byte, and moves or renames change the bundle).

1. **P1.** Make the scans recursive. The tests stay green with the same files.
2. **P2.** Defect fixes, each with a failing test first where the logic is pure (U-21 in `api.ts`, U-31 in `costs.ts`, U-30 `serviceOf`).
3. **P3** and **P10.** Shared helpers and constants, without moving files. Pure refactor, covered by the existing tests.
4. **P4.** Add `parse.ts` with tests, and switch `bill.ts`, `offer.ts` and `forms.ts` to it; the existing bill/offer/forms tests must stay green unchanged. Then add `controls.ts` and migrate one element per commit (bill form, offer, item form).
5. **P5.** Add `component-entry.ts` with tests for the item-form and offer behaviour (the mode switch keeps the amount, an untouched row keeps its net, unknown kinds are kept). Then swap both editors.
6. **P6.** Dialog shell. Migrate the confirm dialogs first, then the date, preview and compare dialogs, then the item and bill forms. Add `formDirty` and ask on cancel (a behaviour change for the owner to approve, U-24).
7. **P7.** `DraftController`. Write its tests first against a fake `hass` (load, a validate race, save success, saved=false, stale, a change message during the save, preview token), then move the code out of `HcService`.
8. **P8.** Section modules (render functions taking a small context). The billing section moves to `features/billing`.
9. **P11** and **P9.** Styles, then the folder move. Do the move last, when the files are already small, so that `git log --follow` stays readable. Keep one commit per folder.
10. **P12** as an ongoing clean-up.

All steps keep the behaviour unchanged except P2 (the confirmed defects) and the cancel prompt in P6, which needs an owner decision.

## Layout and usability (input for the look-and-feel phase)

This section is judged from code and styles only; no browser was used.

### What the user sees at once

| View / dialog | Controls or columns at once | Evidence |
|---|---|---|
| Contract form (wide dialog) | Up to about 25 controls in a single column, typically: supplier, tariff, start, end, renewal, minimum term, first term end, notice period (2), renewal notice (2) or renewal months, guarantee type, guarantee until, special preset (+ window 2), billing first end, billing months, outcome, **7 lead-day inputs**, source ref. There are 12 help texts, all always visible. "Edit billing" opens the same full form. | `forms.ts:93-127`, `item-form.ts:52-65, 107-110, 389-415`; `service-page.ts:947, 1232` |
| Price-period form (wide) | 2 dates plus 6–7 controls per component (kind, basis, label, taxed, gross/net, amount, other value, remove). An electricity period with 3 components gives about 22 controls. | `item-form.ts:508-621` |
| Bill form (wide dialog) | 13–14 inputs in 5 groups, plus the live comparison below: status, marks, a 4-column × 6-row table and the effects list, all in one scroll | `bill-view.ts:516-593, 596-618, 188-246` |
| Offer view (page) | About 25 controls (4 + 2×6 components + 6 terms + 3 per bonus), followed by savings, a 3-column table, the basis line, switch dates, chart, notes and "Take" | `offer-view.ts:487-713, 744-832` |
| Service page | Up to 9 tables: price periods 4 columns, notices 5, bonuses 5, advances 5, bills 5, tax 3, conversion 4, deadlines 6. A terms list of about 10 entries, and a balance list of 7. Row actions have 2–4 small buttons each, and bills add badges. | `service-page.ts:821-1184, 748-760, 1044-1072` |
| Costs tab | 7 columns with two lines per cell in the current year, a month table of 8 columns, and a chart | `costs-view.ts:341-366, 469-519` |

### Problems on a phone

- **There are no breakpoints.** The code has no `@media` and no container queries. `narrow` only reduces the page padding (`service-page.ts:207-209`), and the costs view ignores it (`costs-view.ts:56`). Dialogs keep their 20/24 px padding (`dialog.ts:53-56`).
- **The dialog shell is not built for small screens.** Its width is `min(560px | 860px, 100vw − 16px)` and its height `100vh − 32px` (`dialog.ts:38-50`). `100vh` ignores the mobile browser toolbars (`dvh` does not). The heading stays, but the Cancel/Apply buttons are part of the scrolling content (`item-form.ts:298-301`, `bill-view.ts:589-592`). After 25 fields the user has to scroll to the end to apply, and back up to see the heading context.
- **The forms are a single column even in the 860 px "wide" dialog.** They waste width on desktop and are long on a phone. Help texts are always shown.
- **Tables cannot reflow.** They only scroll horizontally (`.table-wrap`, `service-page.ts:256-258`). The timeline has `min-width: 560px` (`timeline-view.ts:44`). The costs table has `min-width: 720px` and `nowrap` (`costs-view.ts:133-139`). Row actions wrap into tall cells.
- **Chart text becomes unreadable.** The charts are drawn in a fixed 720-wide viewBox (`costs.ts:565`, `offer.ts:644`) with 11 px text (`costs-chart.ts:26`, `offer-view.ts:291`), which scales to about 5–6 px at 360 px width. There are 12 month labels plus axis labels.
- **Some information is tooltip-only.** The costs "!" marks (`costs-view.ts:265-268`), the timeline deadline and guarantee marks, gaps and today line (`timeline-view.ts:154-186`, plain `div`s with `title`), and the disabled-button reasons (`service-page.ts:1055, 1065`) are not reachable by touch, and the marks not by keyboard. The timeline legend is `aria-hidden` (`:189`).
- **Touch targets are small.** `button.small` is 28 px high (`styles.ts:69-70`) and is used for every row action. HA and Material use 40–48 px, and WCAG 2.5.5 recommends 44 px.
- **The save action is out of reach.** Save and Discard sit only in the page head (`service-page.ts:668-675`). On a long page the user scrolls back up, and there is no persistent "unsaved" bar.
- **Escape and the Android back gesture** drop typed form input without asking (U-24).

### Theme and components

- **Colours are done well:** only theme variables (`--primary-color`, `--card-background-color`, `--divider-color`, `--error/warning/success-color`), with fallbacks only in the chart. Light and dark both work.
- **Other tokens are hard-coded.** Radii (12/16/18/6 px), font sizes (12–22 px), spacing and the dialog backdrop `rgba(0,0,0,.4)` are fixed values. Using HA tokens (`--ha-card-border-radius`, `--ha-card-box-shadow`, `--ha-font-size-*`, `--ha-space-*` where present, each with a fallback) would make the panel feel native.
- **HA's own elements are not used** (`ha-dialog`, `ha-textfield`, `ha-data-table`). That is a deliberate decision (F-37: no HA internals) and should stay. The fix is one small set of own controls that look like HA (outlined field, chip/segmented toggle, icon button, overflow menu), used everywhere.

### Proposed simpler pattern

1. **One dialog shell (`ui/dialog.ts`).** A header with the title and a close icon, a scrolling body, and a **sticky footer** with secondary and primary actions. Below about 600 px (or when `narrow` is set), the dialog becomes a full-screen sheet with `100dvh` and 16 px padding. A `danger` tone is available for deletes. The cancel event asks only when the form is dirty.
2. **Progressive disclosure in forms.** Show the required and commonly used fields first. Put the rest in collapsible groups (`<details>`, or a "More" toggle), each with a summary line of its current values:
   - Contract: "Basics" (supplier, tariff, start, end) is open. "Term & renewal", "Price guarantee & special cancellation", "Billing" and "Outcome" are groups. "Reminders (lead days)" is collapsed. "Source" is collapsed.
   - "Edit billing" opens the contract form with only the Billing group, or a small billing dialog of its own.
   - Help texts become an info toggle per field instead of always-on paragraphs.
3. **A step-by-step bill entry.** Step 1 holds the key figures (period end, total, balance + direction). Step 2 holds the optional details (billed from/to, issued, consumption, credits, advances, new advance). Step 3 is the comparison, shown read-only, with "Apply". The live comparison moves to step 3 or into a collapsible panel, so the form is short. The same shape fits the offer view: prices, then terms (collapsed, with the DAT-17 defaults shown as a summary), then the result.
4. **A compact component row.** One line reads "Unit price · per kWh · 0.30 € gross". Tapping it expands the editor. Gross/net is a two-option segmented toggle next to the amount. "Taxed" and the label move under "More".
5. **Cards instead of wide tables on narrow screens.** Each row of the price-period, notice, bonus, advance, bill and deadline lists becomes a card: a primary line (date and the main amount), a secondary line (kind, state, badges) and one overflow menu (⋮) for Edit, Copy, Compare, Take and Delete. On wide screens the tables stay, with the same overflow menu instead of 2–4 buttons. For the costs table on narrow screens, use one card per service with this year, the previous year and the difference, and the month table as a card list.
6. **A sticky draft bar.** When the draft is dirty, a bar at the bottom shows the status ("3 findings", "checking…") with Discard and Save. The page head keeps only the title and the offer action.
7. **Responsive charts.** Measure the container width (`ResizeObserver`) and lay the chart out in real pixels, or keep the viewBox and show fewer labels with CSS text sizes on narrow screens. On narrow screens, show quarter labels or every second month.
8. **Visible explanations instead of `title`.** Use a small toggle-tip button for "!" marks and timeline marks, or list the marks under the timeline ("Price guarantee ends 28 Feb", "Cancel by …"), which also gives keyboard and screen-reader access.
9. **Touch sizes.** Row actions get at least 40 px (44 px on narrow screens), and icon buttons 40 px with 48 px hit areas.

These patterns pair with the structural steps P4–P6: shared controls and the dialog shell are where the look-and-feel changes would land once, instead of in four places.
