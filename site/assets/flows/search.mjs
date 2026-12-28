// What a program declares, checked: the rules of the compiler on its text, and the comparison of all its runs. Two runs are
// compared when they begin with the same public values.
import { SIZE } from './compile.mjs';
import { assignments } from './certify.mjs';
import { execute, machine } from './run.mjs';

const MOST = 6e6; // steps, over all the runs

/**
 * { claims, states, complete }: for each property { claim, verdict, length, events, starts }.
 *
 *   length   certified: the assignments that are refused; same results: how many results somebody who sees the public values can
 *            tell apart, at most, for the same public values at the start; same halting: 2
 *   events   whether there is something to follow, starts: the initial values of the two runs that show it
 *   states   the runs that have been examined
 */
export function search(program) {
  const found = compareAll(program);
  const claims = program.claims.map(claim => {
    if (claim.kind === 'certified') {
      const refused = assignments(program).filter(({ allowed }) => !allowed);
      return refused.length
        ? { claim, verdict: 'attack', length: refused.length, events: null }
        : { claim, verdict: 'none' };
    }
    const pair = found[claim.kind];
    if (pair) return { claim, verdict: 'attack', events: [true], ...pair };
    return { claim, verdict: found.complete ? 'none' : 'unknown' };
  });
  return { claims, states: found.runs, complete: found.complete };
}
/** Every initial memory in turn, with the public values that change last. */
function* starts({ names, levels }, level) {
  const own = names.filter(name => levels[name] === level);
  for (let i = 0; i < SIZE ** own.length; i++)
    yield Object.fromEntries(own.map((name, k) => [name, Math.floor(i / SIZE ** k) % SIZE]));
}
function compareAll(program) {
  const { names, levels } = program;
  const code = machine(program);
  const open = names.map((name, i) => [name, i]).filter(([name]) => levels[name] === 'public');
  const out = { results: null, halting: null, runs: 0, complete: true };
  const better = (old, length, one, other) => {
    const steps = one.steps + other.steps;
    return !old || length > old.length || (length === old.length && steps < old.steps)
      ? { length, steps, starts: [one.start, other.start] }
      : old;
  };
  const secrets = [...starts(program, 'secret')];
  let left = MOST;
  for (const known of starts(program, 'public')) {
    const results = new Map();
    let endless = null;
    for (const hidden of secrets) {
      const start = { ...known, ...hidden };
      const memory = names.map(name => start[name]);
      const { halted, steps } = execute(code, memory, { most: left });
      left -= steps;
      if (halted === null || left <= 0) return { ...out, complete: false };
      out.runs++;
      const run = { start, steps };
      if (!halted) {
        endless ??= run;
        continue;
      }
      const seen = open.map(([, i]) => memory[i]).join();
      if (!results.has(seen) || results.get(seen).steps > steps) results.set(seen, run);
    }
    const ended = [...results.values()].sort((a, b) => a.steps - b.steps);
    if (ended.length > 1) out.results = better(out.results, ended.length, ended[0], ended[1]);
    if (ended.length && endless) out.halting = better(out.halting, 2, ended[0], endless);
  }
  return out;
}
/** The final values of every run, by the initial ones: two programs that agree here compute the same thing. */
export function* outcomes(program) {
  const code = machine(program);
  for (const known of starts(program, 'public'))
    for (const hidden of starts(program, 'secret')) {
      const start = { ...known, ...hidden };
      const memory = program.names.map(name => start[name]);
      const { halted } = execute(code, memory, { most: 20000 });
      yield { start, halted, end: Object.fromEntries(program.names.map((name, i) => [name, memory[i]])) };
    }
}
