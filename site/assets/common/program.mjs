// What the languages of the laboratory have in common: the words of a text, an error with its line, and a reader that goes
// from one word to the next. The editor uses the same words to colour the text.
import { it } from './i18n.mjs';

export class ProgramError extends Error {
  constructor(message, line, hint = '') {
    super(message);
    this.name = 'ProgramError';
    this.line = line;
    this.hint = hint;
  }
}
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
function words(text) {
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

const LONGEST = 20000;
export class Reader {
  constructor(text) {
    if (text.length > LONGEST) throw new ProgramError(it`Il programma supera ${LONGEST} caratteri.`, 1);
    this.list = words(text);
    this.at = 0;
  }
  get word() {
    return this.list[this.at];
  }
  get ended() {
    return this.word.kind === 'end';
  }
  fail(message, hint, line = this.word.line) {
    throw new ProgramError(message, line, hint);
  }
  is(text) {
    return !this.ended && this.word.text === text;
  }
  take(text) {
    if (!this.is(text)) return false;
    this.at++;
    return true;
  }
  expect(text, hint) {
    if (this.take(text)) return;
    const found = this.ended ? it`la fine del programma` : `«${this.word.text}»`;
    // A missing sign is an error of the line where it should have been.
    const { line } = this.list[Math.max(0, this.at - 1)];
    this.fail(it`Manca «${text}»: al suo posto c’è ${found}.`, hint, line);
  }
  name() {
    if (this.word.kind !== 'name') this.fail(it`Qui serve un nome.`);
    return this.list[this.at++].text;
  }
  names() {
    const all = [this.name()];
    while (this.take(',')) all.push(this.name());
    return all;
  }
  /** Reads a statement with its final sign, and returns how it is written. */
  statementText(read) {
    const from = this.at;
    read();
    const text = this.list.slice(from, this.at).map(word => word.text);
    this.expect(';', it`Ogni istruzione finisce con un punto e virgola.`);
    return text
      .join(' ')
      .replaceAll(' ,', ',')
      .replaceAll(/ ?([()]) ?/g, '$1');
  }
}
