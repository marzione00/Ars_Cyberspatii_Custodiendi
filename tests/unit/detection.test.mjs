// The calculations of the experiments on detection, module 6: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import { phi } from '../../site/assets/crypto/side.mjs';
import {
  alarms,
  bestThreshold,
  explained,
  explaining,
  falseAlarm,
  goodTuring,
  profiling,
  score,
  shapley,
  thresholdCost,
  thresholding,
  trueShare,
  validated,
  validating,
  windows,
} from '../../site/assets/crypto/detection.mjs';
import { experiment as explanationBench } from '../../site/assets/experiments/detection/explanation.mjs';
import { experiment as validationBench } from '../../site/assets/experiments/detection/validation.mjs';
import { experiment as thresholdBench } from '../../site/assets/experiments/detection/threshold.mjs';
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

test('la soglia: il costo atteso, la soglia migliore, la curva ROC e i numeri del problema', () => {
  for (const threshold of [-1, 0, 1, 2, 3.5]) {
    const values = { separation: 2, hostile: 10, cost: 50, threshold, events: 200000 };
    const { sum } = thresholding(values, generator(Math.round(threshold * 8) + 20));
    const mean = sum / values.events;
    assert.ok(
      Math.abs(mean - thresholdCost(values)) < 0.01,
      `${threshold}: ${mean} invece di ${thresholdCost(values)}`,
    );
  }
  // La Proposizione 2: la soglia della formula è il minimo trovato numericamente.
  for (const [separation, hostile, cost] of [
    [2, 10, 50],
    [1, 50, 3],
    [3.5, 2, 200],
  ]) {
    const best = bestThreshold({ separation, hostile, cost });
    let found = -10;
    let least = Infinity;
    for (let t = -10; t <= 10; t += 0.0005) {
      const c = thresholdCost({ separation, hostile, cost, threshold: t });
      if (c < least) [least, found] = [c, t];
    }
    assert.ok(Math.abs(found - best) < 0.002);
  }
  // Il problema.
  const best = bestThreshold({ separation: 2, hostile: 10, cost: 50 });
  assert.ok(Math.abs(best - 1.342) < 0.001);
  assert.ok(Math.abs(1 - phi(best) - 0.09) < 0.001 && Math.abs(1 - phi(best - 2) - 0.745) < 0.001);
  const raw = t => 0.99 * (1 - phi(t)) + 0.5 * phi(t - 2);
  assert.ok(Math.abs(raw(best) - 0.217) < 0.001 && Math.abs(raw(1) - 0.236) < 0.001);
  assert.ok(Math.abs(raw(1) / raw(best) - 1.09) < 0.005);
  const dearer = bestThreshold({ separation: 2, hostile: 10, cost: 500 });
  assert.ok(Math.abs(dearer - 0.19) < 0.001);
  assert.ok(Math.abs(1 - phi(dearer) - 0.42) < 0.005 && Math.abs(1 - phi(dearer - 2) - 0.965) < 0.001);
  assert.ok(Math.abs(phi(2 / Math.SQRT2) - 0.921) < 0.001);
  // La forma della curva: il rilevamento a un falso allarme ogni cento e ogni mille eventi.
  const inverse = p => {
    let [low, high] = [-10, 10];
    for (let i = 0; i < 100; i++)
      [low, high] = phi((low + high) / 2) < p ? [(low + high) / 2, high] : [low, (low + high) / 2];
    return (low + high) / 2;
  };
  const detected = (f, delta) => 1 - phi(inverse(1 - f) - delta);
  assert.ok(Math.abs(detected(0.01, 2) - 0.37) < 0.005 && Math.abs(detected(0.01, 4) - 0.95) < 0.005);
  assert.ok(Math.abs(detected(0.001, 2) - 0.14) < 0.005 && Math.abs(detected(0.001, 4) - 0.82) < 0.005);
  const made = thresholdBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la spiegazione: i valori di Shapley, la Proposizione 1 e i numeri del problema', () => {
  for (const lambda of [0.5, 1, 2]) {
    const { values, variances } = shapley('interactions', lambda);
    const expected = [
      1 + lambda / 2 + lambda / 3,
      1 + lambda / 2 + lambda / 3,
      0.5 + lambda / 2,
      0.5 + lambda / 2 + lambda / 3,
      0.25,
    ];
    values.forEach((v, i) => assert.ok(Math.abs(v - expected[i]) < 1e-12));
    // La ripartizione esatta del punteggio.
    assert.ok(
      Math.abs(
        values.reduce((a, b) => a + b, 0) -
          (score(31, 'interactions', lambda) - score(0, 'interactions', lambda)),
      ) < 1e-12,
    );
    assert.ok(Math.abs(score(31, 'interactions', lambda) - (3.25 + 3 * lambda)) < 1e-12);
    // La varianza della terza caratteristica e la media delle cinque.
    assert.ok(Math.abs(variances[2] - lambda ** 2 / 4) < 1e-12);
    assert.ok(Math.abs(variances.reduce((a, b) => a + b, 0) / 5 - lambda ** 2 / 2) < 1e-12);
  }
  const additive = shapley('additive', 2);
  additive.variances.forEach(v => assert.ok(Math.abs(v) < 1e-12));
  assert.deepEqual(
    additive.values.map(v => Math.round(v * 1e9) / 1e9),
    [1, 1, 0.5, 0.5, 0.25],
  );
  for (const [model, interaction, orders] of [
    ['interactions', 1, 1],
    ['interactions', 1, 11],
    ['interactions', 3, 5],
    ['additive', 2, 5],
  ]) {
    const values = { model, interaction, orders, trials: 3000 };
    const { sum } = explaining(values, generator(orders + 7));
    const rms = Math.sqrt(sum / values.trials);
    assert.ok(
      Math.abs(rms - explained(values)) < 0.03,
      `${JSON.stringify(values)}: ${rms} invece di ${explained(values)}`,
    );
  }
  // Il problema: con λ = 2 servono 201 ordini.
  const error = orders => explained({ model: 'interactions', interaction: 2, orders });
  assert.ok(error(200) >= 0.1 - 1e-12 && error(201) < 0.1);
  const made = explanationBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la validazione nel tempo: la Proposizione 1, la domanda e i numeri del problema', () => {
  for (const [evaluation, month] of [
    ['time', 0],
    ['time', 12],
    ['time', 24],
    ['random', 12],
    ['random', 24],
  ]) {
    const values = { evaluation, separation: 4, drift: 0.1, month, samples: 40000 };
    const p = validating(values, generator(month + 3)) / values.samples;
    assert.ok(
      Math.abs(p - validated(values)) < 0.01,
      `${JSON.stringify(values)}: ${p} invece di ${validated(values)}`,
    );
  }
  // La valutazione casuale supera quella nel tempo appena c’è deriva.
  for (let month = 1; month <= 24; month++) {
    const time = validated({ evaluation: 'time', separation: 4, drift: 0.1, month });
    const random = validated({ evaluation: 'random', separation: 4, drift: 0.1, month });
    assert.ok(random > time);
    assert.ok(
      Math.abs(
        validated({ evaluation: 'random', separation: 4, drift: 0, month }) -
          validated({ evaluation: 'time', separation: 4, drift: 0, month }),
      ) < 1e-12,
    );
  }
  // Il problema.
  const at = month => validated({ evaluation: 'time', separation: 4, drift: 0.1, month });
  assert.ok(
    Math.abs(at(0) - 0.953) < 0.001 && Math.abs(at(12) - 0.682) < 0.001 && Math.abs(at(24) - 0.234) < 0.001,
  );
  const random = validated({ evaluation: 'random', separation: 4, drift: 0.1, month: 24 });
  assert.ok(Math.abs(random - 0.646) < 0.001 && Math.abs(random / at(24) - 2.76) < 0.01);
  assert.ok(
    at(16) > 0.5 && at(17) < 0.5 && Math.abs(at(16) - 0.529) < 0.001 && Math.abs(at(17) - 0.489) < 0.001,
  );
  assert.ok(Math.abs((4 - 2.3263478740408408) / 0.1 - 16.7) < 0.05);
  // La domanda: precisione e punteggio F1 con metà, il 10% e l’1% di programmi ostili.
  const f1 = base => {
    const precision = (0.9 * base) / (0.9 * base + 0.01 * (1 - base));
    return [precision, (2 * precision * 0.9) / (precision + 0.9)];
  };
  const expected = [
    [0.5, 0.989, 0.942],
    [0.1, 0.909, 0.905],
    [0.01, 0.476, 0.623],
  ];
  for (const [base, precision, score] of expected) {
    const [p, f] = f1(base);
    assert.ok(Math.abs(p - precision) < 0.001 && Math.abs(f - score) < 0.001);
  }
  const made = validationBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
