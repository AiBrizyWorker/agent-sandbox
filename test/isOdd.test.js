import test from "node:test";
import assert from "node:assert/strict";
import { isOdd } from "../src/math.js";
test("isOdd", () => {
  assert.equal(isOdd(3), true);
  assert.equal(isOdd(-3), true);
  assert.equal(isOdd(2), false);
  assert.equal(isOdd(0), false);
  assert.equal(isOdd(1.5), false);
  assert.equal(isOdd(Number.MAX_SAFE_INTEGER), true);
});
