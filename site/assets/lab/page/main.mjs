// The page of the laboratory. It connects the parts and opens the place that the address asks for.
import { $, el } from '../../common/dom.mjs';
import { both, it } from '../../common/i18n.mjs';
import { offline } from '../../common/offline.mjs';
import { admitted } from '../../common/portal.mjs';
import { themeButton } from '../../common/theme-button.mjs';
import { Study } from '../lessons/study.mjs';
import { MODULES, SECTIONS } from '../modules.mjs';
import { Editor } from './editor.mjs';
import { showGuide } from './guide.mjs';
import { area, connect as connectLayout, reading, showPanel } from './layout.mjs';
import { connect as connectRun, edited, openProgram, run } from './run.mjs';
import { connect as connectSharing, sharedProgram } from './sharing.mjs';
import { asked, lab, module, state } from './state.mjs';
import { connect as connectSteps } from './steps.mjs';

const BLANK = it`// Un partecipante invia a un altro un numero cifrato; il programma si può modificare ed eseguire di nuovo.\n\n// I due partecipanti.\nagent A, B;\n// Un numero imprevedibile, generato da A.\nnonce Na by A;\n\n// A lo invia a B, cifrato con la chiave pubblica di B.\nA -> B : {Na}pk(B);\n\n// Il numero deve restare fra i due.\nsecret Na between A, B;\n// B vuole essere certo che provenga da A: chiunque, però, può cifrare per B.\nB authenticates A on Na;\n`;

function header() {
  $('title').textContent = module.title;
  document.title = module.title + ' · Ars Cyberspatii Custodiendi';
  const link = one =>
    one.ready
      ? el(
          'a',
          {
            href: `lab.html?${both('modulo', 'module')}=${one.id}`,
            'aria-current': one === module && 'page',
          },
          one.name,
        )
      : el('span', { class: 'soon' }, one.name);
  const menu = $('modules');
  const group = ({ name, ids }) =>
    el(
      'div',
      { class: 'group', role: 'group', 'aria-label': name },
      el('span', { 'aria-hidden': 'true' }, name),
      MODULES.filter(({ id }) => ids.includes(id)).map(link),
    );
  menu.append(...SECTIONS.map(group));
  // On a narrow screen the menu scrolls: the open module goes to its centre.
  const open = menu.querySelector('[aria-current]');
  const [frame, name] = [menu.getBoundingClientRect(), open.getBoundingClientRect()];
  menu.scrollLeft += name.left - frame.left - (frame.width - name.width) / 2;
  themeButton($('theme'));
}
/** The address follows the open lesson, and so does the link to the same page in the other language. */
function address(lesson) {
  const next = new URLSearchParams({ [both('modulo', 'module')]: module.id });
  if (lesson) next.set(both('lezione', 'lesson'), lesson.file.replace('.md', ''));
  history.replaceState(null, '', '?' + next);
  otherLanguage();
}
function otherLanguage() {
  const link = $('tongue');
  link.href = link.href.split('?')[0] + location.search;
}
const discardEdits = () =>
  !lab.editor.changed ||
  window.confirm(
    it`Il programma contiene modifiche. Vuoi abbandonarle? Per conservarle, annulla e scarica il file.`,
  );
/** A link that leaves the page asks first, when the editor holds something that would be lost. */
function guardLinks(event) {
  const link = event.target.closest('a[href]');
  const elsewhere = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  if (!link || link.target || link.hasAttribute('download') || elsewhere) return;
  if (!discardEdits()) event.preventDefault();
}
function createParts() {
  lab.editor = new Editor($('editor-host'), { change: edited, run });
  document.addEventListener('click', guardLinks);
  lab.study = new Study({
    host: $('panel-path'),
    module,
    address,
    reading,
    openProgram: (text, options) => {
      // Reading another lesson need not discard the current work.
      if (!options && lab.editor.changed) return false;
      if (!discardEdits()) return false;
      // A program that is run, or an exercise that begins, needs the laboratory next to the text.
      if (options) reading(false);
      openProgram(text, options);
      return true;
    },
    text: () => lab.editor.text,
    openExercise: exercise => {
      state.exercise = exercise;
      $('check').hidden = !exercise;
    },
  });
}
async function openPlace() {
  const lesson = asked('lezione', 'lesson');
  await lab.study.index();
  openProgram(sharedProgram() || BLANK);
  if (lesson && !location.hash) await lab.study.open(lesson, false, asked('paragrafo', 'part'));
  if (asked('sezione', 'section') === 'guida') showPanel('guide');
}
async function start() {
  header();
  for (const connect of [connectLayout, connectRun, connectSteps, connectSharing]) connect();
  createParts();
  otherLanguage();
  showPanel('path');
  const insert = text => {
    lab.editor.insert(text);
    area('code');
  };
  await Promise.all([showGuide($('panel-guide'), insert), openPlace()]);
  document.documentElement.dataset.ready = 'true';
  await offline();
}

if (!(await admitted())) {
  document.body.replaceChildren(it`Apri il laboratorio in una scheda propria.`);
  throw Error(it`Il laboratorio non si apre dentro un’altra pagina.`);
}
await start();
