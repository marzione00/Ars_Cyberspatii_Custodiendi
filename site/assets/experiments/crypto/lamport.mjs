// The one-time signature of Lamport used several times: lesson Crittografia 4.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { lamport } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';

/** What the theory predicts: each position offers the needed value with probability 1 − 2^−s, independently. */
export const predicted = ({ bits, signatures }) => (1 - 2 ** -signatures) ** bits;

export function experiment() {
  return {
    params: [
      { id: 'bits', label: it`Bit dell’impronta firmata`, min: 8, max: 64, step: 8, value: 32 },
      { id: 'signatures', label: it`Firme fatte con la stessa chiave`, min: 0, max: 12, step: 1, value: 5 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 200, max: 1000, step: 200, value: 600 },
    ],
    sweep: 'signatures',
    axis: { x: it`firme fatte con la stessa chiave`, y: it`probabilità di falsificare`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = lamport(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Dopo ${values.signatures} firme con impronte di ${values.bits} bit, un messaggio nuovo si firma con i valori rivelati con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
