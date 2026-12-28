// From the text to the program: variables with a level, assignments, choices, loops.
//
//   compile(text) → { names, levels, body, starts, claims }
//
//   names      the variables, in the order of the text; levels: by name, «secret» or «public»
//   body       the statements: { kind: 'set', name, value, line }, { kind: 'if', test, then, other, line },
//              { kind: 'while', test, body, line }
//   value      { kind: 'number', value }, { kind: 'name', name }, { kind: 'pair', sign, left, right }
//   test       a list of comparisons that must all hold: { no, sign, left, right }
//   starts     the initial values that the program asks to follow, one or two, by name; the others are 0
//   claims     { kind: 'certified', 'results' or 'halting', text, line }
import { it } from '../common/i18n.mjs';
import { Reader } from '../common/program.mjs';

export const RESERVED = {
  keyword: ['secret', 'public', 'if', 'then', 'else', 'while', 'do', 'and', 'not'],
  claim: ['certified', 'same', 'results', 'halting'],
  function: ['run'],
  signs: [':=', '<=', '>=', '!=', '<', '>', '=', '+', '-', '*', ';', ',', '{', '}', '(', ')'],
};
const WORDS = new Set([...RESERVED.keyword, ...RESERVED.claim, ...RESERVED.function]);
/** The numbers go from 0 to SIZE − 1, and after the last one they begin again. */
export const SIZE = 8;
const LIMITS = { names: 5, statements: 60, depth: 12 };
const COMPARE = ['=', '!=', '<', '>', '<=', '>='];

export const compile = text => new FlowReader(text).program();

