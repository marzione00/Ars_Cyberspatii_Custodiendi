// The slow motion: the commands, the step in progress and the view that shows it.
import { $, still } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { showView } from './layout.mjs';
import { choose, openFound, readProgram, results } from './run.mjs';
import { lab, language, say, state } from './state.mjs';

const REST = 2600; // milliseconds between two steps, to read the sentence
let timer = 0;

const ready = () => Boolean(state.program) || readProgram();
// The properties speak of the whole program: its steps are followed in another view.
const leaveResults = () => {
  if (state.view === 'results') showView(language.views[0].id);
};
const last = () => language.steps(state.run).length;

export function showCommands() {
  const following = state.view !== 'results' && state.run;
  $('back').disabled = $('first').disabled = !following || !state.at;
  $('step').disabled = Boolean(following) && state.at >= last();
  $('watch').textContent = state.watching ? it`Pausa` : it`Al rallentatore`;
}
export function pause() {
  state.watching = false;
  clearTimeout(timer);
  showCommands();
}
export function restart() {
  if (!ready()) return;
  pause();
  state.at = 0;
  leaveResults();
  showStep();
}
function move(by) {
  if (!ready()) return;
  pause();
  if (state.view === 'results') state.at = 0;
  state.at = Math.max(0, Math.min(last(), state.at + by));
  leaveResults();
  showStep();
}
/** Goes to a step, as when it is pressed in the drawing. */
export function jump(index) {
  pause();
  state.at = index + 1;
  leaveResults();
  showStep();
}
export function watch() {
  if (!ready()) return;
  if (state.view === 'results' || state.at >= last()) state.at = 0;
  leaveResults();
  state.watching = true;
  const next = () => {
    if (!state.watching) return;
    if (state.at >= last()) {
      pause();
      return;
    }
    state.at++;
    showStep();
    timer = setTimeout(next, REST);
  };
  showStep();
  timer = setTimeout(next, 900);
}
function scrollDrawing(x) {
  const strip = $('messages');
  const near = 90;
  if (x > strip.scrollLeft + near && x < strip.scrollLeft + strip.clientWidth - near) return;
  strip.scrollTo({ left: x - strip.clientWidth / 2, behavior: still() ? 'auto' : 'smooth' });
}
/** Draws the current moment in the open view. */
export function showStep() {
  showCommands();
  if (!state.program) return;
  const panel = $('panel-' + state.view);
  if (state.view === 'results') {
    state.drawing.mark(null);
    lab.editor.show(null);
    panel.replaceChildren(language.properties(results(), openFound));
    return;
  }
  const { run, at, program } = state;
  const step = at ? language.steps(run)[at - 1] : null;
  scrollDrawing(state.drawing.mark(at - 1));
  lab.editor.show(step ? step.line : null);
  say(language.story(run, at, program));
  const { show } = language.views.find(({ id }) => id === state.view);
  panel.replaceChildren(show(run, at, program, choose));
}
export function connect() {
  $('step').onclick = () => move(1);
  $('back').onclick = () => move(-1);
  $('first').onclick = restart;
  $('watch').onclick = () => (state.watching ? pause() : watch());
}
