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
