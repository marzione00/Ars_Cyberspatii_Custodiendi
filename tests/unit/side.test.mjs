// The calculations of the experiments on side channels: the normal numbers, the distribution function and the covert
// timing channel of the first lesson of module 3 against the theory, with the numbers of its problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { covert, entropy, normal, phi } from '../../site/assets/crypto/side.mjs';
import { carried, error, experiment, predicted } from '../../site/assets/experiments/channels/covert.mjs';

test('i numeri normali hanno media 0 e varianza 1, e la ripartizione ha i valori delle tavole', () => {
  const next = generator(11);
  let [sum, squares] = [0, 0];
  const n = 200000;
  for (let i = 0; i < n; i++) {
    const x = normal(next);
    sum += x;
    squares += x * x;
  }
  assert.ok(Math.abs(sum / n) < 0.01);
  assert.ok(Math.abs(squares / n - 1) < 0.02);
  for (const [x, value] of [
    [0, 0.5],
    [1, 0.841345],
    [-1, 0.158655],
    [1.959964, 0.975],
    [-3, 0.0013499],
  ])
    assert.ok(Math.abs(phi(x) - value) < 1e-6, `${x}`);
  assert.equal(entropy(0.5), 1);
  assert.equal(entropy(0), 0);
});

test('il canale di tempo: errori e informazione seguono la Proposizione 1, e i numeri del problema', () => {
  for (const coding of ['single', 'triple'])
    for (const delay of [0, 1, 2, 3.5, 6]) {
      const values = { delay, bits: 40000, coding };
      const p = covert(values, generator(delay * 10 + coding.length)) / values.bits;
      assert.ok(Math.abs(p - error(values)) < 0.008, `${coding} ${delay}: ${p} invece di ${error(values)}`);
    }
  assert.equal(predicted({ delay: 0, coding: 'single' }), 0);
  assert.ok(predicted({ delay: 6, coding: 'triple' }) <= 1 / 3);
  // Il problema: cento misure al secondo.
  const perSecond = delay => 100 * predicted({ delay, coding: 'single' });
  assert.ok(Math.abs(perSecond(2) - 36.9) < 0.1);
  assert.ok(Math.abs(perSecond(0.5) - 2.83) < 0.01);
  assert.ok(perSecond(0.295) < 1 && perSecond(0.297) > 1);
  assert.ok(Math.abs(error({ delay: 2, coding: 'triple' }) - 0.0675) < 0.0001);
  assert.ok(Math.abs(100 * predicted({ delay: 2, coding: 'triple' }) - 21.4) < 0.1);
  assert.equal(carried(0.5, 'triple'), 0);
  const made = experiment();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 2), made.measure(values, 2));
});
