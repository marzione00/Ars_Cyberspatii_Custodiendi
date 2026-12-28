// From the text of the editor to the protocol, its execution and the search for an attack.
import { $ } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { compile } from '../../protocol/compile.mjs';
import { drawRun } from '../../protocol/drawing.mjs';
import { attack, intended } from '../../protocol/run.mjs';
import { search } from '../../protocol/search.mjs';
import { area, showView } from './layout.mjs';
import { lab, say, state } from './state.mjs';
import { jump, pause, restart, showCommands, showStep, watch } from './steps.mjs';

const explain = error => [error.message, error.hint].filter(Boolean).join(' ');

/** Follows an execution: it is drawn, and nothing has happened yet. */
function follow(run) {
  state.run = run;
  state.drawing = drawRun(run, { onpick: jump });
  $('messages').replaceChildren(state.drawing.node);
  $('messages').scrollLeft = 0;
  state.at = 0;
  $('which').textContent = run.kind === 'attack' ? it`Torna all’esecuzione prevista` : '';
  $('which').hidden = run.kind !== 'attack';
}
/** Reads the program and draws its execution. An error is explained and, if asked, marked on its line. */
export function readProgram({ mark = true } = {}) {
  pause();
  state.result = null;
  try {
    state.program = compile(lab.editor.text);
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    state.program = null;
    say(it`Riga ${error.line}. ` + explain(error), true);
    if (mark) lab.editor.show(error.line, 'error');
    showCommands();
    return false;
  }
  follow(intended(state.program));
  return true;
}
/** What the search finds, worked out once. */
export function results() {
  state.result ??= search(state.program);
  return state.result;
}
export function run() {
  clearTimeout(waiting);
  if (!readProgram()) return area('code');
  const { claims, states } = results();
  showView('results');
  const found = claims.filter(({ verdict }) => verdict === 'attack').length;
  if (!claims.length) say(it`Il protocollo non dichiara proprietà da verificare.`);
  else if (found) say(it`Ricerca conclusa: ${found} proprietà su ${claims.length} hanno un attacco.`);
  else say(it`Ricerca conclusa: nessun attacco fra i ${whole(states)} stati esaminati.`);
  area('result');
}
/** Opens the attack against a property and follows it. */
export function openAttack(found) {
  follow(attack(state.program, found));
  showView('knowledge');
  watch();
}
/** Opens a program in the editor: ready at its first step, run at once, or followed in slow motion in a view. */
export function openProgram(text, { how = 'ready', view = null, focus = false } = {}) {
  clearTimeout(waiting);
  lab.editor.text = text;
  if (how === 'run') return run();
  if (!readProgram()) return area('code');
  if (how === 'watch') {
    // With an attack to show, that is what the slow motion shows.
    const found = results().claims.find(({ verdict }) => verdict === 'attack');
    if (found) follow(attack(state.program, found));
    showView(view ?? 'knowledge');
    watch();
    area('result');
    return;
  }
  showView('knowledge');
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
    say(it`Protocollo aggiornato. Premi Esegui per cercare un attacco.`);
  }, 350);
}
export function connect() {
  $('run').onclick = run;
  $('which').onclick = () => {
    follow(intended(state.program));
    restart();
  };
  $('check').onclick = () => {
    state.exercise.verify();
    area('study');
  };
}
