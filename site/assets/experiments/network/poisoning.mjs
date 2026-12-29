// The poisoning of a resolver’s cache by an off-path forger, with and without port randomization: lesson 1 of module 4.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { poisoned, poisoning } from '../../crypto/network.mjs';

/** What the theory predicts. */
export const predicted = poisoned;

export function experiment() {
  return {
    params: [
      {
        id: 'protection',
        label: it`Da indovinare`,
        choices: [
          ['id', it`l’identificativo`],
          ['port', it`identificativo e porta`],
        ],
        value: 'id',
      },
      { id: 'forged', label: it`Risposte false per gara`, min: 50, max: 500, step: 50, value: 100 },
      { id: 'races', label: it`Gare`, min: 0, max: 24, step: 1, value: 9, show: v => power(2, v) },
      { id: 'trials', label: it`Prove per ogni punto`, min: 200, max: 1000, step: 200, value: 600 },
    ],
    sweep: 'races',
    axis: { x: it`esponente delle gare`, y: it`probabilità di avvelenare`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = poisoning(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con ${values.forged} risposte false per gara e ${power(2, values.races)} gare, la memoria del risolutore viene avvelenata con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
