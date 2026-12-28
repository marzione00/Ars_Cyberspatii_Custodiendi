// A relay between a car and its key: the question and the answer travel unaltered through two devices, and what betrays
// them is only the time. The two messages are those of the second lesson of the module; tests/unit/figures.test.mjs
// compares them.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, bow, smooth } from '../engine/space.mjs';

const B = [80, 130];
const A = [640, 130];
const NEAR_B = [210, 130];
const NEAR_A = [510, 130];
/** Who sends, who receives, what. */
export const MESSAGES = [
  ['B', 'A', 'Nb'],
  ['A', 'B', '{A, Nb}shared(A, B)'],
];

export function figure() {
  const scene = new Scene(it`Due ripetitori fra l’automobile B e la chiave A`);
  scene.board([720, 260]);
  // The car, with its cabin.
  scene.box([B[0] - 34, B[1] - 62, 0], [68, 124, 22], 'main');
  scene.box([B[0] - 27, B[1] - 34, 22], [54, 62, 20], '');
  scene.engrave([B[0], B[1] + 46, 22], 'B', { size: 26, name: 'bright' });
  // The key, inside the walls of the house.
  scene.box([A[0] - 52, A[1] - 72, 0], [104, 8, 46], '');
  scene.box([A[0] - 24, A[1] - 34, 0], [48, 68, 10], 'main');
  scene.engrave([A[0], A[1] + 10, 10], 'A', { size: 26, name: 'bright' });
  const relays = [NEAR_B, NEAR_A].map(([x, y]) =>
    scene.box([x - 17, y - 17, 0], [34, 34, 44], 'foe').fade(0),
  );
  const link = scene.wire([
    [...NEAR_B, 30],
    [...NEAR_A, 30],
  ]);
  scene.room([360, 130, 150]);
  const plate = (at, height, text, colour) => scene.plate(at, [0, -height], text, colour).fade(0);
  const far = plate([360, 130, 0], 96, it`fuori portata`);
  const sure = plate([B[0], B[1], 42], 74, it`A ha risposto`);
  const late = plate([360, 130, 30], 96, it`ogni 100 metri: 0,67 microsecondi`, 'other');
  const packets = MESSAGES.map(([, , text]) => scene.packet('main').write(text));
  const steps = [
    it`B è l’automobile, A la chiave, rimasta in casa. Il segnale dell’una non raggiunge l’altra, e lo sportello resta chiuso.`,
    it`Un ripetitore viene portato accanto a B, un altro accanto ad A. Trasportano i segnali, e non possiedono alcuna chiave.`,
    it`B pone la domanda Nb. Il primo ripetitore la riceve e il secondo la consegna ad A, senza modificarla.`,
    it`A compone la risposta con la chiave condivisa. Per la stessa strada la risposta ritorna a B.`,
    it`B riconosce una risposta corretta e recente. La conclusione che A abbia partecipato è vera, e lo sportello si apre.`,
    it`Resta il ritardo. Fra andata e ritorno ogni 100 metri aggiungono almeno 0,67 microsecondi, che B può misurare soltanto se A risponde in un tempo noto.`,
  ];
  const road = back => {
    const parts = [
      bow([...B, 46], [...NEAR_B, 46], 0.1),
      bow([...NEAR_B, 46], [...NEAR_A, 46], 0.12),
      bow([...NEAR_A, 46], [...A, 46], 0.1),
    ].flat();
    return back ? parts.reverse() : parts;
  };
  function show(k, t) {
    relays.forEach(one => one.fade(k > 1 ? 1 : k === 1 ? smooth(t) : 0));
    link.fade(k > 1 ? 1 : k === 1 ? smooth(t) : 0);
    packets.forEach((packet, i) =>
      packet.place(along(road(i === 1), k === i + 2 ? smooth(t) : 0), k === i + 2 ? 1 : 0),
    );
    far.fade(k === 0 ? 1 : 0);
    sure.fade(k > 4 || (k === 4 && t > 0.3) ? 1 : 0);
    late.fade(k === 5 ? 1 : 0);
  }
  return { scene, steps, show };
}
