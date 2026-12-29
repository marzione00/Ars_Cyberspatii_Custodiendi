// The lesson on processes, containers and virtual machines: Popek and Goldberg's condition, checked on a small machine
// against a monitor that runs the guest in user mode and emulates the instructions that trap; the same monitor fails
// when one sensitive instruction does not trap, like POPF on the x86. Then the example of the container daemon, its two
// solutions, and the numbers of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { random } from '../support/random.mjs';
import { permissions } from '../../site/assets/lab/languages/permissions.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';

const SIZE = 16; // the memory of the guest machine
const AT = 32; // where the monitor places it in real memory

/**
 * One step of the machine. The state has a mode, a region (base, limit), an accumulator, the interrupt bit and the
 * memory. Returns 'trap' when the instruction traps, 'halt' when it leaves the region, otherwise nothing.
 * popfTraps: whether popf is privileged; when it is not, in user mode it is ignored without a trap, as on the x86.
 */
function step(s, [op, x, y], popfTraps) {
  const privileged = ['setr', 'cli', 'rdi'].includes(op) || (op === 'popf' && popfTraps);
  if (privileged && s.mode === 'U') return 'trap';
  if (op === 'add') s.a = (s.a + x) % 256;
  else if (op === 'ld' || op === 'st') {
    if (x >= s.limit) return 'halt';
    if (op === 'ld') s.a = s.memory[s.base + x];
    else s.memory[s.base + x] = s.a;
  } else if (op === 'setr') [s.base, s.limit] = [x, y];
  else if (op === 'cli') s.i = 0;
  else if (op === 'rdi') s.a = s.i;
  else if (op === 'popf' && s.mode === 'S') s.i = x;
}

/** The guest program alone on the real machine, in supervisor mode. */
function bare(program, popfTraps) {
  const s = { mode: 'S', base: 0, limit: SIZE, a: 0, i: 1, memory: new Array(SIZE).fill(0) };
  for (const instruction of program)
    if (step(s, instruction, popfTraps) === 'halt') return { ...s, halted: true };
  return { a: s.a, memory: s.memory, halted: false };
}

/** The monitor: the guest runs in user mode in the composed region; every trap is emulated on the virtual state. */
function monitored(program, popfTraps) {
  const real = { mode: 'U', base: AT, limit: SIZE, a: 0, i: 1, memory: new Array(64).fill(0) };
  const virtual = { base: 0, limit: SIZE, i: 1 };
  for (const instruction of program) {
    const outcome = step(real, instruction, popfTraps);
    if (outcome === 'halt') return { a: real.a, memory: guest(real, virtual), halted: true };
    if (outcome !== 'trap') continue;
    const [op, x, y] = instruction;
    if (op === 'setr') [virtual.base, virtual.limit, real.base, real.limit] = [x, y, AT + x, y];
    else if (op === 'cli') virtual.i = 0;
    else if (op === 'rdi') real.a = virtual.i;
    else if (op === 'popf') virtual.i = x;
  }
  return { a: real.a, memory: guest(real), halted: false };
}
const guest = real => real.memory.slice(AT, AT + SIZE);

function program(next, length) {
  const ops = ['add', 'ld', 'st', 'setr', 'cli', 'rdi', 'popf'];
  return Array.from({ length }, () => {
    const op = ops[Math.floor(next() * ops.length)];
    if (op === 'setr') {
      const base = Math.floor(next() * SIZE);
      return [op, base, 1 + Math.floor(next() * (SIZE - base))];
    }
    return [op, Math.floor(next() * (op === 'add' ? 256 : op === 'popf' ? 2 : SIZE + 2))];
  });
}

test('se ogni istruzione sensibile è privilegiata, il monitor è equivalente alla macchina', () => {
  const next = random(1974);
  for (let trial = 0; trial < 3000; trial++) {
    const p = program(next, 1 + Math.floor(next() * 30));
    const expected = bare(p, true);
    const got = monitored(p, true);
    assert.deepEqual(
      { a: got.a, memory: got.memory, halted: got.halted },
      { a: expected.a, memory: expected.memory, halted: expected.halted },
      `prova ${trial}`,
    );
  }
});

test('con una istruzione sensibile che non provoca la trappola, come POPF, l’equivalenza cade', () => {
  const next = random(2000);
  let different = 0;
  for (let trial = 0; trial < 3000; trial++) {
    const p = program(next, 1 + Math.floor(next() * 30));
    const expected = bare(p, false);
    const got = monitored(p, false);
    if (got.a !== expected.a || got.memory.join() !== expected.memory.join()) different++;
  }
  assert.ok(different > 100, `${different} programmi distinguono il monitor dalla macchina`);
  // Il caso più breve: l’ospite sospende le interruzioni con popf e poi legge il bit.
  const p = [['popf', 0], ['rdi']];
  assert.equal(bare(p, false).a, 0);
  assert.equal(monitored(p, false).a, 1);
});

const lesson = readLesson(
  readFileSync(new URL('../../site/content/it/lessons/2/03-isolamento.md', import.meta.url), 'utf8'),
);
const example = lesson.blocks.find(b => b.kind === 'example').text;
const exercise = lesson.blocks.find(b => b.kind === 'exercise');
const verdicts = text => {
  const compiled = permissions.compile(text);
  const { claims, complete } = permissions.search(compiled);
  assert.ok(complete, 'la ricerca deve esaurire gli stati');
  return Object.fromEntries(claims.map(c => [c.claim.text, c.verdict]));
};

test('il demone dei contenitori, e le due soluzioni dell’esercizio', () => {
  assert.equal(verdicts(example)['never alice reads shadow'], 'attack');
  const right = { 'never alice reads shadow': 'none', 'possible alice mounted home': 'reached' };
  assert.deepEqual(verdicts(exercise.solution), right);
  // Gli spazi dei nomi degli utenti: nel contenitore si legge soltanto ciò che si legge sull’ospite.
  const namespaces = exercise.start.replace(
    'if u mounted f\n  then u reads f;',
    'if u mounted f and u reads f\n  then u reads f;',
  );
  assert.notEqual(namespaces, exercise.start);
  assert.deepEqual(verdicts(namespaces), right);
});

test('i numeri del problema sulle trappole', () => {
  const slowdown = (p, c) => 1 + p * (c - 1);
  assert.ok(Math.abs(slowdown(1e-4, 2000) - 1.2) < 0.001);
  assert.ok(Math.abs(slowdown(1e-3, 2000) - 3.0) < 0.002);
  assert.ok(slowdown(1e-4, 501) <= 1.05 + 1e-12);
  assert.ok(slowdown(1e-4, 502) > 1.05);
});
