// The games of the detection lessons, module 6: calculations only, with numbers from a seeded generator.

/** The probabilities of `types` kinds of window: equal, or proportional to 1/i as in Zipf’s law. */
export function windows(shape, types) {
  const weights = Array.from({ length: types }, (_, i) => (shape === 'zipf' ? 1 / (i + 1) : 1));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map(weight => weight / total);
}

/**
 * The profile of normal behaviour, lesson 1 of module 6, after Forrest and her colleagues. The detector observes
 * `observed` windows of system calls, drawn independently from the probabilities of `windows`, and keeps the kinds it
 * has seen; a new normal window raises a false alarm when its kind is missing from the profile. Returns, summed over
 * the trials, the probability of a false alarm, its square, and the Good–Turing estimate of it: the share of the
 * observed windows whose kind appeared exactly once.
 */
export function profiling({ shape, types, observed, trials }, next) {
  const p = windows(shape, types);
  const cumulative = [];
  let run = 0;
  for (const value of p) cumulative.push((run += value));
  let missing = 0;
  let squares = 0;
  let estimate = 0;
  for (let trial = 0; trial < trials; trial++) {
    const count = new Array(types).fill(0);
    for (let i = 0; i < observed; i++) {
      const u = next();
      let low = 0;
      let high = types - 1;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (cumulative[middle] > u) high = middle;
        else low = middle + 1;
      }
      count[low]++;
    }
    let mass = 0;
    let once = 0;
    for (let kind = 0; kind < types; kind++) {
      if (count[kind] === 0) mass += p[kind];
      if (count[kind] === 1) once++;
    }
    missing += mass;
    squares += mass * mass;
    estimate += once / observed;
  }
  return { missing, squares, estimate };
}

/** Proposition 1: the mean probability of a false alarm, the sum of p(1 − p)^N, for every real N. */
export const falseAlarm = ({ shape, types, observed }) =>
  windows(shape, types).reduce((sum, p) => sum + p * (1 - p) ** observed, 0);

/** The mean of the Good–Turing estimate: the sum of p(1 − p)^(N − 1). */
export const goodTuring = ({ shape, types, observed }) =>
  windows(shape, types).reduce((sum, p) => sum + p * (1 - p) ** (observed - 1), 0);
