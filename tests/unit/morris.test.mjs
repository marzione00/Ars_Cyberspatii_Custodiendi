// The lesson on the Morris worm: the proposition on trust, checked on random graphs against a step-by-step adversary,
// the probability that a machine falls through passwords, a simulation of the department of the problem, and its numbers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../support/random.mjs';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);

/** The vertices reachable from the set start, by a breadth-first visit. */
function reachable(arcs, start) {
  const seen = new Set(start);
  const queue = [...start];
  while (queue.length) {
    const u = queue.shift();
    for (const [from, to] of arcs) if (from === u && !seen.has(to)) (seen.add(to), queue.push(to));
  }
  return seen;
}

/** The adversary of the proposition: at each round it uses every arc leaving a machine it controls. */
function adversary(arcs, start) {
  const controlled = new Set(start);
  for (let changed = true; changed;) {
    changed = false;
    for (const [from, to] of arcs)
      if (controlled.has(from) && !controlled.has(to)) (controlled.add(to), (changed = true));
  }
  return controlled;
}

test('la proposizione su grafi casuali: l’avversario ottiene esattamente R(S)', () => {
  const next = random(1988);
  for (let trial = 0; trial < 300; trial++) {
    const n = 2 + Math.floor(next() * 12);
    const density = next() * 0.4;
    const arcs = [];
    for (let u = 0; u < n; u++)
      for (let v = 0; v < n; v++) if (u !== v && next() < density) arcs.push([u, v]);
    const start = [
      ...new Set(Array.from({ length: 1 + Math.floor(next() * 2) }, () => Math.floor(next() * n))),
    ];
    const R = reachable(arcs, start);
    assert.deepEqual([...adversary(arcs, start)].sort(), [...R].sort(), `prova ${trial}`);
    for (const [from, to] of arcs) if (R.has(from)) assert.ok(R.has(to), 'nessun arco esce da R(S)');
  }
});

test('la fiducia non è simmetrica, e in un gruppo completo basta una macchina', () => {
  assert.deepEqual([...reachable([[0, 1]], [0])].sort(), [0, 1]);
  assert.deepEqual([...reachable([[0, 1]], [1])], [1]);
  const n = 50;
  const arcs = [];
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v) arcs.push([u, v]);
  for (const v of [0, 17, 49]) assert.equal(reachable(arcs, [v]).size, n);
});

test('una macchina e le password', () => {
  const q = (p, n) => 1 - (1 - p) ** n;
  near(q(0.24, 20), 0.996, 0.0005, 'q con la proporzione di Klein');
  near(0.76 ** 20, 0.0041, 0.00005, 'nessuna password indovinata');
  const next = random(1990);
  let falls = 0;
  const trials = 100000;
  for (let t = 0; t < trials; t++) if (Array.from({ length: 20 }, () => next() < 0.01).some(Boolean)) falls++;
  near(falls / trials, q(0.01, 20), 0.005, 'simulazione con p = 0,01');
});

test('il problema: una porta e cinquanta stanze', () => {
  const p = 1e-3;
  near(1 - (1 - p) ** 1000, 0.632, 0.0005, 'almeno una macchina');
  near(1 - (1 - p) ** 1000, 1 - Math.exp(-1), 0.0005, 'circa 1 - 1/e');
  const machine = 1 - (1 - p) ** 20;
  near(machine, 0.0198, 0.00005, 'una macchina');
  near(50 * machine, 0.99, 0.005, 'senza fiducia');
  const department = 1 - (1 - p) ** 1000;
  near(50 * department, 31.6, 0.05, 'con la fiducia');
  near((50 * department) / (50 * machine), 32, 0.2, 'il rapporto');
  const needed = 1 - 0.99 ** (1 / 1000);
  near(needed, 1.0e-5, 0.01e-5, 'il valore di p');
  near(p / needed, 100, 0.6, 'cento volte più severa');
  assert.ok(1 - (1 - needed) ** 1000 <= 0.01 + 1e-12);
});

test('il problema: una simulazione del dipartimento', () => {
  const next = random(1991);
  const trials = 20000;
  let withTrust = 0;
  let withoutTrust = 0;
  for (let t = 0; t < trials; t++) {
    const fallen = Array.from({ length: 50 }, () =>
      Array.from({ length: 20 }, () => next() < 1e-3).some(Boolean),
    );
    const count = fallen.filter(Boolean).length;
    withoutTrust += count;
    withTrust += count > 0 ? 50 : 0;
  }
  near(withoutTrust / trials, 0.99, 0.05, 'senza fiducia');
  near(withTrust / trials, 31.6, 0.5, 'con la fiducia');
});
