// How well an attacker guesses whether a person is in the data, against the Laplace mechanism and randomized response,
// with the bound of differential privacy: lesson 4 of module 5.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { bound, membered, membership } from '../../crypto/web.mjs';

/** What the theory predicts. */
export const predicted = membered;

export function experiment() {
  return {
    params: [
      {
        id: 'mechanism',
        label: it`Il meccanismo`,
        choices: [
          ['laplace', it`rumore di Laplace`],
          ['randomized', it`risposta casuale`],
        ],
        value: 'laplace',
      },
      {
        id: 'epsilon',
        label: it`Parametro ε`,
        min: 0.1,
        max: 3,
        step: 0.1,
        value: 1,
        show: v => decimal(v, 1),
      },
      { id: 'trials', label: it`Prove per ogni punto`, min: 1000, max: 5000, step: 1000, value: 2000 },
    ],
    sweep: 'epsilon',
    axis: { x: it`parametro ε`, y: it`risposte giuste`, low: 0.4, high: 1 },
    measure: (values, round) => {
      const p = membership(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.mechanism === 'randomized'
        ? it`Con la risposta casuale e ε = ${decimal(values.epsilon, 1)}, l’attaccante indovina se la persona è nei dati con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}, uguale al limite della definizione.`
        : it`Con il rumore di Laplace e ε = ${decimal(values.epsilon, 1)}, l’attaccante indovina se la persona è nei dati con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}, sotto il limite ${decimal(bound(values.epsilon), 3)} della definizione.`,
  };
}
