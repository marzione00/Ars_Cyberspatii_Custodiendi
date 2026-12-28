// A figure of the lessons: solids seen from above, plates with the names, packets that carry a value along a path.
// The style is that of the computer of Ars Programmandi; the colours are in figures.css and follow the theme.
//
// Three sheets lie one above the other: the ground, with what does not move or moves in its place; the air, with the
// packets; the names. What is drawn first stays behind.
import { svg } from '../../common/dom.mjs';
import { COS, circle, line, plane, round } from './space.mjs';

/** A part of a scene that can move, change its colour and disappear. */
class Part {
  constructor(scene, name, children) {
    this.scene = scene;
    this.name = name;
    this.node = svg('g', { class: name }, children);
  }
  /** A colour: main, other, teal, green, foe, or nothing for the ordinary one. */
  colour(name = '') {
    this.node.setAttribute('class', `${this.name} ${name}`.trim());
    return this;
  }
  /** Moves the part from where it was drawn. */
  shift([x, y, z = 0]) {
    const [dx, dy] = this.scene.at([x, y, z]);
    this.node.setAttribute('transform', `translate(${round(dx)} ${round(dy)})`);
    return this;
  }
  fade(opacity) {
    this.node.style.opacity = opacity;
    this.node.style.visibility = opacity > 0.01 ? '' : 'hidden';
    return this;
  }
}
/** A part with a text that can change. */
class Label extends Part {
  write(text) {
    this.node.querySelector('text').textContent = text;
    return this;
  }
}

export class Scene {
  /** label: what the figure shows, in words. */
  constructor(label) {
    this.at = plane([0, 0]);
    this.edges = [Infinity, Infinity, -Infinity, -Infinity];
    this.ground = svg('g');
    this.air = svg('g');
    this.names = svg('g');
    this.node = svg(
      'svg',
      { class: 'scene', role: 'img', 'aria-label': label },
      this.ground,
      this.air,
      this.names,
    );
    this.sheet = this.ground;
  }
  points(list) {
    return this.include(list.map(this.at));
  }
  /** The drawing is as large as what it holds: every point that is drawn enlarges it. */
  include(places) {
    const [left, top, right, bottom] = this.edges;
    const [xs, ys] = [0, 1].map(k => places.map(place => place[k]));
    this.edges = [
      Math.min(left, ...xs),
      Math.min(top, ...ys),
      Math.max(right, ...xs),
      Math.max(bottom, ...ys),
    ];
    return places;
  }
  /** Makes room for something that will arrive at these points. */
  room(...list) {
    this.points(list);
  }
  /** Gives the drawing its measures, when everything has been drawn; the first are those of a wide figure. */
  frame() {
    const [left, top, right, bottom] = this.edges;
    const width = Math.max(560, right - left + 48);
    const x = (left + right - width) / 2;
    this.node.setAttribute('viewBox', [x, top - 24, width, bottom - top + 48].map(Math.round).join(' '));
    return this.node;
  }
  add(part) {
    this.sheet.append(part.node);
    return part;
  }
  /** What the action draws goes above the ground, and is never hidden by a solid. */
  above(action) {
    this.sheet = this.air;
    const made = action();
    this.sheet = this.ground;
    return made;
  }

