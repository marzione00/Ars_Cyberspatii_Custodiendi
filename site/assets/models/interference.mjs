// The non-interference of Goguen and Meseguer. A machine receives commands from several people and answers them; one
// person does not interfere with another when the answers that the second receives stay the same after the commands of
// the first have been removed.
//
//   machine   { start, commands }; a state is a string or a number
//   command   { by, next(state), answer(state) }; without an answer, the command says nothing to whoever gives it
//
// A run is a list of names of commands.

const step = ({ commands }, state, name) => commands[name].next?.(state) ?? state;
const reply = ({ commands }, state, name) => commands[name].answer?.(state) ?? null;
const of = ({ commands }, person) => Object.keys(commands).filter(name => commands[name].by === person);

/** The run without the commands of a person. */
export const purge = ({ commands }, run, person) => run.filter(name => commands[name].by !== person);

/** What happens in a run: for each command its name, the state that follows it, the answer. */
export function follow(machine, run) {
  let state = machine.start;
  return run.map(name => {
    const answer = reply(machine, state, name);
    state = step(machine, state, name);
    return { name, state, answer };
  });
}
/** The answers that a person receives in a run. */
export const seen = (machine, run, person) =>
  follow(machine, run)
    .filter(({ name }) => machine.commands[name].by === person)
    .map(({ answer }) => answer);

/** What can be reached from some points; next(point) lists [name, point]. Each one keeps the shortest way to it. */
function explore(starts, next, key = String) {
  const ways = new Map(starts.map(([point, way]) => [key(point), { point, way }]));
  for (const { point, way } of ways.values())
    for (const [name, other] of next(point))
      if (!ways.has(key(other))) ways.set(key(other), { point: other, way: [...way, name] });
  return [...ways.values()];
}
/**
 * Whether what a person does can be noticed by another. From each reachable state, the one that follows a command of the
 * first person must not be told apart by the second, however long it goes on. The answer has the pairs of states that have
 * been examined and, when there is interference, a run whose answers change without the commands of the first person.
 */
export function interference(machine, person, observer) {
  const all = Object.keys(machine.commands);
  const states = explore([[machine.start, []]], state => all.map(name => [name, step(machine, state, name)]));
  const starts = states.flatMap(({ point, way }) =>
    of(machine, person).map(name => [
      [point, step(machine, point, name)],
      [...way, name],
    ]),
  );
  const theirs = of(machine, observer);
  const pairs = explore(
    starts,
    pair => theirs.map(name => [name, pair.map(state => step(machine, state, name))]),
    JSON.stringify,
  );
  let run = null;
  for (const { point, way } of pairs) {
    const told = theirs.find(name => reply(machine, point[0], name) !== reply(machine, point[1], name));
    if (told && !(run?.length <= way.length + 1)) run = [...way, told];
  }
  return { states: states.length, pairs: pairs.length, run };
}

// A document that Anna reads and Bruno changes. In the first machine Bruno waits for Anna to finish; in the second he
// comes first, and she has to read again.
const FREE = 'free';
const OPEN = 'open';
const document = write => ({
  start: FREE,
  commands: {
    open: { by: 'anna', next: () => OPEN },
    close: { by: 'anna', next: () => FREE },
    write,
  },
});
export const WAITING = document({
  by: 'bruno',
  answer: state => (state === OPEN ? 'busy' : 'done'),
});
export const YIELDING = document({ by: 'bruno', next: () => FREE, answer: () => 'done' });
