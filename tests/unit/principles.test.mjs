// The lesson on the principles of Saltzer and Schroeder: its language, the descriptor that outlives a revocation, and the
// numbers of the work factor and of the problem on keys.
import test from 'node:test';
import assert from 'node:assert/strict';
import { languageOf } from '../../site/assets/lab/languages/index.mjs';
import { compile } from '../../site/assets/permissions/compile.mjs';
import { search } from '../../site/assets/permissions/search.mjs';
import { random } from '../support/random.mjs';

const near = (value, expected, where) => assert.ok(Math.abs(value - expected) < 1e-12, `${where}: ${value}`);

test('la lezione sui principi usa il linguaggio dei permessi, le altre dei Fondamenti quello dei protocolli', () => {
  assert.equal(languageOf({ id: '0' }, '02-saltzer-e-schroeder.md').id, 'permissions');
  assert.equal(languageOf({ id: '0' }, '01-che-cosa-significa-sicuro.md').id, 'protocols');
});

test('il descrittore: senza la revoca non vi è violazione, con la mediazione completa nemmeno con la revoca', () => {
  const head =
    'subject owner, proc;\nobject diary;\nright owns, reads, holds, saw;\nowner owns diary;\nproc reads diary;\n' +
    'command open(p, f) if p reads f then p holds f;\n';
  const revoke = 'command revoke(o, p, f) if o owns f then not p reads f and not p saw f;\n';
  const claim = 'never p saw f and not p reads f;\n';
  const verdict = text => search(compile(text)).claims[0].verdict;
  assert.equal(verdict(head + 'command read(p, f) if p holds f then p saw f;\n' + claim), 'none');
  assert.equal(verdict(head + 'command read(p, f) if p holds f then p saw f;\n' + revoke + claim), 'attack');
  assert.equal(
    verdict(head + 'command read(p, f) if p holds f and p reads f then p saw f;\n' + revoke + claim),
    'none',
  );
});

test('il fattore di lavoro: le parole di quattro lettere e il tempo per provarle tutte', () => {
  assert.equal(26 ** 4, 456976);
  assert.ok(26 ** 4 / 1e6 < 0.5);
});

test('due chiavi su tre: la tabella, la formula contata caso per caso, e il segno di f(x) - x', () => {
  const f = x => 3 * x ** 2 - 2 * x ** 3;
  /** At least two out of three, counting the eight cases one by one. */
  const counted = x => {
    let total = 0;
    for (let cases = 0; cases < 8; cases++) {
      const set = [0, 1, 2].filter(i => cases & (1 << i)).length;
      if (set >= 2) total += x ** set * (1 - x) ** (3 - set);
    }
    return total;
  };
  near(f(0.05), 0.00725, 'abuso');
  near(f(0.9), 0.972, 'disponibilità');
  near(0.05 ** 2, 0.0025, 'due su due');
  near(0.9 ** 2, 0.81, 'due su due');
  assert.ok(Math.abs(0.05 / f(0.05) - 7) < 0.15);
  const next = random(1975);
  for (let i = 0; i < 1000; i++) {
    const x = next();
    near(counted(x), f(x), `x = ${x}`);
    near(f(x) - x, x * (1 - x) * (2 * x - 1), `x = ${x}`);
    if (x < 0.5) assert.ok(f(x) < x);
    if (x > 0.5) assert.ok(f(x) > x);
  }
});
