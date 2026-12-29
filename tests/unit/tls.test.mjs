// TLS 1.3 in the language of the protocols: labels and anonymous clients, the attacks of the lesson, and the numbers of its
// problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { describe } from '../../site/assets/protocol/drawing.mjs';
import { attack, deceived } from '../../site/assets/protocol/run.mjs';
import { search } from '../../site/assets/protocol/search.mjs';
import { random } from '../support/random.mjs';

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
const messages = (text, place = 0) => {
  const program = compile(text);
  return attack(program, search(program).claims[place]).arrows.map(describe);
};
const HEAD =
  'agent C, S;\nlabel fromC, fromS;\nnonce Nc by C;\nnonce x by C;\nnonce Ns by S;\nnonce y by S;\nnonce M by C;\n';
const FULL =
  'C -> S : Nc, exp(x);\nS -> C : Ns, exp(y), {S, {Nc, exp(x), Ns, exp(y)}sk(S)}h(fromS, exp(x, y), Nc, Ns);\n' +
  'C -> S : {M}h(fromC, exp(x, y), Nc, Ns);\n';

test('label e anonymous: che cosa si può dichiarare', () => {
  refuse('agent C, S;\nlabel L;\nleaked L;\nC -> S : L;', 3, /è un’etichetta/);
  refuse(
    'agent C, S;\nserver T;\nanonymous T;\nC -> S : C;',
    3,
    /Soltanto un partecipante dichiarato con agent/,
  );
  refuse(`agent C, S;\nanonymous C;\nnonce M by C;\nC -> S : M;\nS authenticates C on M;`, 5, /C è anonimo/);
  refuse('agent C, S;\nlabel S;', 2, /già usato/);
  // A label is known to everybody, and is the same in a past execution.
  const program = compile(
    'agent C, S;\nlabel L;\nnonce M by C;\nC -> S : {L, M}pk(S);\nleaked M;\nsecret M between C, S;',
  );
  const [found] = search(program).claims;
  assert.equal(describe(attack(program, found).arrows[0]), 'E (C) → S : {L, M#0}pk(S)');
});
test('la stretta di mano: con il client anonimo regge, senza la dichiarazione chiunque può presentarsi come client', () => {
  const claims = 'secret M between C, S;\nC authenticates S on Nc;';
  assert.deepEqual(verdicts(`${HEAD}anonymous C;\n${FULL}${claims}`), [0, 0]);
  assert.deepEqual(verdicts(`${HEAD}${FULL}secret M between C, S;\nS authenticates C on M;`), [3, 3]);
  // Without the signature the adversary sits in the middle.
  assert.deepEqual(
    verdicts(`${HEAD}anonymous C;\n${FULL.replace('{Nc, exp(x), Ns, exp(y)}sk(S)', 'Ns')}${claims}`),
    [3, 3],
  );
  // With the signature on its own element only, an exponent of the past is enough.
  const own = FULL.replace('{Nc, exp(x), Ns, exp(y)}sk(S)', '{Ns, exp(y)}sk(S)');
  assert.deepEqual(verdicts(`${HEAD}anonymous C;\n${own}leaked y;\n${claims}`), [3, 3]);
  assert.deepEqual(verdicts(`${HEAD}anonymous C;\n${FULL}leaked y;\n${claims}`), [0, 0]);
});
test('con l’interlocutore anonimo nessuno è ingannato sul suo nome', () => {
  const plain = compile(`${HEAD}${FULL}S authenticates C on M;`);
  const run = attack(plain, search(plain).claims[0]);
  const last = run.moments.at(-1);
  const server = last.actors.find(({ role }) => role === 'S');
  assert.equal(deceived(last, server, plain), 'C');
  // The same moment, read by a program in which the server knows that it cannot know.
  assert.equal(deceived(last, server, compile(`${HEAD}anonymous C;\n${FULL}`)), null);
});
test('una chiave per verso: la conferma del server rispedita al server', () => {
  const psk = (fromS, fromC) =>
    `agent C, S;\nlabel fromC, fromS;\nnonce Nc by C;\nnonce x by C;\nnonce Ns by S;\nnonce y by S;
     C -> S : C, Nc, exp(x);\nS -> C : Ns, exp(y), h(${fromS}shared(C, S), exp(x, y), Nc, Ns);
     C -> S : h(${fromC}shared(C, S), exp(x, y), Nc, Ns);\nS authenticates C on Nc;\nC authenticates S on Ns;`;
  assert.deepEqual(messages(psk('', '')), [
    'E (C) → S : C, Ne, exp(Ne)',
    'S → E (C) : Ns, exp(y), h(shared(C, S), exp(Ne, y), Ne, Ns)',
    'E (C) → S : h(shared(C, S), exp(Ne, y), Ne, Ns)',
  ]);
  assert.deepEqual(verdicts(psk('fromS, ', 'fromC, ')), [0, 0]);
  assert.deepEqual(verdicts(psk('fromS, ', 'fromS, ')), [3, 0]);
  assert.deepEqual(verdicts(psk('C, ', 'C, ')), [3, 0]);
});
test('dati in anticipo: ripetuti nella stessa finestra o da una registrazione, e accolti soltanto dopo la risposta del server', () => {
  const head = 'agent C, S;\nlabel early, fromC, fromS;\nnonce Nc by C;\nnonce Ns by S;\nnonce M by C;\n';
  const early =
    'C -> S : C, Nc, {M}h(early, shared(C, S), Nc);\nS -> C : Ns, h(fromS, shared(C, S), Nc, Ns);\n';
  assert.deepEqual(verdicts(`${head}${early}secret M between C, S;\nS authenticates C on M;`), [0, 0]);
  const program = compile(`${head}${early}S authenticates C on M once;\nsessions 2;`);
  const [found] = search(program).claims;
  assert.equal(attack(program, found).arrows.length, 4);
  const claims = 'leaked Nc;\nsecret M between C, S;\nS authenticates C on M;';
  assert.deepEqual(verdicts(`${head}${early}${claims}`), [0, 2]);
  const later =
    'C -> S : C, Nc;\nS -> C : Ns, h(fromS, shared(C, S), Nc, Ns);\nC -> S : {M}h(fromC, shared(C, S), Nc, Ns);\n';
  assert.deepEqual(verdicts(`${head}${later}${claims}`), [0, 0]);
  // The server may also wait for the confirmation of the client before acting, as RFC 8470 allows.
  const waiting = `${early}C -> S : h(fromC, shared(C, S), Nc, Ns);\n`;
  assert.deepEqual(verdicts(`${head}${waiting}${claims}`), [0, 0]);
});
test('il problema della memoria: i conti, e un filtro di Bloom senza falsi negativi', () => {
  assert.equal(1000 * 604800 * 32, 19353600000);
  const [n, m, k] = [1e4, 2 ** 17, 9];
  const p = (1 - Math.exp((-k * n) / m)) ** k;
  assert.ok(Math.abs(p - 0.0018) < 0.0001, String(p));
  assert.ok(Math.abs((m / n) * Math.LN2 - 9.1) < 0.05);
  // A filter of the same size, filled with ten thousand random messages: the error is near the estimate.
  const next = random(1970);
  const bits = new Uint8Array(m);
  const places = () => Array.from({ length: k }, () => Math.floor(next() * m));
  const seen = Array.from({ length: n }, places);
  for (const one of seen) for (const place of one) bits[place] = 1;
  assert.ok(
    seen.every(one => one.every(place => bits[place])),
    'una ripetizione è sempre riconosciuta',
  );
  let wrong = 0;
  for (let i = 0; i < 1e5; i++) wrong += places().every(place => bits[place]);
  assert.ok(wrong > 120 && wrong < 250, `${wrong} falsi positivi su centomila`);
});

