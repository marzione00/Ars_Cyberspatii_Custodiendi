// The calculations of the experiments on networks, module 4: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { guesses, poisoned, poisoning } from '../../site/assets/crypto/network.mjs';
import { experiment as poisoningBench } from '../../site/assets/experiments/network/poisoning.mjs';

test('l’avvelenamento della memoria: la Proposizione 1 e i numeri del problema sulle gare di Kaminsky', () => {
  assert.equal(guesses('id'), 65536);
  assert.equal(guesses('port'), 2 ** 31);
  for (const [protection, forged, races] of [
    ['id', 100, 6],
    ['id', 100, 9],
    ['id', 500, 4],
    ['port', 500, 24],
  ]) {
    const values = { protection, forged, races, trials: 20000 };
    const p = poisoning(values, generator(races + forged)) / values.trials;
    assert.ok(
      Math.abs(p - poisoned(values)) < 0.015,
      `${JSON.stringify(values)}: ${p} invece di ${poisoned(values)}`,
    );
  }
  // Il problema.
  const p = 100 / 65536;
  assert.ok(Math.abs(poisoned({ protection: 'id', forged: 100, races: 9 }) - 0.542) < 0.001);
  const half = q => Math.log(2) / -Math.log(1 - q);
  assert.equal(Math.ceil(half(p)), 454);
  assert.ok(Math.abs(half(100 / 2 ** 31) - 1.49e7) < 1e5);
  assert.ok(Math.abs(100 / 2 ** 31 - 4.7e-8) < 0.05e-8);
  // La media della legge geometrica è S/k: 655,36 gare con 100 risposte.
  let total = 0;
  const next = generator(3);
  const draws = 20000;
  for (let i = 0; i < draws; i++) total += Math.ceil(Math.log(1 - next()) / Math.log(1 - p));
  assert.ok(Math.abs(total / draws - 655.36) < 15);
  const made = poisoningBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
