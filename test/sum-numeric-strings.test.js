import test from "node:test";
import assert from "node:assert/strict";
import { sum } from "../src/math.js";

test("sum of a numeric string and a number is numeric", () => {
  assert.equal(sum("2", 3), 5);
});
