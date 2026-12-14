# Panel frontend

Sources of the sidebar panel "Contracts" (release 0.4.0, ARC-08). The build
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
  `src/timeline-view.ts`, `src/dialog.ts`: the views, built only from own
  elements and the theme's CSS variables.
- `src/draft.ts`, `src/paths.ts`, `src/decimal.ts`, `src/forms.ts`,
  `src/guard.ts`, `src/validator.ts`, `src/timeline.ts`: the pure logic, with
  its tests in `test/`.
- Texts: the category `config_panel` of `../custom_components/household_contracts/translations/`.

The panel talks only to the websocket commands IFC-14 to IFC-18, loads nothing
from outside Home Assistant and keeps no data in the browser's storage
(SEC-08). Test data in `test/` is synthetic.
