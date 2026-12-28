// The language of the permissions: what the compiler accepts, what the search finds, compared with the access matrix of
// models/access.mjs, which was written apart.
import test from 'node:test';
import assert from 'node:assert/strict';
import { matrix, rightsOf, run } from '../../site/assets/models/access.mjs';
import { compile } from '../../site/assets/permissions/compile.mjs';
import { drawRun } from '../../site/assets/permissions/drawing.mjs';
import {
  called,
  changes,
  extended,
  factsOf,
  followed,
  many,
  open,
  reasons,
  scripted,
  written,
} from '../../site/assets/permissions/run.mjs';
import { after, holds, search } from '../../site/assets/permissions/search.mjs';
import { random } from '../support/random.mjs';

const INVOICE = (
  enter,
  approve,
  more = '',
) => `subject anna, bruno; object invoice; right clerk, entered, approved;
  anna, bruno clerk invoice;
  command enter(p, f) if p clerk f ${enter} then p entered f;
  command approve(p, q, f) if p clerk f and q entered f ${approve} then p approved f; ${more}
  never p entered f and p approved f; possible p approved f;`;
const outcome = text => {
  const program = compile(text);
  return search(program).claims.map(({ verdict, events }) => verdict + (events ? events.length : ''));
};

test('la divisione dei compiti: servono due condizioni, oppure togliere un diritto', () => {
  assert.deepEqual(outcome(INVOICE('', '')), ['attack2', 'reached2']);
  assert.deepEqual(outcome(INVOICE('', 'and p is not q')), ['attack3', 'reached2']);
  assert.deepEqual(outcome(INVOICE('', 'and not p entered f')), ['attack3', 'reached2']);
  const good = INVOICE('and not p approved f', 'and not p entered f');
  assert.deepEqual(outcome(good), ['none', 'reached2']);
  assert.deepEqual(outcome(INVOICE('and not p approved f', 'and not p clerk f')), ['none', 'missing']);
  const taking = INVOICE('', '')
    .replace('p entered f;', 'p entered f and not p clerk f;')
    .replace('p approved f;', 'p approved f and not p clerk f;');
  assert.deepEqual(outcome(taking), ['none', 'reached2']);
  // Both have entered it: nobody can approve any longer, as the lesson says.
  const program = compile(good + ' run enter(anna, invoice); run enter(bruno, invoice);');
  assert.deepEqual(open(program, scripted(program).moments.at(-1)), []);
});
test('tre relazioni a coppie permettono una terna che nessuno ha autorizzato', () => {
  const triples = [
    ['a', 't', 'd'],
    ['a', 'u', 'e'],
    ['b', 't', 'e'],
  ];
  const pair = (i, j) => new Set(triples.map(one => one[i] + one[j]));
  const [first, second, third] = [pair(0, 1), pair(1, 2), pair(0, 2)];
  const joined = [];
  for (const p of 'ab')
    for (const t of 'tu')
      for (const d of 'de')
        if (first.has(p + t) && second.has(t + d) && third.has(p + d)) joined.push([p, t, d]);
  assert.deepEqual(joined, [triples[0], ['a', 't', 'e'], triples[1], triples[2]]);
});
test('un’esecuzione: comandi accolti e respinti, scelti dal lettore, ragioni di una violazione', () => {
  const program = compile(`subject anna, bruno, carla; object report; right owns, reads;
    anna owns report;
    command grant(p, q, f) if p owns f then q reads f;
    command give(p, q, f) if p owns f and p is not q then q owns f and not p owns f;
    run grant(bruno, carla, report); run give(anna, bruno, report);
    never bruno reads f and carla reads f;`);
  const first = scripted(program);
  assert.deepEqual(
    first.steps.map(({ granted, missing }) => [granted, missing]),
    [
      [false, ['bruno owns report']],
      [true, []],
    ],
  );
  assert.deepEqual(changes(first.steps[1]), ['+ bruno owns report', '− anna owns report']);
  const longer = extended(program, first, 2, { command: 'grant', names: ['bruno', 'carla', 'report'] });
  assert.equal(called(longer.steps.at(-1)), 'grant(bruno, carla, report)');
  assert.deepEqual(factsOf(program, longer.moments.at(-1)).map(written).sort(), [
    'bruno owns report',
    'carla reads report',
  ]);
  assert.equal(extended(program, longer, 0, longer.steps[2]).steps.length, 1);
  const bad = followed(program, search(program).claims[0]);
  assert.equal(bad.steps.length, 2);
  assert.deepEqual(reasons(program, bad.claim, bad.moments.at(-1)).sort(), [
    'bruno reads report',
    'carla reads report',
  ]);
  assert.deepEqual([many(1), many(2)], ['un comando', '2 comandi']);
  assert.deepEqual(
    first.steps.map(({ by }) => by),
    ['bruno', 'anna'],
  );
  const silent = compile(`subject anna, bruno; object report; right wrote;
    command write(f) then bruno wrote f; run write(report);`);
  assert.equal(scripted(silent).steps[0].by, 'bruno');
  assert.equal(typeof drawRun, 'function');
});
test('la ricerca raggiunge gli stessi stati della matrice degli accessi scritta a parte', () => {
  const next = random(12);
  const pick = list => list[Math.floor(next() * list.length)];
  const [subjects, objects, rights] = [['anna', 'bruno'], ['report'], ['owns', 'reads', 'writes']];
  const things = [...subjects, ...objects];
  let [large, broken] = [0, 0];
  for (let i = 0; i < 300; i++) {
    const fact = () => [pick(['p', 'q']), pick(rights), pick(['f', 'p', 'q'])];
    const commands = Array.from({ length: 1 + Math.floor(next() * 3) }, (_, k) => ({
      name: 'do' + k,
      when: Array.from({ length: 1 + Math.floor(next() * 2) }, fact),
      then: Array.from({ length: 1 + Math.floor(next() * 2) }, () => [next() < 0.3, fact()]),
    }));
    const given = Array.from({ length: 1 + Math.floor(next() * 3) }, () => [
      pick(subjects),
      pick(rights),
      pick(things),
    ]);
    const say = one => one.join(' ');
    const program = compile(
      `subject ${subjects}; object ${objects}; right ${rights}; ${given.map(one => say(one) + ';').join(' ')}` +
        commands
          .map(
            ({ name, when, then }) =>
              `command ${name}(p, q, f) if ${when.map(say).join(' and ')} then ${then
                .map(([no, one]) => (no ? 'not ' : '') + say(one))
                .join(' and ')};`,
          )
          .join(' ') +
        ' never p owns f and q reads f;',
    );
    // The states, by the names of their facts, in the two ways.
    const mine = new Set();
    const wave = [program.start];
    const seen = new Set(wave);
    for (const state of wave) {
      mine.add(factsOf(program, state).map(written).sort().join());
      for (const one of program.cases) {
        const reached = holds(state, one) && after(state, one);
        if (reached !== false && !seen.has(reached)) wave.push(reached);
        if (reached !== false) seen.add(reached);
      }
    }
    const { states, claims } = search(program);
    assert.equal(states, seen.size);
    const text = state =>
      subjects
        .flatMap(s => state.objects.flatMap(o => rightsOf(state, s, o).map(right => say([s, right, o]))))
        .sort()
        .join();
    const start = matrix(
      subjects,
      objects,
      given.map(([s, right, o]) => [right, s, o]),
    );
    const theirs = new Map([[text(start), 0]]);
    const queue = [start];
    // A variable that holds no right anywhere in the command can also be an object.
    const names = ({ when, then }, one) =>
      [...when, ...then.map(([, fact]) => fact)].some(([left]) => left === one) ? subjects : things;
    for (const state of queue)
      for (const { name, when, then } of commands)
        for (const p of names({ when, then }, 'p'))
          for (const q of names({ when, then }, 'q'))
            for (const f of things) {
              const flip = ([s, right, o]) => [right, s, o];
              const done = run(
                state,
                {
                  name,
                  params: ['p', 'q', 'f'],
                  when: when.map(flip),
                  then: then.map(([no, one]) => [no ? 'delete' : 'enter', ...flip(one)]),
                },
                [p, q, f],
              );
              if (done && !theirs.has(text(done.state))) {
                theirs.set(text(done.state), theirs.get(text(state)) + 1);
                queue.push(done.state);
              }
            }
    large += theirs.size > 5;
    assert.deepEqual([...mine].sort(), [...theirs.keys()].sort());
    // The forbidden state that is shown is the nearest, and its commands lead there.
    const forbidden = state => things.some(o => state.includes(`owns ${o}`) && state.includes(`reads ${o}`));
    const near = [...theirs].filter(([state]) => forbidden(state)).map(([, distance]) => distance);
    const [found] = claims;
    assert.equal(found.verdict, near.length ? 'attack' : 'none');
    if (!near.length) continue;
    broken++;
    const { steps, moments } = followed(program, found);
    assert.equal(steps.length, Math.min(...near));
    assert.ok(steps.every(({ granted }) => granted));
    assert.ok(forbidden(factsOf(program, moments.at(-1)).map(written).join()));
  }
  assert.ok(large > 30, `${large} casi con più di cinque stati`);
  assert.ok(broken > 40, `${broken} casi con una violazione`);
});
test('gli errori indicano la riga e il rimedio', () => {
  const start = 'subject anna;\nobject report;\nright owns, reads;\n';
  for (const [text, line, message] of [
    ['', 1, /nessun|alcun soggetto/],
    [start + 'anna owns nothing;', 4, /nothing non è stato dichiarato/],
    [start + 'report owns anna;', 4, /report/],
    [start + 'command go(p, f) if p owns f;', 4, /Manca «then»/],
    [start + 'command go(p, f) if p owns g then p reads f;', 4, /variabile g/],
    [start + 'command go(anna) then anna reads report;', 4, /una sola lettera/],
    [start + 'command go(p) then p is p;', 4, /«is» serve soltanto/],
    [start + 'run go(anna);', 4, /non è stato dichiarato/],
    [start + 'command go(p) then p reads report;\nrun go(report);', 5, /serve un soggetto/],
    [start + 'object a;', 4, /variabile/],
    [start + 'never anna owns report', 4, /Manca «;»/],
  ])
    assert.throws(
      () => compile(text),
      error => error.name === 'ProgramError' && error.line === line && message.test(error.message),
      text,
    );
});
test('nessun testo fa fallire il compilatore dei permessi, e i programmi troppo grandi vengono fermati', () => {
  const next = random(77);
  const WORDS =
    'subject object right command if then and not is never possible run anna bruno report owns reads p q f ( ) , ; // " è 9 __proto__ constructor toString'.split(
      ' ',
    );
  const begin = 'subject anna, bruno; object report; right owns, reads; anna owns report;';
  const parts = [
    'command go(p, f) if p owns f then p reads f;',
    'never p reads f;',
    'run go(anna, report);',
    'possible',
    'p owns f',
    'and',
    'then',
    ';',
  ];
  let good = 0;
  for (let k = 0; k < 8000; k++) {
    const text =
      (k % 2 ? begin : '') +
      Array.from(
        { length: 1 + next() * 7 },
        () => (k % 4 === 1 ? parts : WORDS)[Math.floor(next() * (k % 4 === 1 ? parts : WORDS).length)],
      ).join(' ');
    try {
      search(compile(text), 100);
      good++;
    } catch (error) {
      assert.equal(error.name, 'ProgramError', `${text}\n${error.stack}`);
      assert.ok(error.line >= 1 && error.message, text);
    }
  }
  assert.ok(good > 100, `${good} programmi validi`);
  const names = Array.from({ length: 8 }, (_, i) => 'name' + i);
  const things = Array.from({ length: 8 }, (_, i) => 'thing' + i);
  const wide = `subject ${names}; object ${things}; right has;`;
  const start = performance.now();
  assert.throws(
    () =>
      compile(
        wide +
          'command go(p, q, f, g) if p has f and q has g then p has q; command on(p, q, f, g) then p has f and q has g;',
      ),
    /troppi/,
  );
  const large = search(
    compile(wide + 'command go(p, f) then p has f; never name0 has thing0 and name7 has thing7;'),
  );
  assert.deepEqual([large.complete, large.claims[0].verdict], [false, 'attack']);
  assert.ok(performance.now() - start < 6000, `${performance.now() - start} ms`);
});
