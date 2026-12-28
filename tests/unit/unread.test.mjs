// The parts that a participant cannot open: what the adversary puts in their place, compared with a search that tries much
// more, and the statements of the lesson on Woo and Lam.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../../site/assets/protocol/compile.mjs';
import { Knowledge } from '../../site/assets/protocol/knowledge.mjs';
import { attack } from '../../site/assets/protocol/run.mjs';
import { search } from '../../site/assets/protocol/search.mjs';
import { agent, idOf, tuple } from '../../site/assets/protocol/terms.mjs';
import { unreadOf } from '../../site/assets/protocol/unread.mjs';
import { random } from '../support/random.mjs';

const HEAD = 'agent A, B; server S; nonce Na by A; nonce Nb by B; key K by S;\n';
const CLAIMS = [
  'B authenticates A on Nb;',
  'B authenticates A on Na;',
  'A authenticates B on Na;',
  'A authenticates B on Nb;',
  'secret K between A, B;',
  'secret Na between A, B;',
  'secret Nb between A, B;',
];
const compiled = text => {
  try {
    return compile(text);
  } catch {
    return null;
  }
};
/** A protocol made at random, one message after the other: each one is something that its sender can compose. */
function invented(next) {
  const pick = list => list[Math.floor(next() * list.length)];
  const road = pick(['ABBSSB', 'BAABBSSB', 'ABBSSBBA', 'ASSAAB']);
  const met = { A: [], B: [], S: [] };
  let text = HEAD;
  for (let i = 0; i < road.length; i += 2) {
    const [from, to] = [road[i], road[i + 1]];
    const part = () =>
      next() < 0.4 && met[from].length ? pick(met[from]) : pick(['A', 'B', 'Na', 'Nb', 'Na', 'Nb', 'K']);
    const some = make => [...new Set(Array.from({ length: next() < 0.5 ? 1 : 2 }, make))];
    const piece = () =>
      next() < 0.55
        ? `{${some(part).join(', ')}}${pick(['shared(A, S)', 'shared(B, S)', 'shared(B, S)', 'K'])}`
        : part();
    const made = Array.from({ length: 40 }, () => some(piece)).find(pieces =>
      compiled(`${text}${from} -> ${to} : ${pieces.join(', ')};`),
    );
    if (!made) return null;
    text += `${from} -> ${to} : ${made.join(', ')};\n`;
    met[to].push(...made.filter(one => one.startsWith('{')));
  }
  return text;
}
/** A variation on a protocol of the literature: what each closed part contains is chosen at random. */
function varied(next) {
  const pick = list => list[Math.floor(next() * list.length)];
  const some = (...names) => {
    const kept = names.filter(() => next() < 0.7);
    return (kept.length ? kept : names).sort(() => next() - 0.5).join(', ');
  };
  const [toS, toB] = ['shared(A, S)', 'shared(B, S)'];
  const answer = `{${some('A', 'B', 'Nb')}}${toS}`;
  const ticket = `{${some('A', 'B', 'K', 'Nb')}}${toB}`;
  const mine = `{${some('A', 'B', 'K', 'Na')}}${toS}`;
  const asked = `{${some('A', 'B', 'Na')}}${toS}`;
  return (
    HEAD +
    pick([
      `A -> B : A; B -> A : Nb; A -> B : ${answer}; B -> S : ${pick([`A, B, ${answer}`, `{${some('A', 'B', 'Nb')}, ${answer}}${toB}`])};
       S -> B : {${some('A', 'B', 'Nb', answer)}}${toB};`,
      `A -> B : A, B, ${pick(['Na', asked])}; B -> S : A, B, Nb, ${pick(['Na', asked])}; S -> B : ${mine}, ${ticket}; B -> A : ${mine};`,
      `A -> B : ${asked}; B -> S : ${asked}, Nb; S -> B : {${some('A', 'B', 'Na', 'Nb', asked)}}${toB};`,
      `B -> A : Nb; A -> S : A, B, Na, Nb; S -> A : {${some('A', 'B', 'K', 'Na')}, ${ticket}}${toS}; A -> B : ${ticket}, {${some('A', 'Nb')}}K;`,
    ])
  );
}
const claimed = text => text + CLAIMS.filter(claim => compiled(text + claim)).join('\n');
/** Every reading for every part: the closed terms that anybody expects, wherever they are, and all that is known. No protocol
 * made here speaks of a public key, a private one or a shared one. */
