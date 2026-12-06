import test from "node:test";
import assert from "node:assert/strict";
import { sum } from "../src/math.js";
test("sum adds numbers", () => { assert.equal(sum(2, 3), 5); });
