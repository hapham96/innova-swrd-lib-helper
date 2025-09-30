/**
 * Returns a random integer between min (inclusive) and max (inclusive).
 * Using Math.round() will give a non-uniform distribution.
 */
export function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
