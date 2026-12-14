// The panel's narrow context (CFG-08 amended, review U-23): its pages get
// commands, language, locale, currency and translator instead of `hass`, and
// a state change of Home Assistant that leaves these as they are updates
// neither the panel nor its pages.
import "./helpers/dom.ts";

import assert from "node:assert/strict";
import { test } from "node:test";

import "../src/panel.ts";
import { mount, settle, shadow } from "./helpers/dom.ts";
import { FakeHass } from "./helpers/fake-hass.ts";

type Page = HTMLElement & { ws: unknown; currency: string; addController(controller: { hostUpdate(): void }): void };

test("a state change of Home Assistant does not update the pages; a new currency or connection does (CFG-08, U-23)", async () => {
  const hass = new FakeHass().answer("overview", { services: [] });
  const panel = await mount<HTMLElement & { hass: FakeHass }>("household-contracts-panel", {
    hass,
    route: { prefix: "/household-contracts", path: "" },
  });
  const overview = shadow(panel).querySelector("household-contracts-overview") as Page;
  assert.equal(overview.currency, "EUR");
  const ws = overview.ws;
  let updates = 0;
  overview.addController({ hostUpdate: () => (updates += 1) });

  panel.hass = hass.next();
  await settle(panel as never);
  assert.equal(updates, 0, "no update on a state change");
  assert.equal(overview.ws === ws, true);

  const swiss = hass.next();
  swiss.config = { currency: "CHF" };
  panel.hass = swiss;
  await settle(panel as never);
  assert.equal(overview.currency, "CHF");
  assert.equal(overview.ws === ws, true, "the same commands object");

  const reconnected = swiss.next();
  reconnected.connection = { ...hass.connection };
  panel.hass = reconnected;
  await settle(panel as never);
  assert.equal(overview.ws === ws, false, "a new connection is a new context");
  panel.remove();
});
