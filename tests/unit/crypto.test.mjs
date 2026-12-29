// The calculations of the experiments on cryptography: the generator, the cipher in miniature, the indistinguishability
// game against the theory, SHA-256 and the birthday game, and the ticks of the charts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {
  firstHits,
  forgery,
  generatorOf,
  indistinguishability,
  lamport,
  logarithms,
  lengths,
  primeBelow,
  switching,
} from '../../site/assets/crypto/games.mjs';
import { below, generator, seedOf, word } from '../../site/assets/crypto/random.mjs';
import { sha256, truncated } from '../../site/assets/crypto/sha256.mjs';
import { decrypt, encrypt, subkeys } from '../../site/assets/crypto/toy.mjs';
import {
  experiment as birthday,
  predicted as predictedHits,
  reach,
} from '../../site/assets/experiments/crypto/birthday.mjs';
import { advantage, experiment, predicted } from '../../site/assets/experiments/crypto/key.mjs';
import {
  experiment as switchingBench,
  predicted as predictedSwitching,
} from '../../site/assets/experiments/crypto/switching.mjs';
import {
  experiment as lengthBench,
  predicted as predictedLength,
} from '../../site/assets/experiments/crypto/length.mjs';
import {
  experiment as logarithmBench,
  predicted as predictedOperations,
} from '../../site/assets/experiments/crypto/logarithm.mjs';
import {
  experiment as lamportBench,
  predicted as predictedLamport,
} from '../../site/assets/experiments/crypto/lamport.mjs';
import {
  experiment as tag,
  predicted as predictedForgery,
} from '../../site/assets/experiments/crypto/tag.mjs';
import { ticks } from '../../site/assets/experiments/engine/chart.mjs';

test('il generatore dipende soltanto dal seme, e i suoi valori sono uniformi', () => {
  const [a, b] = [generator(42), generator(42)];
  for (let i = 0; i < 100; i++) assert.equal(a(), b());
  assert.notEqual(generator(1)(), generator(2)());
  const next = generator(7);
  const counts = new Array(10).fill(0);
  for (let i = 0; i < 100000; i++) counts[below(next, 10)]++;
  for (const count of counts) assert.ok(Math.abs(count - 10000) < 500, String(count));
  assert.ok(word(next) >= 0 && word(next) < 2 ** 32);
  assert.equal(seedOf({ a: 1 }), seedOf({ a: 1 }));
  assert.notEqual(seedOf({ a: 1 }), seedOf({ a: 2 }));
});

test('il cifrario in miniatura è una permutazione, e chiavi diverse danno cifrature diverse', () => {
  const next = generator(3);
  for (let trial = 0; trial < 2000; trial++) {
    const keys = subkeys(below(next, 2 ** 20));
    const block = word(next);
    assert.equal(decrypt(keys, encrypt(keys, block)), block);
  }
  // Sulle 2^16 chiavi un blocco fissato ha quasi sempre cifrature distinte: le collisioni attese sono 2^31 / 2^32.
  const seen = new Set();
  let collisions = 0;
  for (let key = 0; key < 2 ** 16; key++) {
    const out = encrypt(subkeys(key), 0x01234567);
    if (seen.has(out)) collisions++;
    seen.add(out);
  }
  assert.ok(collisions <= 4, String(collisions));
});

test('il gioco: contro la cifratura deterministica vince sempre, con il valore casuale vale 2^t / 2^b', () => {
  assert.equal(indistinguishability({ bits: 10, tries: 0, games: 300, mode: 'fixed' }, generator(1)), 300);
  for (const [bits, tries] of [
    [8, 0],
    [8, 4],
    [8, 7],
    [8, 8],
    [10, 9],
  ]) {
    const values = { bits, tries, games: 4000, mode: 'random' };
    const { value, error } = advantage(indistinguishability(values, generator(seedOf(values))), values.games);
    const expected = predicted(values);
    assert.ok(
      Math.abs(value - expected) <= 4 * Math.max(error, 0.016),
      `${bits}, ${tries}: ${value} invece di ${expected}`,
    );
  }
});

