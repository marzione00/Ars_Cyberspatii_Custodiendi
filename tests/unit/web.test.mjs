// The calculations of the experiments on the web, module 5: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { phi } from '../../site/assets/crypto/side.mjs';
import { sniffed, sniffing } from '../../site/assets/crypto/web.mjs';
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
