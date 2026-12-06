import test from "node:test";
import assert from "node:assert/strict";
import { average } from "../src/math.js";
test("average of [2, 4] is 3", () => { assert.equal(average([2, 4]), 3); });
test("average of a single element is that element", () => { assert.equal(average([10]), 10); });
test("average of an empty array throws RangeError", () => { assert.throws(() => average([]), RangeError); });
test("average of negative numbers", () => { assert.equal(average([-2, -4, -6]), -4); });
