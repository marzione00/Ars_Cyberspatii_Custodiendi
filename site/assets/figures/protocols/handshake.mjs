// The handshake of TLS 1.3, reduced to its three messages: one in the clear, one closed with the key of the server's
// direction, one with the key of the client's. Senders and receivers are those of the sixth lesson of the module;
// tests/unit/figures.test.mjs compares them.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, bow, smooth } from '../engine/space.mjs';

const PLACES = { C: [110, 160], S: [560, 160] };
/** Who sends and who receives, message by message. */
export const MESSAGES = [
  ['C', 'S'],
  ['S', 'C'],
  ['C', 'S'],
];

export function figure() {
  const scene = new Scene(
    it`La stretta di mano di TLS 1.3 fra il client C e il server S, con una chiave per ciascun verso`,
  );
  scene.board([670, 320]);
  scene.wire([
    [...PLACES.C, 0],
    [...PLACES.S, 0],
  ]);
  for (const [name, [x, y]] of Object.entries(PLACES)) {
    const server = name === 'S';
    scene.box([x - 46, y - 56, 0], [92, 112, 12], server ? 'other' : 'main');
    scene.box([x - 24, y - 42, 12], [48, 38, server ? 52 : 28], server ? 'other' : '');
    scene.engrave([x, y + 38, 12], name, { size: 28, name: 'bright' });
  }
  scene.room([335, 160, 170]);
  const plate = (name, height, text, colour) =>
    scene.plate([PLACES[name][0], PLACES[name][1] - 22, 40], [0, -height], text, colour).fade(0);
  const keys = {
    S: plate('S', 92, it`due chiavi, una per verso`, 'other'),
    C: plate('C', 92, it`due chiavi, una per verso`),
  };
  const checked = plate('C', 128, it`firma verificata`);
  // The parts of each message, with the colour of the key that closes them.
  const parts = [
    [['main', it`Nc, exp(x), in chiaro`]],
    [
      ['main', it`Ns, exp(y), in chiaro`],
      ['other', it`firma e conferma, chiave di S`],
    ],
    [['teal', it`richiesta, chiave di C`]],
  ].map(list => list.map(([colour, text]) => scene.packet(colour).write(text)));
  const steps = [
    it`Il client C e il server S non condividono alcuna chiave. S possiede un certificato che C sa verificare; C non ne ha, e il server non sa chi sia.`,
    it`C invia un numero casuale e l’elemento exp(x). Il messaggio è in chiaro.`,
    it`S risponde con il proprio numero e con exp(y). Da exp(x, y) ricava due chiavi, una per ciascun verso, e con quella dei propri messaggi chiude il certificato, la firma su tutta la conversazione e la conferma.`,
    it`C calcola le stesse due chiavi, apre la risposta e verifica la firma. Se la conversazione firmata dal server coincide con quella che C ha visto, nessuno l’ha alterata.`,
    it`C invia la richiesta con la chiave del proprio verso. Un messaggio del server, rispedito al server, non si aprirebbe con questa chiave.`,
  ];
  // The moment in which each message travels: in the fourth one C only checks.
  const moments = [1, 2, 4];
  function show(k, t) {
    parts.forEach((packets, i) => {
      const [from, to] = MESSAGES[i].map(name => PLACES[name]);
      const now = k === moments[i];
      packets.forEach((packet, j) => {
        const road = bow([...from, 50 + 62 * j], to, i % 2 ? 0.1 : -0.1);
        packet.place(along(road, now ? smooth(t) : 0), now ? 1 : 0);
      });
    });
    keys.S.fade(k > 2 || (k === 2 && t > 0.2) ? 1 : 0);
    keys.C.fade(k > 3 || (k === 3 && t > 0.3) ? 1 : 0);
    checked.fade(k > 3 || (k === 3 && t > 0.6) ? 1 : 0);
  }
  return { scene, steps, show };
}
