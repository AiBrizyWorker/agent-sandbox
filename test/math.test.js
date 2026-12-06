import test from "node:test";
import assert from "node:assert/strict";
import { sum, clamp } from "../src/math.js";
test("sum adds numbers", () => { assert.equal(sum(2, 3), 5); });
test("clamp returns value inside range", () => { assert.equal(clamp(5, 0, 10), 5); });
test("clamp limits below min", () => { assert.equal(clamp(-5, 0, 10), 0); });
test("clamp limits above max", () => { assert.equal(clamp(15, 0, 10), 10); });
test("clamp throws on invalid bounds", () => {
  assert.throws(() => clamp(5, 10, 0), { name: "RangeError", message: "min must be <= max" });
});
