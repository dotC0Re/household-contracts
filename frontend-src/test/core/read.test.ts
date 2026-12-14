// The shared response readers (U-10, D-120).
import assert from "node:assert/strict";
import { test } from "node:test";
import { count, num, obj, str } from "../../src/core/read.ts";

test("one number rule for every response: numbers and numeric strings (U-10)", () => {
  assert.equal(num(1.5), 1.5);
  assert.equal(num("1.25"), 1.25);
  assert.equal(num(" "), null);
  assert.equal(num("abc"), null);
  assert.equal(num(Number.NaN), null);
  assert.equal(num(Infinity), null);
  assert.equal(num(null), null);
  assert.equal(count(undefined), 0);
  assert.equal(count("3"), 3);
  assert.equal(str(""), null);
  assert.equal(str("x"), "x");
  assert.equal(str(1), null);
  assert.deepEqual(obj({ a: 1 }), { a: 1 });
  assert.equal(obj([1]), null);
  assert.equal(obj(null), null);
});
