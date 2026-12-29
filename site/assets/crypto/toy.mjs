// A block cipher in miniature: 32-bit blocks, four Feistel rounds, and a key of at most 20 bits, so that a browser can try
// every key. A Feistel network is a permutation whatever its round function is, and decryption runs the rounds backwards.
// The cipher has no merit of its own: it serves to count what an adversary achieves against a key of a chosen length.

/** The final mix of MurmurHash3: every bit of the input moves about half the bits of the output. */
function mix(x) {
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  return (x ^ (x >>> 16)) >>> 0;
}
const ROUNDS = 4;
/** The sixteen-bit subkeys, each depending on every bit of the key. */
export const subkeys = key =>
  Array.from({ length: ROUNDS }, (_, i) => mix(key * ROUNDS + i + 0x9e3779b9) & 0xffff);
const round = (half, sub) => mix((half ^ sub) | (sub << 16)) & 0xffff;

/** Encrypts a 32-bit block with the subkeys of a key. */
export function encrypt(keys, block) {
  let [left, right] = [block >>> 16, block & 0xffff];
  for (const sub of keys) [left, right] = [right, left ^ round(right, sub)];
  return ((left << 16) | right) >>> 0;
}
export function decrypt(keys, block) {
  let [left, right] = [block >>> 16, block & 0xffff];
  for (let i = ROUNDS - 1; i >= 0; i--) [left, right] = [right ^ round(left, keys[i]), left];
  return ((left << 16) | right) >>> 0;
}
