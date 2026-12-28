// A Turing machine and the access matrix that imitates it: the moments are those that the commands produce, worked out in
// models/turing.mjs. The machine crosses two cells, creates a third one and stops.
import { it } from '../../common/i18n.mjs';
import { rightsOf } from '../../models/access.mjs';
import { follow } from '../../models/turing.mjs';
import { Scene } from '../engine/scene.mjs';
import { smooth } from '../engine/space.mjs';

/** In the state p the machine goes to the right over the 1s; on the blank it writes a 1, goes back and stops in f. */
export const TABLE = { 'p 1': ['1', 'R', 'p'], 'p b': ['1', 'L', 'f'] };
export const START = { tape: ['1', '1'], head: 0, state: 'p' };
/** The right whose appearance means that the machine has stopped. */
export const FINAL = 'f';
const SIDE = 112;
const TAPE = -150;

export function figure() {
  const moments = follow(TABLE, START);
  const names = moments.at(-1).state.subjects;
  const size = names.length;
  const scene = new Scene(it`Una macchina di Turing e la matrice degli accessi che la imita`);
  scene.board([size * SIDE + 60, size * SIDE + 60], SIDE / 2, [-60, -60]);
  const middle = i => i * SIDE + SIDE / 2;
  const texts = [];
  const tiles = names.map((_, i) =>
    names.map((_, j) => {
      const [x, y] = [j * SIDE, i * SIDE];
      const corners = [
        [x + 3, y + 3, 0],
        [x + SIDE - 3, y + 3, 0],
        [x + SIDE - 3, y + SIDE - 3, 0],
        [x + 3, y + SIDE - 3, 0],
      ];
      const tile = scene.tile(corners, '');
      texts.push([i, j, scene.engrave([middle(j), middle(i) + 6, 0], '', { size: 21, name: 'bright' })]);
      return tile;
    }),
  );
  const heads = names.map((name, i) => [
    scene.engrave([middle(i), -22, 0], name, { size: 20 }),
    scene.engrave([-32, middle(i) + 6, 0], name, { size: 20 }),
  ]);
  const cells = names.map((_, i) => [
    scene.box([i * SIDE + 8, TAPE - 40, 0], [SIDE - 16, 80, 20], 'main'),
    scene.engrave([middle(i), TAPE + 10, 20], '', { size: 30, name: 'bright' }),
  ]);
  scene.room([middle(0), TAPE, 120], [middle(size - 1), TAPE, 120]);
  const head = scene.packet('other');
  const steps = [
    it`La macchina ha davanti a sé due celle con il simbolo 1 e si trova nello stato p sulla prima. Nella matrice ogni cella è un soggetto, che possiede su sé stesso il simbolo e, sotto la testina, lo stato.`,
    it`Con il simbolo 1 la macchina si sposta a destra. Il comando controlla own, toglie p da s1 e lo mette in s2.`,
    it`Dopo s2 non vi è nulla. Il comando trova end, crea il soggetto s3 con il simbolo vuoto b e vi trasferisce lo stato.`,
    it`Sul simbolo vuoto la macchina scrive 1, torna indietro e si ferma nello stato f.`,
    it`Il diritto f è entrato in una casella che non lo conteneva. Sapere in anticipo se ciò accadrà equivale a sapere se la macchina si ferma.`,
  ];
  function show(k, t) {
    const last = moments.length - 1;
    const now = moments[Math.min(k, last)];
    const before = moments[Math.max(0, Math.min(k, last) - 1)];
    const moving = k > 0 && k <= last;
    const shown = moving && t < 0.5 ? before : now;
    const share = (one, i) => (i < one.state.subjects.length ? 1 : 0);
    names.forEach((_, i) => {
      const there = share(shown, i);
      for (const part of [...heads[i], ...cells[i]]) part.fade(there);
      cells[i][1].write(shown.machine.tape[i] ?? '');
    });
    for (const [i, j, text] of texts) {
      const rights = one => (share(one, Math.max(i, j)) ? rightsOf(one.state, names[i], names[j]) : []);
      const order = rights(shown).sort((a, b) => rank(a) - rank(b));
      text.write(order.join(', '));
      const changed = moving && rights(now).sort().join() !== rights(before).sort().join();
      const leaked =
        k > last &&
        now.leaks.some(
          ({ right, subject, object }) => right === FINAL && subject === names[i] && object === names[j],
        );
      tiles[i][j]
        .colour(leaked ? 'foe' : changed && t > 0.5 ? 'other' : '')
        .fade(share(shown, Math.max(i, j)));
    }
    const place = one => middle(one.machine.head);
    const x = moving ? place(before) + (place(now) - place(before)) * smooth(t) : place(now);
    head.write(shown.machine.state).place([x, TAPE, 44]);
  }
  return { scene, steps, show };
}
/** Symbols first, then states, then the marks. */
const rank = right => ['1', 'b'].indexOf(right) + 1 || (right === 'own' || right === 'end' ? 9 : 5);
