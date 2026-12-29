// The games of the side channels, module 3: calculations only, like games.mjs, with numbers from a seeded generator.

/** A normal number with mean 0 and standard deviation 1, by the method of Box and Muller. */
export function normal(next) {
  const u = 1 - next();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * next());
}

/** The binary entropy, in bits. */
export const entropy = p => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

/** The standard normal distribution function, from erf with the approximation 7.1.26 of Abramowitz and Stegun. */
export function phi(x) {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const poly =
    t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const erf = 1 - poly * Math.exp(-z * z);
  return x >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}

/**
 * The covert timing channel of the first lesson of module 3. To send a 1 the sender delays the receiver by `delay`
 * standard deviations of the noise, to send a 0 not at all; the receiver decides with the threshold at half the delay.
 * With coding 'triple' every bit is measured three times and decided by majority. Returns the wrong bits among `bits`.
 */
export function covert({ delay, bits, coding }, next) {
  const measures = coding === 'triple' ? 3 : 1;
  let wrong = 0;
  for (let i = 0; i < bits; i++) {
    const bit = next() < 0.5 ? 1 : 0;
    let ones = 0;
    for (let j = 0; j < measures; j++) if (bit * delay + normal(next) > delay / 2) ones++;
    if ((2 * ones > measures ? 1 : 0) !== bit) wrong++;
  }
  return wrong;
}

/**
 * The probability of choosing the right character among `alphabet` with one comparison that stops early: the right
 * candidate takes longer by `separation` standard deviations of the mean of its measurements. It is the integral of
 * φ(x) Φ(x + separation)^(alphabet − 1), computed with Simpson’s rule.
 */
export function rightCharacter(alphabet, separation) {
  const [low, high, steps] = [-10, 10, 2000];
  const width = (high - low) / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i++) {
    const x = low + i * width;
    const weight = i === 0 || i === steps ? 1 : i % 2 ? 4 : 2;
    sum += (weight * Math.exp((-x * x) / 2) * phi(x + separation) ** (alphabet - 1)) / Math.sqrt(2 * Math.PI);
  }
  return (sum * width) / 3;
}

/**
 * The timing attack on a comparison that stops at the first different character, lesson 2 of module 3. Each
 * candidate for the next character is measured 2^measures times; a right character adds `signal` standard deviations
 * to each measurement. The attacker keeps the candidate with the largest mean and goes on. Returns the secrets
 * recovered whole among `trials`.
 */
export function comparison({ alphabet, length, signal, measures, trials }, next) {
  const size = Number(alphabet);
  const spread = 1 / Math.sqrt(2 ** measures);
  let whole = 0;
  for (let trial = 0; trial < trials; trial++) {
    let right = true;
    for (let position = 0; position < length && right; position++) {
      const secret = Math.floor(next() * size);
      let [best, chosen] = [-Infinity, -1];
      for (let candidate = 0; candidate < size; candidate++) {
        const mean = (candidate === secret ? signal : 0) + spread * normal(next);
        if (mean > best) [best, chosen] = [mean, candidate];
      }
      right = chosen === secret;
    }
    if (right) whole++;
  }
  return whole;
}

/** The binomial coefficient. */
function choose(n, k) {
  let result = 1;
  for (let i = 1; i <= k; i++) result = (result * (n - k + i)) / i;
  return result;
}

/**
 * The first-round cache attack of lesson 3 of module 3, with Flush+Reload. A table occupies `lines` cache lines; the
 * victim reads the line given by the high bits of p ⊕ k, with p known and random, plus `others` lines at random. After
 * each of `encryptions` encryptions the attacker sees which lines were read, counts for every candidate how often its
 * predicted line was among them and keeps the most frequent, choosing at random among ties. Returns the successes.
 */
export function cacheAttack({ lines, others, encryptions, trials }, next) {
  const size = Number(lines);
  let found = 0;
  const counts = new Array(size);
  for (let trial = 0; trial < trials; trial++) {
    const key = Math.floor(next() * size);
    counts.fill(0);
    for (let e = 0; e < encryptions; e++) {
      const plain = Math.floor(next() * size);
      let read = 1 << (plain ^ key);
      for (let i = 0; i < others; i++) read |= 1 << Math.floor(next() * size);
      for (let candidate = 0; candidate < size; candidate++)
        counts[candidate] += (read >>> (plain ^ candidate)) & 1;
    }
    const top = Math.max(...counts);
    const best = [];
    counts.forEach((count, candidate) => count === top && best.push(candidate));
    if (best[Math.floor(next() * best.length)] === key) found++;
  }
  return found;
}

/**
 * The exact probability of success of cacheAttack, by inclusion and exclusion. g(j) is the probability that j given
 * lines are all among those read at random; a wrong candidate survives an encryption when its line is read, and X wrong
 * candidates survive them all: the success is the mean of 1/(1 + X).
 */
