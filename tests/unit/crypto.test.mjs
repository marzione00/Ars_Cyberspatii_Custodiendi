// The calculations of the experiments on cryptography: the generator, the cipher in miniature, the indistinguishability
// game against the theory, and the ticks of the charts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { indistinguishability } from '../../site/assets/crypto/games.mjs';
import { below, generator, seedOf, word } from '../../site/assets/crypto/random.mjs';
import { decrypt, encrypt, subkeys } from '../../site/assets/crypto/toy.mjs';
import { advantage, experiment, predicted } from '../../site/assets/experiments/crypto/key.mjs';
import { ticks } from '../../site/assets/experiments/engine/chart.mjs';

test('il generatore dipende soltanto dal seme, e i suoi valori sono uniformi', () => {
  const [a, b] = [generator(42), generator(42)];
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
  assert.notEqual(generator(1)(), generator(2)());
  const next = generator(7);
  const counts = new Array(10).fill(0);
  for (let i = 0; i < 100000; i++) counts[below(next, 10)]++;
  for (const count of counts) assert.ok(Math.abs(count - 10000) < 500, String(count));
  assert.ok(word(next) >= 0 && word(next) < 2 ** 32);
  assert.equal(seedOf({ a: 1 }), seedOf({ a: 1 }));
  assert.notEqual(seedOf({ a: 1 }), seedOf({ a: 2 }));
});

test('il cifrario in miniatura è una permutazione, e chiavi diverse danno cifrature diverse', () => {
  const next = generator(3);
  for (let trial = 0; trial < 2000; trial++) {
    const keys = subkeys(below(next, 2 ** 20));
    const block = word(next);
    assert.equal(decrypt(keys, encrypt(keys, block)), block);
  }
  // Sulle 2^16 chiavi un blocco fissato ha quasi sempre cifrature distinte: le collisioni attese sono 2^31 / 2^32.
  const seen = new Set();
  let collisions = 0;
  for (let key = 0; key < 2 ** 16; key++) {
    const out = encrypt(subkeys(key), 0x01234567);
    if (seen.has(out)) collisions++;
    seen.add(out);
  }
  assert.ok(collisions <= 4, String(collisions));
});

test('il gioco: contro la cifratura deterministica vince sempre, con il valore casuale vale 2^t / 2^b', () => {
  assert.equal(indistinguishability({ bits: 10, tries: 0, games: 300, mode: 'fixed' }, generator(1)), 300);
  for (const [bits, tries] of [
    [8, 0],
    [8, 4],
    [8, 7],
    [8, 8],
    [10, 9],
  ]) {
    const values = { bits, tries, games: 4000, mode: 'random' };
    const { value, error } = advantage(indistinguishability(values, generator(seedOf(values))), values.games);
    const expected = predicted(values);
    assert.ok(
      Math.abs(value - expected) <= 4 * Math.max(error, 0.016),
      `${bits}, ${tries}: ${value} invece di ${expected}`,
    );
  }
});

test('l’esperimento: valori, limiti e frase', () => {
  const made = experiment();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  const tries = made.params.find(({ id }) => id === 'tries');
  assert.equal(tries.max(values), values.bits);
  assert.equal(made.theory({ ...values, tries: values.bits }), 1);
  assert.equal(made.theory({ ...values, mode: 'fixed', tries: 0 }), 1);
  const measured = made.measure(values, 0);
  assert.deepEqual(measured, made.measure(values, 0), 'gli stessi valori danno la stessa misura');
  assert.ok(made.sentence(values, measured, made.theory(values)).includes(String(values.games)));
});

test('le tacche degli assi', () => {
  assert.deepEqual(ticks(0, 10), [0, 2, 4, 6, 8, 10]);
  assert.deepEqual(ticks(-0.2, 1), [-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1]);
  assert.deepEqual(ticks(0, 1), [0, 0.2, 0.4, 0.6, 0.8, 1]);
  assert.ok(ticks(0, 12).length <= 7);
});
