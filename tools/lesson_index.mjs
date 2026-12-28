// Writes the index of the lessons of each module, indice.json, from the headings of its files:
//
//     node tools/lesson_index.mjs
//
// The page of the laboratory reads the index first and a lesson only when it is opened. The files are numbered: their
// order is that of the names. The English lessons have the same files, with their own titles.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { READY } from '../site/assets/lab/modules.mjs';
import { heading } from '../site/assets/lab/lessons/read.mjs';

const CONTENT = new URL('../site/content/', import.meta.url);
export const LANGUAGES = ['it', 'en'];
/** The folders of the lessons, in the order of the menu. */
export const folders = () => READY.map(({ id }) => id);
export const lessonsOf = folder =>
  readdirSync(folder)
    .filter(name => name.endsWith('.md'))
    .sort();

/** What the index says of the lessons of a folder. */
export const indexOf = folder =>
  lessonsOf(folder).map(file => {
    const { titolo, obiettivo, simbolo, fonti } = heading(readFileSync(new URL(file, folder), 'utf8')).values;
    return {
      file,
      titolo,
      obiettivo,
      simbolo,
      fonti: fonti.split(' | '),
    };
  });
export const written = index => '[\n  ' + index.map(item => JSON.stringify(item)).join(',\n  ') + '\n]\n';

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let count = 0;
  for (const language of LANGUAGES) {
    for (const name of folders()) {
      const folder = new URL(`${language}/lessons/${name}/`, CONTENT);
      const index = indexOf(folder);
      writeFileSync(new URL('indice.json', folder), written(index));
      count += index.length;
    }
  }
  console.log(`${count} lezioni negli indici`);
}
