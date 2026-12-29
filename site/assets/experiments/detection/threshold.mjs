// The expected cost of a threshold on the score of a detector, with its minimum: lesson 3 of module 6.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { bestThreshold, thresholdCost, thresholding } from '../../crypto/detection.mjs';

/** What the theory predicts. */
export const predicted = thresholdCost;

export function experiment() {
  return {
    params: [
      {
        id: 'separation',
        label: it`Separazione δ`,
        min: 0.5,
        max: 4,
        step: 0.5,
        value: 2,
        show: v => decimal(v, 1),
      },
      { id: 'hostile', label: it`Ostili su mille eventi`, min: 1, max: 100, step: 1, value: 10 },
      { id: 'cost', label: it`Costo di una mancanza`, min: 1, max: 500, step: 1, value: 50 },
      {
        id: 'threshold',
        label: it`Soglia`,
        min: -1,
        max: 5,
        step: 0.25,
        value: 1.25,
        show: v => decimal(v, 2),
      },
      { id: 'events', label: it`Eventi per ogni punto`, min: 10000, max: 50000, step: 10000, value: 20000 },
    ],
    sweep: 'threshold',
    axis: { x: it`soglia`, y: it`costo relativo`, low: 0, high: 1 },
    measure: (values, round) => {
      const { sum, squares } = thresholding(values, generator(seedOf([values, round])));
      const mean = sum / values.events;
      const variance = Math.max(0, squares / values.events - mean * mean);
      return { value: mean, error: Math.sqrt(variance / values.events) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con la soglia a ${decimal(values.threshold, 2)}, il costo medio per evento è una frazione ${decimal(measured.value, 3)} di quello di sbagliare sempre, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}, e la soglia di costo minimo è ${decimal(bestThreshold(values), 2)}.`,
  };
}
