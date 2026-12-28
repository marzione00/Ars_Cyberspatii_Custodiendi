// The two languages of the site. The text in the code is Italian and is marked with «it»; the pages under en/
// replace it with the entry of texts-en.mjs that has the same Italian text, where {0}, {1}… stand for
// the values. A text without an entry stays in Italian: tests/unit/i18n.test.mjs finds it.
//
// it`Riga ${n}`      a text of the page
// both('riga','row') a word whose translation depends on the place
export const LANG = globalThis.document?.documentElement?.lang === 'en' ? 'en' : 'it';
export const EN = LANG === 'en';
export const LOCALE = EN ? 'en-US' : 'it-IT';
const texts = EN ? (await import('./texts-en.mjs')).default : null;
const made = new WeakMap();

// The pieces of a translation: a text, the number of a value, a text…
const pieces = text => text.split(/\{(\d+)\}/).map((part, i) => (i % 2 ? Number(part) : part));
function translation(strings) {
  if (!made.has(strings)) {
    const key = strings.reduce((all, part, i) => `${all}{${i - 1}}${part}`);
    const text = texts?.[key];
    made.set(strings, text === undefined ? null : pieces(text));
  }
  return made.get(strings);
}
export function it(strings, ...values) {
  const found = texts && translation(strings);
  if (found) return found.map((part, i) => (i % 2 ? `${values[part]}` : part)).join('');
  return strings.reduce((all, part, i) => `${all}${values[i - 1]}${part}`);
}
export const both = (italian, english) => (EN ? english : italian);
