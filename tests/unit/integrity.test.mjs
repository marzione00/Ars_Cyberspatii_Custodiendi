// The policies of Biba: the duality with Bell and LaPadula, what each policy guarantees, the labels of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dominates, faults, join, meet, reached } from '../../site/assets/models/levels.mjs';
import { POLICIES, ask } from '../../site/assets/models/integrity.mjs';
import { MOMENTS } from '../../site/assets/figures/models/policies.mjs';
import { random } from '../support/random.mjs';

const ALL = [0, 1, 2].flatMap(rank => ['', 'b', 'p', 'bp'].map(set => ({ rank, set })));
const RIGHTS = ['r', 'a', 'w'];
/** The same lattice upside down: the lowest level becomes the highest. */
const flip = ({ rank, set }) => ({ rank: 2 - rank, set: [...'bp'].filter(c => !set.includes(c)).join('') });
const star = (subject, object, right) =>
  !faults({ matrix: [], clearance: { s: subject }, current: { s: subject }, level: { o: object } }, [
    's',
    'o',
    right,
  ]).includes('star');

test('proposizione 1: la politica stretta è la proprietà stella con l’ordine rovesciato', () => {
  for (const a of ALL)
    for (const b of ALL) {
      assert.equal(dominates(a, b), dominates(flip(b), flip(a)));
      assert.deepEqual(flip(join(a, b)), meet(flip(a), flip(b)));
      for (const right of RIGHTS)
        assert.equal(Boolean(POLICIES.strict(a, b, right)), star(flip(a), flip(b), right));
    }
});
test('che cosa garantisce ciascuna politica, su esecuzioni casuali', () => {
  const next = random(3);
  const pick = list => list[Math.floor(next() * list.length)];
  const [subjects, objects] = [
    ['s1', 's2', 's3'],
    ['o1', 'o2', 'o3', 'o4'],
  ];
  const levels = names => Object.fromEntries(names.map(name => [name, pick(ALL)]));
  const spoilt = policy => {
    let count = 0;
    for (let i = 0; i < 1000; i++) {
      let state = { access: [], current: levels(subjects), level: levels(objects) };
      const run = [state];
      for (let k = 0; k < 25; k++) {
        const access = [pick(subjects), pick(objects), pick(RIGHTS)];
        if (next() < 0.7) state = ask(policy, state, access);
        else state = { ...state, access: state.access.filter(() => next() < 0.5) };
        for (const [s, o, right] of state.access)
          assert.ok(right === 'r' || dominates(state.current[s], state.level[o]), 'danno diretto');
        run.push(state);
      }
      const held = reached(run);
      count += objects.some(o => [...held.get(o)].some(x => !dominates(state.level[x], state.level[o])));
    }
    return count;
  };
  assert.equal(spoilt(POLICIES.strict), 0);
  assert.equal(spoilt(POLICIES.water), 0);
  assert.ok(spoilt(POLICIES.ring) > 500);
});
test('proposizione 3: con livelli uguali per le due proprietà, si accede soltanto al proprio', () => {
  for (const a of ALL)
    for (const b of ALL)
      for (const right of RIGHTS)
        if (star(a, b, right) && POLICIES.strict(a, b, right)) assert.deepEqual(a, b);
});
test('il problema dell’azienda: gli accessi richiesti e nessun altro, e l’installazione esclusa', () => {
  const label = (rank, set, trust) => [
    { rank, set },
    { rank: trust, set: '' },
  ];
  const people = {
    utenti: label(0, 'u', 1),
    sviluppatori: label(0, 's', 1),
    revisori: label(1, 'su', 0),
  };
  const things = {
    uso: label(0, 'u', 2),
    dati: label(0, 'u', 1),
    sviluppo: label(0, 's', 1),
    registro: label(1, 'su', 1),
  };
  const may = (person, thing, right) =>
    star(person[0], thing[0], right) && Boolean(POLICIES.strict(person[1], thing[1], right));
  const found = Object.fromEntries(
    Object.entries(people).map(([name, person]) => [
      name,
      Object.entries(things).map(([, thing]) =>
        ['r', 'a'].filter(right => may(person, thing, right)).join(''),
      ),
    ]),
  );
  assert.deepEqual(found, {
    utenti: ['r', 'ra', '', 'a'],
    sviluppatori: ['', '', 'ra', 'a'],
    revisori: ['r', 'r', 'r', 'r'],
  });
  for (const rank of [0, 1])
    for (const set of ['', 's', 'u', 'su'])
      for (const trust of [0, 1, 2]) {
        const installer = label(rank, set, trust);
        assert.ok(!(may(installer, things.sviluppo, 'r') && may(installer, things.uso, 'a')));
      }
});
test('la figura: cinque richieste, tre accolte, e la taratura raggiunta soltanto nell’ultima', () => {
  assert.deepEqual(
    MOMENTS.map(({ granted, after, spoilt }) => [granted, after, spoilt]),
    [
      [false, 1, false],
      [true, 0, false],
      [false, 0, false],
      [true, 1, false],
      [true, 1, true],
    ],
  );
});
