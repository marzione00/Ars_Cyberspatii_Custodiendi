// The calculations of the experiments on networks, module 4: each game against the theory of its lesson, with the
// numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generator } from '../../site/assets/crypto/random.mjs';
import {
  allowed,
  erlang,
  guesses,
  issuance,
  poisoned,
  poisoning,
  refusal,
  rejection,
  replay,
  synFlood,
  validation,
} from '../../site/assets/crypto/network.mjs';
import { experiment as poisoningBench } from '../../site/assets/experiments/network/poisoning.mjs';
import { experiment as replayBench } from '../../site/assets/experiments/network/replay.mjs';
import { experiment as validationBench } from '../../site/assets/experiments/network/validation.mjs';
import { experiment as floodBench } from '../../site/assets/experiments/network/flood.mjs';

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

test('la finestra contro le ripetizioni: la Proposizione 1 e i numeri del problema', () => {
  assert.equal(rejection({ window: '32', delay: 0 }), 0);
  for (const [window, delay] of [
    ['32', 8],
    ['32', 16],
    ['64', 32],
    ['32', 0],
  ]) {
    const { rejected, counted } = replay(
      { window, delay, packets: 60000 },
      generator(delay + Number(window)),
    );
    const expected = rejection({ window, delay });
    assert.ok(
      Math.abs(rejected / counted - expected) < 0.006,
      `${window} ${delay}: ${rejected / counted} invece di ${expected}`,
    );
  }
  // Il problema.
  const at = (window, delay) => rejection({ window, delay });
  assert.ok(Math.abs(at('32', 16) - 0.103) < 0.001 && Math.abs(at('64', 16) - 0.014) < 0.0005);
  assert.ok(Math.abs(at('32', 8) - 0.0128) < 0.0001 && Math.abs(at('64', 8) - 0.000235) < 0.000005);
  assert.ok(at('32', 7.5) < 0.01 && at('32', 7.6) > 0.01);
  assert.ok(at('64', 14.75) < 0.01 && at('64', 14.85) > 0.01);
  assert.ok(at('32', 16) / at('64', 16) > 7 && at('32', 8) / at('64', 8) > 50);
  const made = replayBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la convalida da più prospettive: la Proposizione 1, il quorum e i numeri del problema', () => {
  assert.deepEqual([2, 5, 6, 8].map(allowed), [1, 1, 2, 2]);
  for (const [rule, remote, hijacked] of [
    ['single', 5, 30],
    ['mpic', 2, 30],
    ['mpic', 5, 50],
    ['mpic', 6, 30],
  ]) {
    const values = { rule, remote, hijacked, trials: 40000 };
    const p = validation(values, generator(remote + hijacked)) / values.trials;
    const expected = issuance(values);
    assert.ok(Math.abs(p - expected) < 0.008, `${JSON.stringify(values)}: ${p} invece di ${expected}`);
    // Il limite: C(n, f) h^(n − f + 1).
    if (rule === 'mpic') {
      const f = allowed(remote);
      let c = 1;
      for (let i = 1; i <= f; i++) c = (c * (remote - f + i)) / i;
      assert.ok(expected <= c * (hijacked / 100) ** (remote - f + 1) + 1e-12);
    }
  }
  // Il problema e la domanda.
  const at = (remote, hijacked) => issuance({ rule: 'mpic', remote, hijacked });
  assert.ok(Math.abs(at(2, 30) - 0.153) < 1e-9);
  assert.ok(Math.abs(at(5, 30) - 0.009234) < 1e-6);
  assert.ok(Math.abs(5 * 0.3 ** 5 - 0.01215) < 1e-6);
  assert.ok(Math.abs(at(5, 50) - 0.09375) < 1e-9);
  assert.ok(Math.abs(at(6, 30) - 0.0211) < 0.0001 && at(6, 30) > at(5, 30));
  const made = validationBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('l’inondazione di SYN: la formula di Erlang, i SYN cookie e i numeri del problema', () => {
  // La ricorrenza coincide con la definizione per pochi posti.
  const direct = (B, A) => {
    let [term, sum] = [1, 1];
    for (let k = 1; k <= B; k++) {
      term = (term * A) / k;
      sum += term;
    }
    return term / sum;
  };
  for (const [B, A] of [
    [1, 0.5],
    [5, 3],
    [20, 25],
  ])
    assert.ok(Math.abs(erlang(B, A) - direct(B, A)) < 1e-12);
  for (const [backlog, load] of [
    ['128', 1],
    ['128', 1.5],
    ['128', 0.8],
  ]) {
    const values = { defence: 'backlog', backlog, load, clients: 8000 };
    const { refused, counted } = synFlood(values, generator(load * 10));
    const expected = refusal(values);
    assert.ok(
      Math.abs(refused / counted - expected) < 0.025,
      `${backlog} ${load}: ${refused / counted} invece di ${expected}`,
    );
  }
  assert.equal(refusal({ defence: 'cookie', backlog: '128', load: 2 }), 0);
  assert.equal(
    synFlood({ defence: 'cookie', backlog: '128', load: 2, clients: 10 }, generator(1)).refused,
    0,
  );
  // Il problema.
  assert.ok(Math.abs(erlang(1024, 1024) - 0.0245) < 0.0001);
  assert.ok(erlang(1024, 994) < 0.01 && erlang(1024, 996) > 0.01);
  assert.ok(erlang(1024, 2045) < 0.5 && erlang(1024, 2047) > 0.5);
  assert.equal(Math.round(995 / 30), 33);
  assert.equal(Math.round(2046 / 30), 68);
  const made = floodBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});
