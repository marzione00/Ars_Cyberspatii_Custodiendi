// The lesson on the public key: the proposition on Merkle's puzzles, checked exactly on small cases and by a simulation,
// the example of the RSA paper and Cocks's exponent on every message, the factors recovered from (p-1)(q-1), the
// factorisation of RSA-129, and the numbers of the question and of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../support/random.mjs';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);

/** b^e mod m with integers. */
function power(b, e, m) {
  let result = 1n;
  let base = BigInt(b) % BigInt(m);
  let exponent = BigInt(e);
  const modulus = BigInt(m);
  while (exponent > 0n) {
    if (exponent & 1n) result = (result * base) % modulus;
    base = (base * base) % modulus;
    exponent >>= 1n;
  }
  return result;
}

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

/** The inverse of a modulo m, by the extended Euclidean algorithm. */
function inverse(a, m) {
  let [r0, r1, s0, s1] = [a, m, 1, 0];
  while (r1 !== 0) {
    const k = Math.floor(r0 / r1);
    [r0, r1, s0, s1] = [r1, r0 - k * r1, s1, s0 - k * s1];
  }
  assert.equal(r0, 1);
  return ((s0 % m) + m) % m;
}

test('la proposizione: il valore atteso esatto su piccoli casi', () => {
  for (let N = 1; N <= 6; N++)
    for (let M = 1; M <= 7; M++) {
      // J is uniform on 1..N, each puzzle needs a number of trials uniform on 1..M, independently of J.
      let expected = 0;
      for (let J = 1; J <= N; J++) expected += (J * (M + 1)) / 2 / N;
      near(expected, ((N + 1) * (M + 1)) / 4, 1e-12, `N = ${N}, M = ${M}`);
    }
});

