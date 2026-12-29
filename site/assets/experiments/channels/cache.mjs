// The first-round cache attack on a table-based cipher, observed with Flush+Reload: lesson 3 of module 3.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { cacheAttack, cacheSuccess } from '../../crypto/side.mjs';

/** What the theory predicts: the exact probability, by inclusion and exclusion. */
export const predicted = cacheSuccess;
/** The bound of Proposition 1: the wrong candidates whose line is read in every encryption, at most (L − 1) q^N. */
export function bound({ lines, others, encryptions }) {
  const size = Number(lines);
  const q = 1 - (1 - 1 / size) ** others;
  return Math.max(0, 1 - (size - 1) * q ** encryptions);
}

export function experiment() {
  return {
    params: [
      {
        id: 'lines',
        label: it`La tabella occupa`,
        choices: [
          ['16', it`16 righe`],
          ['32', it`32 righe`],
        ],
        value: '16',
      },
      { id: 'others', label: it`Altri accessi alla tabella`, min: 0, max: 70, step: 5, value: 35 },
      { id: 'encryptions', label: it`Cifrature osservate`, min: 0, max: 150, step: 5, value: 40 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 200, max: 1000, step: 200, value: 400 },
    ],
    sweep: 'encryptions',
    axis: { x: it`cifrature osservate`, y: it`probabilità di riuscita`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = cacheAttack(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con ${values.lines} righe, ${values.others} altri accessi e ${values.encryptions} cifrature, i bit alti del byte della chiave vengono trovati con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