function anything({ roles }) {
  const inner = term => term.slice(1).filter(Array.isArray);
  const closed = term => [...(term[0] === 'crypt' ? [term] : []), ...inner(term).flatMap(closed)];
  const known = ['var', 'known', 'opaque'];
  const kinds = ['agent', 'nonce', 'key', 'crypt'].map(kind => ['var', kind, kind]);
  const plain = term =>
    term[2] === 'opaque' ? known : term.map(part => (Array.isArray(part) ? plain(part) : part));
  const expected = Object.values(roles)
    .flatMap(({ events }) => events.filter(({ kind }) => kind === 'receive'))
    .flatMap(({ pattern }) => closed(pattern).map(plain));
  const readings = [...new Map(expected.map(one => [JSON.stringify(one), one])).values(), known];
  return {
    get: name => (name === 'known' ? { counts: false, readings: kinds } : { counts: true, readings }),
  };
}
test('dove la ricerca non trova attacchi, non ne trova neppure provando ogni termine: 150 protocolli', () => {
  const next = random(1994);
  const count = { protocols: 0, attacks: 0, safe: 0, open: 0 };
  while (count.protocols < 150) {
    const raw = next() < 0.2 ? invented(next) : varied(next);
    const program = raw && compiled(claimed(raw));
    if (!program?.claims.length) continue;
    if (![...unreadOf(program.roles).values()].some(({ counts }) => counts)) continue;
    count.protocols++;
    const found = search(program, { limit: 1500 }).claims;
    count.attacks += found.filter(({ verdict }) => verdict === 'attack').length;
    const claims = found.filter(({ verdict }) => verdict === 'none').map(({ claim }) => claim);
    const all = search({ ...program, claims }, { limit: 4000, work: 4e5, unread: anything(program) });
    for (const { claim, verdict } of all.claims) {
      assert.notEqual(verdict, 'attack', `${raw}\n${claim.text}`);
      count[verdict === 'none' ? 'safe' : 'open']++;
    }
  }
  assert.ok(count.attacks > 300 && count.safe > 20, JSON.stringify(count));
});
test('una parte che si riceve due volte conta, anche se viene soltanto inoltrata in chiaro', () => {
  // B compares what S returns with what it had received: E must have composed the first part with its own key.
  const program =
    compile(`agent A, B; server S; nonce Na by A; A -> B : {Na}shared(A, S); B -> S : A, {Na}shared(A, S);
    S -> B : {{Na}shared(A, S)}shared(B, S), Na; B authenticates A on Na;`);
  const [found] = search(program).claims;
  assert.deepEqual(
    attack(program, found).arrows.map(({ from, to, term }) => `${from} → ${to} : ${idOf(term)}`),
    [
      'E → B : {Ne}shared(E, S)',
      'B → E : A, {Ne}shared(E, S)',
      'E → S : E, {Ne}shared(E, S)',
      'S → B : {{Ne}shared(E, S)}shared(B, S), Ne',
    ],
  );
});

const attacks = text => search(compile(text)).claims.map(({ verdict }) => verdict === 'attack');
/** The protocol of Woo and Lam with the third, the fourth and the fifth message as given. */
const wooLam = (third, fourth, fifth) =>
  compile(`agent A, B; server S; nonce Nb by B; A -> B : A; B -> A : Nb; A -> B : {${third}}shared(A, S);
    B -> S : ${fourth}; S -> B : {${fifth}}shared(B, S); B authenticates A on Nb;`);
