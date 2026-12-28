// The terms: what a message is made of, when the cryptography is taken as perfect. A term is an array, and its first
// element says what it is:
//
//   ['agent', name]  ['nonce', name]  ['key', name]     a name, a fresh number, a fresh key
//   ['time', name]                                      the present time, that everybody knows
//   ['pk', agent]  ['sk', agent]                        the public and the private key of somebody
//   ['shared', agent, agent]                            the key that two of them have always shared
//   ['tuple', ...terms]  ['crypt', text, key]  ['hash', text]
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
  return parts[0];
}
/** The key that opens what a key has closed. */
export const inverse = key => (key[0] === 'pk' ? ['sk', key[1]] : key[0] === 'sk' ? ['pk', key[1]] : key);

/** The term with the values known so far in the place of the variables. */
export function fill(term, values) {
  const [kind, ...parts] = term;
  if (kind === 'var') return values[parts[0]] ?? term;
  if (kind === 'agent' || kind === 'nonce' || kind === 'key' || kind === 'time') return term;
  const filled = parts.map(part => fill(part, values));
  if (kind === 'shared') return shared(...filled);
  return kind === 'tuple' ? tuple(filled) : [kind, ...filled];
}
