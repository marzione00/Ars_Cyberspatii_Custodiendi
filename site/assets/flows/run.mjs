// The runs of a program, one step at a time: an assignment or a test. The numbers are finite, and a loop that finds the memory
// as it already was will never end: whether a program halts is therefore known exactly.
import { SIZE, condition, reads, shown } from './compile.mjs';

const OPERATE = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b };
const COMPARE = {
  '=': (a, b) => a === b,
  '!=': (a, b) => a !== b,
  '<': (a, b) => a < b,
  '>': (a, b) => a > b,
  '<=': (a, b) => a <= b,
  '>=': (a, b) => a >= b,
};

/** The program as a list of instructions, for a machine that goes from one to the next. */
export function machine({ names, body }) {
  const code = [];
  const value = one => {
    if (one.kind === 'number') return () => one.value;
    if (one.kind === 'name') {
      const at = names.indexOf(one.name);
      return memory => memory[at];
    }
    const [left, right, operate] = [value(one.left), value(one.right), OPERATE[one.sign]];
    return memory => ((operate(left(memory), right(memory)) % SIZE) + SIZE) % SIZE;
  };
  const test = list => {
    const all = list.map(({ no, sign, left, right }) => {
      const [a, b, compare] = [value(left), value(right), COMPARE[sign]];
      return memory => compare(a(memory), b(memory)) !== no;
    });
    return memory => all.every(one => one(memory));
  };
  const visit = (list, under) => {
    for (const one of list) {
      if (one.kind === 'set') {
        const { name, line } = one;
        const from = reads(one.value);
        const text = `${name} := ${shown(one.value)}`;
        code.push({
          kind: 'set',
          at: names.indexOf(name),
          value: value(one.value),
          step: { kind: 'set', name, from, under, text, line },
        });
        continue;
      }
      const [here, from] = [code.length, reads(one.test)];
      const inside = [...new Set([...under, ...from])];
      const jump = {
        kind: 'test',
        loop: one.kind === 'while',
        test: test(one.test),
        step: { kind: 'test', from, under, text: condition(one.test), line: one.line },
      };
      code.push(jump);
      visit(one.kind === 'if' ? one.then : one.body, inside);
      if (one.kind === 'while') code.push({ kind: 'go', to: here });
      else if (one.other.length) {
        const skip = { kind: 'go' };
        code.push(skip);
        jump.no = code.length;
        visit(one.other, inside);
        skip.to = code.length;
        continue;
      }
      jump.no = code.length;
    }
  };
  visit(body, []);
  return code;
}
/** Runs the machine on a memory, which it changes. note(step, result): what has just been done. most: steps at most. */
export function execute(code, memory, { note = null, most = Infinity } = {}) {
  const seen = new Set();
  let at = 0;
  let steps = 0;
  while (at < code.length) {
    const one = code[at];
    if (one.kind === 'go') {
      at = one.to;
      continue;
    }
    if (one.loop) {
      const place = memory.reduce((sum, value) => sum * SIZE + value, at);
      if (seen.has(place)) return { halted: false, steps };
      seen.add(place);
    }
    if (steps++ >= most) return { halted: null, steps };
    if (one.kind === 'set') {
      memory[one.at] = one.value(memory);
      note?.(one.step, memory[one.at]);
      at++;
    } else {
      const holds = one.test(memory);
      note?.(one.step, holds);
      at = holds ? at + 1 : one.no;
    }
  }
  return { halted: true, steps };
}

const LONGEST = 80; // steps of a run that are shown
/** A run to be followed: { start, steps, moments, halted, cut }; a moment is the memory after so many steps. */
function trace(program, values) {
  const start = program.names.map(name => values[name] ?? 0);
  const memory = [...start];
  const steps = [];
  const moments = [start];
  const { halted } = execute(machine(program), memory, {
    most: LONGEST,
    note(step, result) {
      steps.push({ ...step, result });
      moments.push([...memory]);
    },
  });
  return { start, steps, moments, halted, cut: halted === null };
}
/**
 * One run, or two side by side: { program, kind, runs, steps, claim }. The step number k holds what each of them does then: { line,
 * parts }, a part for each run, null when it has ended.
 */
export function follow(program, starts, { kind = 'script', claim = null } = {}) {
  const runs = starts.map(values => trace(program, values));
  const length = Math.max(...runs.map(({ steps }) => steps.length));
  const steps = Array.from({ length }, (_, i) => {
    const parts = runs.map(run => run.steps[i] ?? null);
    return { line: parts.find(Boolean).line, parts };
  });
  return { program, kind, runs, steps, claim };
}
/** The runs that a program asks for; without any, the one that begins with every variable at 0. */
export const requested = program => follow(program, program.starts.length ? program.starts : [{}]);
/** The two runs that the search has found for a property. */
export const compared = (program, { claim, starts }) => follow(program, starts, { kind: 'attack', claim });

/** The memory of a run at a moment: when it has ended, the last one. */
export const memoryAt = ({ moments }, at) => moments[Math.min(at, moments.length - 1)];
/** The public variables that end with different values in the two runs. */
export function told({ program: { names, levels }, runs }) {
  if (runs.length < 2 || !runs.every(({ halted }) => halted)) return [];
  const [one, other] = runs.map(({ moments }) => moments.at(-1));
  return names.filter((name, i) => levels[name] === 'public' && one[i] !== other[i]);
}