  // ---- Solids
  face(name, points) {
    return svg('path', { class: name, d: line(this.points(points)) + 'Z' });
  }
  /** The three sides of a box that are seen, from its corner and its measures. */
  sides([x, y, z], [w, d, h]) {
    const [X, Y, Z] = [x + w, y + d, z + h];
    return [
      this.face('left', [
        [x, Y, Z],
        [X, Y, Z],
        [X, Y, z],
        [x, Y, z],
      ]),
      this.face('right', [
        [X, y, Z],
        [X, Y, Z],
        [X, Y, z],
        [X, y, z],
      ]),
      this.face('top', [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ]),
    ];
  }
  box(corner, measures, colour) {
    return this.add(new Part(this, 'solid', this.sides(corner, measures))).colour(colour);
  }
  /** A box that can change its height: grow(h) draws its sides again. */
  column([x, y, z], [w, d], colour) {
    const part = this.add(new Part(this, 'solid', [])).colour(colour);
    part.grow = h => {
      part.node.replaceChildren(
        ...this.sides(h < 0 ? [x, y, z + h] : [x, y, z], [w, d, Math.max(1, Math.abs(h))]),
      );
      return part;
    };
    // The same box with another place and other measures, for an area or a length that changes.
    part.lay = ([x0, y0], [across, deep], h = 6) => {
      part.node.replaceChildren(...this.sides([x0, y0, 0], [across, deep, h]));
      return part;
    };
    return part.grow(1);
  }
  /** A round plate, or a cylinder, by its centre at the base. */
  disc([x, y, z], r, h, colour) {
    // The side is seen from the point where the circle turns away on the left to the one on the right.
    const rim = level => circle([x, y, level], r, { from: -0.125, to: 0.375 });
    const side = [...rim(z), ...rim(z + h).reverse()];
    return this.add(
      new Part(this, 'solid', [this.face('left', side), this.face('top', circle([x, y, z + h], r))]),
    ).colour(colour);
  }
  ball(centre, r, colour) {
    const [cx, cy] = this.at(centre);
    return this.add(new Part(this, 'solid ball', svg('circle', { class: 'top', cx, cy, r }))).colour(colour);
  }
  /** A base with its grid, on which the rest stands; from: its corner, when it is not the origin. */
  board([w, d], step = 40, from = [0, 0]) {
    const [x0, y0] = from;
    this.box([x0, y0, -8], [w, d, 8], 'board');
    const grid = [];
    for (let x = step; x < w; x += step)
      grid.push([
        [x0 + x, y0],
        [x0 + x, y0 + d],
      ]);
    for (let y = step; y < d; y += step)
      grid.push([
        [x0, y0 + y],
        [x0 + w, y0 + y],
      ]);
    this.add(
      new Part(
        this,
        'etch',
        grid.map(ends => svg('path', { d: line(this.points(ends)) })),
      ),
    );
  }

  /** A flat shape on the ground, by its corners; draw(points) gives it another form. */
  tile(points, colour) {
    const face = this.face('top', points);
    const part = this.add(new Part(this, 'solid tile', face)).colour(colour);
    part.draw = list => {
      face.setAttribute('d', line(this.points(list)) + 'Z');
      return part;
    };
    return part;
  }

  // ---- Lines
  /** A line through some points: a track, a wire, an axis. reveal(share) draws only its beginning. */
  wire(points, name = 'track') {
    // The dashes are measured on the drawing, the beginning that is revealed as a share of the whole.
    const measure = name.includes('dashed') ? {} : { pathLength: 1 };
    const path = svg('path', { d: line(this.points(points)), ...measure });
    const part = this.add(new Part(this, name, path));
    part.reveal = share => {
      path.setAttribute('stroke-dasharray', `${share} 2`);
      return part;
    };
    part.draw = list => {
      path.setAttribute('d', line(this.points(list)));
      return part;
    };
    return part;
  }
  arrow(from, to, name = 'arrow') {
    const path = svg('path');
    const part = this.add(new Part(this, name, path));
    part.aim = (a, b) => {
      const [[x0, y0], [x1, y1]] = this.points([a, b]);
      const length = Math.hypot(x1 - x0, y1 - y0) || 1;
      const [u, v] = [(x1 - x0) / length, (y1 - y0) / length];
      const head = Math.min(9, length);
      const wing = side => [x1 - u * head + side * v * head * 0.45, y1 - v * head - side * u * head * 0.45];
      const end = [
        [x0, y0],
        [x1, y1],
      ];
      path.setAttribute('d', line(end) + line([wing(1), [x1, y1], wing(-1)]));
      return part;
    };
    return part.aim(from, to);
  }

