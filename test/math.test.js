import test from "node:test";
import assert from "node:assert/strict";
import { sum, isEven } from "../src/math.js";
test("sum adds numbers", () => { assert.equal(sum(2, 3), 5); });
test("isEven handles 0, 2, 3, -4", () => {
  assert.equal(isEven(0), true);
  assert.equal(isEven(2), true);
  assert.equal(isEven(3), false);
  assert.equal(isEven(-4), true);
});
