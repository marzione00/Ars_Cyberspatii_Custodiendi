// The colours of a program. The words are those of the language: protocol/lexer.mjs.
import { el } from '../../common/dom.mjs';
import { RESERVED, pieces } from '../../protocol/lexer.mjs';

const COLOURS = { keyword: 'keyword', claim: 'type', function: 'function' };
const NAMES = Object.fromEntries(
  Object.entries(RESERVED).flatMap(([kind, words]) => words.map(word => [word, COLOURS[kind]])),
);
const kindOf = ({ kind, text }) => {
  if (kind === 'name') return Object.hasOwn(NAMES, text) ? NAMES[text] : null;
  return { comment: 'comment', number: 'number', unknown: 'error' }[kind];
};
export function colours(text) {
  const out = document.createDocumentFragment();
  for (const piece of pieces(text)) {
    const kind = kindOf(piece);
    out.append(kind ? el('span', { class: 'k-' + kind }, piece.text) : piece.text);
  }
  return out;
}
