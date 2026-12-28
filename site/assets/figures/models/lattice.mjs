// The levels as a lattice: two ranks, two categories, eight levels. A line goes from a level to one that dominates it, and
// goes up on the drawing. What can be read and written is worked out in models/levels.mjs.
import { it } from '../../common/i18n.mjs';
import { dominates } from '../../models/levels.mjs';
import { Scene } from '../engine/scene.mjs';

const RANKS = [it`riservato`, it`segreto`];
const SETS = ['', 'b', 'p', 'bp'];
export const LEVELS = RANKS.flatMap((_, rank) => SETS.map(set => ({ rank, set })));
/** The document and the subject of the figure. */
export const DOCUMENT = { rank: 0, set: 'b' };
export const SUBJECT = { rank: 1, set: 'b' };
const [SIDE, RISE] = [215, 280];

const equal = (one, other) => one.rank === other.rank && one.set === other.set;
const size = ({ rank, set }) => rank + set.length;
/** What each moment puts in evidence: the level it starts from, and those that it reaches. */
export const MOMENTS = [
  { from: null, holds: () => false },
  { from: DOCUMENT, holds: level => dominates(level, DOCUMENT) },
  { from: SUBJECT, holds: level => dominates(SUBJECT, level) },
  { from: SUBJECT, holds: level => dominates(level, SUBJECT) },
  { from: SUBJECT, holds: level => !dominates(level, SUBJECT) && !dominates(SUBJECT, level) },
];

export function figure() {
  const scene = new Scene(it`Gli otto livelli formati da due gradi e due categorie, ordinati per dominanza`);
  // The more a level holds, the farther back it stands, and so the higher on the drawing.
  const place = ({ rank, set }, z = 0) => [
    set.includes('b') ? 0 : SIDE,
    set.includes('p') ? 0 : SIDE,
    rank * RISE + z,
  ];
  const lines = LEVELS.flatMap(low =>
    LEVELS.filter(high => dominates(high, low) && size(high) === size(low) + 1).map(high => ({
      ends: [low, high],
      part: scene.wire([place(low), place(high)]),
    })),
  );
  const nodes = LEVELS.map(level => {
    const { rank, set } = level;
    const held = set ? `{${[...set].join(', ')}}` : '∅';
    const [side, drop] = { '': [24, 34], b: [-26, 10], p: [26, 10], bp: [-20, -34] }[set];
    const [x, y, z] = place(level);
    const plate = scene.plate([x, y, z], [side, drop], `${RANKS[rank]}, ${held}`);
    return { level, disc: scene.disc([x, y, z - 5], 15, 10), plate };
  });
  const steps = [
    it`Un livello è formato da un grado e da un insieme di categorie, qui b, i bilanci, e p, il personale. Ogni linea sale da un livello a uno che lo domina.`,
    it`Un documento riservato sui bilanci può essere letto da chi lavora a uno dei quattro livelli che lo dominano.`,
    it`Chi lavora al livello segreto con la categoria b legge ciò che sta al suo livello e ai tre che esso domina.`,
    it`La stessa persona può scrivere al proprio livello e, senza leggere, a quello che lo domina.`,
    it`Con i tre livelli rimasti non vi è alcun rapporto di dominanza: non può leggere né scrivere, benché due di essi abbiano un grado inferiore.`,
  ];
  function show(k, t) {
    const { from, holds } = MOMENTS[k];
    const lit = level => t > 0.4 && holds(level);
    for (const { level, disc, plate } of nodes) {
      const own = from && equal(level, from);
      const colour = own ? 'main' : lit(level) ? (k === 4 ? '' : 'other') : '';
      const faint = k > 0 && t > 0.4 && !own && !holds(level) ? 0.35 : 1;
      disc.colour(colour).fade(faint);
      plate.colour(colour).fade(faint);
    }
    for (const { ends, part } of lines)
      part.colour(k > 0 && k < 4 && ends.every(lit) ? 'other' : '').fade(k > 0 && !ends.every(lit) ? 0.4 : 1);
  }
  return { scene, steps, show };
}
