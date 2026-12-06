import test from "node:test";
import assert from "node:assert/strict";
import { sum, divide } from "../src/math.js";
test("sum adds numbers", () => { assert.equal(sum(2, 3), 5); });
test("divide divides numbers", () => { assert.equal(divide(6, 3), 2); });
test("divide by zero throws RangeError", () => {
  assert.throws(() => divide(1, 0), (e) => e instanceof RangeError && e.message === "division by zero");
});