test('l’esperimento: valori, limiti e frase', () => {
  const made = experiment();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  const tries = made.params.find(({ id }) => id === 'tries');
  assert.equal(tries.max(values), values.bits);
  assert.equal(made.theory({ ...values, tries: values.bits }), 1);
  assert.equal(made.theory({ ...values, mode: 'fixed', tries: 0 }), 1);
  const measured = made.measure(values, 0);
  assert.deepEqual(measured, made.measure(values, 0), 'gli stessi valori danno la stessa misura');
  assert.ok(made.sentence(values, measured, made.theory(values)).includes(String(values.games)));
});

test('le tacche degli assi', () => {
  assert.deepEqual(ticks(0, 10), [0, 2, 4, 6, 8, 10]);
  assert.deepEqual(ticks(-0.2, 1), [-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1]);
  assert.deepEqual(ticks(0, 1), [0, 0.2, 0.4, 0.6, 0.8, 1]);
  assert.ok(ticks(0, 12).length <= 7);
});

test('SHA-256 coincide con quella di Node, e la versione corta con l’inizio di quella completa', () => {
  const hex = words => [...words].map(word => word.toString(16).padStart(8, '0')).join('');
  for (const text of ['', 'abc', 'a'.repeat(55), 'a'.repeat(56), 'a'.repeat(64), 'a'.repeat(1000)])
    assert.equal(
      hex(sha256(new TextEncoder().encode(text))),
      createHash('sha256').update(text).digest('hex'),
      `${text.length} caratteri`,
    );
  for (const [first, second] of [
    [0, 0],
    [7, 12345],
    [0xffffffff, 0x80000000],
  ]) {
    const bytes = new Uint8Array(8);
    new DataView(bytes.buffer).setUint32(0, first);
    new DataView(bytes.buffer).setUint32(4, second);
    for (const n of [8, 20, 32]) assert.equal(truncated(first, second, n), sha256(bytes)[0] >>> (32 - n));
  }
});

test('il compleanno: le frequenze misurate seguono la Proposizione 1 e la probabilità di una controimmagine', () => {
  const made = birthday();
  for (const values of [
    { mode: 'collision', bits: 16, trials: 500, x: 7 },
    { mode: 'collision', bits: 16, trials: 500, x: 8 },
    { mode: 'collision', bits: 20, trials: 500, x: 10 },
    { mode: 'preimage', bits: 10, trials: 500, x: 10 },
  ]) {
    const { value, error } = made.measure(values, 0);
    const expected = predictedHits(values);
    assert.ok(
      Math.abs(value - expected) <= 4 * Math.max(error, 0.02),
      `${JSON.stringify(values)}: ${value} invece di ${expected}`,
    );
  }
  // I limiti della proposizione, calcolati esattamente con il prodotto.
  for (const [q, N] of [
    [23, 365],
    [30, 365],
    [100, 2 ** 16],
  ]) {
    let none = 1;
    for (let i = 1; i < q; i++) none *= 1 - i / N;
    const P = 1 - none;
    assert.ok(1 - Math.exp((-q * (q - 1)) / (2 * N)) <= P && P <= (q * (q - 1)) / (2 * N), `${q}, ${N}`);
  }
  assert.ok(predictedHits({ mode: 'collision', bits: Math.log2(365), x: Math.log2(23) }) > 0.5);
  assert.equal(reach({ bits: 16, mode: 'collision' }), 11);
  assert.equal(reach({ bits: 10, mode: 'preimage' }), 12);
  const counts = firstHits({ bits: 8, trials: 50, mode: 'collision', limit: 2 ** 9 }, generator(1));
  assert.ok(
    counts.every(count => count >= 2 && count <= 257),
    'al più 257 impronte di 8 bit senza ripetizioni',
  );
});

test('il codice di una volta: la falsificazione riesce con probabilità q/p, e sempre se la chiave è servita due volte', () => {
  assert.deepEqual([4, 8, 10, 16].map(primeBelow), [13, 251, 1021, 65521]);
  for (const values of [
    { mode: 'once', bits: 10, tries: 4, trials: 3000 },
    { mode: 'once', bits: 10, tries: 8, trials: 3000 },
    { mode: 'once', bits: 6, tries: 5, trials: 3000 },
  ]) {
    const p = forgery(values, generator(seedOf(values))) / values.trials;
    const error = Math.sqrt((p * (1 - p)) / values.trials);
    const expected = predictedForgery(values);
    assert.ok(
      Math.abs(p - expected) <= 4 * Math.max(error, 0.01),
      `${JSON.stringify(values)}: ${p} invece di ${expected}`,
    );
  }
  assert.equal(forgery({ mode: 'twice', bits: 12, tries: 0, trials: 500 }, generator(5)), 500);
  assert.equal(predictedForgery({ mode: 'once', bits: 10, tries: 10 }), 1);
  const made = tag();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
  assert.ok(
    made
      .sentence(values, made.measure(values, 0), made.theory(values))
      .includes(String(primeBelow(values.bits))),
  );
});

