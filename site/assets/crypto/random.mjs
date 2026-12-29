// Numbers that depend only on a seed, so that an experiment gives the same result every time it is run with the same
// values. The generator is Mulberry32: fast, with a period of 2³², and enough for counting outcomes.

/** A function that returns numbers in [0, 1), one after the other, from the seed. */
export function generator(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** A whole number from 0 to n − 1. */
export const below = (next, n) => Math.floor(next() * n);
/** A 32-bit word. */
export const word = next => below(next, 4294967296) >>> 0;

/** The seed of a set of values: the FNV-1a hash of their text. */
export function seedOf(values) {
  let hash = 0x811c9dc5;
  for (const char of JSON.stringify(values)) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  return hash;
}
