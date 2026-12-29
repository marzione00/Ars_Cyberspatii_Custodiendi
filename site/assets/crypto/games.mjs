// The games of the lessons on cryptography. Each one is played many times with numbers from a generator, and returns
// what an experiment counts.
import { below, word } from './random.mjs';
import { truncated } from './sha256.mjs';
import { encrypt, subkeys } from './toy.mjs';

/**
 * The indistinguishability game against a key of `bits` bits. The adversary chooses two messages, asks for the encryption
 * of the first, and receives the encryption of one of the two. Against a deterministic scheme it compares; against the
 * scheme with a random value, c = (r, E_k(r) ⊕ m), it tries 2^tries keys on the encryption it has received, decrypts the
 * challenge with the key it finds, and otherwise guesses. Returns the games won.
 */
export function indistinguishability({ bits, tries, games, mode }, next) {
  const [first, second] = [0x00000000, 0xffffffff];
  const space = 2 ** bits;
  const attempts = Math.min(space, 2 ** tries);
  let won = 0;
  for (let game = 0; game < games; game++) {
    const keys = subkeys(below(next, space));
    const hidden = below(next, 2);
    const challenge = hidden ? second : first;
    let guess;
    if (mode === 'fixed') guess = encrypt(keys, challenge) === encrypt(keys, first) ? 0 : 1;
    else {
      // The answer of the oracle, (r, E_k(r) ⊕ first), and the challenge, (s, E_k(s) ⊕ m).
      const [r, s] = [word(next), word(next)];
      const known = (encrypt(keys, r) ^ first) >>> 0;
      const sent = (encrypt(keys, s) ^ challenge) >>> 0;
      guess = below(next, 2);
      const start = below(next, space);
      for (let j = 0; j < attempts; j++) {
        const trial = subkeys((start + j) % space);
        if ((encrypt(trial, r) ^ first) >>> 0 !== known) continue;
        guess = (encrypt(trial, s) ^ sent) >>> 0 === second ? 1 : 0;
        break;
      }
    }
    if (guess === hidden) won++;
  }
  return won;
}

/**
 * The birthday game and the search for a preimage, on the first `bits` bits of SHA-256. For each of `trials` sequences of
 * inputs, the number of digests computed until two coincide, or with mode 'preimage' until one equals a target chosen at
 * random; Infinity when `limit` digests do not suffice.
 */
export function firstHits({ bits, trials, mode, limit }, next) {
  const counts = [];
  for (let trial = 0; trial < trials; trial++) {
    const prefix = word(next);
    const target = below(next, 2 ** bits);
    const seen = new Set();
    let found = Infinity;
    for (let i = 0; i < limit; i++) {
      const digest = truncated(prefix, i, bits);
      if (mode === 'preimage' ? digest === target : seen.has(digest)) {
        found = i + 1;
        break;
      }
      seen.add(digest);
    }
    counts.push(found);
  }
  return counts;
}

/** The largest prime below 2^bits: the modulus of the one-time authentication code. */
export function primeBelow(bits) {
  const prime = n => {
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
    return n > 1;
  };
  let n = 2 ** bits - 1;
  while (!prime(n)) n--;
  return n;
}
const modulo = (a, p) => ((a % p) + p) % p;
/** The inverse of a modulo the prime p, by Fermat: a^(p − 2). */
function inverse(a, p) {
  let [result, base, exponent] = [1, modulo(a, p), p - 2];
  while (exponent > 0) {
    if (exponent & 1) result = (result * base) % p;
    base = (base * base) % p;
    exponent = Math.floor(exponent / 2);
  }
  return result;
}

/**
 * The forgery game against the code A = k₁M + k₂ mod p of Gilbert, MacWilliams and Sloane, in the form of Wegman and
 * Carter. The adversary sees one tagged message, or with mode 'twice' two under the same key, and has 2^tries attempts
 * at the tag of a new message. With one message it tries distinct tags; with two it solves for the key. Returns the
 * forgeries that succeed.
 */
export function forgery({ bits, tries, trials, mode }, next) {
  const p = primeBelow(bits);
  const attempts = Math.min(p, 2 ** tries);
  let forged = 0;
  for (let trial = 0; trial < trials; trial++) {
    const [k1, k2] = [below(next, p), below(next, p)];
    const tag = m => (k1 * m + k2) % p;
    const seen = below(next, p);
    const wanted = (seen + 1 + below(next, p - 1)) % p;
    if (mode === 'twice') {
      const other = (seen + 1 + below(next, p - 1)) % p;
      const slope = modulo((tag(seen) - tag(other)) * inverse(seen - other, p), p);
      const shift = modulo(tag(seen) - slope * seen, p);
      if ((slope * wanted + shift) % p === tag(wanted)) forged++;
      continue;
    }
    const start = below(next, p);
    for (let j = 0; j < attempts; j++)
      if ((start + j) % p === tag(wanted)) {
        forged++;
        break;
      }
  }
  return forged;
}

