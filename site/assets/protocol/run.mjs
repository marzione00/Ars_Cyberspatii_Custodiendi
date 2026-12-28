// An execution, message by message: the one that the protocol intends, or an attack. For each moment it says what every
// participant knows, so that the views only have to show it.
//
//   { kind, lanes, arrows, moments, claim }
//
//   lanes     the names, in the order of the drawing; the adversary is among them only in an attack
//   arrows    { from, to, term, line, index, session, as, toward, passed }: as, the name that the adversary borrows;
//             toward, the participant for whom a message was meant when the adversary keeps it
//   moments   before any message, then after each: { actors, adversary }, where an actor is { role, session, values,
//             knows, at, total } and the adversary its knowledge
import { Knowledge } from './knowledge.mjs';
import { actorsOf, atFirst } from './search.mjs';
import { ADVERSARY, agent, fill, idOf, shared } from './terms.mjs';

/** The execution without anybody in between: each message reaches the participant for whom it is meant. */
export function intended(program) {
  const once = { ...program, sessions: 1 };
  const everyone = Object.fromEntries(program.agents.map(name => [name, agent(name)]));
  const values = Object.assign({}, everyone, ...actorsOf(once).map(actor => actor.values));
  const actors = actorsOf(once).map(actor => ({ ...actor, values: { ...values } }));
  const place = name => actors.findIndex(({ role }) => role === name);
  const events = program.messages.flatMap(({ from, to, term, line, index }) => {
    const sent = { term: fill(term, values), line, index };
    return [
      { ...sent, kind: 'send', actor: place(from), party: to },
      { ...sent, kind: 'receive', actor: place(to), party: from },
    ];
  });
  return build(once, 'intended', actors, events);
}
/** An attack found by search(). */
export const attack = (program, { claim, events, actors }) => ({
  ...build(program, 'attack', actors, events),
  claim,
});

function build(program, kind, actors, events) {
  const names = [...program.agents, ...program.servers].filter(name => program.roles[name].events.length);
  const lanes = kind === 'attack' ? [names[0], ADVERSARY, ...names.slice(1)] : names;
  const everyone = [...program.agents, ...program.servers, ADVERSARY].map(agent);
  const here = actors.map(({ role, session, values }) => {
    const self = agent(role);
    const mine = program.roles[role].owns.map(name => values[name]);
    const others = everyone.filter(one => one[1] !== role);
    const knows = new Knowledge([
      ...everyone,
      ...everyone.map(one => ['pk', one]),
      ['sk', self],
      ...others.map(one => shared(self, one)),
    ]);
    for (const value of mine) knows.add(value, { rule: 'made' });
    return { role, session, values, knows, at: 0, total: program.roles[role].events.length };
  });
  const adversary = atFirst(program);
  const moments = [snapshot(here, adversary)];
  const arrows = [];
  for (let i = 0; i < events.length; i++) {
    const event = events[i];
    const next = events[i + 1];
    const who = here[event.actor];
    const { term, line, index } = event;
    const arrow = { term, line, index, session: who.session, as: null, toward: null, passed: false };
    const message = arrows.length;
    if (event.kind === 'send') {
      who.at++;
      adversary.add(term, { rule: 'heard', message });
      const reader = next?.kind === 'receive' ? here[next.actor] : null;
      const whole = reader?.role === event.party && next.party === who.role && idOf(next.term) === idOf(term);
      if (whole) {
        // The adversary lets it through as it is.
        reader.at++;
        reader.knows.add(term, { rule: 'heard', message });
        Object.assign(arrow, { from: who.role, to: reader.role, passed: true });
        i++;
      } else {
        const toward = event.party === ADVERSARY ? null : event.party;
        Object.assign(arrow, { from: who.role, to: ADVERSARY, toward });
      }
    } else {
      who.at++;
      who.knows.add(term, { rule: 'heard', message });
      const as = event.party === ADVERSARY ? null : event.party;
      Object.assign(arrow, { from: ADVERSARY, to: who.role, as });
    }
    arrows.push(arrow);
    moments.push(snapshot(here, adversary));
  }
  return { kind, lanes, arrows, moments, sessions: program.sessions };
}
const snapshot = (actors, adversary) => ({
  actors: actors.map(actor => ({ ...actor, knows: actor.knows.copy() })),
  adversary: adversary.copy(),
});

/** What is worth saying of a knowledge: the fresh values, and the objects that are still closed. */
export function notable(knowledge) {
  const all = [...knowledge.known.values()].map(({ term }) => term);
  return {
    values: all.filter(([kind]) => kind === 'nonce' || kind === 'key' || kind === 'exp').map(idOf),
    closed: [...knowledge.sealed.keys()],
  };
}
/** What there is after a step that was not there before. */
export function learned(before, after) {
  const [was, is] = [notable(before), notable(after)];
  return {
    values: is.values.filter(one => !was.values.includes(one)),
    closed: is.closed.filter(one => !was.closed.includes(one)),
  };
}
/**
 * With whom a participant is really speaking: null when it is the one it believes, or when it has not met anybody yet;
 * otherwise the name that the adversary has borrowed.
 */
export function deceived({ actors }, { role, values, at }, program) {
  if (!at) return null;
  return (
    program.agents.find(name => {
      if (program.anonymous.includes(name)) return false;
      const believed = name !== role && values[name] && idOf(values[name]);
      return (
        believed === name &&
        !actors.some(
          one => one.role === name && one.at && one.values[role] && idOf(one.values[role]) === role,
        )
      );
    }) ?? null
  );
}
