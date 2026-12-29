// The compression oracle of BREACH against a server that pads its responses or masks its secret: lesson 2 of module 5.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { compressed, compression } from '../../crypto/web.mjs';

/** What the theory predicts. */
export const predicted = compressed;

export function experiment() {
  return {
    params: [
      {
        id: 'defence',
        label: it`Il server`,
        choices: [
          ['padding', it`allunga la risposta`],
          ['masked', it`maschera il segreto`],
        ],
        value: 'padding',
      },
      { id: 'padding', label: it`Riempimento massimo`, min: 0, max: 31, step: 1, value: 7 },
      { id: 'requests', label: it`Richieste per carattere`, min: 1, max: 61, step: 4, value: 21 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 500, max: 2500, step: 500, value: 1000 },
    ],
    sweep: 'requests',
    axis: { x: it`richieste per carattere`, y: it`carattere indovinato`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = compression(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.defence === 'masked'
        ? it`Con il segreto mascherato a ogni risposta e ${values.requests} richieste per ciascuno dei sedici caratteri possibili, l’attaccante indovina il carattere con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}, un sedicesimo.`
        : it`Con un riempimento casuale da 0 a ${values.padding} byte e ${values.requests} richieste per ciascuno dei sedici caratteri possibili, l’attaccante indovina il carattere del segreto con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
