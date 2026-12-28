// What somebody knows, and what can be deduced from it. The rules are those of Dolev and Yao: a tuple can be divided, a
// ciphertext is opened by the key that corresponds to it and by nothing else, and whatever is known can be put together,
// encrypted and hashed. Everything that can be taken apart is taken apart at once, so that the question «can this term be
// made?» needs only to put pieces together: docs/laboratorio/calcoli.md has the proof.
import { fill, idOf, inverse } from './terms.mjs';

const UNKNOWN = [];
/** What the adversary puts where anything will do, and how many closed parts it makes one inside the other. */
const ANYTHING = ['nonce', 'Ne'];
const DEEPEST = 2;

/** The adversary has too much to choose from. */
export class TooMany extends Error {}

export class Knowledge {
  constructor(terms = [], origin = { rule: 'initial' }) {
    /** By text: { term, origin }. origin: the rule that gave it, and the texts of the terms it was applied to. */
    this.known = new Map();
    this.sealed = new Map();
    this.fillings = new Map();
    for (const term of terms) this.add(term, origin);
  }
  copy() {
    const other = new Knowledge();
    other.known = new Map(this.known);
    other.sealed = new Map(this.sealed);
    return other;
  }
  /** Adds a term and all that can be taken from it. */
  add(term, origin) {
    this.fillings.clear();
    const queue = [[term, origin]];
    while (queue.length) {
      const [next, from] = queue.shift();
      const id = idOf(next);
      if (this.known.has(id)) continue;
      this.known.set(id, { term: next, origin: from });
      if (next[0] === 'tuple')
        for (const part of next.slice(1)) queue.push([part, { rule: 'part', of: [id] }]);
      if (next[0] === 'crypt') this.sealed.set(id, next);
      for (const [closed, [, text, key]] of this.sealed) {
        const opener = inverse(key);
        if (!this.makes(opener)) continue;
        this.sealed.delete(closed);
        queue.push([text, { rule: 'open', of: [closed], key: opener }]);
      }
    }
    return this;
  }
  has(term) {
    return this.known.has(idOf(term));
  }
  /** Whether a term can be made out of what is known. */
  makes(term) {
    if (this.has(term)) return true;
    const [kind, ...parts] = term;
    return (kind === 'tuple' || kind === 'crypt' || kind === 'hash') && parts.every(part => this.makes(part));
  }
  /** How a term is obtained: { term, rule, from }, where from are the terms used, each with its own explanation. */
  explain(term) {
    const found = this.known.get(idOf(term));
    if (!found) return { term, rule: 'compose', from: term.slice(1).map(part => this.explain(part)) };
    const { rule, of = [], key, message } = found.origin;
    const from = of.map(id => this.explain(this.known.get(id).term));
    if (key) from.push(this.explain(key));
    return { term, rule, from, message };
  }
  /**
   * The ways to give a participant what it expects. A pattern is a term with variables, values are those it already has;
   * each answer is values with something more, and the same one can come more than once. world:
   *
   *   names(variable)   the agents that can stand for a variable
   *   unread            how the parts that a participant cannot open may be read afterwards: see unread.mjs
   *   work              how many patterns can still be considered: beyond them it throws TooMany
   */
  answers(pattern, values, world, depth = 0) {
    if (--world.work < 0) throw new TooMany();
    const { names } = world;
    const [kind, ...parts] = pattern;
    if (kind === 'var') {
      const [name, type] = parts;
      if (values[name]) return this.makes(values[name]) ? [values] : UNKNOWN;
      return this.#candidates(name, type, world, depth).map(term => ({ ...values, [name]: term }));
    }
    const every = () =>
      parts.reduce((all, part) => all.flatMap(one => this.answers(part, one, world, depth)), [values]);
    if (kind === 'tuple') return every();
    if (kind === 'crypt' || kind === 'hash') {
      // Something that was heard, sent again as it is; or something new, made of parts.
      const heard = [];
      for (const { term } of this.known.values()) {
        const met = term[0] === kind && meet(pattern, term, values);
        if (met) heard.push(met);
      }
      return [...heard, ...every()];
    }
    const whole = fill(pattern, values);
    if (open(whole)) {
      // A key that belongs to somebody not known yet: one answer for each agent.
      const [, name] = whole.slice(1).find(open);
      return names(name).flatMap(one => this.answers(pattern, { ...values, [name]: one }, world, depth));
    }
    return this.makes(whole) ? [values] : UNKNOWN;
  }
  #candidates(name, type, world, depth) {
    if (type === 'agent') return world.names(name);
    if (type !== 'opaque')
      return [...this.known.values()].map(({ term }) => term).filter(([kind]) => kind === type);
    if (depth === DEEPEST) return [ANYTHING];
    const place = `${depth} ${name}`;
    if (!this.fillings.has(place)) {
      const { counts = false, readings = [] } = world.unread.get(name) ?? {};
      const terms = readings.flatMap(reading =>
        counts
          ? this.answers(reading, {}, world, depth + 1).map(values => fill(reading, values))
          : [...this.known.values()].map(({ term }) => term).filter(term => meet(reading, term, {})),
      );
      const found = new Map(terms.map(term => [idOf(term), term]));
      this.fillings.set(place, found.size ? [...found.values()] : [ANYTHING]);
    }
    return this.fillings.get(place);
  }
}
const open = term => term[0] === 'var' || term.slice(1).some(part => Array.isArray(part) && open(part));

/** The values that make a pattern equal to a term, or null. */
function meet(pattern, term, values) {
  const [kind, ...parts] = pattern;
  if (kind === 'var') {
    const [name, type] = parts;
    if (values[name]) return idOf(values[name]) === idOf(term) ? values : null;
    // A part that cannot be opened holds the place of one term, whatever it is, and never of a sequence.
    const fits = type === 'opaque' ? term[0] !== 'tuple' : term[0] === type;
    return fits ? { ...values, [name]: term } : null;
  }
  if (kind !== term[0]) return null;
  if (!Array.isArray(parts[0])) return parts[0] === term[1] ? values : null;
  if (pattern.length !== term.length) return null;
  let found = values;
  // The two agents of a shared key have an order only when both are known: the other order is tried as well.
  if (kind === 'shared')
    return (
      meet(['tuple', ...parts], ['tuple', term[1], term[2]], values) ??
      meet(['tuple', ...parts], ['tuple', term[2], term[1]], values)
    );
  for (const [i, part] of parts.entries()) {
    found = meet(part, term[i + 1], found);
    if (!found) return null;
  }
  return found;
}
