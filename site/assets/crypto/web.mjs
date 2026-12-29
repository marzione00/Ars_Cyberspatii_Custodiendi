// The games of the web lessons, module 5: calculations only, with numbers from a seeded generator.
import { normal, phi } from './side.mjs';

/**
 * History sniffing through the cache, lesson 1 of module 5, after Felten and Schneider. The user has visited the target
 * site with probability one half; the attacking page loads `resources` resources of that site and times them. A
 * resource in the cache is faster by `gap` standard deviations, but with a partitioned cache the attacking page never
 * shares the entry. The attacker answers “visited” when the mean time is below the midpoint. Returns the right answers.
 */
export function sniffing({ partition, gap, resources, trials }, next) {
  let right = 0;
  for (let trial = 0; trial < trials; trial++) {
    const visited = next() < 0.5;
    const hit = visited && partition !== 'partitioned';
    let sum = 0;
    for (let i = 0; i < resources; i++) sum += (hit ? 0 : gap) + normal(next);
    if (sum / resources < gap / 2 === visited) right++;
  }
  return right;
}

/** The accuracy of Proposition 1: Φ(δ√k / 2), or one half when the cache is partitioned. */
export const sniffed = ({ partition, gap, resources }) =>
  partition === 'partitioned' ? 0.5 : phi((gap * Math.sqrt(resources)) / 2);

/**
 * The compression oracle of BREACH, lesson 2 of module 5. The response reflects the attacker’s guess next to a secret,
 * and the guess that matches the next character of the secret makes the compressed response one byte shorter. The
 * server adds a padding of 0 to `padding` bytes, drawn at every response, and with `defence` set to `masked` it also
 * masks the secret with a fresh pad, so that a guess matches the masked text only by chance, with probability one in
 * `candidates`. The attacker sends `requests` requests for each candidate character and chooses the one with the
 * smallest total length, ties broken at random. Returns the right choices.
 */
export function compression({ defence, padding, requests, trials, candidates = 16 }, next) {
  let right = 0;
  for (let trial = 0; trial < trials; trial++) {
    const secret = Math.floor(next() * candidates);
    let best = Infinity;
    let ties = 0;
    let chosen = -1;
    for (let guess = 0; guess < candidates; guess++) {
      let total = 0;
      for (let r = 0; r < requests; r++) {
        const match = defence === 'masked' ? Math.floor(next() * candidates) === guess : guess === secret;
        total += (match ? 0 : 1) + Math.floor(next() * (padding + 1));
      }
      if (total < best) {
        best = total;
        ties = 1;
        chosen = guess;
      } else if (total === best) {
        ties++;
        if (next() * ties < 1) chosen = guess;
      }
    }
    if (chosen === secret) right++;
  }
  return right;
}

const sums = new Map();
/** The distribution of the sum of n paddings, each uniform from 0 to `padding`, kept for the next call. */
function paddingSum(padding, n) {
  if (!sums.has(padding)) sums.set(padding, [[1]]);
  const list = sums.get(padding);
  while (list.length <= n) {
    const last = list[list.length - 1];
    const next = new Array(last.length + padding).fill(0);
    let window = 0;
    for (let s = 0; s < next.length; s++) {
      if (s < last.length) window += last[s];
      if (s - padding - 1 >= 0) window -= last[s - padding - 1];
      next[s] = window / (padding + 1);
    }
    list.push(next);
  }
  return list[n];
}

/**
 * The probability of Proposition 1 for a whole number of requests: the right candidate has total t with probability
 * D(t); each of the others has a total equal to t with probability a and greater with probability b, and a tie with k
 * of them is won with probability 1/(k + 1).
 */
