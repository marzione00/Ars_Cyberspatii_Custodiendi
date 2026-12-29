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
