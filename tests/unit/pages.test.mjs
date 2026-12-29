// The pages that the site publishes: the same author and licence everywhere, the same strict policy, and no other
// document. Everything outside site/ stays in the repository.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { ROOT, SITE, read } from '../support/files.mjs';
import { PAGES as ENGLISH, english, manifest } from '../../tools/english_pages.mjs';
import { written } from '../../tools/version.mjs';
import { readLesson } from '../../site/assets/lab/lessons/read.mjs';
import { MODULES, READY } from '../../site/assets/lab/modules.mjs';

const PAGES = [
  'crediti.html',
  'en/credits.html',
  'en/index.html',
  'en/indexes.html',
  'en/lab.html',
  'index.html',
  'indici.html',
  'lab.html',
];
const inEnglish = page => page.startsWith('en/');
const SKIPPED = new Set(['.git', '__pycache__', '.ruff_cache', 'node_modules']);
const files = (root, folder = '') =>
  readdirSync(new URL(folder || '.', root), { withFileTypes: true })
    .filter(item => !SKIPPED.has(item.name))
    .flatMap(item => (item.isDirectory() ? files(root, folder + item.name + '/') : [folder + item.name]))
    .sort();
const all = files(SITE);
const project = files(ROOT);
const POLICY =
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types default";

