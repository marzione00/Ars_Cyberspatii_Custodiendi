// The lesson on Kerckhoffs: the space of the substitution cipher, the search of DES, and the numbers of the problem on
// captured devices, checked also by a simulation.
import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../support/random.mjs';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);

test('le chiavi: la sostituzione monoalfabetica supera il DES, e il DES si esaurisce in circa 227 ore', () => {
  let factorial = 1n;
  for (let i = 2n; i <= 26n; i++) factorial *= i;
  assert.equal(factorial, 403291461126605635584000000n);
  near(Math.log2(Number(factorial)), 88.38, 0.01, 'bit');
  assert.ok(factorial > 2n ** 56n);
  const seconds = 2 ** 56 / 8.8e10;
  near(seconds, 8.2e5, 0.05e5, 'secondi');
  near(seconds / 3600, 227, 0.5, 'ore');
});

test('gli apparati catturati: la probabilità di un anno, il traffico esposto e il rapporto fra i due casi', () => {
  const quiet = (1 - 1e-4) ** 1e4;
  near(quiet, Math.exp(-1), 1e-4, 'nessuna cattura');
  near(quiet, 0.368, 5e-4, 'nessuna cattura');
  near(1 - quiet, 0.632, 5e-4, 'almeno una');
  const day = 1 / (365 * 100);
  near(day, 2.7e-5, 0.05e-5, 'un giorno di una rete');
  near(0.5 / day, 18250, 1, 'rapporto');
  // A simulation of ten thousand devices over many years: the share of years without captures.
  const next = random(1883);
  let calm = 0;
  const years = 2000;
  for (let y = 0; y < years; y++) {
    let caught = false;
    for (let i = 0; i < 1e4 && !caught; i++) caught = next() < 1e-4;
    if (!caught) calm++;
  }
  near(calm / years, 0.368, 0.035, 'anni senza catture');
});

test('la proposizione: il segreto del metodo dura in media fra 1/(Np) e 1/(Np) + 1 anni', () => {
  for (const [N, p] of [
    [10, 0.01],
    [1e4, 1e-4],
    [500, 0.003],
    [3, 0.4],
  ]) {
    for (const t of [1, 5, 20]) assert.ok((1 - p) ** (N * t) <= Math.exp(-N * p * t) + 1e-15);
    const mean = 1 / (1 - (1 - p) ** N);
    assert.ok(1 / (N * p) <= mean + 1e-12 && mean <= 1 / (N * p) + 1 + 1e-12, `${N}, ${p}`);
  }
  near(1 / (1 - (1 - 1e-4) ** 1e4), 1.58, 0.005, 'media per anni');
});
