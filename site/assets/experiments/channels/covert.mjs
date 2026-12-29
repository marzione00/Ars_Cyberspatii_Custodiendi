// A covert timing channel through noise, with one measurement or three for each bit: lesson 1 of module 3.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { covert, entropy, phi } from '../../crypto/side.mjs';

/** The error of one measurement with the threshold at half the delay, and of three with the majority. */
export function error({ delay, coding }) {
  const p = phi(-delay / 2);
  return coding === 'triple' ? 3 * p * p - 2 * p * p * p : p;
}
/** The bits carried by one measurement: the capacity 1 − H(p) of the binary symmetric channel, divided by the measures. */
export const carried = (p, coding) => (1 - entropy(p)) / (coding === 'triple' ? 3 : 1);
/** What the theory predicts. */
export const predicted = values => carried(error(values), values.coding);

export function experiment() {
  return {
    params: [
      {
        id: 'coding',
        label: it`Ogni bit`,
        choices: [
          ['single', it`una misura`],
          ['triple', it`tre misure`],
        ],
        value: 'single',
      },
      {
        id: 'delay',
        label: it`Ritardo del mittente`,
        min: 0,
        max: 6,
        step: 0.25,
        value: 2,
        show: v => decimal(v, 2),
      },
      { id: 'bits', label: it`Bit per ogni punto`, min: 500, max: 2500, step: 500, value: 1500 },
    ],
    sweep: 'delay',
    axis: { x: it`ritardo in deviazioni standard`, y: it`bit per misura`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = covert(values, generator(seedOf([values, round]))) / values.bits;
      const slope = p > 0 && p < 1 ? Math.abs(Math.log2((1 - p) / p)) : 0;
      const spread = slope * Math.sqrt((p * (1 - p)) / values.bits);
      return {
        value: carried(p, values.coding),
        error: spread / (values.coding === 'triple' ? 3 : 1),
        wrong: p,
      };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.coding === 'triple'
        ? it`Con un ritardo di ${decimal(values.delay, 2)} deviazioni standard e tre misure per bit, il ricevitore sbaglia una frazione ${decimal(measured.wrong, 3)} dei bit; il canale porta ${decimal(measured.value, 3)} bit per misura, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`
        : it`Con un ritardo di ${decimal(values.delay, 2)} deviazioni standard e una misura per bit, il ricevitore sbaglia una frazione ${decimal(measured.wrong, 3)} dei bit; il canale porta ${decimal(measured.value, 3)} bit per misura, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
