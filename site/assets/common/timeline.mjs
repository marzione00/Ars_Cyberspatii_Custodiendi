// The frame of a drawing in which time goes from left to right: a line for each participant, a column for each step. What
// a step looks like is decided by whoever draws it.
import { svg } from './dom.mjs';

const CHARACTER = 7.25; // the width of a character of 12 px
const LETTER = 9.6; // the widest of those of a name
const TOP = 34;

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

/**
 * lanes: { name, foe, look }; look: another class of the line. row: the distance between two lines; bottom: the space under the last one. steps: { labels, name,
 * title, draw(x, y) }: the texts that it must have room for, its class, what it says when it is pointed at, its shapes. label:
 * the drawing in words. onpick(index): a step has been pressed.
 */
export function timeline({ lanes, row, bottom, steps, label, onpick }) {
  const left = Math.max(46, 16 + LETTER * Math.max(...lanes.map(({ name }) => name.length)));
  const y = name => TOP + lanes.findIndex(one => one.name === name) * row;
  const widths = steps.map(({ labels }) =>
    Math.max(54, Math.max(...labels.map(one => one.length)) * CHARACTER + 34),
  );
  const starts = widths.map((_, i) => left + 14 + widths.slice(0, i).reduce((sum, one) => sum + one, 0));
  const width = Math.round(Math.max(200, left + 26 + widths.reduce((sum, one) => sum + one, 0)));
  const height = TOP + (lanes.length - 1) * row + bottom;
  const cursor = svg('rect', { class: 'cursor', y: 4, height: height - 8 });
  const lane = ({ foe, look }) => ['lane', foe && 'foe', look].filter(Boolean).join(' ');
  const lines = lanes.map(one =>
    svg('g', { class: lane(one) }, svg('path', { class: 'life', d: `M${left} ${y(one.name)}H${width - 8}` })),
  );
  const names = svg(
    'g',
    { class: 'names' },
    svg('rect', { class: 'ground', x: -16, width: left + 12, height }),
    lanes.map(one =>
      svg(
        'g',
        { class: lane(one) },
        svg('text', { class: 'lane-name', x: left - 12, y: y(one.name) + 5, 'text-anchor': 'end' }, one.name),
      ),
    ),
  );
  const drawn = steps.map(({ name, title, draw }, index) => {
    const x = starts[index] + 14;
    const node = svg(
      'g',
      { class: name, data: { index } },
      svg('title', {}, title),
      svg('rect', { class: 'touch', x: x - 14, y: 4, width: widths[index], height: height - 8 }),
      draw(x, y),
      svg('text', { class: 'number', x, y: 18, 'text-anchor': 'middle' }, index + 1),
    );
    if (onpick) node.addEventListener('click', () => onpick(index));
    return node;
  });
  const node = svg(
    'svg',
    {
      class: onpick ? 'run live' : 'run',
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      role: 'img',
      'aria-label': label,
    },
    cursor,
    lines,
    drawn,
    names,
  );
  /** Lights the step in progress; those already done are full, the others fainter. Returns its place. */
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
/** An arrow between two lines, from a full point; the tip stops just before the line. */
export function shaft(x, from, to) {
  const down = Math.sign(to - from);
  const tip = to - down * 3;
  return [
    svg('circle', { class: 'source', cx: x, cy: from, r: 4 }),
    down !== 0 && svg('path', { class: 'shaft', d: `M${x} ${from + down * 4}V${tip - down * 7}` }),
    down !== 0 && svg('path', { class: 'head', d: `M${x - 5} ${tip - down * 9}h10L${x} ${tip}Z` }),
  ];
}
