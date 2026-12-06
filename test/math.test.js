import test from "node:test";
import assert from "node:assert/strict";
import { sum, multiply } from "../src/math.js";
test("sum adds numbers", () => { assert.equal(sum(2, 3), 5); });
test("multiply returns the product", () => { assert.equal(multiply(3, 4), 12); });
test("multiply by zero returns zero", () => { assert.equal(multiply(5, 0), 0); });
test("multiply handles a negative factor", () => { assert.equal(multiply(-2, 3), -6); });