test('la firma di Lamport usata più volte: la frequenza segue (1 − 2^−s)^n', () => {
  for (const values of [
    { bits: 32, signatures: 5, trials: 3000 },
    { bits: 16, signatures: 3, trials: 3000 },
    { bits: 64, signatures: 7, trials: 3000 },
  ]) {
    const p = lamport(values, generator(seedOf(values))) / values.trials;
    const error = Math.sqrt((p * (1 - p)) / values.trials);
    const expected = predictedLamport(values);
    assert.ok(
      Math.abs(p - expected) <= 4 * Math.max(error, 0.01),
      `${JSON.stringify(values)}: ${p} invece di ${expected}`,
    );
  }
  assert.equal(
    lamport({ bits: 8, signatures: 0, trials: 100 }, generator(1)),
    0,
    'senza firme nessun valore è rivelato',
  );
  // I numeri del problema: impronte di 256 bit.
  const at = s => predictedLamport({ bits: 256, signatures: s });
  assert.ok(Math.abs(at(5) / 2.95e-4 - 1) < 0.01);
  assert.ok(Math.abs(1 / at(5) - 3387) < 1);
  assert.ok(Math.abs(at(8) - 0.367) < 0.001);
  const made = lamportBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la firma DSA con lo stesso valore casuale: la chiave si ricava come nella Proposizione 3', () => {
  // Un gruppo piccolo: p = 2q + 1 con q primo, g di ordine q.
  const [p, q, g] = [2039n, 1019n, 4n];
  const power = (base, exponent, modulus) => {
    let result = 1n;
    for (let b = base % modulus, e = exponent; e > 0n; e >>= 1n, b = (b * b) % modulus)
      if (e & 1n) result = (result * b) % modulus;
    return result;
  };
  const inverse = a => power(((a % q) + q) % q, q - 2n, q);
  const mod = a => ((a % q) + q) % q;
  for (const [x, k, h1, h2] of [
    [123n, 456n, 789n, 321n],
    [7n, 1000n, 5n, 6n],
  ]) {
    const r = power(g, k, p) % q;
    const sign = h => mod((h - x * r) * inverse(k));
    const [s1, s2] = [sign(h1), sign(h2)];
    const found = mod((h1 - h2) * inverse(s1 - s2));
    assert.equal(found, k);
    assert.equal(mod((h1 - s1 * found) * inverse(r)), x);
  }
});

test('il logaritmo discreto: generatori, passi piccoli e grandi, costi misurati', () => {
  // Il generatore trovato ha ordine p − 1: le sue potenze toccano tutti gli elementi.
  for (const bits of [8, 10]) {
    const p = primeBelow(bits);
    const g = generatorOf(p);
    const seen = new Set();
    for (let k = 0, value = 1; k < p - 1; k++, value = (value * g) % p) seen.add(value);
    assert.equal(seen.size, p - 1, `${p}, ${g}`);
  }
  assert.equal(generatorOf(2039), 7);
  // I costi: la ricerca esaustiva circa n/2, i passi piccoli e grandi circa 1,5 √n.
  for (const values of [
    { method: 'search', bits: 14, trials: 250 },
    { method: 'giant', bits: 20, trials: 250 },
    { method: 'giant', bits: 26, trials: 100 },
  ]) {
    const counts = logarithms(values, generator(seedOf(values)));
    const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
    assert.ok(
      Math.abs(Math.log2(mean) - predictedOperations(values)) < 0.2,
      `${JSON.stringify(values)}: ${Math.log2(mean)}`,
    );
    const m = Math.ceil(Math.sqrt(primeBelow(values.bits) - 1));
    if (values.method === 'giant') assert.ok(counts.every(c => c >= m + 1 && c <= 2 * m + 1));
  }
  const made = logarithmBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
});

