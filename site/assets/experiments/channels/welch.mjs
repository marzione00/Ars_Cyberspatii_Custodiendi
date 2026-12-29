// The test of a fixed input against random inputs with Welch’s t statistic, after dudect: lesson 5 of module 3.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { detection, welch } from '../../crypto/side.mjs';

/** What the theory predicts: |t| above the threshold, with t approximately normal. */
export const predicted = detection;

export function experiment() {
  return {
    params: [
      {
        id: 'threshold',
        label: it`Soglia per |t|`,
        choices: [
          ['4.5', it`4,5`],
          ['10', '10'],
        ],
        value: '4.5',
      },
      {
        id: 'signal',
        label: it`Differenza fra le classi`,
        min: 0,
        max: 0.5,
        step: 0.05,
        value: 0.2,
        show: v => decimal(v, 2),
      },
      {
        id: 'measures',
        label: it`Misure per classe`,
        min: 4,
        max: 14,
        step: 1,
        value: 10,
        show: v => power(2, v),
      },
      { id: 'trials', label: it`Prove per ogni punto`, min: 100, max: 500, step: 100, value: 200 },
    ],
    sweep: 'measures',
    axis: { x: it`esponente delle misure`, y: it`probabilità di rilevare`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = welch(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con una differenza di ${decimal(values.signal, 2)} deviazioni standard e ${power(2, values.measures)} misure per classe, il test supera la soglia con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
