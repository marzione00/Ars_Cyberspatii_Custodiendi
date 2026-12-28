// The lesson on risk: the table of expected losses, the scale that reverses the order, the limit of Gordon and Loeb on
// random log-convex functions, the correlated losses, the attack tree and the numbers of the problem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { random } from '../support/random.mjs';

const near = (value, expected, tolerance, where) =>
  assert.ok(Math.abs(value - expected) <= tolerance, `${where}: ${value} invece di ${expected}`);

test('la tabella della banca: i prodotti, la riga corretta e la frode rara resa più frequente', () => {
  const rows = [
    [50e6, 0.005, 250e3],
    [250e3, 0.2, 50e3],
    [20e3, 0.5, 10e3],
    [3240, 200, 648e3],
  ];
  for (const [loss, cases, expected] of rows) near(loss * cases, expected, 1e-6, String(loss));
  assert.notEqual(250e3 * 0.2, 100e3);
  near(50e6 * 0.02, 1e6, 1e-6, 'SWIFT con 0,02 casi');
});

test('le scale qualitative mettono A davanti a B, che pesa quasi cento volte di più', () => {
  const chance = p => Math.min(5, Math.floor(p / 0.2) + 1);
  const harm = loss => Math.min(5, Math.max(1, Math.floor(Math.log10(loss)) - 2));
  assert.deepEqual([chance(0.9), harm(9000)], [5, 1]);
  assert.deepEqual([chance(0.19), harm(4e6)], [1, 4]);
  assert.deepEqual([harm(9999), harm(1e4), harm(9.99e6), harm(1e7)], [1, 2, 4, 5]);
  assert.ok(chance(0.9) * harm(9000) > chance(0.19) * harm(4e6));
  near(0.9 * 9000, 8100, 1e-9, 'A');
  near(0.19 * 4e6, 760000, 1e-6, 'B');
  const ratio = (0.19 * 4e6) / (0.9 * 9000);
  assert.ok(ratio > 90 && ratio < 100, String(ratio));
});

/** The best sum, by a search on a fine grid followed by a narrowing: B is concave, so its maximum is unique. */
function best(S, v, L) {
  const B = z => (v - S(z)) * L - z;
  let low = 0;
  let high = v * L;
  for (let i = 0; i < 200; i++) {
    const a = low + (high - low) / 3;
    const b = high - (high - low) / 3;
    if (B(a) < B(b)) low = a;
    else high = b;
  }
  return (low + high) / 2;
}

test('Gordon e Loeb: su funzioni casuali con logaritmo convesso la somma migliore non supera vL/e', () => {
  const next = random(2002);
  for (let i = 0; i < 400; i++) {
    const v = 0.05 + 0.9 * next();
    const L = 10 ** (3 + 4 * next());
    const alpha = 10 ** (-1 - 6 * next());
    const beta = 0.2 + 3 * next();
    const families = [z => v ** (alpha * z + 1), z => v / (alpha * z + 1) ** beta];
    for (const S of families) {
      const z = best(S, v, L);
      assert.ok(z <= (v * L) / Math.E + 1e-6 * v * L, `v=${v} L=${L} alpha=${alpha} beta=${beta}: ${z}`);
    }
  }
});

test('il problema: la somma migliore, il limite, il guadagno netto e il caso senza investimento', () => {
  const v = 0.5;
  const L = 1e6;
  const S = alpha => z => v ** (alpha * z + 1);
  const z = best(S(1e-5), v, L);
  near(z, 179316, 1, 'somma migliore');
  near(S(1e-5)(z), 0.1443, 5e-5, 'probabilità');
  near((v * L) / Math.E, 183940, 1, 'limite');
  near((v - S(1e-5)(z)) * L - z, 176414, 1, 'guadagno');
  near(z / (v * L), 0.3586, 5e-5, 'frazione');
  const s = S(1e-5)(z) / v;
  near(s * Math.log(1 / s), z / (v * L), 1e-6, 'uguaglianza');
  near(1e-5 * L * Math.LN2 * v - 1, 2.47, 0.005, 'derivata in 0');
  near(1e-6 * L * Math.LN2 * v, 0.3466, 5e-5, 'derivata in 0 con alpha piccolo');
  assert.ok(best(S(1e-6), v, L) < 1e-3);
});

test('le perdite correlate: lo stesso valore atteso, uno scarto cento volte maggiore', () => {
  const firms = 1e4;
  const p = 0.01;
  const loss = 1e6;
  near(firms * p * loss, 1e8, 1e-3, 'attesa');
  near(loss * Math.sqrt(firms * p * (1 - p)), 9.95e6, 1e4, 'indipendenti');
  near(firms * loss * Math.sqrt(p * (1 - p)), 995e6, 1e6, 'correlate');
  // Checked by simulation as well: a thousand years of each kind.
  const next = random(2017);
  const spread = together => {
    const years = Array.from({ length: 1000 }, () => {
      if (together) return next() < p ? firms * loss : 0;
      let hit = 0;
      for (let i = 0; i < firms; i++) if (next() < p) hit++;
      return hit * loss;
    });
    const mean = years.reduce((a, b) => a + b) / years.length;
    return Math.sqrt(years.reduce((a, b) => a + (b - mean) ** 2, 0) / years.length);
  };
  const apart = spread(false);
  const joined = spread(true);
  assert.ok(apart > 8e6 && apart < 12e6, String(apart));
  assert.ok(joined > 6e8 && joined < 14e8, String(joined));
});

test('l’albero di attacco: il minimo dal basso, prima e dopo il secondo fattore', () => {
  const cost = node =>
    typeof node === 'number'
      ? node
      : node.or
        ? Math.min(...node.or.map(cost))
        : node.and.reduce((sum, child) => sum + cost(child), 0);
  const tree = phishing => ({ or: [phishing, { and: [10000, 5000] }] });
  assert.equal(cost(tree(50)), 50);
  assert.equal(cost(tree(20000)), 15000);
});
