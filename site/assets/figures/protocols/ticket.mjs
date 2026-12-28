// The ticket of Kerberos: S closes the same key twice, once for A and once for B, and A carries to B what it cannot read.
// Senders and receivers are those of the third lesson of the module; tests/unit/figures.test.mjs compares them.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, bow, smooth } from '../engine/space.mjs';

const PLACES = { A: [110, 300], B: [560, 300], S: [335, 80] };
/** Who sends and who receives, message by message. */
export const MESSAGES = [
  ['A', 'S'],
  ['S', 'A'],
  ['A', 'B'],
  ['B', 'A'],
];

export function figure() {
  const scene = new Scene(it`Il protocollo di Kerberos: A riceve da S un biglietto e lo consegna a B`);
  scene.board([670, 400]);
  scene.wire([PLACES.A, PLACES.S, PLACES.B].map(([x, y]) => [x, y, 0]));
  scene.wire([
    [...PLACES.A, 0],
    [...PLACES.B, 0],
  ]);
  for (const [name, [x, y]] of Object.entries(PLACES)) {
    const server = name === 'S';
    scene.box([x - 46, y - 50, 0], [92, 100, 12], server ? 'other' : 'main');
    scene.box([x - 24, y - 38, 12], [48, 36, server ? 58 : 28], server ? 'other' : '');
    scene.engrave([x, y + 34, 12], name, { size: 28, name: 'bright' });
  }
  scene.room([335, 190, 150], [...PLACES.A, 170]);
  const knows = ['A', 'B'].map(name =>
    scene.plate([PLACES[name][0], PLACES[name][1] - 20, 40], [0, -84], it`conosce Kab`).fade(0),
  );
  // The parts of each message, with the colour of whom can open them.
  const parts = [
    [['main', it`chiedo di B`]],
    [
      ['main', it`copia per A`],
      ['other', it`biglietto per B`],
    ],
    [
      ['main', it`A e l’ora, con Kab`],
      ['other', it`biglietto per B`],
    ],
    [['main', it`l’ora, con Kab`]],
  ].map(list => list.map(([colour, text]) => scene.packet(colour).write(text)));
  const steps = [
    it`A e B non hanno alcuna chiave in comune. Ciascuno dei due ne condivide una con il server S.`,
    it`A chiede a S di poter parlare con B. La richiesta è in chiaro.`,
    it`S genera la chiave Kab e ne prepara due copie con l’ora: una chiusa per A, l’altra, il biglietto, chiusa per B. Le consegna entrambe ad A.`,
    it`A apre la propria copia e ne ricava Kab. Non può aprire il biglietto, e lo consegna a B insieme al proprio nome e all’ora, cifrati con Kab.`,
    it`B apre il biglietto con la chiave che condivide con S, controlla che l’ora sia quella corrente, e con Kab apre il resto.`,
    it`B restituisce l’ora cifrata con Kab, e A ne conclude che dall’altra parte vi è chi ha saputo aprire il biglietto.`,
  ];
  // The moment in which each message travels: the fourth is for B, who opens what it has received.
  const moments = [1, 2, 3, 5];
  function show(k, t) {
    parts.forEach((packets, i) => {
      const [from, to] = MESSAGES[i].map(name => PLACES[name]);
      const now = k === moments[i];
      packets.forEach((packet, j) => {
        const road = bow([...from, 56 + 66 * j], to, 0.08);
        packet.place(along(road, now ? smooth(t) : 0), now ? 1 : 0);
      });
    });
    knows[0].fade(k > 2 ? 1 : 0);
    knows[1].fade(k > 4 || (k === 4 && t > 0.4) ? 1 : 0);
  }
  return { scene, steps, show };
}
