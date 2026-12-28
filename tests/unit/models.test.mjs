// The access matrix: its commands, the Turing machine that it imitates, and the case in which a leak can be foreseen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { allowed, matrix, rightsOf, run } from '../../site/assets/models/access.mjs';
import { BLANK, applicable, commandsOf, follow, matrixOf, step } from '../../site/assets/models/turing.mjs';
import { FINAL, START, TABLE } from '../../site/assets/figures/models/turing.mjs';
import { random } from '../support/random.mjs';

const text = state =>
  state.subjects.map(s => state.objects.map(o => rightsOf(state, s, o).sort().join('+')).join('|')).join('/');

test('un comando controlla presenze, cambia la matrice e dice che cosa trapela', () => {
  const start = matrix(['anna', 'bruno'], ['relazione'], [['possiede', 'anna', 'relazione']]);
  const grant = {
    name: 'concede',
    params: ['p', 'q', 'f'],
    when: [['possiede', 'p', 'f']],
    then: [['enter', 'legge', 'q', 'f']],
  };
  assert.equal(run(start, grant, ['bruno', 'anna', 'relazione']), null);
  const { state, leaks } = run(start, grant, ['anna', 'bruno', 'relazione']);
  assert.deepEqual(rightsOf(state, 'bruno', 'relazione'), ['legge']);
  assert.deepEqual(leaks, [{ right: 'legge', subject: 'bruno', object: 'relazione' }]);
  assert.deepEqual(rightsOf(start, 'bruno', 'relazione'), [], 'lo stato di partenza non cambia');
  assert.deepEqual(run(state, grant, ['anna', 'bruno', 'relazione']).leaks, []);
  const erase = { name: 'distrugge', params: ['f'], when: [], then: [['destroyObject', 'f']] };
  const gone = run(state, erase, ['relazione']).state;
  assert.deepEqual([gone.objects, gone.cells.size], [['anna', 'bruno'], 0]);
  assert.equal(allowed(gone, erase, ['relazione']), false);
});
test('la matrice imita la macchina di Turing, passo per passo, con un solo comando possibile', () => {
  const next = random(11);
  const pick = list => list[Math.floor(next() * list.length)];
  let halted = 0;
  for (let i = 0; i < 300; i++) {
    const table = {};
    for (const state of ['p', 'q'])
      for (const symbol of ['0', '1', BLANK])
        table[`${state} ${symbol}`] = [
          pick(['0', '1']),
          pick(['L', 'R', 'R']),
          pick(['p', 'q', 'p', 'q', 'f']),
        ];
    const commands = commandsOf(table);
    let machine = { tape: Array.from({ length: 3 }, () => pick(['0', '1'])), head: 1, state: 'p' };
    let state = matrixOf(machine);
    for (let moves = 0; moves < 25; moves++) {
      const after = step(table, machine);
      if (after && after.head < 0) break; // it would leave the tape on the left
      const possible = applicable(state, commands);
      assert.equal(possible.length, after ? 1 : 0);
      if (!after) break;
      const done = run(state, possible[0].command, possible[0].names);
      assert.equal(text(done.state), text(matrixOf(after)));
      assert.equal(
        done.leaks.some(({ right }) => right === 'f'),
        after.state === 'f',
      );
      halted += after.state === 'f';
      [machine, state] = [after, done.state];
    }
  }
  assert.ok(halted > 50);
});
test('la figura: tre comandi, un soggetto creato, il diritto finale trapelato', () => {
  const moments = follow(TABLE, START);
  assert.deepEqual(
    moments.map(({ machine }) => machine.tape.join('') + machine.head + machine.state),
    ['110p', '111p', '11b2p', '1111f'],
  );
  assert.ok(moments.at(-1).leaks.some(({ right }) => right === FINAL));
  // The command printed in Bishop, 2003, pp. 51-52, forgets the blank symbol of the new cell: the machine stops there.
  const printed = commandsOf(TABLE).map(command => ({
    ...command,
    then: command.then.filter(([operation, right]) => !(operation === 'enter' && right === BLANK)),
  }));
  let state = matrixOf(START);
  let moves = 0;
  for (let one; (one = applicable(state, printed)[0]); moves++)
    state = run(state, one.command, one.names).state;
  assert.equal(moves, 2);
  assert.ok(!state.subjects.some(name => rightsOf(state, name, name).includes(FINAL)));
});
test('un diritto può trapelare soltanto grazie a un comando che lo toglie', () => {
  const start = matrix(
    ['s'],
    ['o'],
    ['q', 'r'].map(right => [right, 's', 'o']),
  );
  const params = ['x', 'y'];
  const remove = { name: 'toglie', params, when: [], then: [['delete', 'r', 'x', 'y']] };
  const give = { name: 'dà', params, when: [['q', 'x', 'y']], then: [['enter', 'r', 'x', 'y']] };
  /** The length of the shortest leak of r, or zero. */
  const leak = commands => {
    const seen = new Set([text(start)]);
    let wave = [start];
    for (let length = 1; wave.length; length++) {
      const following = [];
      for (const state of wave)
        for (const command of commands)
          for (const s of state.objects)
            for (const o of state.objects) {
              const done = run(state, command, [s, o]);
              if (!done) continue;
              if (done.leaks.some(({ right }) => right === 'r')) return length;
              if (!seen.has(text(done.state))) following.push(done.state);
              seen.add(text(done.state));
            }
      wave = following;
    }
    return 0;
  };
  assert.equal(leak([remove, give]), 2);
  assert.equal(leak([give]), 0);
});
