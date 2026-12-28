// The attack on the first correction of the protocol of Woo and Lam: E gives B its own number in the place of a part that
// B cannot open, and B closes with its key the answer that it expects from the server. The five messages are those that the
// search finds; tests/unit/figures.test.mjs compares them.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, bow, smooth } from '../engine/space.mjs';

const PLACES = { E: [90, 130], B: [330, 130], S: [570, 130] };
/** Who sends, who receives, what. */
export const MESSAGES = [
  ['E', 'B', 'A'],
  ['B', 'E', 'Nb'],
  ['E', 'B', 'Nb'],
  ['B', 'E', '{A, Nb}shared(B, S)'],
  ['E', 'B', '{A, Nb}shared(B, S)'],
];

export function figure() {
  const scene = new Scene(
    it`L’attacco alla prima correzione del protocollo di Woo e Lam: l’avversario E, il partecipante B e il server S`,
  );
  scene.board([660, 260]);
  scene.wire([
    [...PLACES.E, 0],
    [...PLACES.S, 0],
  ]);
  const colours = { E: 'foe', B: 'main', S: 'other' };
  for (const [name, [x, y]] of Object.entries(PLACES)) {
    scene.box([x - 46, y - 60, 0], [92, 120, 12], colours[name]);
    scene.box([x - 24, y - 46, 12], [48, 40, name === 'S' ? 52 : 30], name === 'B' ? '' : colours[name]);
    scene.engrave([x, y + 42, 12], name, { size: 30, name: 'bright' });
  }
  scene.room([330, 130, 150]);
  const plate = (name, height, text, colour) =>
    scene.plate([PLACES[name][0], PLACES[name][1] - 26, 42], [0, -height], text, colour).fade(0);
  const thinks = [
    plate('B', 100, it`si presenta A`),
    plate('B', 100, it`una parte chiusa da A`),
    plate('B', 100, it`S conferma che è A`, 'foe'),
  ];
  const silent = plate('S', 86, it`non riceve nulla`, 'other');
  const packets = MESSAGES.map(([from, , text]) => scene.packet(from === 'E' ? 'foe' : 'main').write(text));
  const steps = [
    it`B vuole accertare che dall’altra parte vi sia A, e può chiedere conferma al server S. A non prende parte a ciò che segue.`,
    it`E si presenta a B con il nome di A.`,
    it`B gli invia il numero Nb, e aspetta di riceverlo chiuso con la chiave che A condivide con S. Non possiede quella chiave, e non potrà controllare ciò che riceve.`,
    it`E restituisce Nb così com’è. B lo prende per la parte chiusa da A.`,
    it`B vi antepone il nome di A, chiude tutto con la propria chiave e lo invia a S. E trattiene il messaggio.`,
    it`E riconsegna a B la stessa parte. B la apre, vi trova il nome di A e il proprio numero, e la prende per la conferma del server.`,
  ];
  function show(k, t) {
    packets.forEach((packet, i) => {
      const [from, to] = MESSAGES[i];
      const road = bow([...PLACES[from], 46], PLACES[to], i % 2 ? 0.1 : -0.1);
      packet.place(along(road, i + 1 === k ? smooth(t) : 0), i + 1 === k ? 1 : 0);
    });
    const from = moment => k > moment || (k === moment && t > 0.9);
    const now = [from(1) && !from(3), from(3) && !from(5), from(5)];
    thinks.forEach((one, i) => one.fade(now[i] ? 1 : 0));
    silent.fade(from(4) ? 1 : 0);
  }
  return { scene, steps, show };
}
