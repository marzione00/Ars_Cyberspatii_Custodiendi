// The search for an attack. The adversary is the network: it hears every message, and a participant receives only what the
// adversary can make. A state is made of the point that each participant has reached, of the values it has found and of
// what the adversary knows; from each state one goes on in every possible way, and the first state in which a property is
// false gives a shortest attack.
//
//   search(program) → { claims: [{ claim, verdict, events }], states, complete }
//
//   verdict    'attack', 'none' when every state has been visited, 'unknown' when a limit was reached before
//   events     what happens in the attack: { kind, actor, party, term, line, index }, in order
//
// Hypotheses and limits are in docs/laboratorio/calcoli.md.
import { Knowledge, TooMany } from './knowledge.mjs';
import { ADVERSARY, agent, fill, idOf, shared } from './terms.mjs';
import { unreadOf } from './unread.mjs';

const MOST_STATES = 12000;
const MOST_WORK = 3e5; // patterns considered: where the adversary has much to choose from, fewer states are visited

/** The participants of the sessions: for each part, one for each session, played by the agent with the same name. */
export function actorsOf({ roles, sessions, values }) {
  const mark = (value, session) => (sessions > 1 ? `${value}#${session}` : value);
  const now = [...values]
    .filter(([, { owner }]) => owner === null)
    .map(([name, { type }]) => [name, [type, name]]);
  return Object.values(roles)
    .filter(({ events }) => events.length)
    .flatMap(role =>
      Array.from({ length: sessions }, (_, i) => ({
        role: role.name,
        session: i + 1,
        at: 0,
        values: {
          [role.name]: agent(role.name),
          ...Object.fromEntries(now),
          ...Object.fromEntries(role.owns.map(name => [name, [values.get(name).type, mark(name, i + 1)]])),
        },
      })),
    );
}
/**
 * What the adversary knows before anything happens: the names, the public keys, its own keys and values, the time. If the
 * program says that something has leaked, also a whole past execution between honest participants, whose values are
 * marked with #0, and the leaked values of that execution.
 */
export function atFirst({ agents, servers, values, messages, leaked }) {
  const all = [...agents, ...servers].map(agent);
  const self = agent(ADVERSARY);
  const known = new Knowledge([
    ...all,
    self,
    ...[...all, self].map(one => ['pk', one]),
    ['sk', self],
    ...all.map(one => shared(one, self)),
    ['nonce', 'Ne'],
    ['key', 'Ke'],
    ...[...values].filter(([, { owner }]) => owner === null).map(([name, { type }]) => [type, name]),
  ]);
  if (!leaked.length) return known;
  const past = Object.fromEntries([
    ...agents.map(name => [name, agent(name)]),
    // A label is the same in every execution; everything else was different then.
    ...[...values].map(([name, { type }]) => [name, [type, type === 'label' ? name : name + '#0']]),
  ]);
  for (const { term } of messages) known.add(fill(term, past), { rule: 'past' });
  for (const name of leaked) known.add(past[name], { rule: 'leaked' });
  return known;
}

