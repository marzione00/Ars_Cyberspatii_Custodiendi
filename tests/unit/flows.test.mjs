// The programs with secret and public variables: the propositions of the lesson on random programs, a second interpreter, the
// checks that watch a single run, the errors.
import test from 'node:test';
import assert from 'node:assert/strict';
import { assignments, steady } from '../../site/assets/flows/certify.mjs';
import { SIZE, compile, condition, shown } from '../../site/assets/flows/compile.mjs';
import { drawRun } from '../../site/assets/flows/drawing.mjs';
import { compared, follow, memoryAt, requested, told } from '../../site/assets/flows/run.mjs';
import { outcomes, search } from '../../site/assets/flows/search.mjs';
import { random } from '../support/random.mjs';

const ALL = 'certified; same results; same halting;';
const outcome = text => {
  const { claims, complete } = search(compile(text + ALL));
  assert.ok(complete);
  return claims.map(({ verdict, length }) => (verdict === 'none' ? 0 : length));
};

/** The meaning of the language written a second time, straight from the text of the lesson; null when it does not halt. */
function meaning({ body }, start) {
  const memory = { ...start };
  const compare = { '=': '===', '!=': '!==' };
  const value = one => {
    if (one.kind === 'number') return one.value;
    if (one.kind === 'name') return memory[one.name];
    const [a, b] = [value(one.left), value(one.right)];
    return ({ '+': a + b, '-': a - b + SIZE, '*': a * b }[one.sign] + SIZE) % SIZE;
  };
  const holds = test =>
    test.every(({ no, sign, left, right }) => {
      const [a, b] = [value(left), value(right)];
      const found = { '===': a === b, '!==': a !== b, '<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b };
      return found[compare[sign] ?? sign] !== no;
    });
  let fuel = 5000;
  const run = list =>
    list.every(one => {
      if (one.kind === 'set') memory[one.name] = value(one.value);
      else if (one.kind === 'if') return run(holds(one.test) ? one.then : one.other);
      else while (holds(one.test)) if (!fuel-- || !run(one.body)) return false;
      return true;
    });
  return run(body) ? memory : null;
}
/** A random program with two secret variables and two public ones. */
function invent(next) {
  const pick = list => list[Math.floor(next() * list.length)];
  const names = ['a', 'b', 'p', 'q'];
  const value = depth =>
    depth && next() < 0.4
      ? `(${value(depth - 1)} ${pick(['+', '-', '*'])} ${value(depth - 1)})`
      : next() < 0.3
        ? String(Math.floor(next() * SIZE))
        : pick(names);
  const test = () =>
    `${next() < 0.2 ? 'not ' : ''}${value(1)} ${pick(['=', '!=', '<', '>', '<=', '>='])} ${value(1)}`;
  const block = depth =>
    `{ ${Array.from({ length: 1 + Math.floor(next() * 2) }, () => line(depth)).join(' ')} }`;
  const line = depth => {
    const chance = next();
    if (!depth || chance < 0.55) return `${pick(names)} := ${value(2)};`;
    if (chance < 0.85) return `if ${test()} then ${block(depth - 1)} else ${block(depth - 1)}`;
    return `while ${test()} do ${block(depth - 1)}`;
  };
  return `secret a, b; public p, q; ${Array.from({ length: 2 + Math.floor(next() * 3) }, () => line(2)).join(' ')}`;
}

test('programmi casuali: proposizione 1, regola del problema, secondo interprete, controllo che ignora', () => {
  const next = random(17);
  const count = { accepted: 0, refused: 0, harmless: 0, endless: 0, steady: 0 };
  for (let i = 0; i < 700; i++) {
    const text = invent(next);
    const program = compile(text + ALL);
    const [refused, results, halting] = search(program).claims.map(({ verdict }) => verdict !== 'none');
    if (refused) {
      count.refused++;
      count.harmless += !results;
    } else {
      count.accepted++;
      count.endless += halting;
      assert.ok(!results, text);
      if (steady(program)) {
        count.steady++;
        assert.ok(!halting, text);
      }
    }
    if (i % 7) continue;
    for (const { start, halted, end } of outcomes(program)) {
      if (next() > 0.02) continue;
      const other = meaning(program, start);
      assert.equal(other !== null, halted, text);
      if (halted) assert.deepEqual(other, end, text);
    }
    // The levels are fixed and a forbidden assignment is skipped: whoever reads p and q learns nothing about a and b.
    const allowed = new Set(
      assignments(program)
        .filter(one => one.allowed)
        .map(({ line, text }) => line + text),
    );
    const skip = list =>
      list
        .filter(one => one.kind !== 'set' || allowed.has(`${one.line}${one.name} := ${shown(one.value)}`))
        .map(one => ({
          ...one,
          ...(one.then && { then: skip(one.then), other: skip(one.other) }),
          ...(one.body && { body: skip(one.body) }),
        }));
    assert.notEqual(search({ ...program, body: skip(program.body) }).claims[1].verdict, 'attack', text);
  }
  for (const [name, found] of Object.entries(count))
    assert.ok(found > 5, `${name}: ${JSON.stringify(count)}`);
});
test('quanto passa: un confronto distingue due codici, una copia tutti', () => {
  assert.deepEqual(outcome('secret x; public g, y; if x = g then y := 1; else y := 0;'), [2, 2, 0]);
  assert.deepEqual(outcome('secret x; public y; y := x;'), [1, 8, 0]);
  assert.deepEqual(outcome('secret x; public n; n := 0; while n < x do n := n + 1;'), [1, 8, 0]);
  assert.deepEqual(outcome('secret x; public y; y := x; y := 0;'), [1, 0, 0]);
  assert.deepEqual(outcome('secret x; public g; while x != g do x := x;'), [0, 0, 2]);
  assert.deepEqual(outcome('secret x; public y; while x > 0 do x := x - 1;'), [0, 0, 0]);
  assert.ok(!steady(compile('secret x; public y; while x > 0 do x := x - 1;')));
});
test('i livelli che seguono i valori non vedono il segreto che passa per un assegnamento mancato', () => {
  const program = compile(
    'secret x; public y, z; y := 0; z := 0; if x = 0 then z := 1; if z = 0 then y := 1; same results;',
  );
  const watched = x => {
    const { runs } = follow(program, [{ x }]);
    const high = { x: true, y: false, z: false };
    for (const { kind, name, from, under } of runs[0].steps)
      if (kind === 'set') high[name] = [...from, ...under].some(one => high[one]);
    return [memoryAt(runs[0], Infinity)[1], high.y];
  };
  assert.deepEqual([0, 1, 7].map(watched), [
    [0, false],
    [1, false],
    [1, false],
  ]);
});
test('due esecuzioni affiancate: i passi, chi finisce prima, i risultati diversi', () => {
  const program = compile(
    'secret x; public n; n := 0; while n < x do n := n + 1; same results; same halting;',
  );
  const run = compared(program, search(program).claims[0]);
  assert.deepEqual(told(run), ['n']);
  assert.equal(run.steps.length, Math.max(...run.runs.map(({ steps }) => steps.length)));
  assert.equal(run.steps.at(-1).parts[0], null);
  const asked = requested(compile('secret x; public n; n := x * 2; run x = 3; run x = 7; certified;'));
  assert.deepEqual(
    asked.runs.map(one => memoryAt(one, 1)),
    [
      [3, 6],
      [7, 6],
    ],
  );
  assert.deepEqual(told(asked), []);
  assert.equal(requested(compile('secret x; x := 1;')).runs.length, 1);
  assert.equal(typeof drawRun, 'function');
});
test('valori e condizioni si riscrivono con le parentesi che servono', () => {
  const written = text => shown(compile(`public a, b; a := ${text};`).body[0].value);
  for (const text of ['a - (b - 1)', 'a - b - 1', '(a + b) * 2', 'a * (b * 3)', 'a + b * 2'])
    assert.equal(written(text), text);
  assert.equal(written('((a) + (b * 2))'), 'a + b * 2');
  const [{ test: found }] = compile('public a; if not a < 3 and a != 7 then a := 0;').body;
  assert.equal(condition(found), 'not a < 3 and a != 7');
});
test('gli errori indicano la riga e il rimedio', () => {
  const cases = [
    ['', 1, /non dichiara variabili/],
    ['secret x;\npublic x;', 2, /già dichiarato/],
    ['secret x;\ny := 1;', 2, /non è dichiarata/],
    ['secret x;\nx = 1;', 2, /Manca «:=»/],
    ['secret x;\nx := 8;', 2, /da 0 a 7/],
    ['secret x;\nif x then x := 1;', 2, /confronta due valori/],
    ['secret x;\nwhile x < 1 {\n x := 1;\n}', 2, /Manca «do»/],
    ['secret x;\nif x = 1 then {\n x := 1;', 2, /parentesi }/],
    ['secret x;\nx := 1\nx := 2;', 2, /Manca «;»/],
    ['secret x;\nsame time;', 2, /results oppure halting/],
    ['secret x;\ncertified;\ncertified;', 3, /due volte/],
    ['secret x;\ncertified;\nx := 1;', 3, /dopo l’ultima istruzione/],
    ['secret a, b, c, d, e, f;', 1, /al massimo 5 variabili/],
    ['secret if;', 1, /parola del linguaggio/],
    ['secret x;\nrun x = 1; run x = 2;\nrun x = 3;', 3, /due esecuzioni/],
    ['secret x;\nx := 1 / 2;', 2, /non fa parte del linguaggio/],
  ];
  for (const [text, line, message] of cases)
    assert.throws(
      () => compile(text),
      error => error.name === 'ProgramError' && error.line === line && message.test(error.message),
      text,
    );
});
test('nessun testo fa fallire il compilatore dei flussi, e i programmi più lunghi restano entro il tempo', () => {
  const next = random(5);
  const signs =
    'secret public if then else while do and not same run a b p 0 3 9 := = != < + * ; , { } ( )'.split(' ');
  const whole = [
    'a := b + 1;',
    'p := (a * 2) - p;',
    'if a = p then',
    'else b := 0;',
    'while not p < 3 do',
    '{ b := 1; }',
    'certified;',
    'same results;',
    'run a = 1;',
  ];
  const words = [...signs, ...whole, ...whole, ...whole, ...whole];
  let good = 0;
  for (let k = 0; k < 20000; k++) {
    const text =
      'secret a; public b, p; ' +
      Array.from(
        { length: 1 + Math.floor(next() * 14) },
        () => words[Math.floor(next() * words.length)],
      ).join(' ');
    try {
      search(compile(text));
      good++;
    } catch (error) {
      assert.equal(error.name, 'ProgramError', `${text}: ${error.stack}`);
    }
  }
  assert.ok(good > 50, `${good} programmi validi`);
  for (const text of [
    '('.repeat(15000),
    '{'.repeat(15000),
    'if a = 1 then '.repeat(1200),
    'a := ' + 'a + '.repeat(4000) + 'a;',
  ])
    try {
      search(compile('secret a; public b; ' + text));
    } catch (error) {
      assert.equal(error.name, 'ProgramError', error.stack);
    }
  const start = performance.now();
  const loops =
    'while a < 7 do { a := a + 1; while b < 7 do { b := b + 1; while c < 7 do { c := c + 1; while d < 7 do d := d + 1; d := 0; } c := 0; } b := 0; }';
  search(compile(`secret a, b, c, d, e; ${loops} ${ALL}`));
  assert.ok(performance.now() - start < 4000, `${performance.now() - start} ms`);
});
