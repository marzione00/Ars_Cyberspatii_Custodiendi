// The exchange of Diffie and Hellman in the language of the protocols: how exp() is written and read, the attacks that the
// literature describes, and the search compared with one that offers the adversary more group elements.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { describe } from '../../site/assets/protocol/drawing.mjs';
import { Knowledge } from '../../site/assets/protocol/knowledge.mjs';
import { attack } from '../../site/assets/protocol/run.mjs';
import { search } from '../../site/assets/protocol/search.mjs';
import { agent, idOf, power } from '../../site/assets/protocol/terms.mjs';
import { random } from '../support/random.mjs';

const HEAD = 'agent A, B;\nnonce x by A;\nnonce y by B;\nnonce Na by A;\nnonce Nb by B;\n';
const refuse = (text, line, message) =>
  assert.throws(
    () => compile(text),
    error => error.name === 'ProgramError' && error.line === line && message.test(error.message),
    text,
  );
/** The verdicts, in the order of the properties: the length of the attack, or zero. */
function verdicts(text, options) {
  const program = compile(text);
  const { claims, complete } = search(program, options);
  assert.ok(complete, 'ricerca interrotta');
  return claims.map(found => (found.events ? attack(program, found).arrows.length : 0));
}
const messages = text => {
  const program = compile(text);
  return attack(
    program,
    search(program).claims.find(({ events }) => events),
  ).arrows.map(describe);
};
const compiled = text => {
  try {
    return compile(text);
  } catch {
    return null;
  }
};

