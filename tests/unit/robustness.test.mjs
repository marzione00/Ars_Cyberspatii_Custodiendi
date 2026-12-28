// What a user can write or receive: whatever the text, the compiler answers with a program or with an explained error,
// the search ends, and the text of a lesson never becomes active markup.
import test from 'node:test';
import assert from 'node:assert/strict';
import { markdownMarkup } from '../../site/assets/common/markdown.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { languageOf } from '../../site/assets/lab/languages/index.mjs';
import { check } from '../../site/assets/lab/lessons/check.mjs';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { search } from '../../site/assets/protocol/search.mjs';
import { random } from '../support/random.mjs';

const WORDS =
  'agent server nonce key by sessions secret between authenticates on once pk sk shared h exp A B S E Na Nb K -> : ; , { } ( ) 1 2 3 99 // /* */ \n è 量 " # constructor __proto__ toString'.split(
    ' ',
  );
test('nessun testo fa fallire il compilatore in un modo non previsto', () => {
  const next = random(2026);
  const pick = list => list[Math.floor(next() * list.length)];
  let good = 0;
  for (let k = 0; k < 20000; k++) {
    const begin = k % 2 ? 'agent A, B; nonce Na by A; nonce Nb by B; key K by A;\n' : '';
    const parts = ['A -> B : ', 'B -> A : ', '{Na}pk(B);', '{Nb, A}K;', 'Na;', 'Na, ', '{K}pk(B);', 'h(Na);'];
    const text =
      begin + Array.from({ length: 1 + next() * 8 }, () => pick(k % 3 && k % 2 ? parts : WORDS)).join(' ');
    try {
      search(compile(text), { limit: 200 });
      good++;
    } catch (error) {
      assert.equal(error.name, 'ProgramError', `${JSON.stringify(text)}\n${error.stack}`);
      assert.ok(Number.isInteger(error.line) && error.line >= 1 && error.message, JSON.stringify(text));
    }
  }
  assert.ok(good > 50, `${good} programmi validi`);
});
test('i testi costruiti per bloccare il compilatore vengono fermati subito', () => {
  for (const text of [
    'agent A, B; A -> B : ' + '{'.repeat(9000),
    'agent A, B; A -> B : ' + 'h('.repeat(9000),
    'agent A, B; ' + 'A -> B : A; '.repeat(1500),
    'agent ' + Array.from({ length: 3000 }, (_, i) => 'A' + i).join(',') + ';',
    '/*'.repeat(9000),
    'A'.repeat(30000),
  ]) {
    const start = performance.now();
    assert.throws(() => compile(text), { name: 'ProgramError' }, text.slice(0, 60));
    assert.ok(performance.now() - start < 1000, text.slice(0, 60));
  }
});
test('la verifica di un esercizio respinge un testo qualunque senza interrompersi', () => {
  const exercise = {
    rules: [],
    solution: 'agent A, B; nonce Na by A; A -> B : {Na}pk(B); secret Na between A, B;',
  };
  for (const text of ['', 'agent', 'agent A;', '/*', '"', 'agent A, B; A -> B : A;'])
    assert.equal(check(text, exercise, languageOf({ id: '1' })).passed, false, text);
});
test('il testo di una lezione resta testo', () => {
  for (const hostile of [
    '<img src=x onerror=alert(1)>',
    '[x](javascript:alert(1))',
    '`<script>`',
    '$\\text{<b>}$',
    '**<svg/onload=1>**',
    '| <i> | b |\n|---|---|\n| <u> | c |',
  ])
    assert.doesNotMatch(markdownMarkup(hostile), /<(?:img|script|svg|b|i|u|a)\b/i, hostile);
});
test('una formula sbagliata resta testo', () => {
  for (const wrong of ['\\frac{1', '{', 'x'.repeat(2000)])
    assert.match(mathMarkup(wrong), /^<code>/, wrong.slice(0, 20));
});
