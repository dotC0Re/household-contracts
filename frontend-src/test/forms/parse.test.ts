// The shared field parsers of the item form, the bill form and the offer (U-09).
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseAmountField, parseDateField, parseIntegerField, parseTextField } from "../../src/forms/parse.ts";

test("text fields are trimmed, empty is null, too long keeps the value (U-09)", () => {
  assert.deepEqual(parseTextField("  Basic "), { value: "Basic", problem: null });
  assert.deepEqual(parseTextField("   "), { value: null, problem: null });
  assert.deepEqual(parseTextField("abcd", 3), { value: "abcd", problem: "text_too_long" });
});

test("date fields take ISO dates only (U-09)", () => {
  assert.deepEqual(parseDateField(""), { value: null, problem: null });
  assert.deepEqual(parseDateField("2026-02-28"), { value: "2026-02-28", problem: null });
  assert.deepEqual(parseDateField("2026-02-30"), { value: "2026-02-30", problem: "invalid_value" });
});

test("integers are digits only, out of range keeps the number (U-09, D-125)", () => {
  assert.deepEqual(parseIntegerField(" 12 "), { value: 12, problem: null });
  assert.deepEqual(parseIntegerField(""), { value: null, problem: null });
  for (const text of ["1e2", "12.0", "0x10", "-3", "1 2"]) {
    assert.deepEqual(parseIntegerField(text), { value: null, problem: "invalid_value" }, text);
  }
  assert.deepEqual(parseIntegerField("0", 1, 12), { value: 0, problem: "invalid_value" });
  assert.deepEqual(parseIntegerField("13", 1, 12), { value: 13, problem: "invalid_value" });
});

test("amounts: unreadable, then too many places, then the sign rule (U-09)", () => {
  assert.deepEqual(parseAmountField("1,5"), { value: "1.5", problem: null });
  assert.deepEqual(parseAmountField(" "), { value: null, problem: null });
  assert.deepEqual(parseAmountField("1,2,3"), { value: null, problem: "invalid_value" });
  assert.deepEqual(parseAmountField("0.1234567"), { value: "0.1234567", problem: "too_many_decimals" });
  assert.deepEqual(parseAmountField("-0.1234567", "positive"), { value: "-0.1234567", problem: "too_many_decimals" });
  assert.deepEqual(parseAmountField("-1", "min0"), { value: "-1", problem: "invalid_value" });
  assert.deepEqual(parseAmountField("-0", "min0").problem, null);
  assert.deepEqual(parseAmountField("0", "positive"), { value: "0", problem: "invalid_value" });
  assert.deepEqual(parseAmountField("−2", "any"), { value: "-2", problem: null });
});