test('la Proposizione 1: nel gruppo intero la parità degli esponenti si legge, e il problema decisionale si vince con vantaggio 1/2', () => {
  const p = 2039;
  const g = generatorOf(p);
  const power = (base, exponent) => {
    let result = 1;
    for (let b = base, e = exponent; e > 0; e = Math.floor(e / 2), b = (b * b) % p)
      if (e % 2) result = (result * b) % p;
    return result;
  };
  const square = y => power(y, (p - 1) / 2) === 1;
  const next = generator(42);
  let won = 0;
  const games = 20000;
  for (let game = 0; game < games; game++) {
    const [a, b, c] = [below(next, p - 1), below(next, p - 1), below(next, p - 1)];
    const real = below(next, 2);
    const third = power(g, real ? (a * b) % (p - 1) : c);
    const expected = !square(power(g, a)) && !square(power(g, b)) ? false : true;
    const guess = square(third) === expected ? 1 : 0;
    if (guess === real) won++;
  }
  const advantage = (2 * won) / games - 1;
  assert.ok(Math.abs(advantage - 0.5) < 0.03, String(advantage));
});

test('lo scambio fra permutazione e funzione: il vantaggio segue il compleanno e resta sotto q(q − 1)/2^(n+1)', () => {
  for (const values of [
    { bits: 16, queries: 7, trials: 4000 },
    { bits: 16, queries: 8, trials: 4000 },
    { bits: 12, queries: 6, trials: 4000 },
  ]) {
    const { value, error } = advantage(switching(values, generator(seedOf(values))), values.trials);
    const expected = predictedSwitching(values);
    assert.ok(
      Math.abs(value - expected) <= 4 * Math.max(error, 0.016),
      `${JSON.stringify(values)}: ${value} invece di ${expected}`,
    );
    const q = 2 ** values.queries;
    assert.ok(expected <= (q * (q - 1)) / 2 ** (values.bits + 1) + 1e-12, 'il limite della Proposizione 1');
  }
  const made = switchingBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 0), made.measure(values, 0));
  // Il problema: blocchi di 64 bit.
  const q = 785e9 / 8;
  assert.ok(Math.abs((q * q) / 2 ** 65 - 261) < 1);
  assert.ok(Math.abs((1.1774 * 2 ** 32 * 8) / 1e9 - 40.5) < 0.1);
});

test('la lunghezza: il gioco segue la Proposizione 2, e i numeri del problema sulle quaranta risposte', () => {
  for (const mode of ['block', 'random'])
    for (const [messages, bytes] of [
      [32, 8],
      [40, 14],
      [8, 32],
      [64, 1],
    ]) {
      const values = { messages, bytes, trials: 20000, mode };
      const p = lengths(values, generator(seedOf(values))) / values.trials;
      const expected = predictedLength(values);
      assert.ok(Math.abs(p - expected) < 0.012, `${JSON.stringify(values)}: ${p} invece di ${expected}`);
    }
  // La Proposizione 2, con N multiplo di b: 1/b e 1/b + (b − 1)/(Nb), con lo stesso riempimento medio.
  const padding = (N, b) => {
    let total = 0;
    for (let m = 1; m <= N; m++) total += Math.ceil(m / b) * b - m;
    return total / N;
  };
  for (const [N, b] of [
    [32, 8],
    [40, 8],
    [64, 16],
  ]) {
    assert.ok(Math.abs(predictedLength({ messages: N, bytes: b, mode: 'block' }) - 1 / b) < 1e-12);
    const random = predictedLength({ messages: N, bytes: b, mode: 'random' });
    assert.ok(Math.abs(random - (1 / b + (b - 1) / (N * b))) < 1e-12);
    assert.equal(padding(N, b), (b - 1) / 2);
  }
  // Il problema.
  assert.ok(Math.abs(predictedLength({ messages: 40, bytes: 8, mode: 'random' }) - 47 / 320) < 1e-12);
  const smallest = [...Array(40).keys()].map(i => i + 1).find(b => Math.ceil(40 / b) / 40 < 0.1);
  assert.equal(smallest, 14);
  assert.equal(Math.ceil(40 / 13) / 40, 0.1);
  assert.equal(padding(40, 14), 6.8);
  assert.equal(padding(40, 40), 19.5);
  const made = lengthBench();
  const values = Object.fromEntries(made.params.map(({ id, value }) => [id, value]));
  assert.deepEqual(made.measure(values, 1), made.measure(values, 1));
});
