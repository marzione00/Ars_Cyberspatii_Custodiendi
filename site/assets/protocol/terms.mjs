// The terms: what a message is made of, when the cryptography is taken as perfect. A term is an array, and its first
// element says what it is:
//
//   ['agent', name]  ['nonce', name]  ['key', name]     a name, a fresh number, a fresh key
//   ['time', name]                                      the present time, that everybody knows
//   ['label', name]                                     a fixed name, that everybody knows, which tells uses apart
//   ['pk', agent]  ['sk', agent]                        the public and the private key of somebody
//   ['shared', agent, agent]                            the key that two of them have always shared
//   ['tuple', ...terms]  ['crypt', text, key]  ['hash', text]
//   ['exp', ...exponents]                               g raised to the product of the exponents, which are nonces
//   ['pow', base, ...exponents]                         a group element still unknown, raised: when it is filled it
//                                                       becomes an 'exp'
//   ['var', name, type]                                 what a participant cannot know in advance
//
// Two terms are the same when their texts are: idOf() is used to compare them and to keep them in a table.

/** The adversary. It has a name, a private key and a place among the participants, like anybody else. */
export const ADVERSARY = 'E';

export const agent = name => ['agent', name];
export const variable = (name, type) => ['var', name, type];
export const tuple = terms => {
  const flat = terms.flatMap(term => (term[0] === 'tuple' ? term.slice(1) : [term]));
  return flat.length === 1 ? flat[0] : ['tuple', ...flat];
};
export const shared = (a, b) => ['shared', ...[a, b].sort((p, q) => (idOf(p) < idOf(q) ? -1 : 1))];

const texts = new WeakMap();
/** The text of a term, as it is written in a program; unique for each term. A term never changes, so it is made once. */
export function idOf(term) {
  if (!texts.has(term)) texts.set(term, textOf(term));
  return texts.get(term);
}
function textOf([kind, ...parts]) {
  if (kind === 'tuple') return parts.map(idOf).join(', ');
  if (kind === 'crypt') return `{${idOf(parts[0])}}${idOf(parts[1])}`;
  if (kind === 'hash') return `h(${idOf(parts[0])})`;
  if (kind === 'pk' || kind === 'sk' || kind === 'shared') return `${kind}(${parts.map(idOf).join(', ')})`;
  if (kind === 'exp' || kind === 'pow') return `exp(${parts.map(idOf).join(', ')})`;
  return parts[0];
}
const byText = (a, b) => (idOf(a) < idOf(b) ? -1 : idOf(a) > idOf(b) ? 1 : 0);
/** g raised to some exponents. The order in which they are applied does not matter, (g^x)^y = (g^y)^x, and is fixed. */
export const power = exponents => ['exp', ...[...exponents].sort(byText)];
/** A group element raised to more exponents. */
export const raise = (base, exponents) =>
  base[0] === 'exp'
    ? power([...base.slice(1), ...exponents])
    : exponents.length
      ? ['pow', base, ...exponents]
      : base;
/** What is left of a list of terms when some are taken away, one for one; null if some of them is not there. */
export function without(all, some) {
  const left = [...all];
  for (const one of some) {
    const place = left.findIndex(term => idOf(term) === idOf(one));
    if (place < 0) return null;
    left.splice(place, 1);
  }
  return left;
}

/** The key that opens what a key has closed. */
export const inverse = key => (key[0] === 'pk' ? ['sk', key[1]] : key[0] === 'sk' ? ['pk', key[1]] : key);

/** The term with the values known so far in the place of the variables. */
export function fill(term, values) {
  const [kind, ...parts] = term;
  if (kind === 'var') return values[parts[0]] ?? term;
  if (['agent', 'nonce', 'key', 'time', 'label'].includes(kind)) return term;
  const filled = parts.map(part => fill(part, values));
  if (kind === 'shared') return shared(...filled);
  if (kind === 'exp') return power(filled);
  if (kind === 'pow') return raise(filled[0], filled.slice(1));
  return kind === 'tuple' ? tuple(filled) : [kind, ...filled];
}
