// The calculations of the experiments on the web, module 5: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { phi } from '../../site/assets/crypto/side.mjs';
import { compressed, compression, sniffed, sniffing } from '../../site/assets/crypto/web.mjs';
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