function rightChoice(padding, n, candidates) {
  const others = candidates - 1;
  const d = paddingSum(padding, n);
  const tail = new Array(d.length + 1).fill(0);
  for (let s = d.length - 1; s >= 0; s--) tail[s] = tail[s + 1] + d[s];
  const binomial = [1];
  for (let k = 1; k <= others; k++) binomial.push((binomial[k - 1] * (others - k + 1)) / k);
  let p = 0;
  for (let t = 0; t < d.length; t++) {
    const u = t - n;
    const a = u >= 0 && u < d.length ? d[u] : 0;
    const b = u + 1 <= 0 ? 1 : u + 1 < tail.length ? tail[u + 1] : 0;
    let win = 0;
    for (let k = 0; k <= others; k++) win += (binomial[k] * a ** k * b ** (others - k)) / (k + 1);
    p += d[t] * win;
  }
  return p;
}

/** Proposition 1, with the requests interpolated between whole numbers for the curve; one in m with the mask. */
export function compressed({ defence, padding, requests, candidates = 16 }) {
  if (defence === 'masked') return 1 / candidates;
  const low = Math.max(1, Math.floor(requests));
  const high = Math.max(1, Math.ceil(requests));
  const share = requests - low;
  const pLow = rightChoice(padding, low, candidates);
  return high === low ? pLow : pLow * (1 - share) + rightChoice(padding, high, candidates) * share;
}

/**
 * Tracking by a coalition of trackers, lesson 3 of module 5. The user visits `visits` sites; each of `trackers`
 * trackers is present on each site with probability `presence`, independently. With shared third-party cookies the
 * trackers synchronize their identifiers and join in a single profile every visit to a site where at least one of them
 * is present; with cookies partitioned by top-level site the identifier changes from site to site, and a profile covers
 * one site at most. Returns the sum and the sum of squares, over the trials, of the share of visits in the largest
 * profile.
 */
export function tracking({ cookies, trackers, presence, visits, trials }, next) {
  let sum = 0;
  let squares = 0;
  for (let trial = 0; trial < trials; trial++) {
    let seen = 0;
    for (let site = 0; site < visits; site++) {
      let present = false;
      for (let t = 0; t < trackers; t++) if (next() < presence) present = true;
      if (present) seen++;
    }
    const share = cookies === 'partitioned' ? Math.min(seen, 1) / visits : seen / visits;
    sum += share;
    squares += share * share;
  }
  return { sum, squares };
}

/** Proposition 1: 1 − (1 − q)^c with shared cookies, and with partitioned cookies the chance of one site out of k. */
export function tracked({ cookies, trackers, presence, visits }) {
  const missed = (1 - presence) ** trackers;
  return cookies === 'partitioned' ? (1 - missed ** visits) / visits : 1 - missed;
}

/** A draw of Laplace noise with the given scale, by inverting its distribution function. */
function laplace(next, scale) {
  const u = next() - 0.5;
  return -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u));
}

/**
 * Membership in the data, lesson 4 of module 5. The attacker knows every record but one person’s, who is in the data
 * with probability one half, and sees one answer. With the Laplace mechanism the answer is the count plus noise of
 * scale 1/ε, and the attacker answers “in” when it exceeds the midpoint; with randomized response the person’s bit is
 * reported truthfully with probability e^ε/(1 + e^ε), and the attacker believes it. Returns the right answers.
 */
export function membership({ mechanism, epsilon, trials }, next) {
  const truth = Math.exp(epsilon) / (1 + Math.exp(epsilon));
  let right = 0;
  for (let trial = 0; trial < trials; trial++) {
    const inside = next() < 0.5;
    const says =
      mechanism === 'randomized'
        ? next() < truth
          ? inside
          : !inside
        : (inside ? 1 : 0) + laplace(next, 1 / epsilon) > 0.5;
    if (says === inside) right++;
  }
  return right;
}

/** The bound of Proposition 1 for every mechanism with parameter ε. */
export const bound = epsilon => Math.exp(epsilon) / (1 + Math.exp(epsilon));

/** Proposition 1: 1 − e^(−ε/2)/2 for the Laplace mechanism, the bound itself for randomized response. */
export const membered = ({ mechanism, epsilon }) =>
  mechanism === 'randomized' ? bound(epsilon) : 1 - Math.exp(-epsilon / 2) / 2;
