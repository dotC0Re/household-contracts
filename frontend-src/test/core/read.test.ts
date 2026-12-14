// The shared response readers (U-10, D-124).
import assert from "node:assert/strict";
import { test } from "node:test";
import { count, localPath, num, obj, str } from "../../src/core/read.ts";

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

test("a link of an answer is shown only as a path on this Home Assistant (U-32)", () => {
  assert.equal(localPath("/config/integrations/integration/household_contracts"), "/config/integrations/integration/household_contracts");
  assert.equal(localPath("https://example.com/x"), null);
  assert.equal(localPath("//example.com/x"), null);
  assert.equal(localPath("/\\example.com"), null);
  assert.equal(localPath("javascript:alert(1)"), null);
  assert.equal(localPath(""), null);
  assert.equal(localPath(undefined), null);
});
