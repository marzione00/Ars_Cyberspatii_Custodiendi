// The lesson on trust: double compiling on a model of compilers, the union of the root authorities, and the Merkle trees of
// RFC 6962 with their proofs of inclusion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

/** A binary: its bits, and what it does when run on a source. The meaning of a source is fixed, whoever compiles it. */
const SOURCE = 'compiler A';
const meaning = source => (source === SOURCE ? compileHonestly : () => null);
function compileHonestly(source) {
  return { bits: `A[${source}]`, run: meaning(source) };
}
const otherCompiler = source => ({ bits: `T[${source}]`, run: meaning(source) });

test('compilare due volte: il binario onesto supera il confronto, quello alterato no, se T non è alterato allo stesso modo', () => {
  const honest = compileHonestly(SOURCE);
  const altered = {
    bits: `A[${SOURCE}]+trojan`,
    run: source =>
      source === SOURCE
        ? altered
        : source === 'login'
          ? { bits: 'login+password', run: null }
          : compileHonestly(source),
  };
  assert.equal(altered.run(SOURCE).bits, altered.bits, 'il compilatore alterato si riproduce');
  assert.notEqual(altered.run('login').bits, compileHonestly('login').bits, 'e altera login');
  const ddc = (compilerT, distributed) => compilerT(SOURCE).run(SOURCE).bits === distributed.bits;
  assert.ok(ddc(otherCompiler, honest));
  assert.ok(!ddc(otherCompiler, altered));
  assert.notEqual(otherCompiler(SOURCE).bits, honest.bits, 'X e c hanno bit diversi');
  const accomplice = source =>
    source === SOURCE ? { bits: `T[${source}]`, run: () => altered } : otherCompiler(source);
  assert.ok(ddc(accomplice, altered), 'un T alterato in accordo con A non lo rivela');
});

test('l’unione delle autorità: con 150 radici e 0,005 ciascuna, circa 0,53', () => {
  const p = 1 - (1 - 0.005) ** 150;
  assert.ok(Math.abs(p - 0.53) < 0.005, String(p));
});

const sha = (...parts) => createHash('sha256').update(Buffer.concat(parts)).digest();
const leaf = entry => sha(Buffer.from([0]), entry);
const node = (a, b) => sha(Buffer.from([1]), a, b);
const split = n => 2 ** Math.ceil(Math.log2(n) - 1);
/** The Merkle tree hash of RFC 6962, §2.1. */
function root(entries) {
  if (entries.length === 1) return leaf(entries[0]);
  const k = split(entries.length);
  return node(root(entries.slice(0, k)), root(entries.slice(k)));
}
/** The audit path of RFC 6962, §2.1.1: the sibling hashes from the leaf upwards, with the side on which each stands. */
function path(m, entries) {
  if (entries.length === 1) return [];
  const k = split(entries.length);
  return m < k
    ? [...path(m, entries.slice(0, k)), { hash: root(entries.slice(k)), right: true }]
    : [...path(m - k, entries.slice(k)), { hash: root(entries.slice(0, k)), right: false }];
}
const climb = (entry, steps) =>
  steps.reduce(
    (hash, { hash: other, right }) => (right ? node(hash, other) : node(other, hash)),
    leaf(entry),
  );
function depth(n) {
  if (n === 1) return 0;
  const k = split(n);
  return 1 + Math.max(depth(k), depth(n - k));
}

test('il registro: profondità, lunghezza delle prove, verifica, e una prova falsa respinta', () => {
  for (let n = 1; n <= 200; n++) {
    const k = split(n);
    if (n > 1) assert.ok(k < n && 2 * k >= n && Number.isInteger(Math.log2(k)), `n = ${n}`);
    assert.equal(depth(n), Math.ceil(Math.log2(n)), `n = ${n}`);
    const entries = Array.from({ length: n }, (_, i) => Buffer.from(`certificato ${i}`));
    const top = root(entries);
    for (const m of [0, Math.floor(n / 2), n - 1]) {
      const steps = path(m, entries);
      assert.ok(steps.length <= Math.ceil(Math.log2(n)), `n = ${n}, m = ${m}`);
      assert.ok(climb(entries[m], steps).equals(top), `n = ${n}, m = ${m}`);
      assert.ok(!climb(Buffer.from('certificato falso'), steps).equals(top));
    }
  }
  const hashes = Math.ceil(Math.log2(1e10));
  assert.equal(hashes, 34);
  assert.equal(hashes * 32, 1088);
});
