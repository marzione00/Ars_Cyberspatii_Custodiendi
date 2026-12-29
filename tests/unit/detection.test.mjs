// The calculations of the experiments on detection, module 6: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import {
  alarms,
  falseAlarm,
  goodTuring,
  profiling,
  trueShare,
  windows,
} from '../../site/assets/crypto/detection.mjs';
import { experiment as baseBench } from '../../site/assets/experiments/detection/base.mjs';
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

test('la frequenza di base: la Proposizione 1, i numeri di Axelsson, la domanda e il problema', () => {
  for (const [intrusions, detection, exponent] of [
    [20, 1, 5],
    [20, 0.7, 5],
    [20, 0.7, 2],
    [5, 0.3, 4],
    [100, 0.9, 6.5],
  ]) {
    const values = { intrusions, detection, exponent, days: 1500 };
    const { real, total } = alarms(values, generator(intrusions + Math.round(exponent * 4)));
    const share = real / total;
    assert.ok(
      Math.abs(share - trueShare(values)) < 0.015,
      `${JSON.stringify(values)}: ${share} invece di ${trueShare(values)}`,
    );
  }
  // La maggioranza degli allarmi è vera esattamente quando f ≤ dπ/(1 − π).
  for (const [intrusions, detection] of [
    [20, 0.7],
    [50, 1],
  ]) {
    const base = intrusions / 1e6;
    const exponent = -Math.log10((detection * base) / (1 - base));
    assert.ok(Math.abs(trueShare({ intrusions, detection, exponent }) - 0.5) < 1e-9);
  }
  // Il problema: i numeri di Axelsson.
  assert.ok(Math.abs(trueShare({ intrusions: 20, detection: 1, exponent: 5 }) - 0.667) < 0.001);
  assert.ok(Math.abs(trueShare({ intrusions: 20, detection: 0.7, exponent: 5 }) - 0.583) < 0.001);
  assert.ok(Math.abs(1e-5 * (1e6 - 20) - 10) < 0.001);
  const needed = (0.7 * 2e-5 * 0.1) / (0.9 * 0.99998);
  assert.ok(Math.abs(needed - 1.56e-6) < 0.005e-6 && Math.abs(1 / needed - 642840) < 1000);
  assert.ok(
    Math.abs(trueShare({ intrusions: 20, detection: 0.7, exponent: -Math.log10(needed) }) - 0.9) < 1e-9,
  );
  assert.ok(Math.abs(needed * 999980 - 1.56) < 0.01);
  // La domanda e l’inizio della lezione.
  const share = (d, f, base) => (d * base) / (d * base + f * (1 - base));
  assert.ok(
    Math.abs(share(0.99, 1e-3, 1e-5) - 0.0098) < 0.0001 && Math.abs(share(0.6, 1e-6, 1e-5) - 0.857) < 0.001,
  );
  assert.ok(Math.abs(share(0.87, 0.13, 0.01) - (1 - 0.937)) < 0.001);
  assert.ok(Math.abs(share(0.99, 0.01, 1e-4) - 0.0098) < 0.0001);
  assert.ok(Math.abs(0.01 * 99999 - 1000) < 1);
  const made = baseBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
