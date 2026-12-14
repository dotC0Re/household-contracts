# Panel frontend

Sources of the sidebar panel "Contracts" (release 0.4.0, ARC-08; tab "Costs"
from release 0.5.0, CFG-14 to CFG-16; offer comparison on the service page
from release 0.6.0, CFG-17 to CFG-19; balance range, bills and their
comparison in the billing section from release 0.7.0, CFG-20 to CFG-22). The build
writes one ES module, `custom_components/household_contracts/frontend/panel.js`,
and the licence notices of the bundled packages next to it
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
  narrow-layout menu button and the unsaved-changes guard.
- `src/overview.ts`, `src/service-page.ts`, `src/item-form.ts`,
  `src/timeline-view.ts`, `src/dialog.ts`, `src/costs-view.ts`,
  `src/costs-chart.ts`: the views, built only from own elements and the
  theme's CSS variables. The cost chart is inline SVG, without a chart
  library.
- `src/offer-view.ts`: the offer comparison of a service (form, result, cumulative
  saving chart as inline SVG); `src/offer.ts`: its pure logic (offer input,
  findings by field, the IFC-20 response adapter, marks, switch dates, chart
  geometry, taking the offer into the draft), tested in `test/offer.test.ts`.
- `src/bill-view.ts`: the bill form with its live comparison and the
  comparison table (CFG-21); `src/bill.ts`: their pure logic (balance range
  and warning of IFC-14, billing periods and unmatched bills, bill form and
  own problems, findings by field, the IFC-25 response adapter, rows and
  marks, "Take new advance" of CFG-22), tested in `test/bill.test.ts`
  together with the backend's real IFC-25 answers (`test/ifc25-example.json`).
- `src/costs.ts`: the cost overview's pure logic (response adapter, groups
  and totals, marks, chart geometry, CSV), tested in `test/costs.test.ts`.
- `src/draft.ts`, `src/paths.ts`, `src/decimal.ts`, `src/forms.ts`,
  `src/guard.ts`, `src/validator.ts`, `src/timeline.ts`: the pure logic, with
  its tests in `test/`.
- Texts: the category `config_panel` of `../custom_components/household_contracts/translations/`.

The panel talks only to the websocket commands IFC-14 to IFC-20 and IFC-25,
loads nothing from outside Home Assistant and keeps no data in the browser's
storage (SEC-08 to SEC-11): an offer lives only in the comparison view's
memory, a bill comparison only in its form or dialog. The cost CSV is made in the browser. Test data in `test/` is synthetic.
