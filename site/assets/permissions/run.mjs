// A succession of commands, one at a time: the one that a program asks for, the one that breaks a property, the one that the
// reader chooses.
//
//   { kind, lanes, steps, moments, claim }
//
//   kind      script, attack (it ends where a «never» is false), reached (where a «possible» is true)
//   lanes     the subjects, in the order of the drawing
//   steps     { command, names, by, line, granted, missing, given, taken }: by, the subject who runs it; granted, whether
//             its conditions held; missing, those
//             that did not; given and taken, the facts that it has changed
//   moments   the states, before any command and after each of them
import { it } from '../common/i18n.mjs';
import { after, holds } from './search.mjs';

/** How many commands, in words. */
export const many = count => (count === 1 ? it`un comando` : it`${count} comandi`);
export const called = ({ command, names }) => `${command}(${names.join(', ')})`;
export const written = ({ subject, right, object }) => `${subject} ${right} ${object}`;
/** What a command has changed: «+ anna reads report», «− anna owns report». */
export const changes = ({ given, taken }) => [
  ...given.map(fact => '+ ' + written(fact)),
  ...taken.map(fact => '− ' + written(fact)),
];

/** The facts of a state, in the order in which the program names them. */
export const factsOf = ({ facts }, state) => facts.filter((_, i) => state & (1n << BigInt(i)));
const listed = (program, state) => factsOf(program, state).map(written);

/** The conditions of a command that do not hold in a state. */
function missing({ commands, facts }, state, command, names) {
  const { variables, when } = commands[command];
  const name = one => names[variables.indexOf(one)] ?? one;
  const held = (subject, right, object) =>
    facts.some(
      (one, i) =>
        one.subject === subject && one.right === right && one.object === object && state & (1n << BigInt(i)),
    );
  return when
    .filter(({ kind, no, left, right, held: what, object }) =>
      kind === 'same' ? (name(left) === name(right)) === no : held(name(left), what, name(object)) === no,
    )
    .map(({ kind, no, left, right, held: what, object }) =>
      kind === 'same'
        ? `${name(left)} is ${no ? 'not ' : ''}${name(right)}`
        : (no ? 'not ' : '') + written({ subject: name(left), right: what, object: name(object) }),
    );
}
function step(program, state, { command, names }) {
  const { line, effects } = program.commands[command];
  // Whoever is named first; a command that names no subject belongs to the one whose rights it changes first.
  const by = names.find(name => program.subjects.includes(name)) ?? effects[0].left;
  const one = program.cases.find(
    other => other.command === command && other.names.every((name, i) => name === names[i]),
  );
  const granted = Boolean(one && holds(state, one));
  const next = granted ? after(state, one) : state;
  return {
    next,
    done: {
      command,
      names,
      by,
      line,
      granted,
      missing: granted ? [] : missing(program, state, command, names),
      given: factsOf(program, next & ~state),
      taken: factsOf(program, state & ~next),
    },
  };
}
function build(program, kind, orders, claim = null) {
  const steps = [];
  const moments = [program.start];
  for (const order of orders) {
    const { next, done } = step(program, moments.at(-1), order);
    steps.push(done);
    moments.push(next);
  }
  return { kind, lanes: program.subjects, steps, moments, claim };
}
/** What the program asks to run. */
export const scripted = program => build(program, 'script', program.script);
/** The shortest way to what the search has found for a property. */
export const followed = (program, { claim, verdict, events }) => build(program, verdict, events, claim);
/** A run that stops at a moment and goes on with another command. */
export const extended = (program, run, at, order) =>
  build(program, 'script', [...run.steps.slice(0, at), order]);

/** The commands that can be run in a state and change something, each with what it changes. */
export function open(program, state) {
  return program.cases
    .filter(one => holds(state, one) && after(state, one) !== state)
    .map(({ command, names }) => step(program, state, { command, names }).done);
}
/** The facts that make a property false, or true when it asks for something possible. */
export function reasons(program, claim, state) {
  const one = claim.cases.find(found => holds(state, found));
  return one ? listed(program, one.need) : [];
}
