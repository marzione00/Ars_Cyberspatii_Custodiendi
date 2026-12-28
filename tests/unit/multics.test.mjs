// The lesson on Multics and the Anderson report: the table of the hours of the penetrations, the bound of Bishop and
// Bloomfield on the residual failures, checked on chosen and random intensities and by a simulation of testing, the
// logarithmic case, and the numbers of the question and of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../support/random.mjs';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);

/** The expected intensity of the failures that survive a testing time t. */
const residual = (rates, t) => rates.reduce((sum, rate) => sum + rate * Math.exp(-rate * t), 0);

test('la tabella di Karger e Schell: righe, colonne e costo del calcolo', () => {
  const rows = {
    'controllo eluso dall’istruzione execute': [60, 5, 8, 73, 280],
    'argomenti non convalidati': [1, 5, 24, 30, 330],
    'ingresso nella modalità privilegiata': [0.5, 2, 0, 2.5, 20],
    'base della pila non bloccata': [0.5, 8, 80, 88.5, 550],
    'identità falsificata': [5, 5, 5, 15, 120],
    'botola nel nucleo': [5, 8, 5, 18, 80],
    'lettura del file delle password': [1, 5, 24, 30, 180],
  };
  const columns = [0, 0, 0, 0, 0];
  for (const [name, row] of Object.entries(rows)) {
    near(row[0] + row[1] + row[2], row[3], 0, name);
    row.forEach((value, i) => (columns[i] += value));
  }
  assert.deepEqual(columns, [73, 38, 146, 257, 1560]);
  const quick = Object.values(rows).filter(row => row[0] <= 5).length;
  assert.equal(quick, 6, 'sei difetti individuati in non più di cinque ore');
  assert.equal(300 * 200, 60000, 'le righe dell’area più protetta secondo Saltzer');
  near(1767 / 628, 2.81, 0.005, 'SELinux e l’anello 0');
});

test('la proposizione: il massimo di ogni termine è 1/(et), raggiunto per λ = 1/t', () => {
  for (const t of [1, 37, 1e4, 1e8]) {
    near(residual([1 / t], t) * t, Math.exp(-1), 1e-12, `uguaglianza per t = ${t}`);
    for (const factor of [0.01, 0.5, 0.9, 1.1, 2, 100])
      assert.ok(residual([factor / t], t) < 1 / (Math.E * t));
  }
});

test('la proposizione: intensità casuali su molti ordini di grandezza', () => {
  const next = random(1974);
  for (let trial = 0; trial < 200; trial++) {
    const N = 1 + Math.floor(next() * 500);
    const rates = Array.from({ length: N }, () => 10 ** (-9 + 9 * next()));
    const t = 10 ** (8 * next());
    assert.ok(residual(rates, t) <= N / (Math.E * t) + 1e-15, `prova ${trial}`);
  }
});

test('la proposizione: una simulazione delle prove con correzione', () => {
  const next = random(1972);
  const rates = Array.from({ length: 40 }, () => 10 ** (-4 + 3 * next()));
  const t = 300;
  const trials = 20000;
  let total = 0;
  for (let trial = 0; trial < trials; trial++)
    for (const rate of rates) if (-Math.log(1 - next()) / rate > t) total += rate; // the fault survives the testing
  near(total / trials, residual(rates, t), 0.02 * residual(rates, t), 'intensità residua media');
  assert.ok(total / trials <= rates.length / (Math.E * t));
});

test('il caso logaritmico: circa N/(Lt), un quinto del limite su sei ordini di grandezza', () => {
  const N = 600000;
  const L = Math.log(1e6);
  near(L, 13.8, 0.05, 'L');
  const rates = Array.from({ length: N }, (_, i) => 1e-9 * Math.exp((L * (i + 0.5)) / N));
  for (const t of [1e5, 1e6, 1e7]) {
    const exact = (N / (L * t)) * (Math.exp(-1e-9 * t) - Math.exp(-1e-3 * t));
    near(residual(rates, t) / exact, 1, 1e-3, `somma e integrale, t = ${t}`);
    near((residual(rates, t) * L * t) / N, 1, 0.02, `N/(Lt), t = ${t}`);
  }
  near(Math.E / L, 0.197, 0.001, 'la frazione del limite');
});

test('la domanda: 960 ore, un difetto raro e una chiave di 72 bit', () => {
  const hours = 3 * 4 * 80;
  assert.equal(hours, 960);
  near(Math.exp(-hours * 1e-4), 0.91, 0.005, 'il difetto sfugge');
  const seconds = 2 ** 72 / 1e9;
  near(seconds, 4.7e12, 0.05e12, 'secondi');
  near(seconds / (365.25 * 86400), 150000, 2000, 'anni');
});

test('il problema: chi cerca e chi difende', () => {
  const N = 1e6;
  const rate = 1e-9;
  const attacker = 1e4;
  const defender = 1e8;
  const found = s => N * -Math.expm1(-rate * s);
  near(found(attacker), 10, 0.001, 'difetti dell’attaccante');
  near(found(defender), 95200, 50, 'difetti del difensore');
  const known = -Math.expm1(-rate * defender);
  near(known, 0.095, 0.0005, 'un difetto noto anche al difensore');
  near((1 - known) ** 10, Math.exp(-1), 1e-12, 'nessuno noto');
  near((1 - known) ** 10, 0.37, 0.005, 'nessuno noto, arrotondato');
  near(known ** 10 / 1e-11, 6, 0.1, 'tutti noti');
  near(10 * (1 - known), 9.05, 0.01, 'ignoti al difensore');
  const left = residual([rate], defender) * N;
  near(left, 9.05e-4, 0.005e-4, 'intensità residua');
  near(1 - left / (N * rate), 0.095, 0.0005, 'la riduzione');
  const bound = N / (Math.E * defender);
  near(bound, 3.7e-3, 0.05e-3, 'il limite');
  near(bound / left, 4.07, 0.01, 'il rapporto');
  const needed = Math.log(found(attacker)) / rate;
  near(needed, 2.3e9, 0.01e9, 'ore necessarie');
  near(needed / defender, 23, 0.1, 'anni');
  near(found(attacker) * Math.exp(-rate * needed), 1, 1e-9, 'la soglia');
});
