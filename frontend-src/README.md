# Panel frontend

Sources of the sidebar panel "Contracts" (release 0.4.0, ARC-08; tab "Costs"
from release 0.5.0, CFG-14 to CFG-16; balance range, bills and their
comparison from release 0.7.0, CFG-20 to CFG-22; look and feel for phone and
desktop from release 0.9.0, CFG-25 to CFG-33; the service page with its
"Current" block, task forms and direct save from release 0.10.0, CFG-34 to
CFG-40). The build writes one ES module,
`custom_components/household_contracts/frontend/panel.js`, and the licence
notices of the bundled packages next to it
(`panel.js.LICENSE.txt`). Both are committed, so an installation through the
marketplace needs no build. Node is needed only to change the panel.

```sh
npm ci           # tools as pinned in package-lock.json
npm test         # type check and unit tests (T-CFG-04)
npm run build    # writes the bundle; commit it with the sources
```

CI runs the same steps and fails when the committed bundle differs from the
build (T-ARC-05); `scripts/check.ps1` does it locally in a `node:26`
container.

- `src/panel.ts`: the element `household-contracts-panel`, routing, texts,
  narrow-layout menu button, the unsaved-changes guard
  (`src/leave-guard.ts`) and the narrow context its pages get instead of
  `hass` (`Ws` of `core/api.ts`, currency, locale, translator; CFG-08).
- `src/core/`: the websocket commands and their errors (`api.ts`), wire
  types, response readers, domain constants and predicates, the balance
  reader of IFC-14, dates, decimals, formatting and the translator.
- `src/draft/`: the entry operations on a service's data (`draft.ts`), the
  contract rules (`contract-rules.ts`), findings by entry and field
  (`findings.ts`), the stale check (`revision.ts`), anchors that find an
  open entry again after a reload (`anchor.ts`), the latest-only request of
  PAR-15 (`latest-request.ts`) and the `ServiceController`, which loads the
  service, checks a form's candidate and saves it at once (CFG-12).
- `src/forms/`: the item form element in its own dialog, its field
  specifications with their groups and the groups' summaries
  (`group-summary.ts`), the shared field parsers and controls (field with an
  info button, segmented toggle, collapsible group), and the
  price-component editor of the item form (kWh prices in ct, CFG-34).
- `src/ui/`: the dialog shell (`dialog.ts`, full screen below 600 px, fixed
  footer) with `confirmDialog`, the overflow menu (`menu.ts`), the icons,
  the narrow-viewport controller of PAR-27 and PAR-28 (`viewport.ts`), the
  chart helpers and the chart-width controller, and the shared style sheets
  in `ui/styles/`. Colours come only from the theme's CSS variables.
- `src/features/`: one folder per feature, each with its pure logic, its
  render functions and its elements. `service/` is the service page with
  its "Current" block, "Next", History and Advanced, the list renderer for
  tables and cards (`list-view.ts`), the dialog switch
  (`service-dialogs.ts`), the date question and, in `service/tasks/`, the
  task forms with the pure builders of their candidates (CFG-37);
  `billing/` the expected balance, the bill form, the comparison and the
  bill dialogs (CFG-20 to CFG-22); `costs/` the cost overview with its
  chart and CSV (CFG-14 to CFG-16); `overview/` the list of services with
  their monthly cost (CFG-09). The charts are inline SVG, without a chart
  library.
- `test/` mirrors `src/`; `test/helpers/` holds the DOM set-up (happy-dom)
  and a fake Home Assistant connection, `test/fixtures/` the synthetic
  services and cost answers and the backend's real IFC-25 answer.
- Texts: the category `config_panel` of `../custom_components/household_contracts/translations/`.

The panel talks only to the websocket commands IFC-14 to IFC-19 and IFC-25,
loads nothing from outside Home Assistant and keeps no data in the browser's
storage (SEC-08 to SEC-11): a bill comparison lives only in its form or
dialog. The cost CSV is made in the browser. Test data in `test/` is synthetic.
