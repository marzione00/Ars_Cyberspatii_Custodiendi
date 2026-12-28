// A Turing machine as an access matrix, as in the proof that safety is undecidable. Each cell of the tape that the head has
// visited is a subject; its symbol is a right over itself, and so is the state of the machine, on the cell under the head.
// «own» joins a cell to the next one, «end» marks the last. Every transition becomes one command, or two when it moves to
// the right, because the last cell has nothing after it and the next has to be created.
import { allowed, matrix, run } from './access.mjs';

export const BLANK = 'b';
const cell = i => 's' + (i + 1);

/** table: { 'state symbol': [symbol, 'L' or 'R', state] }. The machine must not leave the tape on the left. */
export function commandsOf(table) {
  return Object.entries(table).flatMap(([from, [write, move, next]]) => {
    const [state, symbol] = from.split(' ');
    const here = [
      [state, 's', 's'],
      [symbol, 's', 's'],
    ];
    const change = [
      ['delete', state, 's', 's'],
      ['delete', symbol, 's', 's'],
      ['enter', write, 's', 's'],
      ['enter', next, 't', 't'],
    ];
    const command = (name, when, then) => ({
      name: `${state} ${symbol} ${name}`,
      params: ['s', 't'],
      when,
      then,
    });
    if (move === 'L') return [command('left', [['own', 't', 's'], ...here], change)];
    return [
      command('right', [['own', 's', 't'], ...here], change),
      command(
        'beyond',
        [['end', 's', 's'], ...here],
        [
          ['delete', 'end', 's', 's'],
          ['createSubject', 't'],
          ['enter', 'own', 's', 't'],
          ['enter', 'end', 't', 't'],
          ['enter', BLANK, 't', 't'],
          ...change,
        ],
      ),
    ];
  });
}
/** The matrix of a configuration: tape, a list of symbols; head, a place on it. */
export function matrixOf({ tape, head, state }) {
  const names = tape.map((_, i) => cell(i));
  return matrix(
    names,
    [],
    [
      ...tape.map((symbol, i) => [symbol, cell(i), cell(i)]),
      ...names.slice(1).map((name, i) => ['own', cell(i), name]),
      ['end', names.at(-1), names.at(-1)],
      [state, cell(head), cell(head)],
    ],
  );
}
/** One step of the machine itself; null when the table says nothing. */
export function step(table, { tape, head, state }) {
  const rule = table[`${state} ${tape[head]}`];
  if (!rule) return null;
  const [write, move, next] = rule;
  const after = tape.with(head, write);
  const place = head + (move === 'R' ? 1 : -1);
  if (place === after.length) after.push(BLANK);
  return { tape: after, head: place, state: next };
}
/** Every command that can be run in a state, with the names it takes. */
export const applicable = (state, commands) => {
  const names = [...state.subjects, cell(state.subjects.length)];
  return commands.flatMap(command =>
    names.flatMap(s =>
      names.filter(t => allowed(state, command, [s, t])).map(t => ({ command, names: [s, t] })),
    ),
  );
};
/** The machine and its matrix side by side, until nothing can be done: [{ machine, state, leaks }…]. */
export function follow(table, start, most = 100) {
  const commands = commandsOf(table);
  const moments = [{ machine: start, state: matrixOf(start), leaks: [] }];
  while (moments.length <= most) {
    const { machine, state } = moments.at(-1);
    const [next] = applicable(state, commands);
    if (!next) break;
    moments.push({ machine: step(table, machine), ...run(state, next.command, next.names) });
  }
  return moments;
}
