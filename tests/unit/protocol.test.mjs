// The language and the search: errors with their line, and protocols of which the literature says whether they hold.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { describe } from '../../site/assets/protocol/drawing.mjs';
import { attack, deceived, intended } from '../../site/assets/protocol/run.mjs';
import { search } from '../../site/assets/protocol/search.mjs';
import { idOf } from '../../site/assets/protocol/terms.mjs';

const refuse = (text, line, message) =>
  assert.throws(
    () => compile(text),
    error => error.name === 'ProgramError' && error.line === line && message.test(error.message),
    text,
  );
/** The verdicts, in the order of the properties: the length of the attack, or zero. */
function verdicts(text) {
  const program = compile(text);
  const { claims, complete } = search(program);
  assert.ok(complete, 'ricerca interrotta');
  return claims.map(found => (found.events ? attack(program, found).arrows.length : 0));
}
const TWO = 'agent A, B;\nnonce Na by A;\nnonce Nb by B;\n';
const GOALS = 'secret Nb between A, B;\nA authenticates B on Na;\nB authenticates A on Nb;\n';
const NS = TWO + 'A -> B : {Na, A}pk(B);\nB -> A : {Na, Nb}pk(A);\nA -> B : {Nb}pk(B);\n' + GOALS;
const NSL = NS.replace('{Na, Nb}', '{Na, Nb, B}');

test('ogni errore dice la riga e il motivo', () => {
  refuse('', 1, /alcun messaggio/);
  refuse('agent A, B;\nnonce Na by A\nA -> B : Na;', 2, /Manca «;»/);
  refuse('agent A, B;\nA -> B : Nz;', 2, /Nz non è stato dichiarato/);
  refuse('agent A, E;', 1, /avversario/);
  refuse('agent A, A;', 1, /già usato/);
  refuse('agent A, secret;', 1, /parola del linguaggio/);
  refuse('agent A, B;\nnonce Na by A;\nA -> B : {Na}Na;', 3, /non è una chiave/);
  refuse('agent A, B;\nnonce Nb by B;\nA -> B : Nb;', 3, /non conosce Nb/);
  refuse('agent A, B;\nA -> A : A;', 2, /diversi/);
  refuse('agent A, B, C;\nA -> B : A;\nB -> C : A;', 3, /non sa ancora chi sia C/);
  refuse(
    'agent A, B;\nnonce Na by A;\nA -> B : h(Na);\nsecret Na between A, B;',
    4,
    /non viene mai a conoscenza/,
  );
  refuse('agent A, B;\nA -> B : A;\nsessions 9;', 3, /da 1 a 3/);
  refuse('agent A, B; A -> B : A § B;', 1, /non fa parte/);
  refuse('agent A, B;\nkey K by A;\nnonce Na by A;\nA -> B : {Na}K;\nA -> B : {K}pk(B);', 5, /soltanto ora/);
});
test('commenti e spazi non cambiano il protocollo', () => {
  const plain = compile(NS);
  const spaced = compile(NS.replaceAll(';', ' ; // nota\n').replace('agent', '/* due\nrighe */ agent'));
  assert.deepEqual(
    spaced.messages.map(({ term }) => idOf(term)),
    plain.messages.map(({ term }) => idOf(term)),
  );
  assert.deepEqual(
    plain.claims.map(({ text }) => text),
    ['secret Nb between A, B', 'A authenticates B on Na', 'B authenticates A on Nb'],
  );
});