test('la proposizione: una simulazione degli enigmi', () => {
  const next = random(1974);
  const N = 40;
  const M = 60;
  const trials = 20000;
  let listener = 0;
  let solver = 0;
  for (let t = 0; t < trials; t++) {
    const keys = Array.from({ length: N }, () => Math.floor(next() * M));
    const chosen = Math.floor(next() * N);
    const order = Array.from({ length: N }, (_, i) => i);
    for (let i = N - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const solve = puzzle => {
      const attempts = Array.from({ length: M }, (_, i) => i);
      for (let i = M - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [attempts[i], attempts[j]] = [attempts[j], attempts[i]];
      }
      return attempts.indexOf(keys[puzzle]) + 1;
    };
    solver += solve(chosen);
    for (const puzzle of order) {
      listener += solve(puzzle);
      if (puzzle === chosen) break;
    }
  }
  near(solver / trials, (M + 1) / 2, 0.02 * ((M + 1) / 2), 'chi risolve un enigma');
  near(listener / trials, ((N + 1) * (M + 1)) / 4, 0.02 * (((N + 1) * (M + 1)) / 4), 'chi ascolta');
});

test('RSA: l’esempio dell’articolo, su ogni messaggio', () => {
  const [p, q, n, e, d] = [47, 59, 2773, 17, 157];
  const phi = (p - 1) * (q - 1);
  assert.equal(phi, 2668);
  assert.equal((e * d) % phi, 1);
  assert.equal(inverse(e, phi), d);
  assert.equal(power(920, e, n), 948n);
  const blocks = [920, 1900, 112, 1200, 718, 505, 1100, 2015, 13, 500];
  for (const block of blocks) assert.equal(power(power(block, e, n), d, n), BigInt(block));
  for (let message = 0; message < n; message++) {
    assert.equal(power(power(message, e, n), d, n), BigInt(message), `cifratura di ${message}`);
    assert.equal(power(power(message, d, n), e, n), BigInt(message), `firma di ${message}`);
  }
});

test('Cocks: l’esponente uguale al modulo', () => {
  const [p, q, n] = [47, 59, 2773];
  const phi = (p - 1) * (q - 1);
  assert.notEqual((q - 1) % p, 0);
  assert.notEqual((p - 1) % q, 0);
  assert.equal(gcd(n, phi), 1);
  const d = inverse(n, phi);
  assert.equal(d, 2109);
  for (let message = 0; message < n; message++)
    assert.equal(power(power(message, n, n), d, n), BigInt(message));
  assert.equal(gcd(15, 8), 1, 'con 3 e 5 si ha n = 15 e (p-1)(q-1) = 8');
  assert.equal(gcd(21, 12), 3, 'con 3 e 7, 3 divide 6 e il sistema di Cocks non funziona');
});

test('chi conosce (p-1)(q-1) conosce i fattori', () => {
  for (const [p, q] of [
    [47, 59],
    [101, 113],
    [65537, 65539],
  ]) {
    const n = p * q;
    const phi = (p - 1) * (q - 1);
    const sum = n - phi + 1;
    const root = Math.sqrt(sum * sum - 4 * n);
    assert.deepEqual([(sum - root) / 2, (sum + root) / 2], [p, q]);
  }
});

test('RSA-129: i fattori trovati nel 1994', () => {
  const n = BigInt(
    '114381625757888867669235779976146612010218296721242362562561842935706935245733897830597123563958705058989075147599290026879543541',
  );
  const p = 3490529510847650949147849619903898133417764638493387843990820577n;
  const q = 32769132993266709549961988190834461413177642967992942539798288533n;
  assert.equal(p * q, n);
  assert.equal(n.toString().length, 129);
  assert.equal(n.toString(2).length, 426);
});

test('la domanda: la stima del 1977 e la tabella dell’articolo', () => {
  const year = 365.25 * 86400;
  const work = digits => {
    const ln = digits * Math.log(10);
    return Math.exp(Math.sqrt(ln * Math.log(ln)));
  };
  near((work(50) * 1e-6) / 3600, 3.9, 0.05, '50 cifre in ore');
  near((work(100) * 1e-6) / year, 74, 0.5, '100 cifre in anni');
  near((work(200) * 1e-6) / year / 1e9, 3.8, 0.05, '200 cifre in miliardi di anni');
  near(Math.log(10 ** 129), 297, 0.1, 'ln n');
  near(Math.log(Math.log(10 ** 129)), 5.69, 0.005, 'ln ln n');
  near(work(129) / 1e17, 7.25, 0.05, 'operazioni per 129 cifre');
  near((work(129) * 1e-6) / year, 23000, 100, 'anni a un microsecondo');
  near((work(129) * 1e-9) / year, 23, 0.1, 'anni a un nanosecondo');
  const estimate = 40e15 * year * 1e9;
  near(estimate / 1e33, 1.26, 0.01, 'la stima in operazioni');
  near((4000 * 1e6 * year) / 1e17, 1.26, 0.01, '4000 MIPS per un anno');
  near((6000 * 1e6 * year) / 1e17, 1.89, 0.01, '6000 MIPS per un anno');
  near(Math.log10(estimate / work(129)), 15.2, 0.1, 'ordini di grandezza');
});

test('il problema: il prezzo del quadrato', () => {
  const year = 365.25 * 86400;
  let N = 2 ** 30;
  near(N / 1e9, 1.07, 0.005, 'enigmi di A in secondi');
  near((N + 1) / 2 / 1e9, 0.54, 0.005, 'prove di B in secondi');
  assert.equal(N * 32, 2 ** 35);
  const listener = (N + 1) ** 2 / 4;
  near(Math.log2(listener), 58, 0.001, 'esponente');
  near(listener / 1e17, 2.9, 0.05, 'prove di chi ascolta');
  near(listener / 1e9 / year, 9.1, 0.05, 'anni con un calcolatore');
  near(listener / 1e12 / 86400, 3.3, 0.05, 'giorni con mille calcolatori');
  assert.ok((2 ** 41 - 1) ** 2 / 4 < 2 ** 80, 'un enigma in meno non basta');
  N = 2 ** 41;
  assert.ok((N + 1) ** 2 / 4 >= 2 ** 80);
  near(N / 1e12, 2.2, 0.005, 'enigmi di A');
  near(N / 1e9 / 60, 37, 0.5, 'minuti di A');
  near(2 ** 40 / 1e9 / 60, 18, 0.5, 'minuti di B');
  assert.equal(N * 32, 2 ** 46);
  assert.equal(2 ** 46 / 2 ** 40, 64, 'tebibyte');
  assert.ok(3072 / 8 < 1024, 'il valore di Diffie e Hellman sta in un kilobyte');
});
