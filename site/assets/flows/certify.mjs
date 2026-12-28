// The rules of the compiler: an assignment is accepted when its variable is at least as high as what it receives, and as the
// conditions on which it depends. Nothing is run.
import { condition, reads, shown } from './compile.mjs';

/**
 * Every assignment in the order of the text: { line, text, name, from, under, tests, allowed }. from: the variables that it
 * reads; under: those of the conditions around it; tests: the conditions themselves.
 */
export function assignments({ body, levels }) {
  const out = [];
  const visit = (list, around) => {
    for (const one of list) {
      if (one.kind === 'set') {
        const from = reads(one.value);
        const under = [...new Set(around.flatMap(reads))];
        const high = [...from, ...under].some(name => levels[name] === 'secret');
        out.push({
          line: one.line,
          text: `${one.name} := ${shown(one.value)}`,
          name: one.name,
          from,
          under,
          tests: around.map(condition),
          allowed: !high || levels[one.name] === 'secret',
        });
        continue;
      }
      const inside = [...around, one.test];
      for (const part of one.kind === 'if' ? [one.then, one.other] : [one.body]) visit(part, inside);
    }
  };
  visit(body, []);
  return out;
}
/** The rule that also protects the way a program ends: no loop depends on a secret, in its test or around it. */
export function steady({ body, levels }) {
  const clear = test => reads(test).every(name => levels[name] === 'public');
  const visit = (list, low) =>
    list.every(one => {
      if (one.kind === 'set') return true;
      const here = low && clear(one.test);
      if (one.kind === 'while') return here && visit(one.body, here);
      return visit(one.then, here) && visit(one.other, here);
    });
  return visit(body, true);
}
