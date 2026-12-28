// The drawing of an execution. Each participant is a line, time goes from left to right, a message is an arrow between two
// lines: the shape is that of the circuits of Ars Computandi Quantica.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { ADVERSARY, idOf } from './terms.mjs';

const CHARACTER = 7.25; // the width of a character of 12 px
const LEFT = 46;

// When a long drawing scrolls, the names of the participants stay at the left edge.
globalThis.document?.addEventListener(
  'scroll',
  ({ target }) => {
    const names = target.querySelector?.(':scope > .run > .names');
    if (!names) return;
    names.setAttribute('transform', `translate(${target.scrollLeft} 0)`);
    names.classList.toggle('held', target.scrollLeft > 0);
  },
  { capture: true, passive: true },
);

/** onpick(index): an arrow has been pressed. compact: the drawing next to a text. */
export function drawRun(run, { onpick = null, compact = false } = {}) {
  const row = compact ? 50 : 60;
  const top = 34;
  const y = name => top + run.lanes.indexOf(name) * row;
  const labels = run.arrows.map(arrow => [idOf(arrow.term), below(arrow, run)]);
  const widths = labels.map(lines =>
    Math.max(54, Math.max(...lines.map(one => one.length)) * CHARACTER + 34),
  );
  const starts = widths.map((_, i) => LEFT + 14 + widths.slice(0, i).reduce((sum, one) => sum + one, 0));
  const width = LEFT + 26 + widths.reduce((sum, one) => sum + one, 0);
  const height = top + (run.lanes.length - 1) * row + 26;
  const cursor = svg('rect', { class: 'cursor', y: 4, height: height - 8 });
  const lane = name => (name === ADVERSARY ? 'lane foe' : 'lane');
  const lines = run.lanes.map(name =>
    svg('g', { class: lane(name) }, svg('path', { class: 'life', d: `M${LEFT} ${y(name)}H${width - 8}` })),
  );
  const names = svg(
    'g',
    { class: 'names' },
    svg('rect', { class: 'ground', x: -16, width: LEFT + 12, height }),
    run.lanes.map(name =>
      svg(
        'g',
        { class: lane(name) },
        svg('text', { class: 'lane-name', x: LEFT - 12, y: y(name) + 5, 'text-anchor': 'end' }, name),
      ),
    ),
  );
  const drawn = run.arrows.map((arrow, index) => {
    const x = starts[index] + 14;
    const [from, to] = [y(arrow.from), y(arrow.to)];
    const down = Math.sign(to - from);
    const tip = to - down * 3;
    // The label stands beside the arrow, in the space next to where the message leaves.
    const near = from + down * (row / 2);
    const [message, note] = labels[index];
    const node = svg(
      'g',
      { class: arrow.from === ADVERSARY ? 'message foe' : 'message', data: { index } },
      svg('title', {}, describe(arrow)),
      svg('rect', { class: 'touch', x: x - 14, y: 4, width: widths[index], height: height - 8 }),
      svg('circle', { class: 'source', cx: x, cy: from, r: 4 }),
      svg('path', { class: 'shaft', d: `M${x} ${from + down * 4}V${tip - down * 7}` }),
      svg('path', { class: 'head', d: `M${x - 5} ${tip - down * 9}h10L${x} ${tip}Z` }),
      svg('text', { class: 'content', x: x + 11, y: near + (note ? -2 : 4) }, message),
      note && svg('text', { class: 'note', x: x + 11, y: near + 12 }, note),
      svg('text', { class: 'number', x, y: 18, 'text-anchor': 'middle' }, index + 1),
    );
    if (onpick) node.addEventListener('click', () => onpick(index));
    return node;
  });
  const node = svg(
    'svg',
    {
      class: onpick ? 'run live' : 'run',
      width: Math.round(width),
      height,
      viewBox: `0 0 ${Math.round(width)} ${height}`,
      role: 'img',
      'aria-label': summary(run),
    },
    cursor,
    lines,
    drawn,
    names,
  );
  /** Lights the message in progress; those already sent are full, the others fainter. Returns its place. */
  const mark = index => {
    node.classList.toggle('stepping', index !== null);
    const lit = index !== null && index >= 0;
    cursor.style.display = lit ? '' : 'none';
    if (lit) {
      cursor.setAttribute('x', starts[index]);
      cursor.setAttribute('width', widths[index] - 4);
    }
    drawn.forEach((one, i) => {
      one.classList.toggle('now', i === index);
      one.classList.toggle('done', index !== null && i < index);
    });
    return lit ? starts[index] + widths[index] / 2 : 0;
  };
  mark(null);
  return { node, mark };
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