export function cacheSuccess({ lines, others, encryptions }) {
  const size = Number(lines);
  const wrong = size - 1;
  const g = j => {
    let sum = 0;
    for (let t = 0; t <= j; t++) sum += (t % 2 ? -1 : 1) * choose(j, t) * (1 - t / size) ** others;
    return sum;
  };
  const surviving = [];
  for (let j = 0; j <= wrong; j++) surviving.push(g(j) ** encryptions);
  let success = 0;
  for (let j = 0; j <= wrong; j++) {
    let exactly = 0;
    for (let t = 0; t <= wrong - j; t++)
      exactly += (t % 2 ? -1 : 1) * choose(wrong - j, t) * surviving[j + t];
    success += (choose(wrong, j) * exactly) / (1 + j);
  }
  return Math.min(1, Math.max(0, success));
}

/** The binomial probabilities of 0 … n successes with probability p, computed by recurrence. */
function binomial(n, p) {
  const values = new Array(n + 1).fill(0);
  if (p <= 0) values[0] = 1;
  else if (p >= 1) values[n] = 1;
  else {
    values[0] = (1 - p) ** n;
    for (let k = 1; k <= n; k++) values[k] = (values[k - 1] * (n - k + 1) * p) / (k * (1 - p));
  }
  return values;
}

/**
 * The speculative read of lesson 4 of module 3. In each attempt the speculation opens with probability `speculation`
 * (zero behind a fence) and loads the line of the probe array that encodes the secret byte; every line, the right one
 * included, is also found hot by noise with probability `noise`. After `attempts` attempts the attacker keeps the value
 * whose line was hot most often, choosing at random among ties. Returns the bytes recovered among `trials`.
 */
export function speculativeRead({ mitigation, speculation, noise, attempts, trials }, next) {
  const opens = mitigation === 'fence' ? 0 : speculation / 100;
  const hot = noise / 100;
  const counts = new Array(256);
  let found = 0;
  for (let trial = 0; trial < trials; trial++) {
    const secret = Math.floor(next() * 256);
    counts.fill(0);
    for (let a = 0; a < attempts; a++) {
      const loaded = next() < opens;
      for (let value = 0; value < 256; value++)
        if ((loaded && value === secret) || next() < hot) counts[value]++;
    }
    const top = Math.max(...counts);
    const best = [];
    counts.forEach((count, value) => count === top && best.push(value));
    if (best[Math.floor(next() * best.length)] === secret) found++;
  }
  return found;
}

/**
 * The exact probability of success of speculativeRead. The right line is hot T times, T binomial with probability
 * s + (1 − s)f; each of the 255 others W times, W binomial with probability f. With x = P(W = c) and y = P(W < c), the
 * chance of winning with c, ties included, is ((x + y)^256 − y^256) / (256 x), the mean of (x + y)^k y^(255 − k).
 */
export function speculativeSuccess({ mitigation, speculation, noise, attempts }) {
  const s = mitigation === 'fence' ? 0 : speculation / 100;
  const f = noise / 100;
  const right = binomial(attempts, s + (1 - s) * f);
  const wrong = binomial(attempts, f);
  let below = 0;
  let success = 0;
  for (let c = 0; c <= attempts; c++) {
    const x = wrong[c];
    const y = below;
    // ((x + y)^256 − y^256) / (256 x), written as a sum of positive terms to avoid cancellation.
    let win = 0;
    for (let k = 0; k < 256; k++) win += (x + y) ** k * y ** (255 - k);
    win /= 256;
    success += right[c] * win;
    below += x;
  }
  return Math.min(1, Math.max(0, success));
}

/**
 * The test of lesson 5 of module 3, after dudect: 2^measures timings of a fixed input and as many of random inputs,
 * whose means differ by `signal` standard deviations, compared with Welch’s t statistic. Returns how often |t| exceeds
 * the threshold among `trials` tests.
 */
export function welch({ signal, measures, threshold, trials }, next) {
  const n = 2 ** measures;
  const limit = Number(threshold);
  let detected = 0;
  for (let trial = 0; trial < trials; trial++) {
    let [sumA, squaresA, sumB, squaresB] = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) {
      const a = signal + normal(next);
      const b = normal(next);
      sumA += a;
      squaresA += a * a;
      sumB += b;
      squaresB += b * b;
    }
    const [meanA, meanB] = [sumA / n, sumB / n];
    const varianceA = (squaresA - n * meanA * meanA) / (n - 1);
    const varianceB = (squaresB - n * meanB * meanB) / (n - 1);
    if (Math.abs(meanA - meanB) / Math.sqrt((varianceA + varianceB) / n) > limit) detected++;
  }
  return detected;
}

/** The probability that |t| exceeds the threshold, with t approximately normal of mean signal √(n/2) and variance 1. */
export function detection({ signal, measures, threshold }) {
  const shift = signal * Math.sqrt(2 ** measures / 2);
  const limit = Number(threshold);
  return phi(shift - limit) + phi(-shift - limit);
}
