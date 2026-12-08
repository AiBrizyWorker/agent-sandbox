import test from "node:test";
import assert from "node:assert/strict";
import { percent } from "../src/math.js";
test("percent normal values", () => {
  assert.equal(percent(1, 4), 25);
  assert.equal(percent(0, 5), 0);
  assert.equal(percent(10, 5), 200);
});
test("percent rounds to 2 decimals", () => {
  assert.equal(percent(1, 3), 33.33);
  assert.equal(percent(2, 3), 66.67);
});
test("percent throws when total is 0", () => {
  assert.throws(() => percent(1, 0), Error);
});
