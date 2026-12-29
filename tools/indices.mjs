// Writes the glossary, the index of the lessons and the bibliography, site/indici.html and site/en/indexes.html, from
// the lessons: node tools/indices.mjs (npm run refresh runs it after tools/english_pages.mjs, because each page is
// built in the frame of the page of the credits of its language).
//
// The glossary gathers the words that a lesson writes in bold where it introduces them, each with the sentence that
// introduces it. Where the bold covers only part of a name, or a plural, tools/glossario.json gives the entry under
// which the word appears; null leaves it out. A key may name the lesson, «module/file.md:word», when the same word
// means two things. The bibliography gathers the items of the «fonti» lines: the works cited by at least three lessons
// first, with the parts that each lesson uses, then the others, under the module in which they first appear.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { markdownMarkup } from '../site/assets/common/markdown.mjs';
import ENGLISH from '../site/assets/common/texts-en.mjs';
import { heading } from '../site/assets/lab/lessons/read.mjs';
import { READY } from '../site/assets/lab/modules.mjs';

const SITE = new URL('../site/', import.meta.url);
export const NAMES = JSON.parse(readFileSync(new URL('glossario.json', import.meta.url), 'utf8'));
export const PAGES = { it: 'indici.html', en: 'en/indexes.html' };
const FRAMES = { it: 'crediti.html', en: 'en/credits.html' };
const MANUAL = 3;

const WORDS = {
  it: {
    title: 'Glossario, indici e bibliografia',
    description:
      'Glossario, indice delle lezioni e bibliografia ragionata di Ars Cyberspatii Custodiendi, ricavati dalle lezioni.',
    contents: 'In questa pagina',
    glossary: 'Glossario',
    lessons: 'Indice delle lezioni',
    bibliography: 'Bibliografia ragionata',
    letters: 'Lettere del glossario',
    also: 'anche in',
    manuals: 'I manuali',
    sources: 'Le fonti primarie',
    uses: 'Nelle lezioni',
    module: number => `Modulo ${number}`,
    lead: (terms, lessons, works) =>
      `Le tre parti di questa pagina sono ricavate dalle lezioni pubblicate e cambiano con esse. Il glossario raccoglie le ${terms} parole che le lezioni scrivono in grassetto dove le introducono, ciascuna con la frase che la introduce, il disegno della lezione e il collegamento al paragrafo. L’indice elenca le ${lessons} lezioni modulo per modulo, con l’obiettivo di ciascuna. La bibliografia riunisce le ${works} opere citate.`,
    glossaryNote:
      'Dove il grassetto copre soltanto una parte del nome, la voce lo riporta per intero. Una parola introdotta in più lezioni rimanda alla prima, e nomina le altre.',
    bibliographyNote: `Prima vengono i manuali citati da almeno ${MANUAL} lezioni, con le parti che ciascuna lezione ne usa; poi le fonti primarie, riunite secondo il modulo nel quale compaiono per la prima volta, ciascuna con le lezioni che vi si fondano. Le affermazioni ricavate da ogni fonte sono elencate, lezione per lezione, nella documentazione del progetto.`,
  },
  en: {
    title: 'Glossary, indexes and bibliography',
    description:
      'Glossary, index of the lessons and annotated bibliography of Ars Cyberspatii Custodiendi, drawn from the lessons.',
    contents: 'On this page',
    glossary: 'Glossary',
    lessons: 'Index of the lessons',
    bibliography: 'Annotated bibliography',
    letters: 'Letters of the glossary',
    also: 'also in',
    manuals: 'The textbooks',
    sources: 'The primary sources',
    uses: 'In the lessons',
    module: number => `Module ${number}`,
    lead: (terms, lessons, works) =>
      `The three parts of this page are drawn from the published lessons and change with them. The glossary gathers the ${terms} words that the lessons write in bold where they introduce them, each with the sentence that introduces it, the drawing of the lesson and the link to the paragraph. The index lists the ${lessons} lessons module by module, with the objective of each. The bibliography brings together the ${works} works cited.`,
    glossaryNote:
      'Where the bold covers only part of a name, the entry gives it in full. A word introduced in more than one lesson leads to the first, and names the others.',
    bibliographyNote: `First come the textbooks cited by at least ${MANUAL} lessons, with the parts that each lesson uses; then the primary sources, gathered by the module in which they first appear, each with the lessons that rest on it. The statements drawn from each source are listed, lesson by lesson, in the documentation of the project.`,
  },
};

