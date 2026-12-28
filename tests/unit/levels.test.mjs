// The model of Bell and LaPadula: what the lesson proves, tried on runs drawn at random, and what its figures show.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  dominates,
  faults,
  join,
  reached,
  request,
  secure,
  systemZ,
} from '../../site/assets/models/levels.mjs';
import { DOCUMENT, LEVELS, MOMENTS, SUBJECT } from '../../site/assets/figures/models/lattice.mjs';
import { LOWERED, REFUSED, outcome } from '../../site/assets/figures/models/systemz.mjs';
import { random } from '../support/random.mjs';

const ALL = [0, 1, 2].flatMap(rank => ['', 'b', 'p', 'bp'].map(set => ({ rank, set })));
const SUBJECTS = ['s1', 's2', 's3'];
const OBJECTS = ['o1', 'o2', 'o3', 'o4'];
const next = random(7);
const pick = list => list[Math.floor(next() * list.length)];
const each = (names, value) => Object.fromEntries(names.map(name => [name, value(name)]));
const anyAccess = () => [pick(SUBJECTS), pick(OBJECTS), pick(['r', 'a', 'w'])];

function start() {
  const clearance = each(SUBJECTS, () => pick(ALL));
  return {
    access: [],
    matrix: SUBJECTS.flatMap(s => OBJECTS.flatMap(o => ['r', 'a', 'w'].map(right => [s, o, right]))).filter(
      () => next() < 0.8,
    ),
    clearance,
    current: each(SUBJECTS, s => pick(ALL.filter(level => dominates(clearance[s], level)))),
    level: each(OBJECTS, () => pick(ALL)),
  };
}
/** Whether, in a run, something has gone to a level that does not dominate the one it came from. */
const leaks = run =>
  [...reached(run)].some(([name, from]) =>
    [...from].some(o => !dominates(run[0].level[name] ?? run[0].clearance[name], run[0].level[o])),
  );
/** A run of secure states: accesses opened and closed, and current levels that change as the rule allows. */
function wander(onlyUp) {
  let state = start();
  const run = [state];
  for (let i = 0; i < 25; i++) {
    const chance = next();
    if (chance < 0.55) state = request(state, anyAccess());
    else if (chance < 0.75) state = { ...state, access: state.access.filter(() => next() < 0.5) };
    else {
      const s = pick(SUBJECTS);
      const free = ALL.filter(
        level => dominates(state.clearance[s], level) && (!onlyUp || dominates(level, state.current[s])),
      );
      const moved = { ...state, current: { ...state.current, [s]: pick(free) } };
      state = { ...moved, access: moved.access.filter(access => !faults(moved, access).length) };
    }
    assert.ok(secure(state));
    run.push(state);
  }
  return run;
}

test('i livelli formano un reticolo, e join dà il più basso fra quelli che dominano entrambi', () => {
  for (const a of ALL)
    for (const b of ALL) {
      const top = join(a, b);
      assert.ok(dominates(top, a) && dominates(top, b));
      for (const c of ALL) if (dominates(c, a) && dominates(c, b)) assert.ok(dominates(c, top));
      if (dominates(a, b) && dominates(b, a)) assert.deepEqual(a, b);
    }
});
test('proposizione 1: se il livello corrente non scende, l’informazione sale; se può scendere, no', () => {
  const count = onlyUp => Array.from({ length: 2000 }, () => leaks(wander(onlyUp))).filter(Boolean).length;
  assert.equal(count(true), 0);
  assert.ok(count(false) > 10);
});
test('proposizione 2: gli stati del sistema Z sono tutti sicuri, e ogni richiesta è accolta', () => {
  let leaked = 0;
  for (let i = 0; i < 1000; i++) {
    const run = [start()];
    for (let k = 0; k < 4; k++) {
      const access = anyAccess();
      const state = systemZ(run.at(-1), access);
      assert.ok(secure(state) && state.access.includes(access));
      run.push(state);
    }
    leaked += leaks(run);
  }
  assert.ok(leaked > 500);
});
test('proposizione 3: gli stessi quattro stati, in due ordini, uno lecito e uno no', () => {
  const [low, high] = [
    { rank: 0, set: '' },
    { rank: 1, set: '' },
  ];
  const at = (level, access) => ({
    access,
    matrix: [
      ['s', 'o', 'r'],
      ['s', 'p', 'a'],
    ],
    clearance: { s: high },
    current: { s: level },
    level: { o: high, p: low },
  });
  const states = [null, at(low, []), at(low, [['s', 'p', 'a']]), at(high, []), at(high, [['s', 'o', 'r']])];
  assert.ok(states.slice(1).every(secure));
  assert.equal(leaks([1, 2, 1, 3, 4].map(i => states[i])), false);
  assert.equal(leaks([3, 4, 3, 1, 2].map(i => states[i])), true);
  // The initial state in Bishop, 2003, p. 146: w means reading and writing, and a low subject cannot have it on a high object.
  const printed = { ...at(low, [['s', 'o', 'w']]), clearance: { s: low } };
  assert.ok(faults(printed, printed.access[0]).includes('simple'));
});
test('il problema del livello di piena: tredici cambiamenti con quattro gradi e dieci categorie', () => {
  const secret = { rank: 2, set: 'b' };
  const reserved = { rank: 1, set: 'p' };
  assert.deepEqual(join(join({ rank: 0, set: '' }, secret), reserved), { rank: 2, set: 'bp' });
  const steps = [
    ...[1, 2, 3].map(rank => ({ rank, set: '' })),
    ...[...'abcdefghij'].map(set => ({ rank: 0, set })),
  ];
  let level = { rank: 0, set: '' };
  let changes = 0;
  for (const step of steps) {
    const after = join(level, step);
    changes += !dominates(level, after);
    level = after;
  }
  assert.equal(changes, 13);
});
test('le figure: i livelli in evidenza, e il sistema Z', () => {
  const count = MOMENTS.map(({ holds }) => LEVELS.filter(holds).length);
  assert.deepEqual(count, [0, 4, 4, 2, 3]);
  assert.ok(dominates(SUBJECT, DOCUMENT));
  assert.deepEqual(outcome(REFUSED), { secure: true, bruno: [] });
  assert.deepEqual(outcome(LOWERED), { secure: true, bruno: ['piano'] });
});
