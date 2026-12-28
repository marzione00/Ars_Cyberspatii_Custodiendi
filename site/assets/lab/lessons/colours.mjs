// The colours of a program: reserved, the words that have a meaning of their own in its language, by the colour they take, and
// its signs, when it has more than the others.
import { el } from '../../common/dom.mjs';
import { pieces } from '../../common/program.mjs';

const COLOURS = { keyword: 'keyword', claim: 'type', function: 'function' };
const kindOf = ({ kind, text }, reserved) => {
  if (kind === 'name') return COLOURS[Object.keys(reserved).find(one => reserved[one].includes(text))];
  return { comment: 'comment', number: 'number', unknown: 'error' }[kind];
};
export function colours(text, reserved) {
  const out = document.createDocumentFragment();
  for (const piece of pieces(text, reserved.signs)) {
    const kind = kindOf(piece, reserved);
    out.append(kind ? el('span', { class: 'k-' + kind }, piece.text) : piece.text);
  }
  return out;
}
