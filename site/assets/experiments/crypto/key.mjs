// The adversary who tries keys, in the indistinguishability game: lesson Crittografia 1.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { indistinguishability } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';

/** The advantage 2·won/games − 1, with its standard error. */
export function advantage(won, games) {
  const p = won / games;
  return { value: 2 * p - 1, error: 2 * Math.sqrt((p * (1 - p)) / games) };
}
/** What the theory predicts: 2^tries / 2^bits keys out of all, or 1 against a deterministic scheme. */
export const predicted = ({ bits, tries, mode }) => (mode === 'fixed' ? 1 : Math.min(1, 2 ** (tries - bits)));

export function experiment() {
  return {
    params: [
      { id: 'bits', label: it`Bit della chiave`, min: 4, max: 12, step: 1, value: 10 },
      {
        id: 'tries',
        label: it`Chiavi provate`,
        min: 0,
        max: ({ bits }) => bits,
        step: 1,
        value: 7,
        show: v => power(2, v),
      },
      { id: 'games', label: it`Partite per ogni punto`, min: 200, max: 1000, step: 200, value: 600 },
      {
        id: 'mode',
        label: it`Cifratura`,
        choices: [
          ['random', it`con un valore casuale`],
          ['fixed', it`deterministica`],
        ],
        value: 'random',
      },
    ],
    sweep: 'tries',
    axis: { x: it`esponente delle chiavi provate`, y: it`vantaggio`, low: -0.2, high: 1 },
    measure: (values, round) =>
      advantage(indistinguishability(values, generator(seedOf([values, round]))), values.games),
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con ${values.games} partite il vantaggio misurato è ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