test('exp: l’ordine degli esponenti non conta, ed essi sono numeri', () => {
  const sent = text => idOf(compile(HEAD + text).messages[0].term);
  assert.equal(sent('A -> B : exp(exp(x), Na);'), 'exp(Na, x)');
  assert.equal(sent('A -> B : exp(x, Na);'), sent('A -> B : exp(Na, x);'));
  refuse(HEAD + 'A -> B : exp(A);', 6, /esponenti sono numeri/);
  refuse(HEAD + 'A -> B : exp(x, x, x, x, x);', 6, /al massimo 4/);
  refuse(HEAD + 'A -> B : exp(y);', 6, /non conosce y/);
  refuse(HEAD + 'A -> B : exp(x);\nA -> B : {Na}exp(x, y);', 7, /non conosce y/);
  // Who receives g^x keeps it, and raises it to its own exponent.
  const { roles } = compile(HEAD + 'A -> B : exp(x);\nB -> A : {Nb}exp(x, y);');
  assert.deepEqual(
    roles.B.events.map(({ pattern }) => idOf(pattern)),
    ['§B exp(x)', '{Nb}exp(§B exp(x), y)'],
  );
});
test('senza autenticazione: l’avversario nel mezzo', () => {
  const plain = HEAD + 'A -> B : exp(x);\nB -> A : exp(y);\nA -> B : {Na}exp(x, y);\nsecret Na between A, B;';
  assert.deepEqual(messages(plain), [
    'A → E (B) : exp(x)',
    'E (B) → A : exp(Ne)',
    'A → E (B) : {Na}exp(Ne, x)',
  ]);
});
test('le firme senza nomi: l’attacco di Diffie, van Oorschot e Wiener, nella forma di Krawczyk', () => {
  const signed = (fromB, fromA) =>
    `${HEAD}A -> B : exp(x);\nB -> A : exp(y), {${fromB}}sk(B);\nA -> B : {${fromA}}sk(A);\nB -> A : {Nb}exp(x, y);
     secret Nb between A, B;\nA authenticates B on Nb;`;
  const badh = signed('exp(x), exp(y)', 'exp(y), exp(x)');
  assert.deepEqual(verdicts(badh), [0, 8]);
  assert.ok(messages(badh).includes('E → B : {exp(y), exp(x)}sk(E)'), 'la firma sostituita');
  const iso = signed('exp(x), exp(y), A', 'exp(y), exp(x), B');
  assert.deepEqual(verdicts(iso), [0, 0]);
  assert.deepEqual(verdicts(iso + '\nsessions 2;'), [0, 0]);
});
test('il nome sotto la chiave: conta l’impronta di chi deve essere riconosciuto dall’altro', () => {
  const sigma = (fromB, fromA) =>
    `${HEAD}A -> B : exp(x);\nB -> A : exp(y), {exp(x), exp(y)}sk(B), ${fromB};
     A -> B : {exp(y), exp(x)}sk(A), ${fromA}, {Na}exp(x, y);\nsecret Na between A, B;\nB authenticates A on Na;`;
  assert.deepEqual(verdicts(sigma('h(exp(x, y))', 'h(exp(x, y))')), [0, 6]);
  assert.deepEqual(verdicts(sigma('h(B, exp(x, y))', 'h(A, exp(x, y))')), [0, 0]);
  assert.deepEqual(verdicts(sigma('h(exp(x, y))', 'h(A, exp(x, y))')), [0, 6]);
  assert.deepEqual(verdicts(sigma('B, h(exp(x, y))', 'A, h(exp(x, y))')), [0, 6]);
});
test('un esponente sottratto: la firma del solo proprio elemento si ripete', () => {
  const own = `${HEAD}A -> B : exp(x), {exp(x)}sk(A);\nB -> A : exp(y), {exp(y)}sk(B);\nA -> B : {Na}exp(x, y);
    leaked x;\nsecret Na between A, B;\nB authenticates A on Na;`;
  assert.deepEqual(messages(own), [
    'E (A) → B : exp(x#0), {exp(x#0)}sk(A)',
    'B → E (A) : exp(y), {exp(y)}sk(B)',
    'E (A) → B : {Ne}exp(x#0, y)',
  ]);
});
test('il passato al sicuro: le chiavi private non aprono uno scambio registrato, e aprono quello di Lowe', () => {
  const [A, B] = ['A', 'B'].map(agent);
  const n = name => ['nonce', name];
  const sign = (text, who) => ['crypt', ['tuple', ...text], ['sk', who]];
  const keys = [A, B, ['pk', A], ['pk', B], ['sk', A], ['sk', B]];
  const [gx, gy] = [power([n('x')]), power([n('y')])];
  const exchange = new Knowledge([
    ...keys,
    gx,
    gy,
    sign([gx, gy, A], B),
    sign([gy, gx, B], A),
    ['crypt', n('Nb'), power([n('x'), n('y')])],
  ]);
  assert.ok(!exchange.makes(n('Nb')) && !exchange.makes(power([n('x'), n('y')])));
  for (const secret of [
    ['sk', A],
    ['sk', B],
  ]) {
    const lowe = new Knowledge([
      ['crypt', ['tuple', n('Na'), A], ['pk', B]],
      ['crypt', ['tuple', n('Na'), n('Nb'), B], ['pk', A]],
      ['crypt', n('Nb'), ['pk', B]],
      secret,
    ]);
    assert.ok(lowe.makes(n('Na')) && lowe.makes(n('Nb')), idOf(secret));
  }
});
test('offrire all’avversario più elementi del gruppo non cambia gli esiti: 120 protocolli', () => {
  const next = random(1976);
  const pick = list => list[Math.floor(next() * list.length)];
  const some = (...names) => {
    const kept = names.filter(() => next() < 0.6);
    return (kept.length ? kept : [pick(names)]).sort(() => next() - 0.5).join(', ');
  };
  const [gx, gy] = ['exp(x)', 'exp(y)'];
  const claims = [
    'secret Na between A, B;',
    'secret Nb between A, B;',
    'B authenticates A on Na;',
    'A authenticates B on Nb;',
  ];
  const count = { protocols: 0, same: 0, attacks: 0 };
  while (count.protocols < 120) {
    const key = pick(['exp(x, y)', 'h(exp(x, y))']);
    const fromB = pick(['', `, {${some(gx, gy, 'A', 'B')}}sk(B)`, `, {{${some(gx, gy, 'A')}}sk(B)}${key}`]);
    const fromA = pick([
      `{${some(gx, gy, 'A', 'B')}}sk(A)`,
      `{{${some(gx, gy, 'B')}}sk(A)}${key}`,
      `h(${some(gx, 'A')}, ${key})`,
    ]);
    const text =
      `${HEAD}A -> B : ${pick([gx, `${gx}, A`])};\nB -> A : ${gy}${fromB};\nA -> B : ${fromA}, {Na}${key};\n` +
      (next() < 0.6 ? `B -> A : {${some('Nb', 'Na')}}${key};\n` : '');
    const program = compiled(text + claims.filter(claim => compiled(text + claim)).join('\n'));
    if (!program?.claims.length) continue;
    count.protocols++;
    const [few, more] = [search(program, { limit: 3000 }), search(program, { limit: 3000, wide: true })];
    few.claims.forEach(({ claim, verdict }, i) => {
      if ([verdict, more.claims[i].verdict].includes('unknown')) return;
      assert.equal(verdict, more.claims[i].verdict, `${text}\n${claim.text}`);
      count.same++;
      count.attacks += verdict === 'attack';
    });
  }
  assert.ok(count.attacks > 100 && count.same - count.attacks > 40, JSON.stringify(count));
});
