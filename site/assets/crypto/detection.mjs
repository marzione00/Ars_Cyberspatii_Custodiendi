// The games of the detection lessons, module 6: calculations only, with numbers from a seeded generator.
import { normal, phi } from './side.mjs';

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

/** A Poisson draw with the given mean, as a sum of draws with mean at most 500 by Knuth’s method. */
function poisson(next, mean) {
  let count = 0;
  for (let left = mean; left > 0; left -= 500) {
    const limit = Math.exp(-Math.min(left, 500));
    for (let product = next(); product > limit; product *= next()) count++;
  }
  return count;
}

/** The events of a day in the lesson on the base rate, after Axelsson: one million. */
const EVENTS = 1e6;

/**
 * The base rate, lesson 2 of module 6. Every day `EVENTS` events pass before the detector, of which on average
 * `intrusions` are hostile; the detector raises an alarm on a hostile event with probability `detection`, and on a
 * normal one with probability 10^−`exponent`. Returns, over the days, the true alarms and all the alarms.
 */
export function alarms({ intrusions, detection, exponent, days }, next) {
  const rate = 10 ** -exponent;
  let real = 0;
  let total = 0;
  for (let day = 0; day < days; day++) {
    const hostile = poisson(next, intrusions);
    let caught = 0;
    for (let i = 0; i < hostile; i++) if (next() < detection) caught++;
    const wrong = poisson(next, rate * (EVENTS - hostile));
    real += caught;
    total += caught + wrong;
  }
  return { real, total };
}

/** Proposition 1: the share of true alarms, dπ / (dπ + f(1 − π)). */
export function trueShare({ intrusions, detection, exponent }) {
  const base = intrusions / EVENTS;
  const rate = 10 ** -exponent;
  return (detection * base) / (detection * base + rate * (1 - base));
}

/**
 * The threshold, lesson 3 of module 6. The score of a normal event is normal with mean 0, that of a hostile event
 * normal with mean `separation`, both with unit deviation; on average `hostile` events in a thousand are hostile. The
 * detector raises an alarm above `threshold`; a false alarm costs 1 and a missed hostile event costs `cost`. Returns,
 * over the events, the sum of the costs and of their squares, in units of the cost of being always wrong.
 */
export function thresholding({ separation, hostile, cost, threshold, events }, next) {
  const base = hostile / 1000;
  const worst = 1 - base + cost * base;
  let sum = 0;
  let squares = 0;
  for (let event = 0; event < events; event++) {
    const bad = next() < base;
    const score = (bad ? separation : 0) + normal(next);
    const loss = bad ? (score > threshold ? 0 : cost) : score > threshold ? 1 : 0;
    sum += loss / worst;
    squares += (loss / worst) ** 2;
  }
  return { sum, squares };
}

/** The expected cost of a threshold, in units of the cost of being always wrong. */
export function thresholdCost({ separation, hostile, cost, threshold }) {
  const base = hostile / 1000;
  const worst = 1 - base + cost * base;
  return ((1 - base) * (1 - phi(threshold)) + cost * base * phi(threshold - separation)) / worst;
}

/** Proposition 2: the threshold of least expected cost, δ/2 + ln(c_FP(1 − π) / (c_FN π)) / δ. */
export function bestThreshold({ separation, hostile, cost }) {
  const base = hostile / 1000;
  return separation / 2 + Math.log((1 - base) / (cost * base)) / separation;
}

/** The weights of the five characteristics of an event in the lesson on explanations. */
const WEIGHTS = [1, 1, 0.5, 0.5, 0.25];

/**
 * The score of the detector in the lesson on explanations when only the characteristics in `present` (a bit mask) are
 * present. The additive model sums their weights; the model with interactions adds `interaction` for the first two
 * together, for the third and the fourth together, and for the first, the second and the fourth together.
 */
export function score(present, model, interaction) {
  const has = i => (present >> i) & 1;
  let total = 0;
  for (let i = 0; i < WEIGHTS.length; i++) if (has(i)) total += WEIGHTS[i];
  if (model === 'interactions') {
    if (has(0) && has(1)) total += interaction;
    if (has(2) && has(3)) total += interaction;
    if (has(0) && has(1) && has(3)) total += interaction;
  }
  return total;
}