  /** Many small points; first(count) shows only the first ones. */
  dots(points, colour) {
    const marks = this.points(points).map(([x, y]) => `M${round(x)} ${round(y)}h0`);
    const path = svg('path');
    const part = this.add(new Part(this, 'dots', path)).colour(colour);
    part.first = count => {
      path.setAttribute('d', marks.slice(0, count).join(''));
      return part;
    };
    return part;
  }

  // ---- Texts
  /** A text that stands in front of a point. */
  text(point, text, name = '') {
    const [x, y] = this.at(point);
    return this.add(new Label(this, `text ${name}`, svg('text', { x: round(x), y: round(y) }, text)));
  }
  /** A text that lies on a horizontal face, or on the side that looks to the left or to the right. */
  engrave(point, text, { side = 'top', size = 14, name = '' } = {}) {
    const [x, y] = this.at(point);
    const turn = { top: [COS, 0.5, -COS, 0.5], left: [COS, 0.5, 0, 1], right: [COS, -0.5, 0, 1] }[side];
    const transform = `matrix(${turn.join(' ')} ${round(x)} ${round(y)})`;
    const node = svg('text', { transform }, text);
    // As a style: the attribute would yield to the size that figures.css gives to every text.
    node.style.fontSize = `${size}px`;
    return this.add(new Label(this, `engraved ${name}`, node));
  }
  /** A plate with a name, at a distance on the drawing from the point that it names; a thin line joins them. */
  plate(target, [dx, dy], text, colour) {
    const [tx, ty] = this.at(target);
    const width = 22 + text.length * 7.9;
    const x = tx + dx - (dx < 0 ? width : 0);
    const y = ty + dy - 13;
    const frame = this.include([
      [x, y],
      [x + width - 8, y],
      [x + width, y + 8],
      [x + width, y + 26],
      [x + 8, y + 26],
      [x, y + 18],
    ]);
    const near = [Math.max(x, Math.min(x + width, tx)), ty > y + 26 ? y + 26 : ty < y ? y : y + 13];
    const part = new Label(this, 'plate', [
      svg('path', { class: 'leader', d: line([near, [tx, ty]]) }),
      svg('circle', { class: 'pin', cx: round(tx), cy: round(ty), r: 2 }),
      svg('path', { class: 'frame', d: line(frame) + 'Z' }),
      svg('text', { x: round(x + 11), y: round(y + 18) }, text),
    ]).colour(colour);
    this.names.append(part.node);
    return part;
  }
  /** The meaning of the colours: a list of [colour, text] under a point of the drawing. */
  key(point, list) {
    const [x, y] = this.at(point);
    list.forEach(([colour, text], i) => {
      const top = y + 24 * i;
      this.include([
        [x, top],
        [x + 26 + text.length * 7.9, top + 16],
      ]);
      const mark = svg('rect', { class: 'mark', x: round(x), y: round(top), width: 14, height: 14 });
      const part = new Label(this, 'key', [
        mark,
        svg('text', { x: round(x + 24), y: round(top + 12) }, text),
      ]);
      this.names.append(part.colour(colour).node);
    });
  }
  /** A small cube with a tag, which carries a value: place(point, opacity) puts it somewhere. */
  packet(colour = 'main') {
    const half = 7;
    const size = 2 * half;
    const cube = this.sides([-half, -half, 0], [size, size, size]);
    const [x, y] = this.at([0, 0, 0]);
    const tag = svg('rect', { class: 'tag', y: y - 47, height: 19 });
    const text = svg('text', { x, y: y - 33 });
    const part = new Label(this, 'packet', [...cube, tag, text]).colour(colour);
    part.write = value => {
      const width = 12 + String(value).length * 7.6;
      text.textContent = value;
      tag.setAttribute('x', x - width / 2);
      tag.setAttribute('width', width);
      tag.style.display = text.style.display = value === '' ? 'none' : '';
      return part;
    };
    part.place = (point, opacity = 1) => part.shift(point).fade(opacity);
    this.air.append(part.node);
    return part.write('').fade(0);
  }
}
