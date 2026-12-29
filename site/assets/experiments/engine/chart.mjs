// The chart of an experiment: the curve that the theory predicts and the points that have been measured, each with the
// interval of two standard errors, over the values of the parameter that the experiment sweeps.
import { svg } from '../../common/dom.mjs';
import { decimal, whole } from '../../common/numbers.mjs';

const [WIDTH, HEIGHT] = [440, 250];
const [LEFT, RIGHT, TOP, BOTTOM] = [52, 16, 14, 44];

/** The ticks of an interval: at most seven round numbers, at a step of 1, 2 or 5 times a power of ten. */
export function ticks(low, high) {
  const steps = [-3, -2, -1, 0, 1, 2, 3].flatMap(power => [1, 2, 5].map(one => one * 10 ** power));
  const step = steps.find(one => (high - low) / one <= 6) ?? high - low;
  const first = Math.ceil(low / step - 1e-9) * step;
  const count = Math.floor((high - first) / step + 1e-9) + 1;
  return Array.from({ length: count }, (_, i) => Number((first + i * step).toFixed(9)));
}
export class Chart {
  /** axis: { x, y, low, high } the names of the two axes and the interval of the values. */
  constructor(axis, label) {
    Object.assign(this, { axis, from: 0, to: 1 });
    this.node = svg('svg', {
      class: 'chart',
      viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
      role: 'img',
      'aria-label': label,
    });
  }
  x(value) {
    return LEFT + ((value - this.from) / (this.to - this.from || 1)) * (WIDTH - LEFT - RIGHT);
  }
  y(value) {
    const { low, high } = this.axis;
    const clipped = Math.max(low, Math.min(high, value));
    return HEIGHT - BOTTOM - ((clipped - low) / (high - low)) * (HEIGHT - TOP - BOTTOM);
  }
  /** Draws again: the sweep from `from` to `to`, the predicted curve, the measured points, the chosen value. */
  draw({ from, to, curve, points, chosen }) {
    Object.assign(this, { from, to });
    const { low, high } = this.axis;
    const digits = high - low <= 2 ? 1 : 0;
    const parts = [];
    for (const value of ticks(low, high)) {
      const y = this.y(value);
      parts.push(svg('line', { class: 'grid', x1: LEFT, x2: WIDTH - RIGHT, y1: y, y2: y }));
      parts.push(
        svg('text', { class: 'tick', x: LEFT - 8, y: y + 4, 'text-anchor': 'end' }, decimal(value, digits)),
      );
    }
    for (const value of ticks(from, to)) {
      const x = this.x(value);
      parts.push(svg('line', { class: 'grid', x1: x, x2: x, y1: TOP, y2: HEIGHT - BOTTOM }));
      parts.push(
        svg('text', { class: 'tick', x, y: HEIGHT - BOTTOM + 18, 'text-anchor': 'middle' }, whole(value)),
      );
    }
    parts.push(
      svg(
        'text',
        { class: 'name', x: (LEFT + WIDTH - RIGHT) / 2, y: HEIGHT - 6, 'text-anchor': 'middle' },
        this.axis.x,
      ),
    );
    parts.push(
      svg(
        'text',
        {
          class: 'name',
          x: 14,
          y: (TOP + HEIGHT - BOTTOM) / 2,
          transform: `rotate(-90 14 ${(TOP + HEIGHT - BOTTOM) / 2})`,
          'text-anchor': 'middle',
        },
        this.axis.y,
      ),
    );
    const line = curve
      .map(([x, y], i) => `${i ? 'L' : 'M'}${this.x(x).toFixed(1)},${this.y(y).toFixed(1)}`)
      .join('');
    parts.push(svg('path', { class: 'theory', d: line }));
    for (const { at, value, error } of points) {
      const [x, y] = [this.x(at), this.y(value)];
      parts.push(
        svg('line', {
          class: 'error',
          x1: x,
          x2: x,
          y1: this.y(value - 2 * error),
          y2: this.y(value + 2 * error),
        }),
      );
      parts.push(
        svg('circle', {
          class: at === chosen ? 'point chosen' : 'point',
          cx: x,
          cy: y,
          r: at === chosen ? 5 : 3.5,
        }),
      );
    }
    this.node.replaceChildren(...parts);
  }
}
