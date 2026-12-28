// The drawing of an execution. Each participant is a line, time goes from left to right, a message is an arrow between two
// lines.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { shaft, timeline } from '../common/timeline.mjs';
import { ADVERSARY, idOf } from './terms.mjs';

/** onpick(index): an arrow has been pressed. compact: the drawing next to a text. */
export function drawRun(run, { onpick = null, compact = false } = {}) {
  const row = compact ? 50 : 60;
  return timeline({
    lanes: run.lanes.map(name => ({ name, foe: name === ADVERSARY })),
    row,
    bottom: 26,
    label: summary(run),
    onpick,
    steps: run.arrows.map(arrow => {
      const [message, note] = [idOf(arrow.term), below(arrow, run)];
      return {
        labels: [message, note],
        name: arrow.from === ADVERSARY ? 'message foe' : 'message',
        title: describe(arrow),
        draw(x, y) {
          const [from, to] = [y(arrow.from), y(arrow.to)];
          // The label stands beside the arrow, in the space next to where the message leaves.
          const near = from + Math.sign(to - from) * (row / 2);
          return [
            shaft(x, from, to),
            svg('text', { class: 'content', x: x + 11, y: near + (note ? -2 : 4) }, message),
            note && svg('text', { class: 'note', x: x + 11, y: near + 12 }, note),
          ];
        },
      };
    }),
  });
}
/** The second line of a label: who the adversary pretends to be, for whom a stopped message was, the session. */
function below({ as, toward, session }, { sessions }) {
  const parts = [as && it`come ${as}`, toward && it`per ${toward}`, sessions > 1 && it`sessione ${session}`];
  return parts.filter(Boolean).join(', ');
}
/** A message in words. */
export const describe = ({ from, to, as, toward, term }) =>
  `${from}${as ? ` (${as})` : ''} → ${to}${toward ? ` (${toward})` : ''} : ${idOf(term)}`;

const summary = run => {
  const list = run.arrows.map(describe).join('; ');
  return run.kind === 'attack'
    ? it`Attacco in ${run.arrows.length} messaggi: ${list}`
    : it`Esecuzione prevista, ${run.arrows.length} messaggi: ${list}`;
};
