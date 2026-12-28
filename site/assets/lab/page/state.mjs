// What the parts of the laboratory share: the module of the page, the open program, the step in progress.
import { $ } from '../../common/dom.mjs';
import { languageOf } from '../languages/index.mjs';
import { READY } from '../modules.mjs';

/** The parts of the page. Each one is created once, by main.mjs. */
export const lab = {
  /** @type {import('./editor.mjs').Editor} */
  editor: null,
  /** @type {import('../lessons/study.mjs').Study} */
  study: null,
};

/** What the address asks for; the names are in Italian or in English, as in the pages. */
const query = new URLSearchParams(location.search);
export const asked = (italian, english) => query.get(italian) ?? query.get(english);
export const module = READY.find(one => one.id === asked('modulo', 'module')) ?? READY[0];
/** The language of the programs: that of the open lesson, or of the module. A lesson in another language opens the page again. */
export const language = languageOf(module, asked('lezione', 'lesson'), asked('linguaggio', 'language'));

/** What is happening on the page. */
export const state = {
  /** The compiled program, null while the text has an error. */
  program: null,
  /** What the search has found, null until the program is run. */
  result: null,
  /** The execution that is followed: the intended one, or an attack. */
  run: null,
  /** The one that opens with the program. */
  first: null,
  /** Its drawing: { node, mark }. */
  drawing: null,
  /** How many of its steps have been followed. */
  at: 0,
  /** The open tab: results, or one of the views of the language. */
  view: 'results',
  /** The steps follow one another by themselves. */
  watching: false,
  /** The exercise in the editor, with its verify(). */
  exercise: null,
};
export const say = (text, error = false) => {
  $('status').textContent = text;
  $('status').dataset.error = String(error);
};
