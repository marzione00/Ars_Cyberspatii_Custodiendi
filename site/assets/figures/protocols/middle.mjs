// The attack of Lowe: A speaks with E of its own will, and E uses the answers to speak with B in the name of A. The six
// messages are those that the search finds; tests/unit/figures.test.mjs compares them.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { bow, along, smooth } from '../engine/space.mjs';

const PLACES = { A: [90, 130], E: [330, 130], B: [570, 130] };
/** Who sends, who receives, what. */
export const MESSAGES = [
  ['A', 'E', '{Na, A}pk(E)'],
  ['E', 'B', '{Na, A}pk(B)'],
  ['B', 'E', '{Na, Nb}pk(A)'],
  ['E', 'A', '{Na, Nb}pk(A)'],
  ['A', 'E', '{Nb}pk(E)'],
  ['E', 'B', '{Nb}pk(B)'],
];

export function figure() {
  const scene = new Scene(it`L’attacco di Lowe: l’avversario E fra i due partecipanti A e B`);
  scene.board([660, 260]);
  scene.wire([
    [...PLACES.A, 0],
    [...PLACES.B, 0],
  ]);
  for (const [name, [x, y]] of Object.entries(PLACES)) {
    const foe = name === 'E';
    scene.box([x - 46, y - 60, 0], [92, 120, 12], foe ? 'foe' : 'main');
    scene.box([x - 24, y - 46, 12], [48, 40, 30], foe ? 'foe' : '');
    scene.engrave([x, y + 42, 12], name, { size: 30, name: 'bright' });
  }
  scene.room([330, 130, 150]);
  const plate = (name, height, text, colour) =>
    scene.plate([PLACES[name][0], PLACES[name][1] - 26, 42], [0, -height], text, colour).fade(0);
  const believes = {
    A: plate('A', 86, it`parlo con E`),
    B: plate('B', 86, it`parlo con A`, 'foe'),
  };
  const knows = [plate('E', 96, it`conosce Na`, 'foe'), plate('E', 96, it`conosce Na e Nb`, 'foe')];
  const packets = MESSAGES.map(([from, , text]) => scene.packet(from === 'E' ? 'foe' : 'main').write(text));
  const steps = [
    it`A ed E sono utenti della stessa rete, e lo è anche B. Ciascuno possiede una coppia di chiavi e conosce le chiavi pubbliche degli altri.`,
    it`A sceglie di parlare con E, e gli invia il proprio nonce e il proprio nome, cifrati per E.`,
    it`E apre il messaggio, ne cifra di nuovo il contenuto per B e glielo invia. B vi legge il nome di A.`,
    it`B risponde ad A con il nonce ricevuto e con il proprio. La risposta è cifrata per A, ed E non può aprirla.`,
    it`E la inoltra ad A senza modificarla. A vi ritrova Na e ritiene che provenga da E, con cui sta parlando.`,
    it`A restituisce Nb cifrandolo per E, che ora può leggerlo.`,
    it`E cifra Nb per B e completa lo scambio. B conclude convinto di parlare con A, che non gli ha mai scritto.`,
  ];
  function show(k, t) {
    packets.forEach((packet, i) => {
      const [from, to] = MESSAGES[i];
      const side = i % 2 ? 0.1 : -0.1;
      const road = bow([...PLACES[from], 46], PLACES[to], side);
      packet.place(along(road, i + 1 === k ? smooth(t) : 0), i + 1 === k ? 1 : 0);
    });
    const from = moment => k > moment || (k === moment && t > 0.9);
    believes.A.fade(from(1) ? 1 : 0);
    believes.B.fade(from(2) ? 1 : 0);
    knows[0].fade(from(1) && !from(5) ? 1 : 0);
    knows[1].fade(from(5) ? 1 : 0);
  }
  return { scene, steps, show };
}
