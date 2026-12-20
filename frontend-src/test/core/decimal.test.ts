import assert from "node:assert/strict";
import { test } from "node:test";

import {
  compareDec,
  decimalPlaces,
  fixedDec,
  formatDec,
  grossOf,
  netOf,
  parseAmount,
  parseDec,
  roundDec,
} from "../../src/core/decimal.ts";

test("parse and format plain decimals", () => {
  assert.deepEqual(parseDec("12.50"), { coef: 1250n, scale: 2 });
  assert.equal(parseDec("1,5"), null);
  assert.equal(parseDec("abc"), null);
  assert.equal(formatDec({ coef: 1250n, scale: 2 }), "12.5");
  assert.equal(formatDec({ coef: -5n, scale: 3 }), "-0.005");
  assert.equal(formatDec({ coef: 0n, scale: 4 }), "0");
  assert.equal(formatDec({ coef: 100n, scale: 0 }), "100");
});

test("decimal places ignore trailing zeros", () => {
  assert.equal(decimalPlaces("0.123400"), 4);
  assert.equal(decimalPlaces("7"), 0);
});

test("gross of a net at a tax rate, without float errors", () => {
  assert.equal(grossOf("0.25", "19"), "0.2975");
  assert.equal(grossOf("10", "19"), "11.9");
  assert.equal(grossOf("0.1", "20"), "0.12");
  assert.equal(grossOf("-1.5", "19"), "-1.785");
  assert.equal(grossOf("1", "0"), "1");
  assert.equal(grossOf("0.123456", "7.5", 6), "0.132715");
  assert.equal(grossOf("x", "19"), null);
});

test("net of a gross is rounded half-even to 10 places (CFG-04)", () => {
  assert.equal(netOf("0.2975", "19"), "0.25");
  assert.equal(netOf("0.35", "19"), "0.2941176471");
  assert.equal(netOf("11.9", "19"), "10");
  // The gross shown afterwards equals the entry at display precision.
  assert.equal(grossOf(netOf("0.35", "19") as string, "19"), "0.35");
});

test("rounding is half-even", () => {
  assert.equal(formatDec(roundDec({ coef: 25n, scale: 1 }, 0)), "2");
  assert.equal(formatDec(roundDec({ coef: 35n, scale: 1 }, 0)), "4");
  assert.equal(formatDec(roundDec({ coef: -25n, scale: 1 }, 0)), "-2");
  assert.equal(formatDec(roundDec({ coef: 251n, scale: 2 }, 1)), "2.5");
});

test("typed amounts accept a decimal comma or point", () => {
  assert.equal(parseAmount("0,3249"), "0.3249");
  assert.equal(parseAmount(" 12.50 "), "12.5");
  assert.equal(parseAmount(",5"), "0.5");
  assert.equal(parseAmount("-,5"), "-0.5");
  assert.equal(parseAmount("−3"), "-3");
  assert.equal(parseAmount("1.234,5"), null);
  assert.equal(parseAmount("1e3"), null);
  assert.equal(parseAmount(""), null);
});

test("compare decimals", () => {
  assert.equal(compareDec("1.50", "1.5"), 0);
  assert.equal(compareDec("-1", "0"), -1);
  assert.equal(compareDec("2", "1.999"), 1);
  assert.equal(compareDec("a", "1"), null);
});

test("display rounds to PAR-10 decimal places", async () => {
  const { displayDec } = await import("../../src/core/decimal.ts");
  assert.equal(displayDec("0.3361344538"), "0.336134");
  assert.equal(displayDec("0.25"), "0.25");
  assert.equal(displayDec("x"), "x");
});

test("a euro amount with exactly 2 places, rounded half-even (CFG-34)", () => {
  assert.equal(fixedDec("100.4003"), "100.40");
  assert.equal(fixedDec("12"), "12.00");
  assert.equal(fixedDec("12.5"), "12.50");
  assert.equal(fixedDec("-3.57"), "-3.57");
  assert.equal(fixedDec("0.125"), "0.12");
  assert.equal(fixedDec("0.135"), "0.14");
  assert.equal(fixedDec("-0.001"), "0.00");
  assert.equal(fixedDec("1.23456", 4), "1.2346");
  assert.equal(fixedDec("x"), "x");
});
