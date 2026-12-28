// The lesson on Shannon: the identity behind the limit on the equivocation, checked by enumeration on a small cipher, the
// unicity distances of the lesson, the example of Caesar's cipher, and the figures of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);
const entropy = weights => -[...weights].reduce((sum, p) => (p > 0 ? sum + p * Math.log2(p) : sum), 0);

/** All the permutations of 0..size-1. */
function permutations(size) {
  if (size === 1) return [[0]];
  return permutations(size - 1).flatMap(p =>
    Array.from({ length: size }, (_, i) => [...p.slice(0, i), size - 1, ...p.slice(i)]),
  );
}

test('la proposizione: identità esatta e limite inferiore su una sostituzione di tre simboli', () => {
  const letters = [0.6, 0.3, 0.1];
  const keys = permutations(3);
  const rate = entropy(letters);
  const redundancy = Math.log2(3) - rate;
  for (let n = 1; n <= 5; n++) {
    const joint = new Map();
    const cipher = new Map();
    const messages = new Map();
    for (let code = 0; code < 3 ** n; code++) {
      const message = Array.from({ length: n }, (_, i) => Math.floor(code / 3 ** i) % 3);
      const pm = message.reduce((p, x) => p * letters[x], 1);
      messages.set(code, pm);
      keys.forEach((key, k) => {
        const c = message.map(x => key[x]).join('');
        const p = pm / keys.length;
        joint.set(`${k}|${c}`, (joint.get(`${k}|${c}`) ?? 0) + p);
        cipher.set(c, (cipher.get(c) ?? 0) + p);
      });
    }
    const equivocation = entropy(joint.values()) - entropy(cipher.values());
    near(
      equivocation,
      Math.log2(6) + entropy(messages.values()) - entropy(cipher.values()),
      1e-9,
      `identità, n = ${n}`,
    );
    assert.ok(equivocation >= Math.log2(6) - n * redundancy - 1e-9, `limite, n = ${n}`);
    assert.ok(equivocation <= Math.log2(6) + 1e-9);
  }
});

test('le distanze di unicità della lezione', () => {
  let factorial = 1;
  for (let i = 2; i <= 26; i++) factorial *= i;
  const bits = Math.log2(factorial);
  const digits = Math.log10(factorial);
  near(bits, 88.38, 0.005, 'bit di 26!');
  near(digits, 26.61, 0.005, 'cifre di 26!');
  near(20 / 0.7, 28.6, 0.05, 'la stima di Shannon');
  near(digits / 0.7, 38, 0.05, 'la stima corretta');
  near(0.7 * Math.log2(10), 2.33, 0.005, 'la ridondanza in bit');
  near(Math.log2(26) - 0.7 * Math.log2(10), 2.375, 0.005, 'l’entropia corrispondente');
  const D = Math.log2(26) - 1;
  near(D, 3.7, 0.005, 'ridondanza con legami lunghi');
  near(bits / D, 23.9, 0.05, 'U della sostituzione');
  near(56 / 7, 8, 0, 'DES');
  near(128 / 7, 18.3, 0.05, 'AES-128');
  near(256 / 7, 36.6, 0.05, 'AES-256');
  near(Math.log2(26) / D, 1.27, 0.005, 'Vigenère per lettera della chiave');
  near(Math.log2(26) / 0.7 / Math.log2(10), 2.02, 0.005, 'Vigenère con la ridondanza di Shannon');
});

test('il problema: quindici lettere', () => {
  let factorial = 1;
  for (let i = 2; i <= 26; i++) factorial *= i;
  const exponent = Math.log2(factorial) - 15 * (Math.log2(26) - 1);
  near(exponent, 32.9, 0.05, 'esponente');
  near(2 ** exponent, 7.9e9, 0.05e9, 'chiavi false');
  near(15 * (Math.log2(26) - 1), 55.51, 0.01, 'informazione portata');
});

test('il cifrario di Cesare: FKHHU dà CHEER e JOLLY', () => {
  const shift = (word, k) =>
    [...word].map(c => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65)).join('');
  assert.equal(shift('CHEER', 3), 'FKHHU');
  assert.equal(shift('FKHHU', -3), 'CHEER');
  assert.equal(shift('FKHHU', 4), 'JOLLY');
  near(Math.log2(26) / (Math.log2(26) - 1), 1.27, 0.005, 'U di Cesare');
});
