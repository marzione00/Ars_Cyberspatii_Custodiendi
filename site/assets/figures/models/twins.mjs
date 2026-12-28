// The definition of non-interference, seen at work: the same run twice, as it is and without the commands of Anna. What
// happens is worked out in models/interference.mjs.
import { it } from '../../common/i18n.mjs';
import { WAITING, YIELDING, follow } from '../../models/interference.mjs';
import { Scene } from '../engine/scene.mjs';
import { along, smooth } from '../engine/space.mjs';

/** The two runs side by side; where a command has been removed, the state stays as it was. */
function twins(machine, run) {
  const whole = follow(machine, run);
  const kept = follow(
    machine,
    run.filter(name => machine.commands[name].by !== 'anna'),
  );
  const last = [machine.start, machine.start];
  return whole.map(({ name }, i) => {
    const mine = machine.commands[name].by === 'anna';
    const sides = [whole[i], mine ? null : kept.shift()].map((done, side) => {
      const before = last[side];
      last[side] = done?.state ?? before;
      return { given: Boolean(done), before, after: last[side], answer: done?.answer ?? null };
    });
    return { command: name, sides };
  });
}
/** What happens in each moment after the first. */
export const MOMENTS = [
  ...twins(WAITING, ['open', 'write', 'close', 'write']),
  ...twins(YIELDING, ['open', 'write']),
];
const [TALL, FLAT] = [104, 14];

export function figure() {
  const scene = new Scene(
    it`Un documento letto da Anna e scritto da Bruno, in due esecuzioni affiancate: una intera, l’altra senza i comandi di Anna`,
  );
  scene.board([680, 320]);
  const sides = [20, 360].map((x, side) => {
    const removed = side === 1;
    scene.box([x, 20, 0], [300, 110, TALL], removed ? '' : 'main');
    const anna = scene.box([x + 212, 50, TALL], [42, 42, 54], '');
    scene.engrave([x + 92, 84, TALL], it`segreto`, { size: 22, name: 'bright' });
    scene.box([x, 148, 0], [300, 152, FLAT], '');
    scene.box([x + 34, 176, FLAT], [92, 78, 7], 'main');
    scene.engrave([x + 80, 216, FLAT + 7], it`documento`, { size: 16, name: 'bright' });
    const lock = scene.box([x + 28, 170, FLAT], [104, 90, 40], 'glass');
    const bruno = scene.box([x + 212, 196, FLAT], [42, 42, 54], '');
    scene.engrave([x + 80, 284, FLAT], it`riservato`, { size: 20, name: 'bright' });
    const heard = scene.engrave([x + 226, 284, FLAT], '', { size: 20, name: 'bright' });
    const plates = [
      scene.plate([x + 233, 71, TALL + 54], [26, -34], 'Anna'),
      scene.plate([x + 233, 217, FLAT + 54], [32, -22], 'Bruno'),
    ];
    if (removed) for (const part of [anna, plates[0]]) part.fade(0.35);
    return { x, lock, bruno, heard, plate: plates[1], ask: scene.packet('main'), told: scene.packet() };
  });
  scene.room([233, 71, TALL + 110]);
  const steps = [
    it`La stessa successione di comandi, a sinistra per intero e a destra senza quelli di Anna. Il documento riservato è libero in entrambe.`,
    it`Anna apre il documento per leggerlo, e il sistema lo blocca. A destra il comando è stato tolto, e nulla cambia.`,
    it`Bruno chiede di scrivere. A sinistra la risposta è «occupato», a destra «fatto»: Bruno apprende che Anna sta leggendo.`,
    it`Anna chiude il documento, che torna libero. Le due esecuzioni sono ora nello stesso stato.`,
    it`Bruno chiede ancora di scrivere, e le due risposte coincidono. Decidendo se aprire il documento, Anna trasmette una cifra a ogni tentativo.`,
    it`In un altro sistema il lettore cede il passo. Anna apre di nuovo il documento.`,
    it`Bruno chiede di scrivere. La lettura di Anna viene interrotta, e la risposta è «fatto» in entrambe le esecuzioni.`,
  ];
  const words = { busy: it`occupato`, done: it`fatto` };
  function show(k, t) {
    const now = MOMENTS[k - 1];
    const mine = now?.command !== 'write';
    const heard = MOMENTS.slice(0, k).findLast(({ command }) => command === 'write');
    // The second system begins with nothing asked.
    const fresh = now !== undefined && now === MOMENTS[4];
    sides.forEach(({ x, lock, bruno, heard: line, plate, ask, told }, side) => {
      const { given = false, before = 'free', after = 'free', answer = null } = now?.sides[side] ?? {};
      const person = mine ? [x + 233, 71, TALL + 40] : [x + 233, 217, FLAT + 40];
      const paper = [x + 80, 214, FLAT + 26];
      const way = [person, paper];
      ask.write(mine ? (now?.command === 'close' ? it`chiudere` : it`leggere`) : it`scrivere?`);
      ask.place(along(way, smooth(Math.min(1, 2 * t))), given && t < 0.5 ? 1 : 0);
      // The answer goes back to Bruno, and stays before him until he asks again.
      told.write(words[answer] ?? '').colour(answer === 'busy' ? 'foe' : 'main');
      told.place(along([paper, person], smooth(Math.max(0, 2 * t - 1))), answer && t >= 0.5 && t < 1 ? 1 : 0);
      lock.fade((t < 0.5 ? before : after) === 'open' ? 1 : 0);
      const settled = !answer || t === 1;
      const last = settled && !fresh ? heard?.sides[side].answer : null;
      line.write(words[last] ?? '');
      for (const part of [bruno, plate]) part.colour(last === 'busy' ? 'foe' : '');
    });
  }
  return { scene, steps, show };
}