test('la proposizione sui dati anticipati: con la memoria di w secondi e l’età entro w/2, nessuna copia passa due volte', () => {
  const next = random(8446);
  const w = 10;
  for (let trial = 0; trial < 300; trial++) {
    // Tickets issued at random instants; each first message declares an age, and the adversary replays copies at any time.
    const issued = next() * 100;
    const age = next() * 50;
    const deliveries = Array.from({ length: 12 }, () => issued + age + (next() - 0.5) * 4 * w).sort(
      (a, b) => a - b,
    );
    const remembered = [];
    let accepted = 0;
    for (const at of deliveries) {
      while (remembered.length && remembered[0] < at - w) remembered.shift();
      const fresh = Math.abs(at - issued - age) <= w / 2;
      if (fresh && !remembered.length) {
        accepted++;
        remembered.push(at);
      }
    }
    assert.ok(accepted <= 1, `prova ${trial}`);
  }
});

test('la proposizione sulla domanda: con q risposte registrate la ripetizione riesce al più con probabilità q/2^n', () => {
  const next = random(1978);
  const n = 8;
  for (const q of [1, 5, 40]) {
    const recorded = new Set();
    while (recorded.size < q) recorded.add(Math.floor(next() * 2 ** n));
    let hits = 0;
    const trials = 40000;
    for (let i = 0; i < trials; i++) if (recorded.has(Math.floor(next() * 2 ** n))) hits++;
    const bound = q / 2 ** n;
    assert.ok(hits / trials <= bound + 4 * Math.sqrt(bound / trials) + 1e-3, `q = ${q}`);
  }
  assert.ok(Math.abs(1e9 / 2 ** 64 - 5.4e-11) < 0.05e-11);
});
