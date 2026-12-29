// Domain validation from one network perspective or from several with a quorum, against a hijacked route: lesson 3
// of module 4.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { issuance, validation } from '../../crypto/network.mjs';

/** What the theory predicts. */
export const predicted = issuance;

export function experiment() {
  return {
    params: [
      {
        id: 'rule',
        label: it`La convalida`,
        choices: [
          ['single', it`da una prospettiva`],
          ['mpic', it`con conferma remota`],
        ],
        value: 'mpic',
      },
      { id: 'remote', label: it`Prospettive remote`, min: 2, max: 8, step: 1, value: 5 },
      { id: 'hijacked', label: it`Prospettive dirottate, %`, min: 0, max: 100, step: 5, value: 30 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 1000, max: 5000, step: 1000, value: 2000 },
    ],
    sweep: 'hijacked',
    axis: { x: it`percentuale dirottata`, y: it`certificati all’avversario`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = validation(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.rule === 'single'
        ? it`Con una sola prospettiva e il ${values.hijacked}% delle vie dirottate, l’avversario ottiene il certificato con frequenza ${decimal(measured.value, 4)}, con un errore standard di ${decimal(measured.error, 4)}; la teoria prevede ${decimal(theory, 4)}.`
        : it`Con ${values.remote} prospettive remote e il ${values.hijacked}% delle vie dirottate, l’avversario ottiene il certificato con frequenza ${decimal(measured.value, 4)}, con un errore standard di ${decimal(measured.error, 4)}; la teoria prevede ${decimal(theory, 4)}.`,
  };
}
