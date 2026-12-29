// The lesson on the word cyberspace: the construction of the proof of Kleene's theorem, carried out in a small language
// of expressions interpreted here, the line of Python that prints itself, and the growth of the Internet in the lesson.
import test from 'node:test';
import assert from 'node:assert/strict';

/** A program is the JSON text of an expression in the input x; the operations are those the proposition assumes. */
function evaluate(expression, input) {
  const [operation, ...rest] = expression;
  const value = part => evaluate(part, input);
  if (operation === 'x') return input;
  if (operation === 'lit') return rest[0];
  if (operation === 'cat') return value(rest[0]) + value(rest[1]);
  if (operation === 'json') return JSON.stringify(value(rest[0]));
  if (operation === 'fst') return JSON.parse(value(rest[0]))[0];
  if (operation === 'snd') return JSON.parse(value(rest[0]))[1];
  if (operation === 'run') return run(value(rest[0]), value(rest[1]));
  throw Error(`operazione sconosciuta: ${operation}`);
}
const run = (program, input) => evaluate(JSON.parse(program), input);
const HOLE = '\u0000';

/** The text of a program built from a template with holes, split around the holes as a program would write it. */
function pieces(template) {
  return JSON.stringify(template).split(JSON.stringify(HOLE));
}

/** The construction of the proof for a program t with two inputs, passed as the JSON pair [p, x]. */
function fixedPoint(t) {
  const pair = [
    'cat',
    ['lit', '['],
    ['cat', ['json', ['lit', HOLE]], ['cat', ['lit', ','], ['cat', ['json', ['x']], ['lit', ']']]]],
  ];
  const T = pieces(['run', ['lit', t], pair]);
  const D = pieces(['run', ['run', ['lit', HOLE], ['lit', HOLE]], ['x']]);
  const writeD = u => [
    'cat',
    ['lit', D[0]],
    ['cat', ['json', u], ['cat', ['lit', D[1]], ['cat', ['json', u], ['lit', D[2]]]]],
  ];
  const writeT = p => ['cat', ['lit', T[0]], ['cat', ['json', p], ['lit', T[1]]]];
  const g = JSON.stringify(writeT(writeD(['x'])));
  const e = D[0] + JSON.stringify(g) + D[1] + JSON.stringify(g) + D[2];
  return { g, e, D: u => D[0] + JSON.stringify(u) + D[1] + JSON.stringify(u) + D[2] };
}

test('la costruzione della dimostrazione: e(x) = t(e, x)', () => {
  const programs = {
    'restituisce p': JSON.stringify(['fst', ['x']]),
    'accoda x a p': JSON.stringify(['cat', ['fst', ['x']], ['snd', ['x']]]),
    'scrive x tra due copie di p': JSON.stringify([
      'cat',
      ['fst', ['x']],
      ['cat', ['snd', ['x']], ['fst', ['x']]],
    ]),
  };
  for (const [name, t] of Object.entries(programs)) {
    const { e, g, D } = fixedPoint(t);
    assert.equal(D(g), e, 'e = D(g)');
    for (const x of ['', 'abc', '{"a":1}', 'programma'])
      assert.equal(run(e, x), run(t, JSON.stringify([e, x])), `${name}, ingresso ${JSON.stringify(x)}`);
  }
});

test('con t(p, x) = p il programma stampa sé stesso', () => {
  const { e } = fixedPoint(JSON.stringify(['fst', ['x']]));
  assert.equal(run(e, ''), e);
  assert.equal(run(e, 'qualunque'), e);
});

test('la riga di Python stampa sé stessa', () => {
  const line = "s='s=%r;print(s%%s)';print(s%s)";
  const s = 's=%r;print(s%%s)';
  const repr = `'${s}'`; // repr of a string without single quotes inside
  const printed = s.replace(/%r|%%/g, found => (found === '%r' ? repr : '%')); // one pass, as Python formats
  assert.equal(printed, line);
});

test('la crescita di Internet secondo Lottor', () => {
  const ratio = 56000 / 1024;
  assert.ok(ratio > 50 && ratio < 60, `${ratio}`);
});
