// Non-interference: the examination of the pairs of states against the definition, tried on every short run; the document of
// the lesson; the counter of the problem; the third proposition.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WAITING,
  YIELDING,
  follow,
  interference,
  purge,
  seen,
} from '../../site/assets/models/interference.mjs';
import { MOMENTS } from '../../site/assets/figures/models/twins.mjs';
import { reached, secure } from '../../site/assets/models/levels.mjs';
import { random } from '../support/random.mjs';

const same = (machine, run) => {
  const [all, some] = [run, purge(machine, run, 'anna')].map(one => seen(machine, one, 'bruno'));
  return all.length === some.length && all.every((answer, i) => answer === some[i]);
};
/** The shortest run that breaks the definition, among those of at most so many commands. */
function broken(machine, longest) {
  let runs = [[]];
  for (let length = 1; length <= longest; length++) {
    runs = runs.flatMap(run => Object.keys(machine.commands).map(name => [...run, name]));
    const found = runs.find(run => !same(machine, run));
    if (found) return found;
  }
  return null;
}
test('proposizioni 1 e 2: l’esame delle coppie coincide con la definizione, su macchine casuali', () => {
  const next = random(5);
  const count = { yes: 0, no: 0, late: 0 };
  for (let i = 0; i < 400; i++) {
    const size = 2 + Math.floor(next() * 3);
    const table = () => Array.from({ length: size }, () => Math.floor(next() * size));
    // Few answers of one kind: with many, nearly every machine would betray Anna at once.
    const bits = () => Array.from({ length: size }, () => Number(next() < 0.2));
    const command = by => {
      const [to, says] = [table(), bits()];
      return { by, next: state => to[state], ...(by === 'bruno' && { answer: state => says[state] }) };
    };
    const machine = {
      start: 0,
      commands: { a: command('anna'), b: command('bruno'), c: command('bruno') },
    };
    const { states, pairs, run } = interference(machine, 'anna', 'bruno');
    assert.ok(pairs <= states ** 2);
    // Two states that can be told apart are told apart by fewer commands than there are states.
    const found = broken(machine, 2 * size);
    assert.equal(run?.length, found?.length);
    if (run) assert.ok(!same(machine, run));
    count[run ? 'no' : 'yes']++;
    count.late += run?.length > 3;
  }
  assert.ok(count.yes > 40 && count.no > 40 && count.late > 10, JSON.stringify(count));
});
test('il documento conteso: un solo caso basta, e se il lettore cede il passo non ve ne sono', () => {
  assert.deepEqual(interference(WAITING, 'anna', 'bruno'), { states: 2, pairs: 4, run: ['open', 'write'] });
  assert.equal(interference(YIELDING, 'anna', 'bruno').run, null);
  // Bruno is noticed by Anna only in the second machine, if she is told that she has to read again.
  const commands = {
    ...YIELDING.commands,
    close: { by: 'anna', next: () => 'free', answer: state => state === 'open' },
  };
  assert.ok(interference({ ...YIELDING, commands }, 'bruno', 'anna').run);
});
test('gli accessi del documento conteso sono tutti sicuri, e nessuna informazione scende', () => {
  const [high, low] = [1, 0].map(rank => ({ rank, set: '' }));
  const [read, write] = [
    ['anna', 'document', 'r'],
    ['bruno', 'document', 'w'],
  ];
  const levels = { anna: high, bruno: low };
  const state = access => ({
    access,
    matrix: [read, write],
    clearance: levels,
    current: levels,
    level: { document: low, plan: high },
  });
  const run = [state([read]), state([]), state([write]), state([read])];
  assert.ok(run.every(secure));
  assert.ok(!reached(run).get('bruno').has('plan'));
});
test('proposizione 3: ogni esecuzione è anche quella di un sistema che soddisfa la definizione', () => {
  const next = random(9);
  const names = Object.keys(WAITING.commands);
  for (let i = 0; i < 300; i++) {
    const run = Array.from({ length: 1 + Math.floor(next() * 9) }, () => names[Math.floor(next() * 3)]);
    const answers = seen(WAITING, run, 'bruno');
    // It counts the commands of Bruno, and repeats the answers in their order.
    const machine = {
      start: 0,
      commands: {
        open: { by: 'anna' },
        close: { by: 'anna' },
        write: {
          by: 'bruno',
          next: state => Math.min(state + 1, answers.length),
          answer: state => answers[state] ?? 'done',
        },
      },
    };
    assert.equal(interference(machine, 'anna', 'bruno').run, null);
    const both = [WAITING, machine].map(one => follow(one, run).map(({ name, answer }) => [name, answer]));
    assert.deepEqual(...both);
  }
});
test('il problema del contatore: conta soltanto il resto, e la soglia si rivela al passo seguente', () => {
  const counter = (size, more, says) => ({
    start: 0,
    commands: {
      add: { by: 'anna', next: state => (state + more) % size },
      advance: { by: 'bruno', next: state => (state + 1) % size },
      read: { by: 'bruno', answer: says },
    },
  });
  for (let size = 2; size <= 12; size++)
    for (let m = 1; m <= size; m++)
      for (let k = 0; size % m === 0 && k < size; k++) {
        const { run } = interference(
          counter(size, k, state => state % m),
          'anna',
          'bruno',
        );
        assert.equal(run === null, k % m === 0, `${size} ${k} ${m}`);
      }
  // The threshold: nothing is seen at once, and three commands are enough.
  const threshold = counter(6, 2, state => state >= 3);
  assert.equal(interference(threshold, 'anna', 'bruno').run.length, 3);
  assert.ok(same(threshold, ['add', 'read']));
  assert.ok(!same(threshold, ['add', 'advance', 'read']));
});
test('la figura: le risposte delle due esecuzioni differiscono soltanto alla prima scrittura', () => {
  const answers = MOMENTS.filter(({ command }) => command === 'write').map(({ sides }) =>
    sides.map(({ answer }) => answer),
  );
  assert.deepEqual(answers, [
    ['busy', 'done'],
    ['done', 'done'],
    ['done', 'done'],
  ]);
});
