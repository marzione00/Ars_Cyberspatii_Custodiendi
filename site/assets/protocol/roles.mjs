// What each participant does in a protocol: the messages it sends and those it expects, seen with its own eyes. What it
// cannot open is for it an unknown object, that it can only keep and send on; what it does not know yet is a variable, that
// takes the value it finds in the message. A group element that it receives and cannot compute, g raised to an exponent
// of somebody else, it keeps, and raises to its own exponents. The difference between the protocol as it is written and as a participant sees
// it is where most attacks live.
import { it } from '../common/i18n.mjs';
import { ProgramError } from '../common/program.mjs';
import { agent, idOf, inverse, raise, variable, without } from './terms.mjs';

/**
 * By name: { name, owns, begins, events, knows }. An event is { kind: 'send' | 'receive', peer, pattern, line, index };
 * knows: the names that the participant can use at the end.
 */
export const rolesOf = program =>
  Object.fromEntries([...program.agents, ...program.servers].map(name => [name, role(name, program)]));

const party = (name, { servers }) => (servers.includes(name) ? agent(name) : variable(name, 'agent'));

function role(name, program) {
  const self = idOf(party(name, program));
  const own = [...program.values].filter(([, { owner }]) => owner === name).map(([value]) => value);
  // The time and the labels are known to everybody.
  const times = [...program.values].filter(([, { owner }]) => owner === null).map(([value]) => value);
  const events = program.messages
    .map((message, index) => ({ ...message, index }))
    .filter(({ from, to }) => from === name || to === name);
  // Who begins has chosen the others; who answers learns who they are from what it receives.
  const begins = events[0]?.from === name;
  const bound = new Set([name, ...own, ...times, ...program.servers, ...(begins ? program.agents : [])]);
  const kept = new Map();
  const unread = id => `§${name} ${id}`;
  /** What stands for something kept: a group element, or a part that cannot be opened. */
  const keptAs = id => variable(unread(id), kept.get(id)[0] === 'exp' ? 'group' : 'opaque');

  const makes = term => {
    const [kind, ...parts] = term;
    if (kind === 'agent') return true;
    if (kind === 'var') return bound.has(parts[0]);
    if (kind === 'sk') return idOf(parts[0]) === self;
    if (kind === 'shared') return parts.some(part => idOf(part) === self) && parts.every(makes);
    if (kind === 'exp') return Boolean(computed(term));
    return parts.every(makes);
  };
  /** How it computes a group element: from g and its own exponents, or raising one that it has kept. */
  const computed = term => {
    const exponents = term.slice(1);
    if (exponents.every(makes)) return term;
    for (const [id, one] of kept) {
      const rest = one[0] === 'exp' && without(exponents, one.slice(1));
      if (rest && rest.every(makes)) return raise(keptAs(id), rest);
    }
    return null;
  };
  const opens = ([, text, key]) => makes(inverse(key)) || (makes(text) && makes(key));
  /** Learns what can be read; says whether something new was found. */
  const learn = term => {
    const [kind, ...parts] = term;
    if (kind === 'var') return !bound.has(parts[0]) && Boolean(bound.add(parts[0]));
    if (kind === 'tuple') return parts.map(learn).some(Boolean);
    return kind === 'crypt' && opens(term) && learn(parts[0]);
  };
  /** Keeps the group elements that can be read and not computed; says whether something new was kept. */
  const remember = term => {
    const [kind, ...parts] = term;
    if (kind === 'exp' && !makes(term)) return Boolean(keep(term));
    if (kind === 'tuple') return parts.map(remember).some(Boolean);
    return kind === 'crypt' && opens(term) && remember(parts[0]);
  };
  const keep = term => {
    const id = idOf(term);
    kept.set(id, term);
    bound.add(unread(id));
    return keptAs(id);
  };
  /** The term with an unknown object in the place of each part that cannot be read. */
  const seen = term => {
    const [kind, ...parts] = term;
    if (kind === 'tuple') return [kind, ...parts.map(seen)];
    if (kind === 'exp') return makes(term) ? computed(term) : keep(term);
    if (kind === 'crypt' ? opens(term) : kind === 'hash' ? makes(parts[0]) : true)
      return kind === 'crypt' || kind === 'hash' ? [kind, ...parts.map(seen)] : term;
    return keep(term);
  };
  const missing = term => {
    if (kept.has(idOf(term)) || makes(term)) return null;
    const [kind, ...parts] = term;
    if (kind === 'var' || kind === 'sk' || kind === 'shared') return idOf(term);
    return parts.map(missing).find(Boolean);
  };
  const sent = term => {
    if (kept.has(idOf(term))) return keptAs(idOf(term));
    const [kind, ...parts] = term;
    if (kind === 'exp') return computed(term);
    return kind === 'tuple' || kind === 'crypt' || kind === 'hash' ? [kind, ...parts.map(sent)] : term;
  };

  const seenEvents = events.map(({ from, to, term, line, index }) => {
    const sends = from === name;
    const other = sends ? to : from;
    const peer = party(other, program);
    if (sends) {
      if (!makes(peer))
        throw new ProgramError(it`${name} non sa ancora chi sia ${other}, e non può scrivergli.`, line);
      const lack = missing(term);
      if (lack)
        throw new ProgramError(
          it`${name} non può comporre il messaggio: non conosce ${lack}.`,
          line,
          it`Un partecipante conosce i nomi, le chiavi pubbliche, le proprie chiavi, i valori che genera e quelli che ha potuto leggere.`,
        );
      return { kind: 'send', peer, pattern: sent(term), line, index };
    }
    if (peer[0] === 'var') bound.add(other);
    while ([learn(term), remember(term)].some(Boolean));
    for (const [id, one] of kept)
      if (one[0] === 'exp' ? false : one[0] === 'crypt' ? opens(one) : makes(one[1]))
        throw new ProgramError(
          it`${name} può leggere soltanto ora ${id}, che aveva ricevuto prima: il laboratorio non segue questo caso.`,
          line,
        );
    return { kind: 'receive', peer, pattern: seen(term), line, index };
  });
  return { name, owns: own, begins, events: seenEvents, knows: bound };
}