/** The limits, and the readings of what cannot be opened, change only in the tests. */
export function search(
  program,
  { limit = MOST_STATES, work = MOST_WORK, unread = unreadOf(program.roles), wide = false } = {},
) {
  const { roles, claims, servers } = program;
  const names = name => [agent(name), agent(ADVERSARY)];
  const world = { names, unread, work, wide };
  const results = claims.map(claim => ({ claim, verdict: 'none', events: null }));
  const seen = new Set();
  let states = 0;
  let wave = [{ actors: actorsOf(program).map(marked), knowledge: atFirst(program), events: [] }];

  /** Where an actor arrives when it receives, if it has something to receive, and sends all that follows. */
  const moved = (actor, values, receives) => {
    const { events: script } = roles[actor.role];
    let at = actor.at + (receives ? 1 : 0);
    while (script[at]?.kind === 'send') at++;
    return marked({ ...actor, at, values });
  };
  /** The state after that movement, or nothing if it has been met: what the adversary knows depends on the actors alone. */
  const advance = ({ actors, knowledge, events }, i, values, received) => {
    const actor = moved(actors[i], values, received);
    const after = { actors: actors.with(i, actor), knowledge: null, events: [...events] };
    const text = after.actors.map(one => one.text).join('|');
    if (seen.has(text)) return [];
    seen.add(text);
    after.knowledge = knowledge.copy();
    for (const event of roles[actor.role].events.slice(actors[i].at, actor.at)) {
      const { kind, peer, pattern, line, index } = event;
      const term = kind === 'receive' ? received : fill(pattern, values);
      after.events.push({ kind, actor: i, party: idOf(fill(peer, values)), term, line, index });
      if (kind === 'send') after.knowledge.add(term, { rule: 'heard', message: after.events.length - 1 });
    }
    return [after];
  };
  const following = state =>
    state.actors.flatMap((actor, i) => {
      const { events, begins, name } = roles[actor.role];
      if (actor.at === events.length) return [];
      // The sessions of a participant are all alike: they begin in order.
      if (!actor.at && actor.session > 1 && !state.actors[i - 1].at) return [];
      const event = events[actor.at];
      if (event.kind === 'receive') {
        const asked = event.peer[0] === 'var' ? ['tuple', event.peer, event.pattern] : event.pattern;
        return state.knowledge
          .answers(asked, actor.values, world)
          .flatMap(values => advance(state, i, values, fill(event.pattern, values)));
      }
      // Who begins chooses the others, and the choice may fall on the adversary.
      const others = begins ? program.agents.filter(one => one !== name && !servers.includes(one)) : [];
      return others
        .reduce(
          (all, other) => all.flatMap(one => names(other).map(who => ({ ...one, [other]: who }))),
          [actor.values],
        )
        .flatMap(values => advance(state, i, values, null));
    });

  // The search ends when every property has its attack, when nothing is left to visit, or when there is too much of it.
  const open = () => results.filter(({ events }) => !events);
  let stopped = false;
  try {
    while (wave.length && open().length && !stopped) {
      const next = [];
      for (const state of wave) {
        states++;
        for (const result of open())
          if (broken(result.claim, state, program))
            Object.assign(result, { verdict: 'attack', events: state.events, actors: state.actors });
        stopped = states >= limit;
        if (stopped || !open().length) break;
        next.push(...following(state));
      }
      wave = next;
    }
  } catch (error) {
    if (!(error instanceof TooMany)) throw error;
    stopped = true;
  }
  if (stopped) for (const result of open()) result.verdict = 'unknown';
  return { claims: results, states, complete: !open().length || !stopped };
}
/** An actor with its own text: the point it has reached and the values it has. The texts of all of them are the state. */
function marked(actor) {
  const found = Object.entries(actor.values).map(([name, term]) => name + '=' + idOf(term));
  return { ...actor, text: actor.at + ' ' + found.sort().join(';') };
}

/** Whether a property is false in a state. Who speaks with an anonymous agent expects nothing of it. */
function broken(claim, { actors, knowledge }, { roles, anonymous }) {
  const known = (actor, name) => name === actor.role || !anonymous.includes(name);
  const honest = ({ role, values }, name) =>
    name === role || (values[name] && idOf(values[name]) !== ADVERSARY);
  const done = ({ role, at }) => at === roles[role].events.length;
  if (claim.kind === 'secret') {
    const { value, between } = claim;
    // Who made the value expects it to be secret from the beginning, the others when they have finished.
    return actors.some(
      actor =>
        between.includes(actor.role) &&
        actor.values[value] &&
        (roles[actor.role].owns.includes(value) || done(actor)) &&
        between.every(
          name => roles[actor.role].knows.has(name) && honest(actor, name) && known(actor, name),
        ) &&
        knowledge.makes(actor.values[value]),
    );
  }
  const { by, with: other, on, once } = claim;
  const same = (a, b) =>
    on.every(name => a.values[name] && b.values[name] && idOf(a.values[name]) === idOf(b.values[name]));
  return actors.some(actor => {
    if (actor.role !== by || !done(actor) || !honest(actor, other)) return false;
    // The other one has spoken with by, or, if by is anonymous, with somebody whose name it could not verify.
    const partners = actors.filter(
      one =>
        one.role === other &&
        (anonymous.includes(by) || (one.values[by] && idOf(one.values[by]) === by)) &&
        same(one, actor),
    );
    const twins = actors.filter(
      one => one.role === by && done(one) && honest(one, other) && same(one, actor),
    );
    return partners.length < (once ? twins.length : 1);
  });
}
