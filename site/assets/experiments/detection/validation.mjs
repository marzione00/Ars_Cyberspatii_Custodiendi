// The detection of a detector in a world that changes, measured month by month or by mixing the months, after
// Pendlebury and his colleagues: lesson 5 of module 6.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { validated, validating } from '../../crypto/detection.mjs';

/** What the theory predicts. */
export const predicted = validated;

export function experiment() {
  return {
    params: [
      {
        id: 'evaluation',
        label: it`La valutazione`,
        choices: [
          ['time', it`nel tempo`],
          ['random', it`casuale`],
        ],
        value: 'time',
      },
      {
        id: 'separation',
        label: it`Separazione iniziale`,
        min: 2,
        max: 5,
        step: 0.5,
        value: 4,
        show: v => decimal(v, 1),
      },
      {
        id: 'drift',
        label: it`Deriva al mese`,
        min: 0,
        max: 0.3,
        step: 0.02,
        value: 0.1,
        show: v => decimal(v, 2),
      },
      { id: 'month', label: it`Mese`, min: 0, max: 24, step: 1, value: 12 },
      { id: 'samples', label: it`Campioni per ogni punto`, min: 1000, max: 5000, step: 1000, value: 2000 },
    ],
    sweep: 'month',
    axis: { x: it`mese`, y: it`rilevamento`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = validating(values, generator(seedOf([values, round]))) / values.samples;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.samples) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.evaluation === 'random'
        ? it`Mescolando i campioni dei mesi da 0 a ${values.month}, la valutazione casuale stima un rilevamento di ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}, mentre sui campioni del mese ${values.month} il rilevamento è ${decimal(validated({ ...values, evaluation: 'time' }), 3)}.`
        : it`Nel mese ${values.month} il rilevatore riconosce una frazione ${decimal(measured.value, 3)} dei campioni ostili, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
