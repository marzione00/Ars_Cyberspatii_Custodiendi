// The three policies of Biba before the same two requests: to read something downloaded, then to write on a setting. The
// states are worked out in models/integrity.mjs.
import { it } from '../../common/i18n.mjs';
import { reached } from '../../models/levels.mjs';
import { POLICIES, ask } from '../../models/integrity.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, smooth } from '../engine/space.mjs';

const [HIGH, LOW] = [1, 0].map(rank => ({ rank, set: '' }));
const START = { access: [], current: { program: HIGH }, level: { setting: HIGH, download: LOW } };
const READ = ['program', 'download', 'r'];
const WRITE = ['program', 'setting', 'a'];

const runs = Object.fromEntries(
  Object.entries(POLICIES).map(([name, policy]) => {
    const read = ask(policy, START, READ);
    return [name, [START, read, ask(policy, read, WRITE)]];
  }),
);
const moment = (name, i) => {
  const [before, after] = [runs[name][i - 1], runs[name][i]];
  return {
    request: i === 1 ? READ : WRITE,
    granted: after !== before,
    before: before.current.program.rank,
    after: after.current.program.rank,
    spoilt: reached(runs[name].slice(0, i + 1))
      .get('setting')
      .has('download'),
  };
};
/** What happens in each moment after the first. */
export const MOMENTS = [
  moment('strict', 1),
  moment('water', 1),
  moment('water', 2),
  moment('ring', 1),
  moment('ring', 2),
];
const [TALL, FLAT] = [150, 16];
const height = rank => (rank ? TALL : FLAT);

export function figure() {
  const scene = new Scene(
    it`Un programma, un documento scaricato e una taratura, con le tre politiche di Biba`,
  );
  scene.board([640, 280]);
  scene.box([30, 30, 0], [200, 220, TALL], 'main');
  const setting = scene.box([84, 66, TALL], [92, 80, 8], 'main');
  scene.engrave([130, 110, TALL + 8], it`taratura`, { size: 19, name: 'bright' });
  scene.engrave([130, 216, TALL], it`alto`, { size: 26, name: 'bright' });
  scene.engrave([130, 250, 70], it`più fidato`, { side: 'left', size: 19, name: 'bright' });
  const lift = scene.column([252, 60, 0], [116, 160], '');
  const program = scene.box([286, 116, TALL], [48, 48, 58], '');
  const plate = scene.plate([310, 140, TALL + 58], [34, -46], it`programma`);
  scene.box([390, 30, 0], [220, 220, FLAT], '');
  scene.box([446, 66, FLAT], [104, 80, 8], 'other');
  scene.engrave([498, 110, FLAT + 8], it`scaricato`, { size: 19, name: 'bright' });
  scene.engrave([500, 216, FLAT], it`basso`, { size: 26, name: 'bright' });
  scene.room([310, 140, TALL + 120]);
  const ask = scene.packet('main');
  const content = scene.packet('other').write(it`scaricato`);
  const steps = [
    it`Un programma lavora al livello alto, dove sta la taratura di un apparecchio. Più in basso vi è un documento scaricato dalla rete.`,
    it`Politica stretta: il programma chiede di leggere il documento, e la richiesta viene respinta.`,
    it`Livello di magra: la lettura è accolta, e il programma scende al livello di ciò che ha letto.`,
    it`Dal livello basso il programma chiede di scrivere sulla taratura, che ora sta più in alto, e la richiesta viene respinta.`,
    it`Politica ad anelli: la lettura è accolta, e il programma resta al livello alto.`,
    it`Anche la scrittura è accolta. Ciò che veniva dalla rete può avere raggiunto la taratura.`,
  ];
  const places = { setting: [130, 106, TALL + 24], download: [498, 106, FLAT + 24] };
  function show(k, t) {
    const now = MOMENTS[k - 1] ?? { before: 1, after: 1 };
    const last = MOMENTS[k - 2];
    // A new policy begins with the program back at its place.
    const from = height(k > 1 && now.request === READ ? last.after : now.before);
    const back = Math.min(1, t / 0.3);
    const done = Math.max(0, (t - 0.65) / 0.35);
    let z = from + (height(now.before) - from) * smooth(back);
    if (done) z = height(now.before) + (height(now.after) - height(now.before)) * smooth(done);
    lift.grow(z);
    program.shift([0, 0, z - TALL]);
    plate.shift([0, 0, z - TALL]);
    const target = places[now.request?.[1]];
    const hand = [310, 140, z + 66];
    const trip = Math.max(0, Math.min(1, (t - 0.3) / 0.35));
    const moving = k > 0 && t > 0.3 && t < 0.65;
    const reading = now.request === READ;
    ask.write(reading ? it`leggere?` : it`scrivere?`);
    // A request that is refused goes and comes back; one that is granted brings the content where it goes.
    if (target) {
      const way = trip < 0.5 ? smooth(2 * trip) : smooth(2 - 2 * trip);
      ask.place(along([hand, target], way), moving && !now.granted ? 1 : 0);
      content.place(
        along(reading ? [target, hand] : [hand, target], smooth(trip)),
        moving && now.granted ? 1 : 0,
      );
    } else for (const packet of [ask, content]) packet.fade(0);
    const holds = k > 0 && (reading ? now.granted && t > 0.65 : true);
    for (const part of [program, plate]) part.colour(holds ? 'other' : '');
    setting.colour(now.spoilt && t > 0.65 ? 'foe' : 'main');
  }
  return { scene, steps, show };
}
