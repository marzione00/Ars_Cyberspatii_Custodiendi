// The lessons, in both languages: every program is submitted to the search, and what it finds is compared with what the
// text declares; the solution of every exercise is accepted, the starting text and the wrong answers are refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { NAMES as EXPERIMENTS } from '../../site/assets/experiments/index.mjs';
import { NAMES } from '../../site/assets/figures/index.mjs';
import { languageOf } from '../../site/assets/lab/languages/index.mjs';
import { check } from '../../site/assets/lab/lessons/check.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';
import { MODULES, READY, SECTIONS } from '../../site/assets/lab/modules.mjs';

const files = folder =>
  readdirSync(new URL(folder, SITE), { recursive: true })
    .filter(name => name.endsWith('.md'))
    .map(name => folder + name)
    .sort();
const every = blocks => blocks.flatMap(block => [block, ...(block.blocks ?? [])]);

for (const language of ['it', 'en'])
  test(`${language}: programmi, esiti ed esercizi`, () => {
    for (const file of files(`content/${language}/lessons/`)) {
      const [, , , id, name] = file.split('/');
      const tongue = languageOf({ id }, name);
      const views = [null, 'results', ...tongue.views.map(({ id }) => id)];
      for (const block of every(readLesson(read(file)).blocks)) {
        if (block.kind === 'figure')
          assert.ok(NAMES.includes(block.name) && block.text, `${file}: ${block.name}`);
        if (block.kind === 'experiment')
          assert.ok(EXPERIMENTS.includes(block.name) && block.text, `${file}: ${block.name}`);
        if (block.kind === 'question') assert.ok(block.answer.split(' ').length > 60, `${file}#${block.id}`);
        if (block.kind === 'example') {
          const where = `${file}: ${block.text.split('\n')[0]}`;
          assert.ok(views.includes(block.view), where);
          const program = tongue.compile(block.text);
          const { claims, complete } = tongue.search(program);
          assert.ok(complete, where);
          assert.deepEqual(
            block.expected,
            claims.map(found => ({
              claim: found.claim.text,
              verdict: found.verdict,
              length: tongue.length(program, found),
            })),
            where,
          );
        }
        if (block.kind === 'exercise') {
          const where = `${file}#${block.id}`;
          assert.ok(block.hints.length && block.wrong.length, where);
          assert.ok(check(block.solution, block, tongue).passed, where);
          for (const wrong of [block.start, ...block.wrong])
            assert.equal(check(wrong, block, tongue).passed, false, `${where}: risposta sbagliata accettata`);
        }
      }
    }
  });
test('un esercizio accetta le soluzioni equivalenti e difende i propri vincoli', () => {
  const exercise = readLesson(read('content/it/lessons/1/01-needham-schroeder.md')).blocks.find(
    ({ kind }) => kind === 'exercise',
  );
  const answer = (message, more = 'B authenticates A on Na;') =>
    check(`agent A, B; nonce Na by A; A -> B : ${message}; ${more}`, exercise, languageOf({ id: '1' }));
  assert.ok(answer('{B, Na}sk(A)').passed);
  assert.ok(answer('{{A, B, Na}sk(A)}pk(B)').passed);
  assert.match(answer('{Na, B}sk(A)', '').message, /Manca la proprietà/);
  assert.match(answer('{Na, B}sk(A); B -> A : Na').message, /un solo messaggio/);
  assert.match(answer('{Na, B}sk(C)').message, /Riga 1/);
  assert.match(
    check('agent A, B, C; nonce Na by A; A -> B : {Na, B}sk(A);', exercise, languageOf({ id: '1' })).message,
    /partecipanti/,
  );
});
test('ogni formula usa soltanto la notazione prevista', () => {
  for (const file of files('content/')) {
    const text = read(file).replace(/^```[^]*?^```$/gm, '');
    for (const [, shown, inline] of text.matchAll(/\$\$([^]+?)\$\$|\$([^$\n]+)\$/g)) {
      const made = mathMarkup((shown ?? inline).trim());
      assert.ok(made.startsWith('<math') && !made.includes('\\'), `${file}: ${shown ?? inline}`);
    }
  }
});
test('le parti annunciate non hanno lezioni, quelle pronte ne hanno', () => {
  assert.deepEqual(
    readdirSync(new URL('content/it/lessons/', SITE)).sort(),
    READY.map(({ id }) => id).sort(),
  );
  assert.deepEqual(
    SECTIONS.flatMap(({ ids }) => ids),
    MODULES.map(({ id }) => id),
  );
  const symbols = new Set(
    [...read('assets/images/symbols.svg').matchAll(/<symbol id="([^"]+)"/g)].map(([, id]) => id),
  );
  for (const { symbol } of MODULES) assert.ok(symbols.has(symbol), symbol);
  for (const { id } of READY)
    for (const lesson of JSON.parse(read(`content/it/lessons/${id}/indice.json`)))
      assert.ok(symbols.has(lesson.simbolo), lesson.file);
});
test('i disegni della pagina di ingresso sono ciò che la ricerca trova', () => {
  const programs = [
    ...read('index.html').matchAll(/<figure(?: data-language="(\w+)")? data-program="([^"]*)"/g),
  ];
  const drawn = READY.filter(({ id }) =>
    files(`content/it/lessons/${id}/`).some(file => read(file).includes('```esempio')),
  );
  assert.equal(programs.length, drawn.length);
  programs.forEach(([, name, text], i) => {
    const language = languageOf(drawn[i]);
    assert.equal(name === 'permissions', language === languageOf({ id: 'modelli' }));
    const program = language.compile(text.replaceAll('&#10;', '\n').replaceAll('&gt;', '>'));
    assert.equal(language.search(program).claims[0].verdict, 'attack');
  });
});
