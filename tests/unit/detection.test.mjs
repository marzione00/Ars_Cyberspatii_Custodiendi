// The calculations of the experiments on detection, module 6: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { falseAlarm, goodTuring, profiling, windows } from '../../site/assets/crypto/detection.mjs';
import { experiment as profileBench } from '../../site/assets/experiments/detection/profile.mjs';

test('il profilo incompleto: la Proposizione 1, la stima di Good e Turing e i numeri del problema', () => {
  for (const shape of ['zipf', 'uniform']) {
    const p = windows(shape, 200);
    assert.ok(Math.abs(p.reduce((a, b) => a + b, 0) - 1) < 1e-12);
  }
  for (const [shape, types, observed] of [
    ['zipf', 200, 50],
    ['zipf', 200, 1050],
    ['zipf', 500, 3050],
    ['uniform', 200, 50],
    ['uniform', 200, 650],
  ]) {
    const values = { shape, types, observed, trials: 400 };
    const { missing, estimate } = profiling(values, generator(types + observed));
    const p = missing / values.trials;
    assert.ok(
      Math.abs(p - falseAlarm(values)) < 0.01,
      `${JSON.stringify(values)}: ${p} invece di ${falseAlarm(values)}`,
    );
    assert.ok(Math.abs(estimate / values.trials - goodTuring(values)) < 0.01);
    // La stima supera in media la probabilità vera al più di 1/N.
    const gap = goodTuring(values) - falseAlarm(values);
    assert.ok(gap >= 0 && gap <= 1 / observed);
  }
  // Il problema.
  assert.equal(12 / 3000, 0.004);
  assert.equal(10000 * 0.004, 40);
  assert.ok(Math.abs(1 / 3000 - 0.00033) < 0.000005);
  assert.ok(Math.abs(Math.log(0.01) / Math.log(0.995) - 918.7) < 0.05);
  const uniform = observed => falseAlarm({ shape: 'uniform', types: 200, observed });
  assert.ok(uniform(918) > 0.01 && uniform(919) <= 0.01);
  const made = profileBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
