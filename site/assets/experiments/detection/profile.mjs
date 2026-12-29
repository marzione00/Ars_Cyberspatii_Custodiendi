// The probability that a profile of system-call windows, learned from a finite sample, misses a new normal window,
// with the estimate of Good and Turing: lesson 1 of module 6.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { falseAlarm, profiling } from '../../crypto/detection.mjs';

/** What the theory predicts. */
export const predicted = falseAlarm;

export function experiment() {
  return {
    params: [
      {
        id: 'shape',
        label: it`Le finestre normali`,
        choices: [
          ['zipf', it`con coda lunga`],
          ['uniform', it`equiprobabili`],
        ],
        value: 'zipf',
      },
      { id: 'types', label: it`Tipi di finestra`, min: 50, max: 500, step: 50, value: 200 },
      { id: 'observed', label: it`Finestre osservate`, min: 50, max: 3050, step: 200, value: 1050 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 100, max: 500, step: 100, value: 200 },
    ],
    sweep: 'observed',
    axis: { x: it`finestre osservate`, y: it`falsi allarmi`, low: 0, high: 1 },
    measure: (values, round) => {
      const { missing, squares, estimate } = profiling(values, generator(seedOf([values, round])));
      const mean = missing / values.trials;
      const variance = Math.max(0, squares / values.trials - mean * mean);
      return { value: mean, error: Math.sqrt(variance / values.trials), estimate: estimate / values.trials };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Dopo ${values.observed} finestre osservate, una finestra normale nuova manca dal profilo con probabilità media ${decimal(measured.value, 4)}, con un errore standard di ${decimal(measured.error, 4)}; la teoria prevede ${decimal(theory, 4)}, e la stima di Good e Turing, calcolata sul solo addestramento, dà ${decimal(measured.estimate, 4)}.`,
  };
}
