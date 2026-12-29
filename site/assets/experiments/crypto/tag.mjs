// Forging a one-time authentication code: lesson Crittografia 3.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { forgery, primeBelow } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';

/** What the theory predicts: q distinct guesses out of p tags, or certainty when the key has served twice. */
export const predicted = ({ bits, tries, mode }) =>
  mode === 'twice' ? 1 : Math.min(1, 2 ** tries / primeBelow(bits));

export function experiment() {
  return {
    params: [
      {
        id: 'mode',
        label: it`La chiave è servita`,
        choices: [
          ['once', it`per un solo messaggio`],
          ['twice', it`per due messaggi`],
        ],
        value: 'once',
      },
      { id: 'bits', label: it`Bit dell’etichetta`, min: 4, max: 16, step: 1, value: 10 },
      {
        id: 'tries',
        label: it`Tentativi di falsificazione`,
        min: 0,
        max: ({ bits }) => bits,
        step: 1,
        value: 6,
        show: v => power(2, v),
      },
      { id: 'trials', label: it`Prove per ogni punto`, min: 200, max: 1000, step: 200, value: 600 },
    ],
    sweep: 'tries',
    axis: { x: it`esponente dei tentativi`, y: it`probabilità di falsificare`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = forgery(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con il modulo ${primeBelow(values.bits)} e ${power(2, values.tries)} tentativi, la falsificazione riesce con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
