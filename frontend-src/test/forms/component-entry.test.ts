// The price-component row model shared by the item form and the offer (U-08).
import assert from "node:assert/strict";
import { test } from "node:test";

import {
  amountProblem,
  basisOptions,
  kindOptions,
  newRow,
  rowComponent,
  rowOf,
  switchMode,
} from "../../src/forms/component-entry.ts";

test("an untouched row keeps its stored net, also after a mode switch (CFG-04, U-08)", () => {
  const stored = { kind: "unit_price", basis: "per_unit", taxed: true, net: "0.2512345678" };
  const row = rowOf(stored, "19", ",");
  assert.equal(row.mode, "gross");
  assert.equal(row.text, "0,298969");
  assert.deepEqual(rowComponent(row, "19"), { ...stored, label: null });
  const net = switchMode(row, "net", "19", ",");
  assert.equal(net.text, "0,251235");
  assert.equal(rowComponent(net, "19")?.net, "0.2512345678", "untouched: the stored net stays");
});

test("a typed gross amount switched to net shows the same amount within PAR-10 places (U-08)", () => {
  const row = { ...newRow("base_fee"), text: "12,00" };
  assert.deepEqual(rowComponent(row, "19"), { kind: "base_fee", basis: "per_day", taxed: true, label: null, gross: "12", includes_tax: true });
  const net = switchMode(row, "net", "19", ",");
  assert.equal(net.text, "10,084034");
  assert.equal(amountProblem(net), null, "the converted amount can be submitted");
  assert.equal(switchMode(net, "gross", "19", ",").text, "12");
  assert.equal(switchMode(row, "net", null, ",").text, "12,00", "without a rate the typed text stays");
});

test("a row's amount problems and the options keep unknown kinds (U-08)", () => {
  assert.equal(amountProblem({ ...newRow("base_fee"), text: " " }), "required");
  assert.equal(amountProblem({ ...newRow("base_fee"), text: "1,2,3" }), "invalid_value");
  assert.equal(amountProblem({ ...newRow("base_fee"), text: "1,1234567" }), "too_many_decimals");
  assert.deepEqual(kindOptions("internet", "unit_price"), ["base_fee", "metering", "grid_reduction", "other_fixed", "unit_price"]);
  assert.deepEqual(basisOptions("base_fee", "per_week"), ["per_day", "per_month", "per_year", "per_week"]);
  assert.deepEqual(newRow("base_fee", "per_month").basis, "per_month");
});

test("a stored fixed amount shows with 2 places and keeps its stored net until a new amount is typed (CFG-04, CFG-34)", () => {
  const stored = { kind: "metering", basis: "per_year", taxed: true, net: "84.37" };
  const row = rowOf(stored, "19", ",", "electricity");
  assert.equal(row.text, "100,40", "gross 100.4003 shown with 2 places");
  assert.deepEqual(rowComponent(row, "19"), { ...stored, label: null });
  const retyped = { ...row, text: "100,4", edited: true };
  assert.deepEqual(rowComponent(retyped, "19"), { ...stored, label: null }, "typed back to the shown amount: unchanged");
  const changed = { ...row, text: "100,41", edited: true };
  assert.deepEqual(rowComponent(changed, "19"), {
    kind: "metering",
    basis: "per_year",
    taxed: true,
    label: null,
    gross: "100.41",
    includes_tax: true,
  });
  const net = switchMode(row, "net", "19", ",");
  assert.equal(net.text, "84,37");
  assert.equal(rowComponent(net, "19")?.net, "84.37");
  const typed = switchMode({ ...newRow("base_fee"), text: "12,00" }, "net", "19", ",");
  assert.equal(typed.text, "10,084034", "a typed amount keeps PAR-10 places on a switch");
});
