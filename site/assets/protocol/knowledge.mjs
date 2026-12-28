// What somebody knows, and what can be deduced from it. The rules are those of Dolev and Yao: a tuple can be divided, a
// ciphertext is opened by the key that corresponds to it and by nothing else, and whatever is known can be put together,
// encrypted and hashed. Everything that can be taken apart is taken apart at once, so that the question «can this term be
// made?» needs only to put pieces together: docs/laboratorio/calcoli.md has the proof.
import { fill, idOf, inverse } from './terms.mjs';

const UNKNOWN = [];

export class Knowledge {
  constructor(terms = [], origin = { rule: 'initial' }) {
    /** By text: { term, origin }. origin: the rule that gave it, and the texts of the terms it was applied to. */
    this.known = new Map();
    this.sealed = new Map();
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
   * each answer is values with something more, and the same one can come more than once. names(variable): the agents that
   * can stand for a variable.
   */
  answers(pattern, values, names) {
    const [kind, ...parts] = pattern;
    if (kind === 'var') {
      const [name, type] = parts;
      if (values[name]) return this.makes(values[name]) ? [values] : UNKNOWN;
      return this.#candidates(name, type, names).map(term => ({ ...values, [name]: term }));
    }
    if (kind === 'tuple')
      return parts.reduce((all, part) => all.flatMap(one => this.answers(part, one, names)), [values]);
    if (kind === 'crypt' || kind === 'hash') {
      // Something that was heard, sent again as it is; or something new, made of parts.
      const heard = [];
      for (const { term } of this.known.values()) {
        const met = term[0] === kind && meet(pattern, term, values);
        if (met) heard.push(met);
      }
      const made = parts.reduce((all, part) => all.flatMap(one => this.answers(part, one, names)), [values]);
      return [...heard, ...made];
    }
    const whole = fill(pattern, values);
    if (open(whole)) {
      // A key that belongs to somebody not known yet: one answer for each agent.
      const [, name] = whole.slice(1).find(open);
      return names(name).flatMap(one => this.answers(pattern, { ...values, [name]: one }, names));
    }
    return this.makes(whole) ? [values] : UNKNOWN;
  }
  #candidates(name, type, names) {
    if (type === 'agent') return names(name);
    const kinds = type === 'opaque' ? ['crypt', 'hash', 'nonce'] : [type];
    return [...this.known.values()].map(({ term }) => term).filter(([kind]) => kinds.includes(kind));
  }
}
const open = term => term[0] === 'var' || term.slice(1).some(part => Array.isArray(part) && open(part));

/** The values that make a pattern equal to a term, or null. */
function meet(pattern, term, values) {
  const [kind, ...parts] = pattern;
  if (kind === 'var') {
    const [name, type] = parts;
    if (values[name]) return idOf(values[name]) === idOf(term) ? values : null;
    const fits = type === 'opaque' ? ['crypt', 'hash', 'nonce'].includes(term[0]) : term[0] === type;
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
