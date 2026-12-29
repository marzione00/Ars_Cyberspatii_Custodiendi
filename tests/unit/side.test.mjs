// The calculations of the experiments on side channels: the normal numbers, the distribution function and the covert
// timing channel of the first lesson of module 3 against the theory, with the numbers of its problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import {
  cacheAttack,
  cacheSuccess,
  comparison,
  covert,
  detection,
  entropy,
  normal,
  phi,
  rightCharacter,
  speculativeRead,
  speculativeSuccess,
  welch,
} from '../../site/assets/crypto/side.mjs';
import { carried, error, experiment, predicted } from '../../site/assets/experiments/channels/covert.mjs';
import { bound, experiment as cacheBench } from '../../site/assets/experiments/channels/cache.mjs';
import {
  bound as hoeffding,
  experiment as speculationBench,
  predicted as predictedSpeculation,
} from '../../site/assets/experiments/channels/speculation.mjs';
import { experiment as welchBench } from '../../site/assets/experiments/channels/welch.mjs';
import {
  experiment as comparisonBench,
  predicted as predictedComparison,
} from '../../site/assets/experiments/channels/comparison.mjs';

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

test('il confronto che si ferma presto: la Proposizione 1 e i numeri del problema sull’etichetta di venti byte', () => {
  // Senza segnale si indovina a caso; con un segnale enorme sempre.
  assert.ok(Math.abs(rightCharacter(16, 0) - 1 / 16) < 1e-6);
  assert.ok(Math.abs(rightCharacter(256, 0) - 1 / 256) < 1e-6);
  assert.ok(rightCharacter(256, 12) > 0.999999);
  // Con due candidati l’integrale vale Φ(s/√2).
  for (const s of [0.5, 1, 2]) assert.ok(Math.abs(rightCharacter(2, s) - phi(s / Math.SQRT2)) < 1e-6);
  for (const [alphabet, length, signal, measures] of [
    ['16', 4, 0.25, 6],
    ['16', 4, 0.25, 8],
    ['256', 2, 0.25, 8],
    ['16', 2, 0.5, 2],
  ]) {
    const values = { alphabet, length, signal, measures, trials: 3000 };
    const p = comparison(values, generator(measures + length)) / values.trials;
    const expected = predictedComparison(values);
    assert.ok(Math.abs(p - expected) < 0.03, `${JSON.stringify(values)}: ${p} invece di ${expected}`);
  }
  // Il problema: separazione 5,36 per 0,99, dunque circa 2900 misure con δ/σ = 0,1.
  assert.ok(rightCharacter(256, 5.35) < 0.99 && rightCharacter(256, 5.37) > 0.99);
  const k = (5.355 / 0.1) ** 2;
  assert.ok(Math.abs(k - 2868) < 2);
  assert.ok(Math.abs(20 * 256 * k - 1.47e7) < 1e5);
  assert.ok(Math.abs(0.99 ** 20 - 0.818) < 0.001);
  assert.ok(Math.abs(20 * 256 * 4 * k - 5.87e7) < 1e5);
  assert.ok(Math.abs(2 ** 159 / 7.3e47 - 1) < 0.01);
  assert.ok(Math.abs(10 / Math.sqrt(12) - 2.89) < 0.01);
  const made = comparisonBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la cache: l’attacco sul primo giro segue la probabilità esatta e sta sopra il limite della Proposizione 1', () => {
  assert.ok(Math.abs(cacheSuccess({ lines: '16', others: 35, encryptions: 0 }) - 1 / 16) < 1e-9);
  assert.equal(cacheSuccess({ lines: '32', others: 0, encryptions: 1 }), 1);
  for (const [lines, others, encryptions] of [
    ['16', 35, 20],
    ['16', 35, 40],
    ['32', 35, 10],
    ['16', 70, 100],
  ]) {
    const values = { lines, others, encryptions, trials: 3000 };
    const p = cacheAttack(values, generator(encryptions + others)) / values.trials;
    const expected = cacheSuccess(values);
    assert.ok(Math.abs(p - expected) < 0.03, `${JSON.stringify(values)}: ${p} invece di ${expected}`);
    assert.ok(expected >= bound(values) - 1e-9);
  }
  // Il problema.
  const q16 = 1 - (15 / 16) ** 35;
  const q32 = 1 - (31 / 32) ** 35;
  const enough = (wrong, q) => Math.ceil(Math.log(wrong / 0.01) / -Math.log(q));
  assert.deepEqual(
    [enough(15, q16), enough(240, q16), enough(31, q32), enough(16 * 31, q32)],
    [67, 92, 21, 28],
  );
  assert.ok(cacheSuccess({ lines: '16', others: 35, encryptions: 59 }) < 0.99);
  assert.ok(cacheSuccess({ lines: '16', others: 35, encryptions: 60 }) >= 0.99);
  const made = cacheBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la lettura speculativa: la probabilità esatta, il limite di Hoeffding e i numeri del problema', () => {
  const none = { mitigation: 'none', speculation: 40, noise: 10 };
  assert.ok(Math.abs(speculativeSuccess({ ...none, attempts: 0 }) - 1 / 256) < 1e-9);
  assert.ok(Math.abs(speculativeSuccess({ ...none, mitigation: 'fence', attempts: 20 }) - 1 / 256) < 1e-9);
  assert.equal(speculativeSuccess({ mitigation: 'none', speculation: 100, noise: 0, attempts: 1 }), 1);
  for (const [mitigation, speculation, noise, attempts] of [
    ['none', 40, 10, 6],
    ['none', 40, 10, 12],
    ['fence', 40, 10, 20],
    ['none', 20, 30, 40],
  ]) {
    const values = { mitigation, speculation, noise, attempts, trials: 3000 };
    const p = speculativeRead(values, generator(attempts + speculation)) / values.trials;
    const expected = speculativeSuccess(values);
    assert.ok(Math.abs(p - expected) < 0.03, `${JSON.stringify(values)}: ${p} invece di ${expected}`);
    assert.ok(expected >= hoeffding(values) - 1e-9);
  }
  // Il problema: i limiti 157 e 627, i valori esatti 38 e 125.
  const enough = gap => Math.ceil((2 * Math.log(25500)) / gap ** 2);
  assert.deepEqual([enough(0.36), enough(0.18)], [157, 627]);
  const first = speculation => {
    let attempts = 1;
    while (speculativeSuccess({ mitigation: 'none', speculation, noise: 10, attempts }) < 0.99) attempts++;
    return attempts;
  };
  assert.deepEqual([first(40), first(20)], [38, 125]);
  // La curva cresce sempre: nessuna cancellazione per molti tentativi.
  let previous = 0;
  for (let attempts = 0; attempts <= 120; attempts += 4) {
    const now = speculativeSuccess({ ...none, attempts });
    assert.ok(now >= previous - 1e-12, `${attempts}`);
    previous = now;
  }
  // La curva passa anche fra due numeri interi di tentativi.
  const between = predictedSpeculation({ ...none, attempts: 6.5 });
  assert.ok(
    between > speculativeSuccess({ ...none, attempts: 6 }) &&
      between < speculativeSuccess({ ...none, attempts: 7 }),
  );
  const made = speculationBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('il test di Welch: la frequenza di rilevamento segue l’approssimazione normale, e i numeri del problema', () => {
  for (const [signal, measures, threshold] of [
    [0.1, 11, '4.5'],
    [0.1, 12, '4.5'],
    [0.3, 9, '10'],
    [0, 10, '4.5'],
  ]) {
    const values = { signal, measures, threshold, trials: 600 };
    const p = welch(values, generator(measures * 7 + Number(threshold))) / values.trials;
    const expected = detection(values);
    assert.ok(Math.abs(p - expected) < 0.05, `${JSON.stringify(values)}: ${p} invece di ${expected}`);
  }
  // Il problema: un centesimo di deviazione standard.
  const per = shift => 2 * (shift / 0.01) ** 2;
  assert.equal(Math.round(per(4.5)), 405000);
  assert.ok(Math.abs(per(4.5 + 1.645) - 755000) < 500);
  assert.ok(Math.abs(per(10 + 1.645) - 2.71e6) < 1e4);
  assert.ok(
    Math.abs(detection({ signal: 0.01, measures: Math.log2(per(6.145)), threshold: '4.5' }) - 0.95) < 0.001,
  );
  const alarm = 2 * phi(-4.5);
  assert.ok(Math.abs(alarm - 6.8e-6) < 0.05e-6);
  assert.ok(Math.abs(1 / alarm - 147000) < 1000);
  const made = welchBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
