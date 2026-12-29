// The games of the network lessons, module 4: calculations only, with numbers from a seeded generator.

/** The space of values an off-path forger must guess: the 16-bit query identifier, and with port randomization 15 more bits. */
export const guesses = protection => 2 ** (protection === 'port' ? 31 : 16);

/**
 * The race of Kaminsky’s attack, lesson 1 of module 4. In each race the resolver asks a new name and waits for the
 * answer; the forger sends `forged` answers with distinct guesses, and wins the race if one of them is right. The races
 * are independent, so the first race won follows a geometric law: it is drawn directly, which is the same game played
 * faster. Returns the trials in which the cache is poisoned within 2^races races.
 */
export function poisoning({ protection, forged, races, trials }, next) {
  const p = Math.min(1, forged / guesses(protection));
  const allowed = 2 ** races;
  let poisoned = 0;
  for (let trial = 0; trial < trials; trial++) {
    const first = p >= 1 ? 1 : Math.ceil(Math.log(1 - next()) / Math.log(1 - p));
    if (first <= allowed) poisoned++;
  }
  return poisoned;
}

/** The probability of Proposition 1: at least one race won among R. */
export const poisoned = ({ protection, forged, races }) =>
  1 - (1 - Math.min(1, forged / guesses(protection))) ** (2 ** races);

/**
 * The anti-replay window of lesson 2 of module 4, after RFC 4303. Packets leave one per interval, numbered in order,
 * and each one is delayed by an exponential time with mean `delay` intervals. The receiver keeps the highest number
 * received and rejects a packet more than `window` places behind it. Returns the rejected packets and those counted,
 * leaving out the last ones, which have fewer followers than in a long stream.
 */
export function replay({ window, delay, packets }, next) {
  const size = Number(window);
  const tail = Math.ceil(size + 40 * delay + 10);
  const total = packets + tail;
  const arrivals = Array.from({ length: total }, (_, i) => [
    i + (delay > 0 ? -delay * Math.log(1 - next()) : 0),
    i,
  ]);
  arrivals.sort((a, b) => a[0] - b[0]);
  let highest = -1;
  let rejected = 0;
  for (const [, number] of arrivals) {
    if (number <= highest - size) {
      if (number < packets) rejected++;
    } else highest = Math.max(highest, number);
  }
  return { rejected, counted: packets };
}

/**
 * The probability that a packet is rejected in a long stream: a packet delayed by x is rejected if one sent k ≥ W
 * places later, delayed by less than x − k, has already arrived. Integrating over the exponential delay x:
 * 1 − ∫ (1/d) e^(−x/d) ∏_{W ≤ k < x} e^(−(x − k)/d) dx, with Simpson’s rule.
 */
export function rejection({ window, delay }) {
  const size = Number(window);
  if (delay <= 0) return 0;
  const high = size + 60 * delay;
  const steps = 6000;
  const width = (high - size) / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i++) {
    const x = size + i * width;
    let exponent = 0;
    for (let k = size; k < x; k++) exponent += (x - k) / delay;
    const weight = i === 0 || i === steps ? 1 : i % 2 ? 4 : 2;
    sum += (weight * Math.exp(-x / delay) * (1 - Math.exp(-exponent))) / delay;
  }
  return (sum * width) / 3;
}

/** The non-corroborations allowed by the quorum table of the Baseline Requirements: one up to five remote perspectives, two from six. */
export const allowed = remote => (remote >= 6 ? 2 : 1);

/**
 * The domain validation of lesson 3 of module 4, against an adversary whose hijacked route reaches each vantage point
 * independently with probability `hijacked` percent. With one perspective the certificate goes to the adversary when
 * that perspective is hijacked; with corroboration the primary perspective must be hijacked and at most `allowed`
 * remote ones may see the honest server. Returns the certificates obtained by the adversary among `trials`.
 */
export function validation({ rule, remote, hijacked, trials }, next) {
  const h = hijacked / 100;
  let issued = 0;
  for (let trial = 0; trial < trials; trial++) {
    if (next() >= h) continue;
    if (rule === 'single') {
      issued++;
      continue;
    }
    let honest = 0;
    for (let i = 0; i < remote; i++) if (next() >= h) honest++;
    if (honest <= allowed(remote)) issued++;
  }
  return issued;
}

/** The probability of Proposition 1: h for one perspective, h ∑_{j ≥ n − f} C(n, j) h^j (1 − h)^(n − j) with corroboration. */
export function issuance({ rule, remote, hijacked }) {
  const h = hijacked / 100;
  if (rule === 'single') return h;
  let sum = 0;
  let coefficient = 1;
  for (let j = 0; j <= remote; j++) {
    if (j > 0) coefficient = (coefficient * (remote - j + 1)) / j;
    if (j >= remote - allowed(remote)) sum += coefficient * h ** j * (1 - h) ** (remote - j);
  }
  return h * sum;
}
