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
