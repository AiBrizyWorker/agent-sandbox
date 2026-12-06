// Small math helpers used by the sandbox app.
// Numeric strings (e.g. form field values) are treated as numbers.
const toNum = (v) => (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : v);
export function sum(a, b) { return toNum(a) + toNum(b); }
/** Arithmetic mean of a non-empty array of numbers. */
export function average(values) {
  if (!Array.isArray(values) || values.length === 0) throw new RangeError("values must be a non-empty array");
  let total = 0;
  for (const v of values) total += v;
  return total / (values.length);
}
