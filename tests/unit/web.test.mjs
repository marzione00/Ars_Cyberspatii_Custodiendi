// The calculations of the experiments on the web, module 5: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { phi } from '../../site/assets/crypto/side.mjs';
import {
  bound,
  compressed,
  compression,
  membered,
  membership,
  sniffed,
  sniffing,
  tracked,
  tracking,
} from '../../site/assets/crypto/web.mjs';
import { experiment as membershipBench } from '../../site/assets/experiments/web/membership.mjs';
import { experiment as trackingBench } from '../../site/assets/experiments/web/tracking.mjs';
import { experiment as compressionBench } from '../../site/assets/experiments/web/compression.mjs';
import { experiment as historyBench } from '../../site/assets/experiments/web/history.mjs';

test('la storia nella cache: la Proposizione 1, la cache divisa e i numeri del problema', () => {
  for (const [partition, gap, resources] of [
    ['shared', 0.5, 4],
    ['shared', 0.5, 16],
    ['shared', 1.5, 2],
    ['partitioned', 1, 16],
  ]) {
    const values = { partition, gap, resources, trials: 20000 };
    const p = sniffing(values, generator(resources * 3)) / values.trials;
    assert.ok(
      Math.abs(p - sniffed(values)) < 0.012,
      `${JSON.stringify(values)}: ${p} invece di ${sniffed(values)}`,
    );
  }
  assert.equal(sniffed({ partition: 'partitioned', gap: 2, resources: 24 }), 0.5);
  // Il problema.
  assert.ok(
    Math.abs(phi(0.25) - 0.599) < 0.001 &&
      Math.abs(phi(0.5) - 0.691) < 0.001 &&
      Math.abs(phi(1) - 0.841) < 0.001,
  );
  const needed = Math.ceil((2.326 / 0.25) ** 2);
  assert.equal(needed, 87);
  assert.ok(sniffed({ partition: 'shared', gap: 0.5, resources: 87 }) >= 0.99);
  assert.ok(sniffed({ partition: 'shared', gap: 0.5, resources: 86 }) < 0.99);
  const made = historyBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('l’oracolo della compressione: la Proposizione 1, la maschera e i numeri del problema', () => {
  for (const [defence, padding, requests] of [
    ['padding', 7, 1],
    ['padding', 7, 21],
    ['padding', 3, 9],
    ['padding', 15, 61],
    ['masked', 7, 21],
  ]) {
    const values = { defence, padding, requests, trials: 8000 };
    const p = compression(values, generator(padding * 100 + requests)) / values.trials;
    assert.ok(
      Math.abs(p - compressed(values)) < 0.015,
      `${JSON.stringify(values)}: ${p} invece di ${compressed(values)}`,
    );
  }
  assert.equal(compressed({ defence: 'padding', padding: 0, requests: 1 }), 1);
  assert.equal(compressed({ defence: 'masked', padding: 0, requests: 61 }), 1 / 16);
  // Il problema.
  const at = (padding, requests) => compressed({ defence: 'padding', padding, requests });
  assert.ok(Math.abs(at(7, 1) - 0.188) < 0.001 && at(7, 1) < 3 / 16);
  assert.ok(Math.abs(at(7, 20) - 0.579) < 0.001);
  assert.ok(at(7, 103) < 0.99 && at(7, 104) >= 0.99 && Math.abs(at(7, 104) - 0.9904) < 0.0001);
  assert.equal(32 * 16 * 104, 53248);
  assert.ok(Math.abs(at(7, 104) ** 32 - 0.73) < 0.01);
  assert.ok(at(15, 418) < 0.99 && at(15, 419) >= 0.99);
  assert.ok(Math.abs(255 / 63 - 4.05) < 0.005);
  const made = compressionBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('il tracciamento: la Proposizione 1, i cookie divisi e i numeri del problema', () => {
  for (const [cookies, trackers, presence, visits] of [
    ['shared', 1, 0.1, 50],
    ['shared', 5, 0.1, 50],
    ['shared', 20, 0.1, 50],
    ['shared', 3, 0.3, 10],
    ['partitioned', 5, 0.1, 50],
    ['partitioned', 1, 0.02, 10],
  ]) {
    const values = { cookies, trackers, presence, visits, trials: 5000 };
    const { sum } = tracking(values, generator(trackers * 7 + visits));
    const share = sum / values.trials;
    assert.ok(
      Math.abs(share - tracked(values)) < 0.01,
      `${JSON.stringify(values)}: ${share} invece di ${tracked(values)}`,
    );
  }
  // Il problema.
  const at = trackers => tracked({ cookies: 'shared', trackers, presence: 0.1, visits: 50 });
  assert.ok(
    Math.abs(at(1) - 0.1) < 1e-12 && Math.abs(at(5) - 0.41) < 0.001 && Math.abs(at(20) - 0.878) < 0.001,
  );
  assert.ok(at(21) < 0.9 && at(22) >= 0.9 && Math.abs(at(22) - 0.902) < 0.001);
  assert.ok(Math.abs(Math.log(0.1) / Math.log(0.9) - 21.85) < 0.01);
  assert.ok(Math.abs(at(6) - 0.469) < 0.001);
  assert.ok(
    at(9) < 0.62 && at(10) >= 0.62 && Math.abs(at(9) - 0.613) < 0.001 && Math.abs(at(10) - 0.651) < 0.001,
  );
  assert.ok(Math.abs(Math.log(0.38) / Math.log(0.9) - 9.18) < 0.01);
  for (const trackers of [1, 10, 30]) {
    assert.ok(tracked({ cookies: 'partitioned', trackers, presence: 0.1, visits: 50 }) <= 0.02);
  }
  const made = trackingBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la riservatezza differenziale: la Proposizione 1, il limite e i numeri del problema e della domanda', () => {
  for (const [mechanism, epsilon] of [
    ['laplace', 0.1],
    ['laplace', 1],
    ['laplace', 3],
    ['randomized', 0.5],
    ['randomized', 2],
  ]) {
    const values = { mechanism, epsilon, trials: 40000 };
    const p = membership(values, generator(Math.round(epsilon * 10))) / values.trials;
    assert.ok(
      Math.abs(p - membered(values)) < 0.01,
      `${JSON.stringify(values)}: ${p} invece di ${membered(values)}`,
    );
  }
  // Il limite: la risposta casuale lo raggiunge, il rumore di Laplace resta sotto.
  for (let epsilon = 0.1; epsilon <= 3; epsilon += 0.1) {
    assert.ok(membered({ mechanism: 'laplace', epsilon }) < bound(epsilon));
    assert.equal(membered({ mechanism: 'randomized', epsilon }), bound(epsilon));
  }
  // Il problema.
  const laplace = epsilon => membered({ mechanism: 'laplace', epsilon });
  assert.ok(Math.abs(laplace(0.1) - 0.524) < 0.001 && Math.abs(bound(0.1) - 0.525) < 0.001);
  assert.ok(Math.abs(Math.SQRT2 / 0.1 - 14.1) < 0.05 && Math.abs(Math.SQRT2 - 1.41) < 0.005);
  assert.ok(Math.abs(laplace(1) - 0.697) < 0.001 && Math.abs(bound(1) - 0.731) < 0.001);
  assert.ok(Math.abs(bound(10 * 0.1) - 0.731) < 0.001);
  assert.ok(Math.abs(1 - 1 / (1 + Math.exp(-17.14)) - 3.6e-8) < 0.05e-8);
  // La domanda: la ruota di Warner con probabilità 3/4.
  assert.ok(Math.abs(Math.log(3) - 1.1) < 0.005 && Math.abs(bound(Math.log(3)) - 0.75) < 1e-12);
  for (const pi of [0, 0.2, 0.7]) assert.ok(Math.abs(2 * (0.75 * pi + 0.25 * (1 - pi)) - 0.5 - pi) < 1e-12);
  const made = membershipBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
