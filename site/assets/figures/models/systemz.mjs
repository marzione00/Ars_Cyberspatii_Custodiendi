// McLean's System Z: a request lowers every level, and every state still satisfies the three properties. The states and what
// reaches Bruno are worked out in models/levels.mjs.
import { it } from '../../common/i18n.mjs';
import { reached, request, secure, systemZ } from '../../models/levels.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, smooth } from '../engine/space.mjs';

const [HIGH, LOW] = [
  { rank: 1, set: '' },
  { rank: 0, set: '' },
];
const START = {
  access: [['anna', 'piano', 'r']],
  matrix: [['anna', 'piano', 'r']],
  clearance: { anna: HIGH, bruno: LOW },
  current: { anna: HIGH, bruno: LOW },
  level: { piano: HIGH },
};
const ASKED = ['bruno', 'piano', 'r'];
/** The states of the two systems after the same request. */
export const REFUSED = request(START, ASKED);
export const LOWERED = systemZ(START, ASKED);
const [TALL, FLAT] = [170, 16];

export function figure() {
  const scene = new Scene(
    it`Il sistema Z: il livello segreto scende a quello riservato, e Bruno legge il piano`,
  );
  scene.board([640, 340]);
  const block = scene.column([30, 30, 0], [270, 280], 'main');
  const step = scene.box([340, 30, 0], [270, 280, FLAT], '');
  scene.room([30, 30, TALL + 90]);
  // What stands on the block goes down with it.
  const paper = scene.box([195, 70, FLAT], [72, 92, 8], 'main');
  const anna = scene.box([62, 92, FLAT], [44, 44, 62], '');
  const name = scene.engrave([165, 284, FLAT], it`segreto`, { size: 26, name: 'bright' });
  const riders = [
    paper,
    anna,
    name,
    scene.engrave([231, 128, FLAT + 8], it`piano`, { size: 19, name: 'bright' }),
    scene.plate([84, 114, FLAT + 62], [-30, -44], 'Anna'),
  ];
  const bruno = scene.box([500, 92, FLAT], [44, 44, 62], '');
  scene.engrave([475, 284, FLAT], it`riservato`, { size: 26, name: 'bright' });
  const plate = scene.plate([522, 114, FLAT + 62], [30, -44], 'Bruno');
  const ask = scene.packet('main').write(it`leggere?`);
  const content = scene.packet('foe').write(it`piano`);
  const steps = [
    it`Anna lavora al livello segreto e legge il piano. Bruno è autorizzato soltanto al livello riservato.`,
    it`Bruno chiede di leggere il piano. La regola di Bell e LaPadula respinge la richiesta, perché il livello di Bruno non domina quello del piano.`,
    it`Nel sistema Z la stessa richiesta porta ogni soggetto e ogni oggetto al livello più basso.`,
    it`I livelli sono ora uguali, e la lettura è concessa. Anche questo stato soddisfa le tre proprietà.`,
    it`Il contenuto del piano è arrivato a Bruno, il cui livello non dominava quello del piano quando fu scritto.`,
  ];
  const door = height => [290, 114, height + 30];
  const hand = [500, 114, FLAT + 40];
  function show(k, t) {
    const height = k < 2 ? TALL : k === 2 ? TALL + (FLAT - TALL) * smooth(t) : FLAT;
    block.grow(height);
    for (const part of riders) part.shift([0, 0, height - FLAT]);
    // The request goes up to the block, and comes back.
    const way = [hand, [400, 114, TALL + 10], door(TALL)];
    ask.place(along(way, t < 0.5 ? smooth(2 * t) : smooth(2 - 2 * t)), k === 1 && t < 1 ? 1 : 0);
    content.place(along([[231, 116, FLAT + 20], door(FLAT), hand], smooth(t)), k === 3 && t < 1 ? 1 : 0);
    const has = (k === 3 && t === 1) || k === 4;
    bruno.colour(has ? 'foe' : k === 1 ? 'main' : '');
    plate.colour(has ? 'foe' : '').write('Bruno');
    const equal = k > 2 || (k === 2 && t > 0.8);
    name.write(equal ? it`riservato` : it`segreto`);
    step.colour(equal ? 'main' : '');
  }
  return { scene, steps, show };
}
/** Whether every state is secure, and what Bruno holds at the end. */
export const outcome = after => ({
  secure: [START, after].every(secure),
  bruno: [...(reached([START, after]).get('bruno') ?? [])],
});
