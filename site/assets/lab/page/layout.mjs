// The parts of the page: which one is seen on a narrow screen, the tabs, the wide drawing.
import { $, el, tabs } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { language, state } from './state.mjs';
import { pause, showStep } from './steps.mjs';

const VIEWS = ['results', ...language.views.map(({ id }) => id)];
const PANELS = ['path', 'guide'];

/** On a narrow screen one part at a time: study, code or result. */
export function area(name) {
  $('lab').dataset.area = name;
  for (const one of document.querySelectorAll('.areas-bar button'))
    one.setAttribute('aria-pressed', String(one.dataset.area === name));
}
let chooseView;
let choosePanel;
export const showView = name => chooseView('view-' + name);
export const showPanel = name => choosePanel('tab-' + name);

function openView(id) {
  state.view = id.replace('view-', '');
  for (const name of VIEWS) $('panel-' + name).hidden = name !== state.view;
  if (state.view === 'results') pause();
  if (state.program) showStep();
}
function openPanel(id) {
  for (const name of PANELS) $('panel-' + name).hidden = 'tab-' + name !== id;
}
/** Says whether the lesson has the page for itself; with a value, changes it. */
export function reading(on) {
  if (on !== undefined) {
    $('lab').dataset.reading = String(on);
    const control = $('reading');
    if (control && !on) control.textContent = it`Modalità di lettura`;
  }
  return $('lab').dataset.reading === 'true';
}
function widen() {
  const wide = $('lab').dataset.wide !== 'true';
  $('lab').dataset.wide = String(wide);
  $('widen').textContent = wide ? it`Mostra le lezioni` : it`Allarga il disegno`;
}
/** The tabs of the language, after the one of the properties, and the names of the parts that speak of its programs. */
function addViews() {
  for (const { id, name } of language.views) {
    const tab = { type: 'button', role: 'tab', id: 'view-' + id, 'aria-controls': 'panel-' + id };
    $('views').append(el('button', { ...tab, 'aria-selected': 'false', tabindex: '-1' }, name));
    const panel = { id: 'panel-' + id, class: 'panel', role: 'tabpanel', 'aria-labelledby': 'view-' + id };
    $('result').append(el('div', { ...panel, tabindex: '0', hidden: true }));
  }
  const { result, results } = language.words;
  $('result').setAttribute('aria-label', results);
  $('messages').setAttribute('aria-label', result);
  document.querySelector('.areas-bar [data-area=result]').textContent = result;
}
export function connect() {
  addViews();
  for (const one of document.querySelectorAll('.areas-bar button'))
    one.onclick = () => area(one.dataset.area);
  chooseView = tabs($('views'), openView);
  choosePanel = tabs($('study-tabs'), openPanel);
  $('widen').onclick = widen;
}