test('Needham e Schroeder, 1978: l’attacco di Lowe, in sei messaggi', () => {
  assert.deepEqual(verdicts(NS), [5, 0, 6]);
  const program = compile(NS);
  const run = attack(program, search(program).claims[2]);
  assert.deepEqual(run.lanes, ['A', 'E', 'B']);
  assert.deepEqual(run.arrows.map(describe), [
    'A → E : {Na, A}pk(E)',
    'E (A) → B : {Na, A}pk(B)',
    'B → E (A) : {Na, Nb}pk(A)',
    'E → A : {Na, Nb}pk(A)',
    'A → E : {Nb}pk(E)',
    'E (A) → B : {Nb}pk(B)',
  ]);
  const last = run.moments.at(-1);
  assert.deepEqual(
    last.actors.map(actor => deceived(last, actor, program)),
    [null, 'A'],
  );
});
test('la correzione di Lowe regge, anche con due sessioni', () => {
  assert.deepEqual(verdicts(NSL), [0, 0, 0]);
  assert.deepEqual(verdicts(NSL + 'sessions 2;'), [0, 0, 0]);
  assert.deepEqual(verdicts(NS + 'sessions 2;'), [5, 0, 6]);
});
test('una firma vale per chiunque, finché non nomina il destinatario', () => {
  const signed = message => `agent A, B; nonce Na by A; A -> B : ${message}; B authenticates A on Na;`;
  assert.deepEqual(verdicts(signed('{Na}sk(A)')), [2]);
  assert.deepEqual(verdicts(signed('{{Na}sk(A)}pk(B)')), [2]);
  assert.deepEqual(verdicts(signed('{Na, B}sk(A)')), [0]);
});
test('un messaggio firmato si può ripetere, una risposta a una sfida no', () => {
  const twice = 'B authenticates A on Na once; sessions 2;';
  assert.deepEqual(verdicts(`agent A, B; nonce Na by A; A -> B : {Na, B}sk(A); ${twice}`), [2]);
  assert.deepEqual(
    verdicts(
      `${TWO} A -> B : A; B -> A : Nb; A -> B : {Nb, B}sk(A); B authenticates A on Nb once; sessions 2;`,
    ),
    [0],
  );
});
test('Woo e Lam, 1994: B restituisce ciò che non può aprire, e l’avversario se ne serve', () => {
  const protocol = (third, last) =>
    `agent A, B; server S; nonce Nb by B; A -> B : A; B -> A : Nb; A -> B : {${third}}shared(A, S);
     B -> S : {A, {${third}}shared(A, S)}shared(B, S); S -> B : {${last}}shared(B, S); B authenticates A on Nb;`;
  const program = compile(protocol('Nb', 'A, Nb'));
  // B receives its own number where it expects a closed message, and closes it as the server would have done.
  assert.deepEqual(attack(program, search(program).claims[0]).arrows.map(describe), [
    'E (A) → B : A',
    'B → E (A) : Nb',
    'E (A) → B : Nb',
    'B → E (S) : {A, Nb}shared(B, S)',
    'E (S) → B : {A, Nb}shared(B, S)',
  ]);
  assert.deepEqual(verdicts(protocol('Nb', 'A, Nb, S')), [8], 'il server non sa a chi A si rivolgesse');
  assert.deepEqual(verdicts(protocol('Nb, B', 'A, Nb, S')), [0]);
});
test('Woo e Lam: una risposta senza nome vale per chiunque, e l’avversario compone la propria', () => {
  // The attack of Abadi: B speaks with E and, as it believes, with A. What E closes with its own key B cannot open.
  const program =
    compile(`agent A, B; server S; nonce Nb by B; A -> B : A; B -> A : Nb; A -> B : {B, Nb}shared(A, S);
    B -> S : {A, {B, Nb}shared(A, S)}shared(B, S); S -> B : {Nb}shared(B, S); B authenticates A on Nb; sessions 2;`);
  const [found] = search(program, { limit: 30000, work: Infinity }).claims;
  const messages = attack(program, found).arrows.map(describe);
  assert.equal(messages.length, 9);
  assert.deepEqual(messages.slice(-3), [
    'E → B : {B, Nb#1}shared(E, S)',
    'B → S : {E, {B, Nb#1}shared(E, S)}shared(B, S)',
    'S → B : {Nb#1}shared(B, S)',
  ]);
});
test('con un server: Needham e Schroeder a chiave segreta, Otway e Rees', () => {
  assert.deepEqual(
    verdicts(`agent A, B; server S; nonce Na by A; nonce Nb by B; key K by S;
      A -> S : A, B, Na; S -> A : {Na, B, K, {K, A}shared(B, S)}shared(A, S); A -> B : {K, A}shared(B, S);
      B -> A : {Nb}K; A -> B : {Nb, Nb}K; secret K between A, B; B authenticates A on K; A authenticates B on K;`),
    [0, 0, 0],
  );
  assert.deepEqual(
    verdicts(`agent A, B; server S; nonce M, Na by A; nonce Nb by B; key K by S;
      A -> B : M, A, B, {Na, M, A, B}shared(A, S);
      B -> S : M, A, B, {Na, M, A, B}shared(A, S), {Nb, M, A, B}shared(B, S);
      S -> B : M, {Na, K}shared(A, S), {Nb, K}shared(B, S); B -> A : M, {Na, K}shared(A, S);
      secret K between A, B;`),
    [0],
  );
});
test('una vecchia chiave compromessa: l’attacco di Denning e Sacco, 1981, e la correzione con l’ora', () => {
  const head = 'agent A, B;\nserver S;\nkey Kab by S;\n';
  const old =
    head +
    'nonce Na by A;\nnonce Nb by B;\nA -> S : A, B, Na;\nS -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);\n' +
    'A -> B : {Kab, A}shared(B, S);\nB -> A : {Nb}Kab;\nA -> B : {h(Nb)}Kab;\n' +
    'secret Kab between A, B;\nA authenticates B on Nb;\nB authenticates A on Nb;\n';
  assert.deepEqual(verdicts(old), [0, 0, 0]);
  assert.deepEqual(verdicts(old + 'leaked Kab;'), [3, 0, 3]);
  const program = compile(old + 'leaked Kab;');
  const run = attack(program, search(program).claims[0]);
  assert.equal(describe(run.arrows[0]), 'E (A) → B : {Kab#0, A}shared(B, S)');
  assert.deepEqual(
    [...new Set([...run.moments[0].adversary.known.values()].map(({ origin }) => origin.rule))].sort(),
    ['initial', 'leaked', 'open', 'part', 'past'],
  );
  const dated =
    head +
    'time T;\nleaked Kab;\nA -> S : A, B;\nS -> A : {B, Kab, T, {Kab, A, T}shared(B, S)}shared(A, S);\n' +
    'A -> B : {Kab, A, T}shared(B, S);\nsecret Kab between A, B;\nB authenticates A on Kab;\n';
  assert.deepEqual(verdicts(dated), [0, 0]);
  // Without the time in the ticket the old one is accepted again.
  assert.deepEqual(verdicts(dated.replaceAll('{Kab, A, T}', '{Kab, A}')), [1, 1]);
});
test('l’ora e il passato: che cosa si può dichiarare', () => {
  refuse('agent A, B;\ntime T;\nleaked T;\nA -> B : A;', 3, /è l’ora/);
  refuse('agent A, B;\nleaked K;\nA -> B : A;', 2, /K non è stato dichiarato/);
  refuse('agent A, B;\ntime A;', 2, /già usato/);
  refuse('agent A, B;\ntime T;\nA -> B : {A}T;', 3, /non è una chiave/);
  // The time is known to all, the past values only to who has recorded them.
  const program = compile('agent A, B;\ntime T;\nnonce Na by A;\nleaked Na;\nA -> B : {Na, T}pk(B);');
  const known = [...intended(program).moments[0].adversary.known.keys()];
  for (const one of ['T', 'Na#0', '{Na#0, T#0}pk(B)']) assert.ok(known.includes(one), one);
  assert.ok(!known.includes('T#0'));
});
test('ogni messaggio di un attacco si può ricavare da ciò che l’avversario conosceva prima', () => {
  for (const text of [
    NS,
    NS + 'sessions 2;',
    'agent A, B; nonce Na by A; A -> B : {Na}sk(A); B authenticates A on Na;',
  ]) {
    const program = compile(text);
    for (const found of search(program).claims.filter(({ events }) => events)) {
      const run = attack(program, found);
      run.arrows.forEach(({ from, term }, i) => {
        if (from === 'E') assert.ok(run.moments[i].adversary.makes(term), `${i}: ${idOf(term)}`);
      });
    }
  }
});
test('nell’esecuzione prevista tutti concludono e nessuno è ingannato', () => {
  const program = compile(NSL);
  const run = intended(program);
  assert.deepEqual(run.lanes, ['A', 'B']);
  assert.equal(run.arrows.length, 3);
  const last = run.moments.at(-1);
  for (const actor of last.actors) {
    assert.equal(actor.at, actor.total);
    assert.equal(deceived(last, actor, program), null);
  }
  assert.equal(last.adversary.makes(['nonce', 'Nb']), false);
});
test('una ricerca troppo ampia si ferma e lo dice', () => {
  const result = search(compile(NSL + 'sessions 2;'), { limit: 100 });
  assert.equal(result.complete, false);
  assert.deepEqual(new Set(result.claims.map(({ verdict }) => verdict)), new Set(['unknown']));
});
