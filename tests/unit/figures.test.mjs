// What the figures show, compared with what the search finds.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../support/files.mjs';
import { MESSAGES } from '../../site/assets/figures/protocols/middle.mjs';
import { CORNERS, MOMENTS as RAISED, reached } from '../../site/assets/figures/protocols/exponents.mjs';
import { Knowledge } from '../../site/assets/protocol/knowledge.mjs';
import { power } from '../../site/assets/protocol/terms.mjs';
import { MESSAGES as SHAKEN } from '../../site/assets/figures/protocols/handshake.mjs';
import { MESSAGES as REPLACED } from '../../site/assets/figures/protocols/substitute.mjs';
import { MESSAGES as RELAYED } from '../../site/assets/figures/protocols/relay.mjs';
import { MESSAGES as GRANTED } from '../../site/assets/figures/protocols/ticket.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { attack, intended } from '../../site/assets/protocol/run.mjs';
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
test('la figura del ripetitore trasporta i messaggi del protocollo a domanda e risposta, senza alterarli', () => {
  const lesson = readLesson(read('content/it/lessons/1/02-domanda-e-risposta.md'));
  const program = compile(lesson.blocks.find(({ kind }) => kind === 'example').text);
  assert.deepEqual(
    RELAYED,
    intended(program).arrows.map(({ from, to, term }) => [from, to, idOf(term)]),
  );
});
test('la figura del biglietto segue lo scambio di Kerberos della lezione', () => {
  const lesson = readLesson(read('content/it/lessons/1/03-server-fidati.md'));
  const program = compile(lesson.blocks.findLast(({ kind }) => kind === 'example').text);
  assert.deepEqual(
    GRANTED,
    intended(program).arrows.map(({ from, to }) => [from, to]),
  );
});
test('la figura della sostituzione contiene i cinque messaggi dell’attacco alla prima correzione', () => {
  const lesson = readLesson(read('content/it/lessons/1/04-woo-e-lam.md'));
  const program = compile(lesson.blocks.find(({ kind }) => kind === 'example').text);
  assert.deepEqual(
    REPLACED,
    attack(program, search(program).claims[0]).arrows.map(({ from, to, term }) => [from, to, idOf(term)]),
  );
});
test('la figura degli esponenti raggiunge gli stessi elementi che l’avversario del laboratorio sa calcolare', () => {
  const nonce = name => ['nonce', name];
  let reachable = 0;
  for (const moment of RAISED.slice(1)) {
    const known = new Knowledge([
      ...moment.exponents.map(nonce),
      ...moment.heard.map(group => power(group.map(nonce))),
    ]);
    // g itself is not a term of the laboratory: every other corner is.
    for (const corner of CORNERS.filter(one => one.length)) {
      assert.equal(reached(moment, corner), known.makes(power(corner.map(nonce))), `${moment.who} ${corner}`);
      reachable += reached(moment, corner);
    }
  }
  assert.equal(reachable, 3 + 3 + 5 + 3);
});
test('la figura della stretta di mano segue il primo programma della lezione su TLS 1.3', () => {
  const lesson = readLesson(read('content/it/lessons/1/06-tls.md'));
  const program = compile(lesson.blocks.find(({ kind }) => kind === 'example').text);
  assert.deepEqual(
    SHAKEN,
    intended(program).arrows.map(({ from, to }) => [from, to]),
  );
});
test('il problema della finestra: quattro codici bastano, tre no', () => {
  // The rule of the lock, on a counter small enough to try every set of codes.
  const endless = (codes, size, near, far) => {
    const known = new Set(codes);
    const next = from =>
      codes.filter(code => {
        const step = (code - from + size) % size;
        const pair = (step - 1 + size) % size;
        return (
          (step >= 1 && step <= near) || (pair > near && pair <= far && known.has((code - 1 + size) % size))
        );
      });
    const seen = new Map();
    const loops = code => {
      if (seen.has(code)) return seen.get(code) === 'open';
      seen.set(code, 'open');
      const found = next(code).some(loops);
      seen.set(code, 'closed');
      return found;
    };
    return codes.some(code => !seen.has(code) && loops(code));
  };
  assert.ok(endless([0, 1, 20000, 20001, 40000, 40001], 65536, 16, 32767));
  assert.ok(endless([0, 1, 32768, 32769], 65536, 16, 32767));
  assert.ok(endless([0, 1, 16, 17], 32, 2, 15));
  for (let a = 1; a < 32; a++)
    for (let b = a; b < 32; b++) assert.ok(!endless([...new Set([0, a, b])], 32, 2, 15), `${a} ${b}`);
});
