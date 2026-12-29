// History sniffing through the timing of cached resources, with a shared or a partitioned cache: lesson 1 of module 5.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { sniffed, sniffing } from '../../crypto/web.mjs';

/** What the theory predicts. */
export const predicted = sniffed;

export function experiment() {
  return {
    params: [
      {
        id: 'partition',
        label: it`La cache del browser`,
        choices: [
          ['shared', it`è comune a tutti i siti`],
          ['partitioned', it`è divisa per sito`],
        ],
        value: 'shared',
      },
      {
        id: 'gap',
        label: it`Vantaggio della cache`,
        min: 0.1,
        max: 2,
        step: 0.1,
        value: 0.5,
        show: v => decimal(v, 1),
      },
      { id: 'resources', label: it`Risorse misurate`, min: 1, max: 24, step: 1, value: 4 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 500, max: 2500, step: 500, value: 1500 },
    ],
    sweep: 'resources',
    axis: { x: it`risorse misurate`, y: it`risposte giuste`, low: 0.4, high: 1 },
    measure: (values, round) => {
      const p = sniffing(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Misurando ${values.resources} risorse con un vantaggio della cache di ${decimal(values.gap, 1)} deviazioni standard, la pagina indovina se il sito è stato visitato con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
