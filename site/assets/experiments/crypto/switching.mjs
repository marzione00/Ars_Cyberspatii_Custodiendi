// A random permutation told apart from a random function: lesson Crittografia 6.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { switching } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { advantage } from './key.mjs';

/** What the theory predicts: the probability that a random function repeats an answer among q, about 1 − e^(−q(q−1)/2N). */
export function predicted({ bits, queries }) {
  const [q, N] = [2 ** queries, 2 ** bits];
  return 1 - Math.exp((-q * (q - 1)) / (2 * N));
}

export function experiment() {
  return {
    params: [
      { id: 'bits', label: it`Bit del blocco`, min: 8, max: 22, step: 1, value: 16 },
      {
        id: 'queries',
        label: it`Domande alla scatola`,
        min: 0,
        max: ({ bits }) => Math.ceil(bits / 2) + 3,
        step: 1,
        value: 8,
        show: v => power(2, v),
      },
      { id: 'trials', label: it`Partite per ogni punto`, min: 200, max: 1000, step: 200, value: 600 },
    ],
    sweep: 'queries',
    axis: { x: it`esponente delle domande`, y: it`vantaggio`, low: -0.2, high: 1 },
    measure: (values, round) =>
      advantage(switching(values, generator(seedOf([values, round]))), values.trials),
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con blocchi di ${values.bits} bit e ${power(2, values.queries)} domande, il vantaggio misurato è ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
