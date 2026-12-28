// From the text of a program to its words. The editor uses the same words to colour the text.
import { it } from '../common/i18n.mjs';

export class ProgramError extends Error {
  constructor(message, line, hint = '') {
    super(message);
    this.name = 'ProgramError';
    this.line = line;
    this.hint = hint;
  }
}
/** The words with a meaning of their own, by the colour that the editor gives them. */
export const RESERVED = {
  keyword: ['agent', 'server', 'nonce', 'key', 'by', 'time', 'leaked', 'sessions'],
  claim: ['secret', 'between', 'authenticates', 'on', 'once'],
  function: ['pk', 'sk', 'shared', 'h'],
};
const WORD = /(\s+)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(\d+)|([\p{L}_][\p{L}\p{N}_]*)|(->|[:;,{}()])/uy;
const KINDS = ['space', 'comment', 'number', 'name', 'sign'];

/** Every piece of the text, with its kind; an unknown character has the kind «unknown». */
export function pieces(text) {
  const out = [];
  let at = 0;
  while (at < text.length) {
    WORD.lastIndex = at;
    const found = WORD.exec(text);
    if (!found) {
      out.push({ kind: 'unknown', text: text[at] });
      at++;
      continue;
    }
    out.push({ kind: KINDS[found.slice(1).findIndex(part => part !== undefined)], text: found[0] });
    at += found[0].length;
  }
  return out;
}
/** The words of a program with their lines, without spaces and comments; the last one has the kind «end». */
export function words(text) {
  const out = [];
  let line = 1;
  for (const piece of pieces(text)) {
    if (piece.kind === 'unknown')
      throw new ProgramError(it`Il carattere «${piece.text}» non fa parte del linguaggio.`, line);
    if (piece.kind !== 'space' && piece.kind !== 'comment') out.push({ ...piece, line });
    line += piece.text.split('\n').length - 1;
  }
  out.push({ kind: 'end', text: '', line });
  return out;
}
