// From the text of the editor to the program, its execution and what the search finds.
import { $ } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { area, showView } from './layout.mjs';
import { lab, language, say, state } from './state.mjs';
import { jump, pause, restart, showCommands, showStep, watch } from './steps.mjs';

const explain = error => [error.message, error.hint].filter(Boolean).join(' ');

/** Follows an execution: it is drawn, and nothing has happened yet. */
function follow(run) {
  const back = run === state.first ? '' : language.words.back;
  state.run = run;
  state.drawing = language.draw(run, { onpick: jump });
  $('messages').replaceChildren(state.drawing.node);
  $('messages').scrollLeft = 0;
  state.at = 0;
  $('which').textContent = back;
  $('which').hidden = !back;
}
/** Reads the program and draws its execution. An error is explained and, if asked, marked on its line. */
export function readProgram({ mark = true } = {}) {
  pause();
  state.result = null;
  try {
    state.program = language.compile(lab.editor.text);
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    state.program = null;
    say(it`Riga ${error.line}. ` + explain(error), true);
    if (mark) lab.editor.show(error.line, 'error');
    showCommands();
    return false;
  }
  state.first = language.first(state.program);
  follow(state.first);
  return true;
}
/** What the search finds, worked out once. */
export function results() {
  state.result ??= language.search(state.program);
  return state.result;
}
export function run() {
  clearTimeout(waiting);
  if (!readProgram()) return area('code');
  results();
  showView('results');
  say(language.outcome(results()));
  area('result');
}
/** Follows what the search has found for a property. */
export function openFound(found) {
  follow(language.follow(state.program, found));
  showView(language.views[0].id);
  watch();
}
/** Goes on with a run that a view has made: its last step is the one in progress, or the moment that the view asks for. */
export function choose(run, at = language.steps(run).length) {
  const left = $('messages').scrollLeft;
  follow(run);
  $('messages').scrollLeft = left;
  jump(at - 1);
}
/** Opens a program in the editor: ready at its first step, run at once, or followed in slow motion in a view. */
export function openProgram(text, { how = 'ready', view = null, focus = false } = {}) {
  clearTimeout(waiting);
  lab.editor.text = text;
  if (how === 'run') return run();
  if (!readProgram()) return area('code');
  if (how === 'watch') {
    // With an attack to show, that is what the slow motion shows.
    const found = results().claims.find(({ verdict, events }) => verdict === 'attack' && events);
    if (found) follow(language.follow(state.program, found));
    showView(view ?? language.views[0].id);
    watch();
    area('result');
    return;
  }
  showView(language.views[0].id);
  restart();
  if (focus) {
    area('code');
    lab.editor.typed.focus({ preventScroll: true });
  }
}
let waiting = 0;
/** After a change of the text the drawing follows it, without stealing the attention from the editor. */
export function edited() {
  clearTimeout(waiting);
  waiting = setTimeout(() => {
    if (!readProgram({ mark: false })) return;
    showStep();
    say(language.words.updated);
  }, 350);
}
export function connect() {
  $('run').onclick = run;
  $('which').onclick = () => {
    state.first = language.first(state.program);
    follow(state.first);
    restart();
  };
  $('check').onclick = () => {
    state.exercise.verify();
    area('study');
  };
}
