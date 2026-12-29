// The timing attack on a comparison that stops at the first different character: lesson 2 of module 3.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { comparison, rightCharacter } from '../../crypto/side.mjs';

/** What the theory predicts: each character right with the probability of Proposition 1, all of them in a row. */
export const predicted = ({ alphabet, length, signal, measures }) =>
  rightCharacter(Number(alphabet), signal * Math.sqrt(2 ** measures)) ** length;

export function experiment() {
  return {
    params: [
      {
        id: 'alphabet',
        label: it`Ogni carattere`,
        choices: [
          ['16', it`16 valori`],
          ['256', it`256 valori`],
        ],
        value: '16',
      },
      { id: 'length', label: it`Caratteri del segreto`, min: 1, max: 8, step: 1, value: 4 },
      {
        id: 'signal',
        label: it`Differenza di tempo`,
        min: 0.05,
        max: 1,
        step: 0.05,
        value: 0.25,
        show: v => decimal(v, 2),
      },
      {
        id: 'measures',
        label: it`Misure per candidato`,
        min: 0,
        max: 12,
        step: 1,
        value: 7,
        show: v => power(2, v),
      },
      { id: 'trials', label: it`Prove per ogni punto`, min: 100, max: 500, step: 100, value: 300 },
    ],
    sweep: 'measures',
    axis: { x: it`esponente delle misure`, y: it`probabilità di riuscita`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = comparison(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con ${values.length} caratteri, una differenza di ${decimal(values.signal, 2)} deviazioni standard e ${power(2, values.measures)} misure per candidato, il segreto viene ricostruito con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