test('nessun documento oltre alle quattro pagine italiane e alle quattro inglesi', () => {
  assert.deepEqual(
    all.filter(name => /\.(?:x?html?|xht|xml|mht|svgz|pdf|swf)$/i.test(name)),
    PAGES,
  );
  for (const name of all.filter(name => name.endsWith('.svg')))
    assert.doesNotMatch(
      read(name),
      /<script|\son\w+\s*=|<foreignObject|javascript:|https?:\/\/(?!www\.w3\.org)/i,
      name,
    );
});
test('ogni pagina ha la stessa politica, la più stretta che le basta', () => {
  for (const page of PAGES) {
    const html = read(page);
    assert.equal(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(html)[1], POLICY, page);
    assert.ok(
      html.indexOf('Content-Security-Policy') < html.search(/<(?:script|link|style)\b/),
      page + ': la politica precede ogni risorsa',
    );
    assert.match(html, /<meta name="referrer" content="no-referrer">/, page);
    assert.doesNotMatch(html, /<style\b|\sstyle=|\son\w+=|<iframe|<object|<embed|<base\b/i, page);
    assert.match(
      /<script\b[^>]*>/.exec(html)[0],
      /assets\/common\/guard\.js"/,
      page + ': guard.js è il primo script',
    );
    for (const [, address] of html.matchAll(
      /<(?:script|link rel="(?:stylesheet|icon|manifest|apple-touch-icon)"|img)\b[^>]*?\b(?:src|href)="([^"]+)"/g,
    ))
      assert.doesNotMatch(address, /^(?:[a-z]+:|\/\/)/i, page + ': ' + address);
    for (const [tag] of html.matchAll(/<script\b[^>]*>[^<]/g))
      assert.fail(page + ': script nel testo ' + tag);
    for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g))
      assert.match(tag, /rel="[^"]*noopener/, page);
    for (const [, address] of html.matchAll(/\b(?:src|href)="(?![a-z]+:|#)([^"#?]+)/g))
      assert.ok(existsSync(new URL(address, new URL(page, SITE))), page + ': ' + address);
  }
});
test('nessun dato riservato e nessun indirizzo inatteso nel codice', () => {
  const secret =
    /gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[baprs]-[\w-]{10,}|AIza[\w-]{35}|sk-[A-Za-z0-9]{32,}/;
  for (const name of project.filter(name =>
    /\.(?:mjs|js|py|json|md|html|css|yml|toml|cff|webmanifest)$/.test(name),
  ))
    assert.doesNotMatch(read(name), secret, name);
  for (const name of all.filter(name => /^(?:assets\/.*|sw)\.m?js$/.test(name)))
    for (const [address] of read(name).matchAll(/https?:\/\/[\w.-]+[^\s'"`)]*/g))
      assert.match(
        address,
        // The two origins at the end are the author's site: assets/common/portal.mjs.
        /^https?:\/\/(?:www\.w3\.org|marzione00\.github\.io|github\.com\/marzione00)\/|^https:\/\/(?:marzione00\.github\.io|www\.mdctopologicalmanifolds\.it)$/,
        name,
      );
});
test('nel codice del sito nessun testo diventa marcatura o programma', () => {
  for (const name of all.filter(name => /\.m?js$/.test(name)))
    assert.doesNotMatch(
      read(name),
      /\b(?:innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function)\b/,
      name,
    );
});
test('autori e licenza sono gli stessi in ogni pagina e in ogni documento', () => {
  for (const page of PAGES) {
    const html = read(page);
    const foot = /<footer class="signature[^"]*">([\s\S]*?)<\/footer>/.exec(html);
    assert.match(
      foot[1].replace(/<[^>]+>/g, ''),
      inEnglish(page)
        ? /^\s*Marzio De Corato · Licence CC BY-NC-SA 4\.0/
        : /^\s*Marzio De Corato · Licenza CC BY-NC-SA 4\.0/,
      page,
    );
    assert.match(html, /<meta name="author" content="Marzio De Corato">/, page);
    assert.match(
      html,
      /<link rel="license" href="https:\/\/creativecommons\.org\/licenses\/by-nc-sa\/4\.0\/">/,
      page,
    );
  }
  assert.match(read('LICENSE'), /^Attribution-NonCommercial-ShareAlike 4\.0 International/);
  for (const name of ['docs/licenza.md', 'README.md', 'crediti.html'])
    assert.match(read(name), /CC BY-NC-SA 4\.0/, name);
  assert.match(read('CITATION.cff'), /license: CC-BY-NC-SA-4\.0/);
  for (const [, id] of read('REUSE.toml').matchAll(/SPDX-License-Identifier = "([^"]+)"/g))
    assert.ok(existsSync(new URL('LICENSES/' + id + '.txt', ROOT)), id);
});
// The numbers in the README are those of the contents.
test('le quantità dichiarate sono quelle dei contenuti', () => {
  const lessons = all.filter(name => /^content\/it\/lessons\/.*\.md$/.test(name));
  const exercises = lessons
    .flatMap(name => readLesson(read(name)).blocks)
    .filter(one => one.kind === 'exercise');
  assert.ok(
    read('README.md').includes(`Lezioni pubblicate: ${lessons.length}. Esercizi: ${exercises.length}.`),
  );
});
test('i moduli della pagina di ingresso sono quelli del laboratorio', () => {
  const html = read('index.html');
  for (const { id, name, title, use, about, ready } of MODULES) {
    const link = text => `<a href="lab.html?modulo=${id}">${text}</a>`;
    assert.ok(html.includes(ready ? link(name) : `<span class="soon">${name}</span>`), name);
    assert.ok(html.includes(`<h3>${ready ? link(title) : title}</h3>`), title);
    for (const text of [use, about]) assert.ok(html.includes(`>${text}</p>`), text);
  }
});
// The English pages are written from the Italian ones: same structure, same scripts, nothing left to translate.
test('le pagine in inglese sono quelle ricavate dalle pagine italiane', () => {
  const same = html => html.replace(/ integrity="[^"]*"/g, '');
  for (const [page, target] of Object.entries(ENGLISH)) {
    const missing = new Set();
    assert.equal(same(read(target)), same(english(page, missing)), target + ': node tools/english_pages.mjs');
    assert.deepEqual([...missing], [], page);
    assert.match(read(target), /^<!doctype html>\n<html lang="en">/i);
    assert.match(read(page), /<html lang="it">/);
    // Each page leads to the other one, for who reads and for the search engines.
    const [here, there] = [read(page), read(target)].map(html => [
      /<link rel="alternate" hreflang="it" href="([^"]+)">\s*<link rel="alternate" hreflang="en" href="([^"]+)">/
        .exec(html)
        .slice(1),
      /<a class="tongue" id="tongue" href="([^"]+)"/.exec(html)[1],
    ]);
    const at = (address, from) =>
      new URL(address, 'https://lab.example/sito/' + from).pathname.replace(/index\.html$/, '');
    assert.deepEqual(
      here[0].map(address => at(address, page)),
      there[0].map(address => at(address, target)),
      page,
    );
    assert.equal(at(here[1], page), at(target, ''), page);
    assert.equal(at(there[1], target), at(page, ''), target);
  }
  assert.equal(read('en/manifest.webmanifest'), manifest());
});
// What the project says about itself: links between the documents lead somewhere, and the site is only site/.
test('ogni collegamento fra i documenti porta a un file che esiste', () => {
  for (const name of project.filter(name => /^(?:README\.md|\.github\/.*\.md|docs\/.*\.md)$/.test(name)))
    for (const [, address] of read(name)
      .replace(/```[\s\S]*?```/g, '')
      .matchAll(/\]\((?![a-z]+:|#)([^)#]+)/g))
      assert.ok(existsSync(new URL(address, new URL(name, ROOT))), name + ': ' + address);
  // Every tool, folder and document that a text names.
  for (const name of project.filter(name => name.endsWith('.md') || /^site\/assets\/.*\.mjs$/.test(name)))
    for (const [address] of read(name).matchAll(/\b(?:docs|tools|tests)\/[\w/-]+\.(?:md|mjs|py|txt|json)\b/g))
      assert.ok(existsSync(new URL(address, ROOT)), name + ': ' + address);
  assert.match(read('.github/workflows/pubblica.yml'), /path: site\n/);
  assert.deepEqual(
    readdirSync(ROOT)
      .filter(name => !SKIPPED.has(name))
      .sort(),
    [
      '.editorconfig',
      '.github',
      '.gitignore',
      '.prettierignore',
      '.prettierrc.json',
      'CITATION.cff',
      'LICENSE',
      'LICENSES',
      'README.md',
      'REUSE.toml',
      'docs',
      'eslint.config.mjs',
      'package-lock.json',
      'package.json',
      'pyproject.toml',
      'site',
      'tests',
      'tools',
    ],
  );
});
test('il numero di versione è lo stesso in ogni file', () => {
  const [[, version], ...others] = written();
  for (const [file, number] of others)
    assert.equal(number, version, file + ': node tools/version.mjs ' + version);
  assert.ok(read('docs/cronologia.md').includes(`\n## ${version}\n`), 'manca la voce nella cronologia');
});

test('il menu delle pagine fisse comprende ogni modulo', () => {
  for (const file of PAGES.filter(name => !name.endsWith('lab.html'))) {
    const menu = read(file).match(/<nav class="modules"[^]*?<\/nav>/)[0];
    const numbers = [...menu.matchAll(/modul[eo]=(\w+)"/g)].map(found => found[1]);
    assert.deepEqual(
      numbers,
      READY.map(one => one.id),
      file,
    );
    assert.equal((menu.match(/class="soon"/g) ?? []).length, MODULES.length - READY.length, file);
  }
});
