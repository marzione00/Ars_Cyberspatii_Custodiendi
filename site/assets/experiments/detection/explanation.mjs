// The error of an explanation estimated from random orders, with and without interactions in the score: lesson 4 of
// module 6.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { explained, explaining } from '../../crypto/detection.mjs';

/** What the theory predicts. */
export const predicted = explained;

export function experiment() {
  return {
    params: [
      {
        id: 'model',
        label: it`Il modello`,
        choices: [
          ['interactions', it`con interazioni`],
          ['additive', it`additivo`],
        ],
        value: 'interactions',
      },
      {
        id: 'interaction',
        label: it`Peso delle interazioni`,
        min: 0.25,
        max: 2.5,
        step: 0.25,
        value: 1,
        show: v => decimal(v, 2),
      },
      { id: 'orders', label: it`Ordini estratti`, min: 1, max: 41, step: 2, value: 11 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 200, max: 1000, step: 200, value: 400 },
    ],
    sweep: 'orders',
    axis: { x: it`ordini estratti`, y: it`errore della spiegazione`, low: 0, high: 2 },
    measure: (values, round) => {
      const { sum, squares } = explaining(values, generator(seedOf([values, round])));
      const mean = sum / values.trials;
      const spread = Math.sqrt(Math.max(0, squares / values.trials - mean * mean) / values.trials);
      const value = Math.sqrt(mean);
      return { value, error: value > 0 ? spread / (2 * value) : 0 };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.model === 'additive'
        ? it`Con il modello additivo e ${values.orders} ordini estratti, la radice dell’errore quadratico medio della spiegazione è ${decimal(measured.value, 3)}: ogni ordine dà gli stessi contributi, e la teoria prevede ${decimal(theory, 3)}.`
        : it`Con interazioni di peso ${decimal(values.interaction, 2)} e ${values.orders} ordini estratti, la radice dell’errore quadratico medio della spiegazione è ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
