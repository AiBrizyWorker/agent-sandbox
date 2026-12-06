// Small math helpers used by the sandbox app.
export function sum(a, b) { return a + b; }
export function clamp(value, min, max) {
  if (min > max) throw new RangeError("min must be <= max");
  return Math.min(Math.max(value, min), max);
}
