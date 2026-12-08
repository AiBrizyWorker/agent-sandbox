// Small math helpers used by the sandbox app.
export function sum(a, b) { return a + b; }
/** Arithmetic mean of a non-empty array of numbers. */
export function average(values) {
  if (!Array.isArray(values) || values.length === 0) throw new RangeError("values must be a non-empty array");
  let total = 0;
  for (const v of values) total += v;
  return total / (values.length);
}
/** Percentage part/total*100 rounded to 2 decimals; throws when total is 0. */
export function percent(part, total) {
  if (total === 0) throw new Error("total must not be 0");
  return Math.round((part / total) * 100 * 100) / 100;
}