/** Every order of the five characteristics. */
const ORDERS = (function orders(rest) {
  if (rest.length === 0) return [[]];
  return rest.flatMap((first, index) =>
    orders([...rest.slice(0, index), ...rest.slice(index + 1)]).map(order => [first, ...order]),
  );
})([0, 1, 2, 3, 4]);

/** The marginal contribution of every characteristic along an order, starting from the empty set. */
function contributions(order, model, interaction) {
  const out = new Array(WEIGHTS.length);
  let present = 0;
  for (const i of order) {
    const before = score(present, model, interaction);
    present |= 1 << i;
    out[i] = score(present, model, interaction) - before;
  }
  return out;
}

/** The Shapley values of the five characteristics, and the variance of each contribution over the orders. */
export function shapley(model, interaction) {
  const n = WEIGHTS.length;
  const mean = new Array(n).fill(0);
  const square = new Array(n).fill(0);
  for (const order of ORDERS) {
    const c = contributions(order, model, interaction);
    for (let i = 0; i < n; i++) {
      mean[i] += c[i] / ORDERS.length;
      square[i] += c[i] ** 2 / ORDERS.length;
    }
  }
  return { values: mean, variances: mean.map((m, i) => square[i] - m * m) };
}

/**
 * The explanation, lesson 4 of module 6. The event has all five characteristics, and the explanation estimates the
 * Shapley value of each from `orders` orders drawn at random. Returns, over the trials, the mean squared error of the
 * estimates averaged over the characteristics, and the sum of its squares.
 */
export function explaining({ model, interaction, orders, trials }, next) {
  const { values } = shapley(model, interaction);
  const n = WEIGHTS.length;
  let sum = 0;
  let squares = 0;
  for (let trial = 0; trial < trials; trial++) {
    const estimate = new Array(n).fill(0);
    for (let k = 0; k < orders; k++) {
      const order = ORDERS[Math.floor(next() * ORDERS.length)];
      const c = contributions(order, model, interaction);
      for (let i = 0; i < n; i++) estimate[i] += c[i] / orders;
    }
    let error = 0;
    for (let i = 0; i < n; i++) error += (estimate[i] - values[i]) ** 2 / n;
    sum += error;
    squares += error * error;
  }
  return { sum, squares };
}

/** Proposition 1: the root of the mean squared error, the square root of the mean variance divided by m. */
export function explained({ model, interaction, orders }) {
  const { variances } = shapley(model, interaction);
  const mean = variances.reduce((a, b) => a + b, 0) / variances.length;
  return Math.sqrt(Math.max(0, mean) / orders);
}

/** The threshold that gives one false alarm in a hundred normal samples, Φ⁻¹(0.99). */
const PERCENTILE = 2.3263478740408408;

/**
 * Validation, lesson 5 of module 6, after Pendlebury and his colleagues. The score of a hostile sample collected in
 * month s is normal with mean `separation` − `drift` · s, that of a normal sample normal with mean 0, and the detector
 * raises an alarm above the threshold that gives one false alarm in a hundred normal samples. With `evaluation` set to
 * `time` the test samples come from month `month`, the one the detector will meet; with `random` they are drawn
 * from all the months from 0 to `month`, mixed. Returns the hostile samples detected among the `samples` tested.
 */
export function validating({ evaluation, separation, drift, month, samples }, next) {
  let detected = 0;
  for (let i = 0; i < samples; i++) {
    const collected = evaluation === 'random' ? Math.floor(next() * (month + 1)) : month;
    if (separation - drift * collected + normal(next) > PERCENTILE) detected++;
  }
  return detected;
}

/** The detection of the hostile samples of month s. */
const detectedIn = (separation, drift, s) => 1 - phi(PERCENTILE - separation + drift * s);

/**
 * Proposition 1: the detection in month t, or the mean of the detections of the months from 0 to t for the random
 * evaluation, interpolated between whole months for the curve.
 */
export function validated({ evaluation, separation, drift, month }) {
  if (evaluation !== 'random') return detectedIn(separation, drift, month);
  const mean = t => {
    let sum = 0;
    for (let s = 0; s <= t; s++) sum += detectedIn(separation, drift, s);
    return sum / (t + 1);
  };
  const low = Math.floor(month);
  const share = month - low;
  return share === 0 ? mean(low) : mean(low) * (1 - share) + mean(low + 1) * share;
}