const lengthOf = program => {
  const [found] = search(program).claims;
  return found.events && attack(program, found).arrows.length;
};
test('la tabella della lezione: B compone la risposta che aspetta quando le due parti sono unificabili', () => {
  const short = '{Nb}shared(A, S)';
  const long = '{A, B, Nb}shared(A, S)';
  const rows = [
    [wooLam('Nb', `{A, ${short}}shared(B, S)`, 'Nb'), false],
    [wooLam('Nb', `{A, ${short}}shared(B, S)`, 'A, Nb'), true],
    [wooLam('A, B, Nb', `{A, B, ${long}}shared(B, S)`, 'A, B, Nb'), true],
    [wooLam('A, B, Nb', `{A, B, Nb, ${long}}shared(B, S)`, 'A, B, Nb'), false],
    [wooLam('Nb', `{A, ${short}}shared(B, S)`, 'Nb, A'), false],
  ];
  for (const [program, exchanged] of rows) {
    const [{ events }] = search(program).claims;
    // In this attack only B takes part.
    const alone = Boolean(events) && new Set(events.map(({ actor }) => actor)).size === 1;
    assert.equal(alone, exchanged, program.messages.map(({ term }) => idOf(term)).join(' | '));
  }
  assert.equal(lengthOf(rows[3][0]), null, 'piena informazione');
  assert.equal(lengthOf(rows[0][0]), 8);
});
test('l’ultima versione regge anche quando ciascuno sostiene le due parti, e dipende dall’ordine dei termini', () => {
  const both = (toB, toA) => `agent A, B; server S; nonce Na by A; nonce Nb by B;
    B -> A : B; A -> B : A; B -> A : Nb; A -> B : Na; B -> A : {A, Na}shared(B, S); A -> B : {B, Nb}shared(A, S);
    B -> S : A, {B, Nb}shared(A, S); S -> B : {${toB}}shared(B, S);
    A -> S : B, {A, Na}shared(B, S); S -> A : {${toA}}shared(A, S);
    B authenticates A on Nb; A authenticates B on Na;`;
  assert.deepEqual(attacks(both('Nb, A', 'Na, B')), [false, false]);
  assert.deepEqual(attacks(both('A, Nb', 'Na, B')), [true, false]);
  const last = '{B, Nb}shared(A, S)';
  assert.equal(lengthOf(wooLam('B, Nb', `A, ${last}`, 'A, Nb')), null, 'con una parte sola non si vede');
});
test('l’offerta copiata: una firma si toglie da una parte chiusa, e da dentro una parte chiusa no', () => {
  const [A, B, E] = ['A', 'B', 'E'].map(agent);
  const bid = ['nonce', 'offerta'];
  const mine = [A, B, E, ['pk', A], ['pk', B], ['sk', E]];
  const signed = (text, who) => ['crypt', text, ['sk', who]];
  const closed = text => ['crypt', text, ['pk', B]];
  const before = new Knowledge([...mine, signed(closed(bid), A)]);
  assert.ok(before.makes(signed(closed(bid), E)));
  assert.ok(!before.makes(bid));
  const after = new Knowledge([...mine, closed(signed(tuple([bid, B]), A))]);
  assert.ok(!after.makes(closed(signed(tuple([bid, B]), E))));
});
test('il problema della codifica: le divisioni di n byte, e la divisione unica con le lunghezze', () => {
  const divisions = n =>
    n ? Array.from({ length: n }, (_, i) => divisions(n - i - 1)).reduce((a, b) => a + b) : 1;
  for (let n = 1; n < 14; n++) assert.equal(divisions(n), 2 ** (n - 1));
  const next = random(65535);
  const written = fields => fields.flatMap(field => [field.length >> 8, field.length & 255, ...field]);
  const read = bytes => {
    if (!bytes.length) return [];
    const end = 2 + bytes[0] * 256 + bytes[1];
    return [bytes.slice(2, end), ...read(bytes.slice(end))];
  };
  for (let k = 0; k < 500; k++) {
    const fields = Array.from({ length: 1 + Math.floor(next() * 5) }, () =>
      Array.from({ length: Math.floor(next() * 300) }, () => Math.floor(next() * 256)),
    );
    assert.deepEqual(read(written(fields)), fields);
  }
});