/**
 * The signature of Lamport used more than once. A key has two secret values for each of the `bits` positions of the
 * digest; signing reveals, for each position, the value of the bit of the digest. After `signatures` signatures on
 * random digests, the adversary can sign a new random digest if every value it needs has been revealed. Returns the
 * trials in which it can.
 */
export function lamport({ bits, signatures, trials }, next) {
  let forged = 0;
  for (let trial = 0; trial < trials; trial++) {
    const revealed = Array.from({ length: bits }, () => [false, false]);
    for (let s = 0; s < signatures; s++) for (let i = 0; i < bits; i++) revealed[i][below(next, 2)] = true;
    let can = true;
    for (let i = 0; i < bits; i++) if (!revealed[i][below(next, 2)]) can = false;
    if (can) forged++;
  }
  return forged;
}

const multiply = (a, b, p) => (a * b) % p; // exact while p < 2^26: the product stays below 2^53
/** The smallest generator of the multiplicative group modulo the prime p, from the prime factors of p − 1. */
export function generatorOf(p) {
  const factors = [];
  for (let n = p - 1, d = 2; n > 1; d++) {
    if (d * d > n) d = n;
    if (n % d === 0) factors.push(d);
    while (n % d === 0) n /= d;
  }
  const power = (base, exponent) => {
    let result = 1;
    for (let b = base, e = exponent; e > 0; e = Math.floor(e / 2), b = multiply(b, b, p))
      if (e % 2) result = multiply(result, b, p);
    return result;
  };
  for (let g = 2; ; g++) if (factors.every(f => power(g, (p - 1) / f) !== 1)) return g;
}

/**
 * The discrete logarithm in the group of the integers modulo the largest prime below 2^bits, generated by its smallest
 * generator. With method 'search' the adversary multiplies by g until it meets y; with 'giant', the baby steps and
 * giant steps of Shanks: m = ⌈√(p − 1)⌉ powers of g in a table, then y, y·g^−m, y·g^−2m… until one is in the table.
 * Returns the group operations of each trial, the table counted in every one.
 */
export function logarithms({ bits, trials, method }, next) {
  const p = primeBelow(bits);
  const g = generatorOf(p);
  const order = p - 1;
  const m = Math.ceil(Math.sqrt(order));
  const table = new Map();
  let giant = 1;
  if (method === 'giant') {
    for (let j = 0, power = 1; j < m; j++, power = multiply(power, g, p)) table.set(power, j);
    // g^−m = g^(order − m)
    let base = g;
    for (let e = order - m; e > 0; e = Math.floor(e / 2), base = multiply(base, base, p))
      if (e % 2) giant = multiply(giant, base, p);
  }
  const operations = [];
  for (let trial = 0; trial < trials; trial++) {
    const x = below(next, order);
    let y = 1;
    let base = g;
    for (let e = x; e > 0; e = Math.floor(e / 2), base = multiply(base, base, p))
      if (e % 2) y = multiply(y, base, p);
    let count = 0;
    if (method === 'search') {
      for (let value = 1; value !== y; value = multiply(value, g, p)) count++;
    } else {
      count = m;
      for (let value = y; !table.has(value); value = multiply(value, giant, p)) count++;
      count++;
    }
    operations.push(count);
  }
  return operations;
}

/**
 * The switching game: a box answers 2^queries distinct questions on blocks of `bits` bits, either as a random function or
 * as a random permutation, chosen by a hidden coin. The adversary says «function» if two answers coincide. A permutation
 * never repeats an answer, so only the function needs to be drawn. Returns the games won.
 */
export function switching({ bits, queries, trials }, next) {
  const q = Math.min(2 ** queries, 2 ** bits);
  let won = 0;
  for (let trial = 0; trial < trials; trial++) {
    const isFunction = below(next, 2) === 1;
    let repeated = false;
    if (isFunction) {
      const seen = new Set();
      for (let i = 0; i < q && !repeated; i++) {
        const answer = below(next, 2 ** bits);
        repeated = seen.has(answer);
        seen.add(answer);
      }
    }
    if (repeated === isFunction) won++;
  }
  return won;
}

/**
 * The length game of lesson Crittografia 7: one of `messages` messages, of lengths 1 to `messages` bytes, is sent
 * with padding up to a multiple of `bytes` ('block') or with 0 to `bytes` − 1 random bytes ('random'). The adversary
 * sees the length and guesses among the messages that fit it, all equally likely. Returns the games won.
 */
export function lengths({ messages, bytes, trials, mode }, next) {
  let won = 0;
  for (let trial = 0; trial < trials; trial++) {
    const length = 1 + below(next, messages);
    let low;
    let high;
    if (mode === 'block') {
      const seen = Math.ceil(length / bytes) * bytes;
      low = seen - bytes + 1;
      high = Math.min(seen, messages);
    } else {
      const seen = length + below(next, bytes);
      low = Math.max(1, seen - bytes + 1);
      high = Math.min(messages, seen);
    }
    if (low + below(next, high - low + 1) === length) won++;
  }
  return won;
}
