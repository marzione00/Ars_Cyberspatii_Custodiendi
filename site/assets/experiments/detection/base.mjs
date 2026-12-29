// The share of true alarms as the false alarm rate falls, with a rare hostile event, after Axelsson: lesson 2 of
// module 6.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { alarms, trueShare } from '../../crypto/detection.mjs';

/** What the theory predicts. */
export const predicted = trueShare;

export function experiment() {
  return {
    params: [
      { id: 'intrusions', label: it`Eventi ostili al giorno`, min: 5, max: 100, step: 5, value: 20 },
      {
        id: 'detection',
        label: it`Tasso di rilevamento`,
        min: 0.1,
        max: 1,
        step: 0.1,
        value: 0.7,
        show: v => decimal(v, 1),
      },
      {
        id: 'exponent',
        label: it`Esponente k`,
        min: 2,
        max: 7,
        step: 0.25,
        value: 5,
        show: v => decimal(v, 2),
      },
      { id: 'days', label: it`Giorni per ogni punto`, min: 100, max: 500, step: 100, value: 200 },
    ],
    sweep: 'exponent',
    axis: { x: it`esponente k dei falsi allarmi`, y: it`allarmi veri`, low: 0, high: 1 },
    measure: (values, round) => {
      const { real, total } = alarms(values, generator(seedOf([values, round])));
      const p = total > 0 ? real / total : 0;
      return { value: p, error: total > 0 ? Math.sqrt((p * (1 - p)) / total) : 0 };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con ${values.intrusions} eventi ostili su un milione al giorno, un tasso di rilevamento di ${decimal(values.detection, 1)} e un tasso di falsi allarmi di 10 alla −${decimal(values.exponent, 2)}, gli allarmi veri sono una frazione ${decimal(measured.value, 3)} del totale, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