const escape = text =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
/** A short piece of Markdown, without the paragraph around it. */
const inline = text => markdownMarkup(text).replace(/^<p>|<\/p>$/g, '');
// As in the pages, a text without an English entry is the same in both languages.
const say = (language, italian) => (language === 'en' ? (ENGLISH[italian] ?? italian) : italian);
const called = (language, module) =>
  module.number === null ? say(language, module.name) : WORDS[language].module(module.number);

/** The lessons of a language, in the order of the menu and of their files. */
export function lessons(language) {
  return READY.flatMap(module => {
    const folder = new URL(`content/${language}/lessons/${module.id}/`, SITE);
    return readdirSync(folder)
      .filter(name => name.endsWith('.md'))
      .sort()
      .map(file => {
        const source = readFileSync(new URL(file, folder), 'utf8');
        const { values, length } = heading(source);
        return { module, file, ...values, fonti: values.fonti.split(' | '), body: source.slice(length) };
      });
  });
}

const LABEL =
  /^(?:Proposizione|Proposition|Teorema|Theorem|Lemma|Definizione|Definition|Corollario|Corollary)\b|[.:]$/;
const ASKED = /\n## (?:Domanda|Question|Problema|Problem|Esercizio|Exercise):/;
const HEAD = /^## .+? \{#([a-z0-9_-]+)\}$/m;
// The dot of an initial or of an abbreviation does not end a sentence.
const SHORT = /(?:^|[\s(])(?:[A-ZÀ-Ý]|ed|pp|cfr|vol|al|vs|Mr|Dr|St)\.$/;

/** The sentence of a paragraph that contains the place at. */
export function sentence(text, at) {
  const masked = text.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, formula => 'x'.repeat(formula.length));
  const ends = [...masked.matchAll(/[.?!](?=\s+[«“"*(A-ZÀ-Ýx0-9$])/g)]
    .map(found => found.index)
    .filter(end => masked[end] !== '.' || !SHORT.test(masked.slice(0, end + 1)))
    // An item of a list is a sentence of its own.
    .concat([...masked.matchAll(/\n(?=(?:[-*]|\d+\.)\s)/g)].map(found => found.index - 1))
    .sort((a, b) => a - b);
  const before = ends.filter(end => end < at);
  const end = ends.find(end => end >= at) ?? text.length - 1;
  // A sentence too short to say what the word means comes with the one before it.
  let start = before.pop() ?? -1;
  if (end - start < 60 && before.length) start = before.pop();
  else if (end - start < 60) start = -1;
  return text
    .slice(start + 1, end + 1)
    .trim()
    .replace(/^(?:[-*]|\d+\.)\s+/, '')
    .replace(/^\*\*[^*]*[.:]\*\*\s*|^\*[^*]*\.\*\s*/, '');
}

/** The words in bold that a lesson introduces, with the paragraph and the sentence where it introduces them. */
export function bold(lesson) {
  const found = [];
  let anchor = null;
  const body = lesson.body.split(ASKED)[0].replace(/```[\s\S]*?```/g, '');
  const paragraphs = body.split(/\n\s*\n/).map(paragraph => paragraph.trim());
  paragraphs.forEach((paragraph, i) => {
    const head = HEAD.exec(paragraph);
    if (head) anchor = head[1];
    let prose = paragraph.replace(/^## .*$/gm, '').trim();
    // A table names things without introducing them.
    if (prose.startsWith('|')) return;
    // A sentence that goes on in a formula of its own line takes the formula with it.
    for (let next = i + 1; !/[.?!]$/.test(prose) && /^\$\$[\s\S]*\$\$$/.test(paragraphs[next] ?? ''); next++)
      prose += '\n\n' + paragraphs[next];
    for (const match of prose.matchAll(/\*\*([^*]+)\*\*/g))
      if (!LABEL.test(match[1]) && match.index < paragraph.length)
        found.push({ term: match[1], anchor, sentence: sentence(prose, match.index) });
  });
  return found;
}

/** The entries of the glossary, in alphabetical order. */
export function glossary(language, all = lessons(language)) {
  const names = NAMES[language];
  const entries = new Map();
  for (const lesson of all)
    for (const found of bold(lesson)) {
      const own = `${lesson.module.id}/${lesson.file}:${found.term}`;
      const word = own in names ? names[own] : found.term in names ? names[found.term] : found.term;
      if (word === null) continue;
      const key = word.toLocaleLowerCase(language);
      const entry = entries.get(key);
      if (!entry) entries.set(key, { word, lesson, ...found, also: [] });
      else if (entry.lesson !== lesson && !entry.also.includes(lesson)) entry.also.push(lesson);
    }
  const order = new Intl.Collator(language, { sensitivity: 'base', numeric: true });
  return [...entries.values()].sort((a, b) => order.compare(a.word, b.word));
}

const LOCATOR =
  /,\s*((?:§|chs?\.\s*\d|[Cc]hapters?\s+\d|pp?\.\s*\d|[Aa]ppendi(?:x|ces)\b|[Ss]ections?\s+\d|[Ff]igures?\s+\d|[Tt]ables?\s+\d|vol\.\s*\d)[^]*)$/;
/,\s*((?:§|chs?\.|chapters?|pp?\.|appendix|appendices|sections?|figures?|tables?|vol\.)[^]*)$/i;
// A work is known by its authors and its title, whatever the rest of the reference says.
const AUTHOR = /^(?:[A-ZÀ-Ý][a-z]?\.[\s-])+(?:(?:van|von|de|der|di|da|du|le|la)\s)*[^\s,]+(?:\s\(eds?\.\))?$/;
const titled = work => {
  const fields = work.split(', ');
  const authors = fields.findIndex(field => !AUTHOR.test(field));
  const title = Math.max(authors, 1) + 1;
  // Two editions are two works.
  return fields.slice(0, /\bed\.$/.test(fields[title] ?? '') ? title + 1 : title).join(', ');
};
/** The works of the «fonti» lines, each with the lessons that cite it and the part they use. */
export function works(all) {
  const found = new Map();
  for (const lesson of all)
    for (const item of lesson.fonti) {
      const part = LOCATOR.exec(item);
      const work = part ? item.slice(0, part.index) : item;
      const key = titled(work);
      if (!found.has(key)) found.set(key, { work, pages: '', uses: [] });
      const entry = found.get(key);
      if (work.length > entry.work.length) entry.work = work;
      // The pages of an article belong to its reference.
      if (/^pp\.\s*\d/.test(part?.[1] ?? '')) entry.pages = part[1];
      entry.uses.push({ lesson, part: part?.[1] ?? '' });
    }
  return [...found.values()];
}

const initial = word =>
  word
    .normalize('NFD')
    .replace(/[^A-Za-z0-9]/g, '')
    .charAt(0)
    .toUpperCase();
const slug = text =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function page(language) {
  const words = WORDS[language];
  const up = language === 'en' ? '../' : '';
  const all = lessons(language);
  const entries = glossary(language, all);
  const cited = works(all);
  const address = (lesson, anchor) => {
    const [module, name, part] =
      language === 'en' ? ['module', 'lesson', 'part'] : ['modulo', 'lezione', 'paragrafo'];
    const query = `lab.html?${module}=${lesson.module.id}&amp;${name}=${lesson.file.replace('.md', '')}`;
    return anchor ? `${query}&amp;${part}=${anchor}` : query;
  };
  const drawing = (name, size) =>
    `<svg class="symbol" width="${size}" height="${size}" aria-hidden="true"><use href="${up}assets/images/symbols.svg#${name}"/></svg>`;
  const link = (lesson, anchor) => `<a href="${address(lesson, anchor)}">${escape(lesson.titolo)}</a>`;
  const out = [];
  out.push(`<main class="page credits indexes" id="testo">`, `    <h1>${words.title}</h1>`);
  out.push(`    <p class="lead">${words.lead(entries.length, all.length, cited.length)}</p>`);
  out.push(
    `    <nav class="contents" aria-label="${words.contents}">`,
    `      <a href="#glossario">${words.glossary}</a>`,
    `      <a href="#lezioni">${words.lessons}</a>`,
    `      <a href="#bibliografia">${words.bibliography}</a>`,
    `    </nav>`,
  );
  // The glossary, letter by letter.
  out.push(`    <h2 id="glossario">${words.glossary}</h2>`, `    <p>${words.glossaryNote}</p>`);
  const letters = [...new Set(entries.map(entry => initial(entry.word)))];
  out.push(
    `    <nav class="letters" aria-label="${words.letters}">`,
    ...letters.map(letter => `      <a href="#lettera-${letter.toLowerCase()}">${letter}</a>`),
    `    </nav>`,
  );
  const used = new Set();
  for (const letter of letters) {
    out.push(`    <h3 id="lettera-${letter.toLowerCase()}">${letter}</h3>`, `    <dl class="glossary">`);
    for (const entry of entries.filter(one => initial(one.word) === letter)) {
      let id = 'voce-' + slug(entry.word);
      while (used.has(id)) id += '-';
      used.add(id);
      const also = entry.also.length
        ? `; ${words.also} ${entry.also.map(lesson => link(lesson, null)).join(', ')}`
        : '';
      out.push(
        `      <div id="${id}">`,
        `        <dt>${drawing(entry.lesson.simbolo, 26)}${escape(entry.word)}</dt>`,
        `        <dd>${markdownMarkup(entry.sentence)}<p class="where">${link(entry.lesson, entry.anchor)}, ${escape(called(language, entry.lesson.module))}${also}</p></dd>`,
        `      </div>`,
      );
    }
    out.push(`    </dl>`);
  }
  // The lessons, module by module.
  out.push(`    <h2 id="lezioni">${words.lessons}</h2>`);
  for (const module of READY) {
    const name = say(language, module.name);
    const heading = module.number === null ? name : `${called(language, module)} · ${name}`;
    out.push(`    <h3 id="modulo-${module.id}">${escape(heading)}</h3>`, `    <ol class="lessons">`);
    for (const lesson of all.filter(one => one.module === module))
      out.push(
        `      <li>${drawing(lesson.simbolo, 26)}<div><p class="name">${link(lesson, null)}</p><p>${inline(lesson.obiettivo)}</p></div></li>`,
      );
    out.push(`    </ol>`);
  }
  // The works: the textbooks, then the primary sources by the module of their first use.
  out.push(`    <h2 id="bibliografia">${words.bibliography}</h2>`, `    <p>${words.bibliographyNote}</p>`);
  const lessonsOf = work => [...new Set(work.uses.map(use => use.lesson))];
  const manuals = cited
    .filter(work => lessonsOf(work).length >= MANUAL)
    .sort((a, b) => lessonsOf(b).length - lessonsOf(a).length);
  const item = (work, parts) => {
    const uses = parts
      ? work.uses.map(({ lesson, part }) => link(lesson, null) + (part ? ` (${escape(part)})` : ''))
      : lessonsOf(work).map(lesson => link(lesson, null));
    const reference = work.pages ? `${work.work}, ${work.pages}` : work.work;
    return `      <li><cite>${escape(reference)}</cite><p>${words.uses}: ${uses.join('; ')}.</p></li>`;
  };
  out.push(
    `    <h3 id="manuali">${words.manuals}</h3>`,
    `    <ul class="works">`,
    ...manuals.map(work => item(work, true)),
    `    </ul>`,
  );
  out.push(`    <h3 id="fonti">${words.sources}</h3>`);
  for (const module of READY) {
    const first = cited.filter(work => !manuals.includes(work) && work.uses[0].lesson.module === module);
    if (!first.length) continue;
    const name = say(language, module.name);
    const heading = module.number === null ? name : `${called(language, module)} · ${name}`;
    out.push(
      `    <h4 id="fonti-${module.id}">${escape(heading)}</h4>`,
      `    <ul class="works">`,
      ...first.map(work => item(work, false)),
      `    </ul>`,
    );
  }
  out.push(`  </main>`);
  return out.join('\n');
}

/** The page of a language, in the frame of the page of the credits. */
export function written(language) {
  const words = WORDS[language];
  const frame = readFileSync(new URL(FRAMES[language], SITE), 'utf8');
  const [it, en] =
    language === 'en' ? ['../indici.html', 'indexes.html'] : ['indici.html', 'en/indexes.html'];
  const replaced = frame
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${words.description}">`,
    )
    .replace(/<title>[^<]*<\/title>/, `<title>${words.title} · Ars Cyberspatii Custodiendi</title>`)
    .replace(
      /(<link rel="alternate" hreflang="it" href=")[^"]*(">\s*<link rel="alternate" hreflang="en" href=")[^"]*(">)/,
      `$1${it}$2${en}$3`,
    )
    .replace(/(<a class="tongue" id="tongue" href=")[^"]*"/, `$1${language === 'en' ? it : en}"`)
    .replace(/<main class="page credits" id="testo">[\s\S]*?<\/main>/, () => page(language));
  if (replaced === frame) throw Error('La cornice della pagina è cambiata: ' + FRAMES[language]);
  return replaced;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const language of ['it', 'en']) writeFileSync(new URL(PAGES[language], SITE), written(language));
  console.log(
    `${glossary('it').length} voci nel glossario italiano, ${glossary('en').length} in quello inglese`,
  );
}
