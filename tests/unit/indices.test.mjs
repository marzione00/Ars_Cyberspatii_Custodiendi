// The page of the glossary, the indexes and the bibliography: written from the lessons by tools/indices.mjs, with
// every word introduced in bold, every lesson and every source, and links that lead to a lesson and a paragraph.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../support/files.mjs';
import { NAMES, PAGES, bold, glossary, lessons, sentence, works, written } from '../../tools/indices.mjs';

const LANGUAGES = ['it', 'en'];

test('le pagine sono quelle che lo strumento ricava dalle lezioni', () => {
  const same = html => html.replace(/ integrity="[^"]*"/g, '');
  for (const language of LANGUAGES)
    assert.equal(same(read(PAGES[language])), same(written(language)), 'node tools/indices.mjs');
});
test('il glossario raccoglie ogni parola introdotta in grassetto, sotto la voce scelta', () => {
  for (const language of LANGUAGES) {
    const all = lessons(language);
    const found = all.flatMap(lesson => bold(lesson).map(one => ({ lesson, ...one })));
    const names = NAMES[language];
    // Every entry of tools/glossario.json names a word that a lesson writes in bold.
    for (const key of Object.keys(names)) {
      const [where, word] = key.includes(':') ? key.split(':') : [null, key];
      assert.ok(
        found.some(
          one => one.term === word && (!where || `${one.lesson.module.id}/${one.lesson.file}` === where),
        ),
        `${language}: ${key}`,
      );
    }
    const entries = glossary(language, all);
    const words = new Set(entries.map(entry => entry.word.toLocaleLowerCase(language)));
    for (const one of found) {
      const own = `${one.lesson.module.id}/${one.lesson.file}:${one.term}`;
      const name = own in names ? names[own] : one.term in names ? names[one.term] : one.term;
      if (name !== null) assert.ok(words.has(name.toLocaleLowerCase(language)), name);
    }
    const html = read(PAGES[language]);
    assert.equal((html.match(/<dt>/g) ?? []).length, entries.length, language);
    for (const entry of entries) assert.ok(entry.sentence.includes(`**${entry.term}**`), entry.word);
  }
  assert.equal(glossary('it').length, glossary('en').length);
});
test('una frase finisce al punto, non all’iniziale di un nome né dentro una formula', () => {
  const text =
    'Prima frase qui. Lo propose J. A. Rossi nel 1976, con $x = 1.5$ e $y$ come valori della prova. **Parola** che segue.';
  assert.equal(
    sentence(text, text.indexOf('Rossi')),
    'Lo propose J. A. Rossi nel 1976, con $x = 1.5$ e $y$ come valori della prova.',
  );
  // A sentence too short to explain the word comes with the one before it.
  assert.equal(sentence(text, text.indexOf('**Parola**')), text.slice(text.indexOf('Lo propose')));
});
test('ogni collegamento porta a una lezione e a un paragrafo che esistono', () => {
  for (const language of LANGUAGES) {
    const all = lessons(language);
    const html = read(PAGES[language]);
    const [module, lesson, part] =
      language === 'en' ? ['module', 'lesson', 'part'] : ['modulo', 'lezione', 'paragrafo'];
    // The menu of the modules leads to a module; the page leads to its lessons.
    const links = [...html.matchAll(/href="lab\.html\?([^"]+)"/g)]
      .map(([, query]) => new URLSearchParams(query.replaceAll('&amp;', '&')))
      .filter(link => link.has(lesson));
    assert.ok(links.length > all.length);
    for (const link of links) {
      const found = all.find(
        one => one.module.id === link.get(module) && one.file === link.get(lesson) + '.md',
      );
      assert.ok(found, link.toString());
      if (link.has(part)) assert.ok(found.body.includes(`{#${link.get(part)}}`), link.toString());
    }
    // Every lesson is in the index, with its drawing.
    for (const one of all)
      assert.ok(
        html.includes(
          `symbols.svg#${one.simbolo}"/></svg><div><p class="name"><a href="lab.html?${module}=${one.module.id}&amp;${lesson}=${one.file.replace('.md', '')}">`,
        ),
        one.file,
      );
  }
});
test('la bibliografia comprende ogni fonte di ogni lezione', () => {
  for (const language of LANGUAGES) {
    const all = lessons(language);
    const cited = works(all);
    const html = read(PAGES[language]);
    const items = all.reduce((sum, lesson) => sum + lesson.fonti.length, 0);
    assert.equal(
      cited.reduce((sum, work) => sum + work.uses.length, 0),
      items,
    );
    assert.equal((html.match(/<li><cite>/g) ?? []).length, cited.length);
    for (const work of cited) assert.ok(html.includes(work.work.replaceAll('&', '&amp;')), work.work);
  }
});
