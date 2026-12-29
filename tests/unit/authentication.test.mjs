// The lesson on the authentication of people: the proposition on the optimal guessing order, checked by exhaustion
// on random distributions; the numbers of the problem; and the role of the signature bound to the site, checked by
// removing from the solution, one at a time, the conditions it rests on.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { random } from '../support/random.mjs';
import { permissions } from '../../site/assets/lab/languages/permissions.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);

/** Every subset of size k of the indices 0..n-1. */
function* subsets(n, k, from = 0, chosen = []) {
  if (chosen.length === k) return yield chosen;
  for (let i = from; i < n; i++) yield* subsets(n, k, i + 1, [...chosen, i]);
}

test('la proposizione: le k password più probabili danno il successo massimo', () => {
  const next = random(2012);
  for (let trial = 0; trial < 200; trial++) {
    const n = 2 + Math.floor(next() * 8);
    const raw = Array.from({ length: n }, () => next() ** 3);
    const total = raw.reduce((a, b) => a + b, 0);
    const p = raw.map(x => x / total);
    const sorted = [...p].sort((a, b) => b - a);
    for (let k = 1; k <= n; k++) {
      let best = 0;
      for (const set of subsets(n, k))
        best = Math.max(
          best,
          set.reduce((a, i) => a + p[i], 0),
        );
      const lambda = sorted.slice(0, k).reduce((a, b) => a + b, 0);
      near(best, lambda, 1e-12, `prova ${trial}, k = ${k}`);
    }
  }
});

test('i numeri del problema', () => {
  assert.equal(10 ** 6 * 0.01, 10000);
  assert.equal(26 ** 8, 208827064576);
  near(26 ** 15 / 1e21, 1.68, 0.005, '26^15');
  near(100 / 26 ** 15 / 1e-20, 6, 0.05, 'lambda_100 con 15 lettere');
  near(100 / 26 ** 8 / 1e-10, 4.8, 0.05, 'lambda_100 con 8 lettere');
  near(26 ** 8 / 1e10, 21, 0.2, 'secondi per 8 lettere');
  near(26 ** 15 / 1e10 / 1e11, 1.7, 0.05, 'secondi per 15 lettere');
  assert.ok(26 ** 15 / 1e10 / (365.25 * 86400) > 5000, 'più di cinquemila anni');
  near(26 ** 8 / 1e4 / 86400, 240, 2, 'giorni con l’impronta lenta');
});

const lesson = readLesson(
  readFileSync(new URL('../../site/content/it/lessons/2/01-autenticazione.md', import.meta.url), 'utf8'),
);
const solution = lesson.blocks.find(b => b.kind === 'exercise').solution;
const verdicts = text => {
  const program = permissions.compile(text);
  const { claims, complete } = permissions.search(program);
  assert.ok(complete, 'la ricerca deve esaurire gli stati');
  return Object.fromEntries(claims.map(c => [c.claim.text, c.verdict]));
};

test('la soluzione: la firma per la banca chiude la strada al sito contraffatto', () => {
  assert.deepEqual(verdicts(solution), {
    'never fake opens session': 'none',
    'possible user opens session': 'reached',
    'possible fake knows pw': 'reached',
  });
});

test('ciascuna condizione della firma è necessaria', () => {
  const login = 'if p knows pw and p asserted bank';
  assert.ok(solution.includes(login));
  // Una firma qualunque, senza il nome del sito, non basta.
  assert.equal(
    verdicts(solution.replace(login, 'if p knows pw and p asserted p'))['never fake opens session'],
    'attack',
  );
  // Se la firma va a un sito diverso da quello per cui è stata fatta, il sito contraffatto la inoltra.
  const send = 'then s asserted s;';
  assert.ok(solution.includes(send));
  const relayed = solution.replace(send, 'then s asserted s and fake asserted s;');
  assert.equal(verdicts(relayed)['never fake opens session'], 'attack');
});
