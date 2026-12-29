// The lesson on access control lists and capabilities: the proposition on the deputy, checked on random executions against
// a deputy that opens with the union of the two authorities; Boebert's example and the remedy of take-grant; the numbers
// of the problem on revocation through a table.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { random } from '../support/random.mjs';
import { permissions } from '../../site/assets/lab/languages/permissions.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';

/**
 * A random execution: the client holds some rights, the deputy others; the client hands over capabilities, the deputy
 * opens objects for the client. With capabilities the deputy opens only with what it received; with lists it opens any
 * object the client names, if the union of the two authorities allows it.
 */
function execution(next, objects, steps, lists) {
  const client = new Set();
  const deputy = new Set();
  for (let o = 0; o < objects; o++) {
    if (next() < 0.4) client.add(o);
    if (next() < 0.4) deputy.add(o);
  }
  const received = new Set();
  const opened = [];
  for (let step = 0; step < steps; step++) {
    const o = Math.floor(next() * objects);
    if (lists) {
      if (client.has(o) || deputy.has(o)) opened.push(o);
    } else if (next() < 0.5) {
      if (client.has(o)) received.add(o);
    } else if (received.has(o)) opened.push(o);
  }
  return { client, opened };
}

test('la proposizione: con le capacità il vice apre per il cliente soltanto oggetti del cliente', () => {
  const next = random(1988);
  let confused = 0;
  for (let trial = 0; trial < 2000; trial++) {
    const objects = 2 + Math.floor(next() * 8);
    const steps = 1 + Math.floor(next() * 20);
    const seed = Math.floor(next() * 2 ** 31);
    const { client, opened } = execution(random(seed), objects, steps, false);
    for (const o of opened) assert.ok(client.has(o), `prova ${trial}: oggetto ${o}`);
    const listed = execution(random(seed), objects, steps, true);
    if (listed.opened.some(o => !listed.client.has(o))) confused++;
  }
  assert.ok(confused > 100, `con le liste il vice si confonde in ${confused} esecuzioni`);
});

const lesson = readLesson(
  readFileSync(new URL('../../site/content/it/lessons/2/02-capacita.md', import.meta.url), 'utf8'),
);
const examples = lesson.blocks.filter(b => b.kind === 'example').map(b => b.text);
const exercise = lesson.blocks.find(b => b.kind === 'exercise');
const verdicts = text => {
  const program = permissions.compile(text);
  const { claims, complete } = permissions.search(program);
  assert.ok(complete, 'la ricerca deve esaurire gli stati');
  return Object.fromEntries(claims.map(c => [c.claim.text, c.verdict]));
};

test('il compilatore della Tymshare e la sua versione con le capacità', () => {
  assert.equal(verdicts(examples[0])['never fort filled bill'], 'attack');
  assert.deepEqual(verdicts(exercise.solution), {
    'never fort filled bill': 'none',
    'possible fort filled out': 'reached',
    'possible fort filled stat': 'reached',
    'possible fort writes bill': 'reached',
  });
  // Una capacità creata con la licenza del compilatore riporta la confusione.
  const own = exercise.solution.replace(
    'if user writes f\n  then fort holds f;',
    'if fort writes f\n  then fort holds f;',
  );
  assert.notEqual(own, exercise.solution);
  assert.equal(verdicts(own)['never fort filled bill'], 'attack');
});

test('l’esempio di Boebert, e il rimedio di take-grant', () => {
  assert.equal(verdicts(examples[1])['never heidi writes lough'], 'attack');
  const separated = examples[1]
    .replace('right reads, writes, stored;', 'right reads, writes, stored, takes;')
    .replace('if q reads f and p stored f', 'if q takes f and p stored f');
  assert.notEqual(separated, examples[1]);
  assert.equal(verdicts(separated)['never heidi writes lough'], 'none');
});

test('i numeri del problema sulla revoca', () => {
  const generations = [1, 2, 3, 4].map(g => 3 ** g);
  assert.deepEqual(generations, [3, 9, 27, 81]);
  assert.equal(
    generations.reduce((a, b) => a + b, 0),
    120,
  );
  assert.equal(1 + 3 + 9 + 27, 40);
  // Un albero in cui ogni cessione crea una voce che punta a quella di chi cede: cancellare una voce toglie il ramo.
  const parent = [null];
  for (let g = 1, from = 0, to = 1; g <= 4; g++) {
    for (let p = from; p < to; p++) for (let k = 0; k < 3; k++) parent.push(p);
    [from, to] = [to, parent.length];
  }
  assert.equal(parent.length, 121);
  const cut = 1;
  const reaches = v => (v === null ? true : v === cut ? false : reaches(parent[v]));
  const lost = parent.filter((_, v) => !reaches(v)).length;
  assert.equal(lost, 40);
});
