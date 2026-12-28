// The drawing of a run: a line for each subject, a column for each command. The point is on the line of who runs it, the
// arrow goes to the one whose rights change.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { shaft, timeline } from '../common/timeline.mjs';
import { called, changes, many } from './run.mjs';

const ROW = 62;
const MOST = 2; // changes written beside a command; the others are counted

/** onpick(index): a command has been pressed. */
export function drawRun(run, { onpick = null } = {}) {
  const last = run.steps.length - 1;
  return timeline({
    lanes: run.lanes.map(name => ({ name, foe: false })),
    row: ROW,
    bottom: 48,
    label: summary(run),
    onpick,
    steps: run.steps.map((step, i) => {
      const all = changes(step);
      const notes = step.granted
        ? all.length > MOST
          ? [all[0], it`e altri ${all.length - 1} cambiamenti`]
          : all
        : [it`respinto`];
      const actor = step.names.find(name => run.lanes.includes(name)) ?? run.lanes[0];
      const reached =
        [...step.given, ...step.taken].find(({ subject }) => subject !== actor)?.subject ?? actor;
      const bad = run.kind === 'attack' && i === last;
      return {
        labels: [called(step), ...notes],
        name: ['message', bad && 'foe', !step.granted && 'refused'].filter(Boolean).join(' '),
        title: describe(step),
        draw(x, y) {
          const [from, to] = [y(actor), y(reached)];
          const top = to < from ? from - ROW + 20 : from + 20;
          return [
            shaft(x, from, to),
            svg('text', { class: 'content', x: x + 11, y: top }, called(step)),
            notes.map((text, k) => svg('text', { class: 'note', x: x + 11, y: top + 14 * (k + 1) }, text)),
          ];
        },
      };
    }),
  });
}
/** A command in words. */
const describe = step =>
  called(step) + ' : ' + (step.granted ? changes(step).join(', ') || it`nulla cambia` : it`respinto`);

const summary = ({ kind, steps }) => {
  const list = steps.map(describe).join('; ');
  if (!steps.length) return it`Lo stato iniziale, senza alcun comando`;
  if (kind === 'attack') return it`Violazione con ${many(steps.length)}: ${list}`;
  return it`Esecuzione di ${many(steps.length)}: ${list}`;
};
