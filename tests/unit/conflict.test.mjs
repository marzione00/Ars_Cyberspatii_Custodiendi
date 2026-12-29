// The numbers of the lessons of module 7, on supply chains, attribution, norms and the nature of conflict: each
// proposition checked on its formula, and the numbers of the problems.
import test from 'node:test';
import assert from 'node:assert/strict';

test('le catene di fornitura: i limiti della Proposizione 1 e i numeri del problema', () => {
  const compromised = (n, p) => 1 - (1 - p) ** n;
  for (const [n, p] of [
    [10, 0.01],
    [1000, 1e-4],
    [10000, 1e-4],
    [50, 0.2],
  ]) {
    const value = compromised(n, p);
    assert.ok(1 - Math.exp(-n * p) <= value + 1e-15 && value <= n * p + 1e-15);
  }
  assert.ok(Math.abs(compromised(1000, 1e-4) - 0.0952) < 0.0001);
  assert.ok(Math.abs(1 - Math.exp(-0.1) - 0.0952) < 0.0001);
  assert.ok(Math.abs(compromised(10000, 1e-4) - 0.632) < 0.001);
  assert.ok(Math.abs(compromised(10000, 1e-4) / compromised(1000, 1e-4) - 6.64) < 0.01);
});

test('l’attribuzione: le quote si moltiplicano, un indizio falsificabile pesa al più 1/q, e i numeri del problema', () => {
  // Two hypotheses, three independent binary clues: the exact posterior from the joint law against the product rule.
  const prior = 0.2;
  const underA = [0.9, 0.8, 0.5];
  const underB = [0.3, 0.2, 0.1];
  let jointA = prior;
  let jointB = 1 - prior;
  for (let i = 0; i < 3; i++) {
    jointA *= underA[i];
    jointB *= underB[i];
  }
  const odds = (prior / (1 - prior)) * underA.reduce((product, p, i) => (product * p) / underB[i], 1);
  assert.ok(Math.abs(jointA / jointB - odds) < 1e-12);
  // A clue that the alternative produces with probability at least q has ratio at most 1/q.
  for (const q of [0.05, 0.25, 0.5, 0.9])
    for (const pa of [0.1, 0.5, 1]) for (let pb = q; pb <= 1; pb += 0.05) assert.ok(pa / pb <= 1 / q + 1e-12);
  const probability = odds => odds / (1 + odds);
  assert.equal(0.25 * 3 * 4 * 5, 15);
  assert.ok(Math.abs(probability(15) - 15 / 16) < 1e-12 && Math.abs(probability(15) - 0.94) < 0.005);
  assert.equal(0.25 * 3 * 2 * 5, 7.5);
  assert.ok(Math.abs(probability(7.5) - 0.88) < 0.005);
});

test('le norme: la soglia della moderazione con attribuzione incerta, e i numeri del problema', () => {
  const threshold = (T, R, P, a) => (T - R) / (T - R + a * (R - P));
  // Restraint forever against one attack followed by the rule: the deviation gains exactly when δ is below the threshold.
  const gain = (T, R, P, a, delta) => T + (delta * (a * P + (1 - a) * R)) / (1 - delta) - R / (1 - delta);
  for (const [T, R, P] of [
    [5, 3, 1],
    [4, 3, 0],
    [10, 2, 1],
  ])
    for (const a of [1, 0.6, 0.25, 0.05]) {
      const delta = threshold(T, R, P, a);
      assert.ok(Math.abs(gain(T, R, P, a, delta)) < 1e-9);
      if (delta < 0.99) assert.ok(gain(T, R, P, a, delta + 0.01) < 0);
      assert.ok(gain(T, R, P, a, delta - 0.01) > 0);
    }
  assert.ok(Math.abs(threshold(5, 3, 1, 1) - (5 - 3) / (5 - 1)) < 1e-12);
  assert.ok(threshold(5, 3, 1, 1e-9) > 0.999999);
  assert.equal(threshold(5, 3, 1, 1), 0.5);
  assert.ok(Math.abs(threshold(5, 3, 1, 0.5) - 0.667) < 0.001);
  assert.ok(Math.abs(threshold(5, 3, 1, 0.25) - 0.8) < 1e-12);
  assert.ok(Math.abs(threshold(5, 3, 1, 1 / 3) - 0.75) < 1e-12);
});
