// How the modules of the site hold together: every import finds its file and its name, every export serves someone, and
// the parts depend on each other in one direction only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { parse } from 'acorn';
import { full } from 'acorn-walk';
import { ROOT, SITE } from '../support/files.mjs';

const modulesOf = (folder, base) =>
  readdirSync(new URL(folder, base), { recursive: true })
    .filter(name => name.endsWith('.mjs'))
    .map(name => new URL(folder + name.replaceAll('\\', '/'), base).href)
    .sort();
const site = modulesOf('assets/', SITE);
const others = [...modulesOf('tests/', ROOT), ...modulesOf('tools/', ROOT)];
const short = url => url.slice(ROOT.href.length).replace('site/assets/', '');
const target = (url, from) => new URL(from, url).href;

const known = new Map();
function about(url) {
  if (known.has(url)) return known.get(url);
  const exported = new Set();
  const imported = [];
  const tree = parse(readFileSync(new URL(url), 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' });
  for (const node of tree.body) {
    if (node.type === 'ExportDefaultDeclaration') exported.add('default');
    if (node.type === 'ExportNamedDeclaration') {
      for (const { exported: name } of node.specifiers) exported.add(name.name);
      const { declaration } = node;
      for (const item of declaration?.declarations ?? (declaration ? [declaration] : []))
        exported.add(item.id.name);
    }
    if (node.type !== 'ImportDeclaration' && !(node.type.startsWith('Export') && node.source)) continue;
    const names = node.specifiers.map(item =>
      item.type === 'ImportDefaultSpecifier' ? 'default' : (item.imported ?? item.local)?.name,
    );
    imported.push([
      node.source.value,
      node.specifiers[0]?.type === 'ImportNamespaceSpecifier' ? ['*'] : names,
    ]);
  }
  full(tree, node => {
    if (node.type === 'ImportExpression' && node.source.type === 'Literal')
      imported.push([node.source.value, ['*']]);
  });
  known.set(url, { exported, imported });
  return known.get(url);
}

test('every import finds its module and the names it asks for', () => {
  for (const url of [...site, ...others])
    for (const [from, names] of about(url).imported) {
      if (!from.startsWith('.')) continue;
      const found = target(url, from);
      assert.ok(existsSync(new URL(found)), short(url) + ' → ' + from);
      if (!found.endsWith('.mjs')) continue;
      for (const name of names)
        if (name !== '*') assert.ok(about(found).exported.has(name), `${short(url)} → ${from}: ${name}`);
    }
});
test('every export is used by another module of the site or by a test', () => {
  const used = new Set();
  for (const url of [...site, ...others])
    for (const [from, names] of about(url).imported)
      if (from.startsWith('.')) for (const name of names) used.add(target(url, from) + '#' + name);
  const left = site.flatMap(url =>
    used.has(url + '#*')
      ? []
      : [...about(url).exported]
          .filter(name => !used.has(url + '#' + name))
          .map(name => short(url) + ' ' + name),
  );
  assert.deepEqual(left, []);
});
// common ← protocol, permissions, flows, models, crypto ← figures, experiments ← home, lab: what is shared knows nobody, and the calculations do not
// know the page that shows them.
test('the parts of the site depend on each other in one direction', () => {
  const allowed = {
    common: ['common'],
    protocol: ['common', 'protocol'],
    permissions: ['common', 'permissions'],
    flows: ['common', 'flows'],
    models: ['common', 'models'],
    crypto: ['common', 'crypto'],
    figures: ['common', 'models', 'figures'],
    experiments: ['common', 'crypto', 'experiments'],
    home: ['common', 'protocol', 'permissions', 'figures', 'home'],
    lab: ['common', 'protocol', 'permissions', 'flows', 'figures', 'experiments', 'lab'],
  };
  for (const url of site)
    for (const [from] of about(url).imported) {
      const [part] = short(url).split('/');
      const to = short(target(url, from));
      if (from.startsWith('.'))
        assert.ok(
          allowed[part].some(name => to.startsWith(name + '/')),
          short(url) + ' → ' + to,
        );
    }
});
