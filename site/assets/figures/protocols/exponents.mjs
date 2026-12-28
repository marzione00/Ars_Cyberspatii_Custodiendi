// The elements that can be computed from g with three exponents: they are the corners of a cube, and along each edge one
// exponent is added. Who knows an exponent moves along its edges, upwards only. The moments are compared with what the
// adversary of the laboratory can compute in tests/unit/figures.test.mjs.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';

const EXPONENTS = ['x', 'y', 'Ne'];
/** The corners, as the sets of exponents that g has been raised to. */
export const CORNERS = Array.from({ length: 8 }, (_, mask) => EXPONENTS.filter((_one, i) => mask & (1 << i)));
/**
 * What each moment shows: who moves, the exponents it knows and the elements it has received. reached() says whether a
 * corner can be computed: from g, or from an element received, adding only exponents that are known.
 */
export const MOMENTS = [
  null,
  { who: 'A', exponents: ['x'], heard: [['y']] },
  { who: 'B', exponents: ['y'], heard: [['x']] },
  { who: 'E', exponents: ['Ne'], heard: [['x'], ['y']] },
  { who: 'A', exponents: ['x'], heard: [['Ne']] },
];
export const reached = ({ exponents, heard }, corner) =>
  [[], ...heard].some(
    from =>
      from.every(one => corner.includes(one)) &&
      corner.every(one => from.includes(one) || exponents.includes(one)),
  );
const [ACROSS, DEEP, RISE] = [260, 180, 250];
const named = corner => (corner.length ? `exp(${corner.join(', ')})` : 'g');
const same = (one, other) => named(one) === named(other);

export function figure() {
  const scene = new Scene(
    it`Gli elementi che si ottengono da g con gli esponenti x, y e Ne, disposti sugli otto vertici di un cubo`,
  );
  // The more exponents an element has, the farther back or the higher it stands.
  const place = corner => [
    corner.includes('x') ? 0 : ACROSS,
    corner.includes('y') ? 0 : DEEP,
    corner.includes('Ne') ? RISE : 0,
  ];
  const edges = CORNERS.flatMap(low =>
    CORNERS.filter(high => high.length === low.length + 1 && low.every(one => high.includes(one))).map(
      high => ({
        ends: [low, high],
        part: scene.wire([place(low), place(high)]),
      }),
    ),
  );
  const SIDES = {
    g: [26, 24],
    'exp(x)': [-30, 14],
    'exp(y)': [30, 14],
    'exp(Ne)': [34, -26],
    'exp(x, y)': [-36, 34],
    'exp(x, Ne)': [-30, -14],
    'exp(y, Ne)': [30, -14],
    'exp(x, y, Ne)': [-26, -28],
  };
  const nodes = CORNERS.map(corner => ({
    corner,
    ball: scene.ball(place(corner), 11, ''),
    plate: scene.plate(place(corner), SIDES[named(corner)], named(corner)),
  }));
  for (const [i, name] of EXPONENTS.entries()) {
    const corner = [name];
    const [x, y, z] = place([]).map((v, k) => (v + place(corner)[k]) / 2);
    scene.text([x, y, z + (i === 2 ? 0 : 14)], it`con ${name}`, 'small quiet');
  }
  const steps = [
    it`Ogni vertice è g elevato agli esponenti indicati, e lungo ogni spigolo se ne aggiunge uno. Si sale soltanto, con un esponente che si conosce: nessuno sa toglierne uno.`,
    it`A conosce x, e da g raggiunge exp(x), che invia. Ricevuto exp(y), sale lungo x fino a exp(x, y).`,
    it`B conosce y, e allo stesso modo raggiunge exp(y) e poi, con exp(x), lo stesso vertice exp(x, y): è la chiave comune.`,
    it`E ha ascoltato exp(x) ed exp(y), e conosce soltanto Ne. Sale lungo Ne da ciascuno dei tre punti, e non raggiunge exp(x, y), per il quale servirebbe x oppure y.`,
    it`Se E consegna ad A exp(Ne) al posto di exp(y), A sale da quel punto lungo x e arriva a exp(x, Ne), che E raggiunge per conto proprio.`,
  ];
  const KEY = ['x', 'y'];
  function show(k, t) {
    const now = MOMENTS[k];
    const lit = corner => now && t > 0.4 && reached(now, corner);
    const colourOf = corner => {
      if (!lit(corner)) return '';
      if (now.who === 'E') return 'foe';
      if (k === 2 && same(corner, KEY)) return 'other';
      if (k === 4 && same(corner, ['x', 'Ne'])) return 'foe';
      return 'main';
    };
    for (const { corner, ball, plate } of nodes) {
      const colour = colourOf(corner);
      const faint = now && t > 0.4 && !colour ? 0.3 : 1;
      ball.colour(colour).fade(faint);
      plate.colour(colour).fade(faint);
    }
    for (const { ends, part } of edges) {
      const [low, high] = ends;
      // An edge is followed when both its ends are reached and the exponent that it adds is known.
      const added = high.find(one => !low.includes(one));
      const walked = now && ends.every(lit) && now.exponents.includes(added);
      part.colour(walked ? colourOf(high) || 'main' : '').fade(now && t > 0.4 && !walked ? 0.3 : 1);
    }
  }
  return { scene, steps, show };
}
