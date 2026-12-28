// What the adversary can deduce: the rules one by one, then the whole calculation against a second one, written in another
// way, that applies every rule to every part of the terms until nothing changes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Knowledge } from '../../site/assets/protocol/knowledge.mjs';
import { agent, idOf, inverse, shared, tuple, variable } from '../../site/assets/protocol/terms.mjs';
import { random } from '../support/random.mjs';

const nonce = name => ['nonce', name];
const [A, B, E] = ['A', 'B', 'E'].map(agent);
const crypt = (text, key) => ['crypt', text, key];
const pk = one => ['pk', one];
const sk = one => ['sk', one];

test('un messaggio si apre con la sua chiave e con nessun’altra', () => {
  const closed = crypt(nonce('N'), pk(A));
  assert.equal(new Knowledge([closed, pk(A), sk(B)]).makes(nonce('N')), false);
  assert.equal(new Knowledge([closed, sk(A)]).makes(nonce('N')), true);
  assert.equal(new Knowledge([crypt(nonce('N'), sk(A)), pk(A)]).makes(nonce('N')), true, 'una firma');
  const between = shared(B, A);
  assert.equal(idOf(between), idOf(shared(A, B)));
  assert.equal(new Knowledge([crypt(nonce('N'), between), between]).makes(nonce('N')), true);
});
test('una chiave che arriva dopo apre ciò che era stato conservato', () => {
  const known = new Knowledge([crypt(['key', 'K'], pk(E)), crypt(nonce('N'), ['key', 'K'])]);
  assert.equal(known.makes(nonce('N')), false);
  known.add(sk(E), { rule: 'heard', message: 0 });
  assert.equal(known.makes(nonce('N')), true);
  assert.equal(known.sealed.size, 0);
});
test('un’impronta non si inverte, e si può ripetere', () => {
  const known = new Knowledge([['hash', nonce('N')]]);
  assert.equal(known.makes(nonce('N')), false);
  known.add(nonce('N'));
  assert.equal(known.makes(crypt(nonce('M'), ['hash', nonce('N')])), false);
  assert.equal(known.makes(['hash', tuple([nonce('N'), A])]), false, 'manca il nome');
});
test('la spiegazione di un termine arriva fino a ciò che si sapeva', () => {
  const known = new Knowledge([sk(E), pk(B), pk(E)]);
  known.add(crypt(tuple([nonce('Na'), A]), pk(E)), { rule: 'heard', message: 0 });
  const tree = known.explain(crypt(tuple([nonce('Na'), A]), pk(B)));
  assert.equal(tree.rule, 'compose');
  const [content, key] = tree.from;
  assert.equal(content.rule, 'open');
  assert.deepEqual(
    content.from.map(({ rule }) => rule),
    ['heard', 'initial'],
  );
  assert.equal(key.rule, 'initial');
});
test('le risposte a un’attesa comprendono i messaggi ripetuti e quelli composti', () => {
  const known = new Knowledge([A, B, E, pk(A), pk(B), nonce('Ne'), crypt(tuple([nonce('Na'), A]), pk(B))]);
  const expected = crypt(tuple([variable('x', 'nonce'), variable('who', 'agent')]), pk(B));
  const found = known
    .answers(expected, {}, { names: () => [A, E], work: 1000 })
    .map(({ x, who }) => `${idOf(x)} ${idOf(who)}`);
  assert.deepEqual([...new Set(found)].sort(), ['Na A', 'Ne A', 'Ne E']);
});

/** The parts of a term, itself included, with the keys that open what is closed. */
const partsOf = term => {
  const inner = term.slice(1).filter(Array.isArray).flatMap(partsOf);
  return [term, ...inner, ...(term[0] === 'crypt' ? [inverse(term[2])] : [])];
};
/** The same question answered by brute force, on the parts of all the terms in play. */
function derives(terms, wanted) {
  const all = new Map([...terms, wanted].flatMap(partsOf).map(term => [idOf(term), term]));
  const have = new Set(terms.map(idOf));
  const has = term => have.has(idOf(term));
  for (let before = -1; before !== have.size;) {
    before = have.size;
    for (const [id, term] of all) {
      const [kind, ...inner] = term;
      if (['tuple', 'crypt', 'hash'].includes(kind) && inner.every(has)) have.add(id);
      if (!has(term)) continue;
      if (kind === 'tuple') inner.forEach(part => have.add(idOf(part)));
      if (kind === 'crypt' && has(inverse(inner[1]))) have.add(idOf(inner[0]));
    }
  }
  return has(wanted);
}
test('scomporre e poi comporre dà le stesse risposte dell’applicazione di tutte le regole', () => {
  const next = random(1978);
  const pick = list => list[Math.floor(next() * list.length)];
  const atoms = [nonce('N'), nonce('M'), A, B, ['key', 'K'], ['key', 'L']];
  const keys = [pk(A), sk(A), pk(B), sk(B), shared(A, B), ['key', 'K'], ['key', 'L']];
  const term = depth => {
    const chance = next();
    if (!depth || chance < 0.35) return pick([...atoms, ...keys]);
    if (chance < 0.6) return tuple([term(depth - 1), term(depth - 1)]);
    if (chance < 0.68) return ['hash', term(depth - 1)];
    return crypt(term(depth - 1), next() < 0.12 ? ['hash', pick(atoms)] : pick(keys));
  };
  let yes = 0;
  for (let k = 0; k < 6000; k++) {
    const known = Array.from({ length: 1 + Math.floor(next() * 6) }, () => term(3));
    const inside = known.flatMap(partsOf);
    const wanted = next() < 0.6 ? pick(inside) : term(2);
    const right = derives(known, wanted);
    yes += right;
    assert.equal(
      new Knowledge(known).makes(wanted),
      right,
      `${known.map(idOf).join(' | ')} ⊢ ${idOf(wanted)}`,
    );
  }
  assert.ok(yes > 1500 && yes < 5500, `${yes} risposte affermative`);
});
