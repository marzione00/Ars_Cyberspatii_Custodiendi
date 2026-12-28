// What somebody knows, and what can be deduced from it. The rules are those of Dolev and Yao: a tuple can be divided, a
// ciphertext is opened by the key that corresponds to it and by nothing else, and whatever is known can be put together,
// encrypted and hashed. A group element can be raised to an exponent that is known, and no exponent can be taken out of it.
// Everything that can be taken apart is taken apart at once, so that the question «can this term be made?» needs only to
// put pieces together: docs/laboratorio/calcoli.md has the proof.
import { fill, idOf, inverse, power, raise, without } from './terms.mjs';

const UNKNOWN = [];
/** What the adversary puts where anything will do, and how many closed parts it makes one inside the other. */
const ANYTHING = ['nonce', 'Ne'];
/** The group element of the adversary. */
const OWN = power([ANYTHING]);
const DEEPEST = 2;

/** The adversary has too much to choose from. */
export class TooMany extends Error {}

export class Knowledge {
  constructor(terms = [], origin = { rule: 'initial' }) {
    /** By text: { term, origin }. origin: the rule that gave it, and the texts of the terms it was applied to. */
    this.known = new Map();
    this.sealed = new Map();
    this.fillings = new Map();
    /** The group elements known, by text. */
    this.groups = new Map();
    for (const term of terms) this.add(term, origin);
  }
  copy() {
    const other = new Knowledge();
    other.known = new Map(this.known);
    other.sealed = new Map(this.sealed);
    other.groups = new Map(this.groups);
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
      if (next[0] === 'exp') this.groups.set(id, next);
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
    if (kind === 'exp') return Boolean(this.#base(parts));
    return (kind === 'tuple' || kind === 'crypt' || kind === 'hash') && parts.every(part => this.makes(part));
  }
  /** How g raised to the exponents is computed: { base, rest }, where base is a known element or null for g itself. */
  #base(exponents) {
    if (exponents.every(one => this.makes(one))) return { base: null, rest: exponents };
    for (const base of this.groups.values()) {
      const rest = without(exponents, base.slice(1));
      if (rest && rest.every(one => this.makes(one))) return { base, rest };
    }
    return null;
  }
  /** How a term is obtained: { term, rule, from }, where from are the terms used, each with its own explanation. */
  explain(term) {
    const found = this.known.get(idOf(term));
    if (!found && term[0] === 'exp') {
      const { base, rest } = this.#base(term.slice(1));
      const from = [...(base ? [base] : []), ...rest].map(part => this.explain(part));
      return { term, rule: base ? 'raise' : 'power', from };
    }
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
    if (kind === 'exp' || kind === 'pow') {
      // The base and the exponents not known yet take every value they can, and then the whole has to be computed.
      const loose = parts.filter(([part, name]) => part === 'var' && !values[name]);
      return loose
        .reduce(
          (all, [, name, type]) =>
            all.flatMap(one =>
              this.#candidates(name, type, world, depth).map(term => ({ ...one, [name]: term })),
            ),
          [values],
        )
        .filter(one => this.makes(fill(pattern, one)));
    }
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
    if (type === 'group') {
      // The elements heard, its own, and, in the tests that ask for it, each of them raised to its own exponent.
      const all = [...this.groups.values(), OWN];
      const wide = world.wide ? all.map(one => raise(one, [ANYTHING])) : [];
      return [...new Map([...all, ...wide].map(term => [idOf(term), term])).values()];
    }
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
    const fits =
      type === 'opaque' ? term[0] !== 'tuple' : type === 'group' ? term[0] === 'exp' : term[0] === type;
    return fits ? { ...values, [name]: term } : null;
  }
  if (kind === 'exp' || kind === 'pow') return raised(pattern, term, values);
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
/** The values that make a group element in a pattern equal to a term: an unknown base is what is left of the term. */
function raised(pattern, term, values) {
  if (term[0] !== 'exp') return null;
  const filled = fill(pattern, values);
  if (!open(filled)) return idOf(filled) === idOf(term) ? values : null;
  const [kind, base, ...exponents] = filled;
  if (kind !== 'pow' || base[0] !== 'var' || exponents.some(open)) return null;
  const rest = without(term.slice(1), exponents);
  return rest?.length ? { ...values, [base[1]]: power(rest) } : null;
}
