// The lesson on the reference monitor in the real system: the proposition on races between check and use, checked on
// every moment the adversary can choose; Dean and Hu's repeated check under their independence assumption, with a
// simulation; xterm, its two solutions and the doubled check that does not help; the numbers of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { random } from '../support/random.mjs';
import { permissions } from '../../site/assets/lab/languages/permissions.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';

/**
 * A program of k checks followed by a use. mode 'name': every step resolves the name; 'fixed': the first check binds a
 * reference and the use goes through it; 'atomic': the last check and the use are one step. The adversary swaps the
 * object of the name before step `when` (0 = before everything, steps = after everything).
 * Returns whether every check passed and the use reached the other object.
 */
function run(k, mode, when) {
  const steps = mode === 'atomic' ? k : k + 1;
  let named = 'mine';
  let fixed = null;
  for (let s = 0; s < steps; s++) {
    if (s === when) named = 'passwd';
    const isUse = s === steps - 1;
    const checks = mode === 'atomic' || !isUse;
    if (checks && named !== 'mine') return false; // the check sees the protected file and refuses
    if (mode === 'fixed' && s === 0) fixed = named;
    if (isUse) return (mode === 'fixed' ? fixed : named) === 'passwd';
  }
  return false;
}

test('la proposizione: con il nome l’avversario vince sempre, con il riferimento fissato o il passo unico mai', () => {
  for (let k = 1; k <= 20; k++) {
    // Cambiare il nome fra l’ultimo controllo e l’uso basta, qualunque sia k.
    assert.equal(run(k, 'name', k), true, `k = ${k}`);
    for (let when = 0; when <= k + 1; when++) {
      assert.equal(run(k, 'fixed', when), false, `riferimento fissato, k = ${k}, momento ${when}`);
      assert.equal(run(k, 'atomic', when), false, `passo unico, k = ${k}, momento ${when}`);
    }
  }
});

test('il controllo ripetuto di Dean e Hu, se le corse sono indipendenti', () => {
  const next = random(2004);
  for (const [p, k] of [
    [0.5, 1],
    [0.3, 1],
    [0.6, 2],
  ]) {
    const trials = 200000;
    let wins = 0;
    for (let t = 0; t < trials; t++) {
      let all = true;
      for (let race = 0; race < 2 * k + 1 && all; race++) all = next() < p;
      if (all) wins++;
    }
    const expected = p ** (2 * k + 1);
    const tolerance = 4 * Math.sqrt((expected * (1 - expected)) / trials);
    assert.ok(Math.abs(wins / trials - expected) <= tolerance, `p = ${p}, k = ${k}: ${wins / trials}`);
  }
});

const lesson = readLesson(
  readFileSync(new URL('../../site/content/it/lessons/2/04-controllo.md', import.meta.url), 'utf8'),
);
const example = lesson.blocks.find(b => b.kind === 'example').text;
const exercise = lesson.blocks.find(b => b.kind === 'exercise');
const verdicts = text => {
  const compiled = permissions.compile(text);
  const { claims, complete } = permissions.search(compiled);
  assert.ok(complete, 'la ricerca deve esaurire gli stati');
  return Object.fromEntries(claims.map(c => [c.claim.text, c.verdict]));
};

test('xterm, le due soluzioni, e il controllo raddoppiato che non serve', () => {
  assert.equal(verdicts(example)['never xterm logged passwd'], 'attack');
  const right = {
    'never xterm logged passwd': 'none',
    'possible xterm logged mine': 'reached',
    'possible tom points passwd': 'reached',
  };
  assert.deepEqual(verdicts(exercise.solution), right);
  // L’apertura con i diritti dell’utente reale: controllo e uso in un solo passo.
  const real = exercise.start.replace(
    'if xterm checked tom and tom points f and xterm writes f',
    'if tom points f and tom writes f',
  );
  assert.notEqual(real, exercise.start);
  assert.deepEqual(verdicts(real), right);
  // Il primo programma sbagliato controlla due volte, e la violazione resta.
  assert.equal(verdicts(exercise.wrong[0])['never xterm logged passwd'], 'attack');
});

test('i numeri del problema', () => {
  assert.ok(Math.abs(0.12 ** 15 / 1.5e-14 - 1) < 0.05);
  const p = 0.98 ** (1 / 15);
  assert.ok(Math.abs(p - 0.99865) < 0.000005);
  assert.ok(Math.abs(1 / (1 - p) - 743) < 1);
  const races = Math.log(1e-6) / Math.log(p);
  assert.ok(Math.abs(races - 10258) < 1);
  const k = Math.ceil((races - 1) / 2);
  assert.equal(k, 5129);
  assert.ok(p ** (2 * k + 1) <= 1e-6 && p ** (2 * (k - 1) + 1) > 1e-6);
});
