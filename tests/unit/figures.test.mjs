// What the figures show, compared with what the search finds.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../support/files.mjs';
import { MESSAGES } from '../../site/assets/figures/protocols/middle.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { attack } from '../../site/assets/protocol/run.mjs';
import { search } from '../../site/assets/protocol/search.mjs';
import { idOf } from '../../site/assets/protocol/terms.mjs';

test('la figura dell’intermediario contiene i sei messaggi dell’attacco', () => {
  const lesson = readLesson(read('content/it/lessons/1/01-needham-schroeder.md'));
  const program = compile(lesson.blocks.find(({ kind }) => kind === 'example').text);
  const found = search(program).claims.find(({ claim }) => claim.text === 'B authenticates A on Nb');
  assert.deepEqual(
    MESSAGES,
    attack(program, found).arrows.map(({ from, to, term }) => [from, to, idOf(term)]),
  );
});