class FlowReader extends Reader {
  constructor(text) {
    super(text, RESERVED.signs);
    this.levels = {};
    this.starts = [];
    this.claims = [];
    this.count = 0;
  }
  program() {
    const body = [];
    while (!this.ended) {
      const { line } = this.word;
      if (this.is('secret') || this.is('public')) this.declare(this.list[this.at++].text);
      else if (this.take('run')) this.start(line);
      else if (this.is('certified') || this.is('same')) this.claim(line);
      else {
        if (this.claims.length) this.fail(it`Le proprietà si scrivono dopo l’ultima istruzione.`);
        body.push(...this.statement(0));
      }
    }
    const { levels, starts, claims } = this;
    const names = Object.keys(levels);
    if (!names.length)
      this.fail(it`Il programma non dichiara variabili.`, it`Per esempio: secret pin; public answer;`, 1);
    return { names, levels, body, starts, claims };
  }
  close() {
    this.expect(';', it`Ogni istruzione finisce con un punto e virgola.`);
  }
  // ---- Variables and properties
  declare(level) {
    const { line } = this.word;
    for (const name of this.names()) {
      if (WORDS.has(name)) this.fail(it`«${name}» è una parola del linguaggio.`, '', line);
      if (Object.hasOwn(this.levels, name)) this.fail(it`${name} è già dichiarato.`, '', line);
      this.levels[name] = level;
    }
    this.close();
    if (Object.keys(this.levels).length > LIMITS.names)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.names} variabili.`, '', line);
  }
  variable() {
    const { line } = this.word;
    const name = this.name();
    if (Object.hasOwn(this.levels, name)) return name;
    return this.fail(
      it`La variabile ${name} non è dichiarata.`,
      it`Una variabile si dichiara con secret o con public.`,
      line,
    );
  }
  start(line) {
    if (this.starts.length === 2)
      this.fail(it`Si possono confrontare due esecuzioni, e non di più.`, '', line);
    const values = {};
    do {
      const name = this.variable();
      this.expect('=', it`I valori iniziali si scrivono così: run pin = 3, guess = 1;`);
      values[name] = this.number();
    } while (this.take(','));
    this.close();
    this.starts.push(values);
  }
  claim(line) {
    let [kind, text] = ['certified', 'certified'];
    if (!this.take('certified')) {
      this.at++;
      kind = this.word.text;
      if (kind !== 'results' && kind !== 'halting')
        this.fail(it`Dopo same va scritto results oppure halting.`);
      this.at++;
      text = 'same ' + kind;
    }
    this.close();
    if (this.claims.some(one => one.kind === kind)) this.fail(it`La proprietà compare due volte.`, '', line);
    this.claims.push({ kind, text, line });
  }

  // ---- Statements
  statement(depth) {
    if (depth > LIMITS.depth) this.fail(it`Le istruzioni sono una dentro l’altra troppe volte.`);
    if (++this.count > LIMITS.statements)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.statements} istruzioni.`);
    const { line } = this.word;
    if (this.take('{')) {
      const all = [];
      while (!this.is('}')) {
        if (this.ended) this.fail(it`Manca la parentesi } che chiude il gruppo.`, '', line);
        all.push(...this.statement(depth + 1));
      }
      this.at++;
      return all;
    }
    if (this.take('if')) {
      const test = this.test();
      this.expect('then', it`Una scelta si scrive così: if pin = guess then answer := 1;`);
      const then = this.statement(depth + 1);
      const other = this.take('else') ? this.statement(depth + 1) : [];
      return [{ kind: 'if', test, then, other, line }];
    }
    if (this.take('while')) {
      const test = this.test();
      this.expect('do', it`Un ciclo si scrive così: while n > 0 do n := n - 1;`);
      return [{ kind: 'while', test, body: this.statement(depth + 1), line }];
    }
    if (this.word.kind !== 'name' || WORDS.has(this.word.text))
      this.fail(it`Un’istruzione non può cominciare con «${this.word.text}».`);
    const name = this.variable();
    this.expect(':=', it`Un assegnamento si scrive così: answer := guess + 1;`);
    const value = this.sum(0);
    this.close();
    return [{ kind: 'set', name, value, line }];
  }
  test() {
    const all = [this.comparison()];
    while (this.take('and')) all.push(this.comparison());
    return all;
  }
  comparison() {
    const no = this.take('not');
    const left = this.sum(0);
    const sign = this.word.text;
    if (!COMPARE.includes(sign))
      this.fail(it`Una condizione confronta due valori.`, it`Per esempio: pin = guess, oppure n > 0.`);
    this.at++;
    return { no, sign, left, right: this.sum(0) };
  }

  // ---- Values
  number() {
    const { kind, text } = this.word;
    if (kind !== 'number') this.fail(it`Qui serve un numero.`);
    if (Number(text) >= SIZE) this.fail(it`I numeri vanno da 0 a ${SIZE - 1}.`);
    this.at++;
    return Number(text);
  }
  sum(depth) {
    let left = this.product(depth);
    while (this.is('+') || this.is('-'))
      left = { kind: 'pair', sign: this.list[this.at++].text, left, right: this.product(depth) };
    return left;
  }
  product(depth) {
    let left = this.single(depth);
    while (this.take('*')) left = { kind: 'pair', sign: '*', left, right: this.single(depth) };
    return left;
  }
  single(depth) {
    if (depth > LIMITS.depth) this.fail(it`Le parentesi sono una dentro l’altra troppe volte.`);
    if (this.take('(')) {
      const inside = this.sum(depth + 1);
      this.expect(')');
      return inside;
    }
    if (this.word.kind === 'number') return { kind: 'number', value: this.number() };
    return { kind: 'name', name: this.variable() };
  }
}

// ---- What a program says, in words
const RANK = { '+': 1, '-': 1, '*': 2 };
/** A value as it is written, with the parentheses that it needs. */
export function shown(value, above = 0) {
  if (value.kind === 'number') return String(value.value);
  if (value.kind === 'name') return value.name;
  const rank = RANK[value.sign];
  const text = `${shown(value.left, rank)} ${value.sign} ${shown(value.right, rank + 1)}`;
  return rank < above ? `(${text})` : text;
}
export const condition = test =>
  test
    .map(({ no, sign, left, right }) => `${no ? 'not ' : ''}${shown(left)} ${sign} ${shown(right)}`)
    .join(' and ');
/** The variables of a value or of a condition, each one once. */
export function reads(part) {
  const all = new Set();
  const visit = one => {
    if (Array.isArray(one)) one.forEach(visit);
    else if (one.kind === 'name') all.add(one.name);
    else if (one.left) [one.left, one.right].forEach(visit);
  };
  visit(part);
  return [...all];
}
