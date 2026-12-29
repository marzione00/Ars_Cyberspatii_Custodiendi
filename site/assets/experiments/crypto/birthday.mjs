// Collisions and preimages of SHA-256 cut to a few bits: lesson Crittografia 2.
import { it } from '../../common/i18n.mjs';
import { decimal, power } from '../../common/numbers.mjs';
import { firstHits } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';

/** The largest exponent of the digests computed: past the expected first hit, so that the curve reaches the top. */
export const reach = ({ bits, mode }) => (mode === 'preimage' ? bits + 2 : Math.ceil(bits / 2) + 3);

/** The probability of a hit within q = 2^x digests: the birthday bound with N = 2^bits, or 1 − (1 − 1/N)^q. */
export function predicted({ bits, mode, x }) {
  const [q, N] = [2 ** x, 2 ** bits];
  return mode === 'preimage' ? 1 - (1 - 1 / N) ** q : 1 - Math.exp((-q * (q - 1)) / (2 * N));
}

// The first hits of the trials, computed once for every point of the chart.
let kept = { key: null, counts: [] };
function counts(values, round) {
  const { bits, trials, mode } = values;
  const key = JSON.stringify([bits, trials, mode, round]);
  if (kept.key !== key) {
    const limit = 2 ** reach(values);
    kept = { key, counts: firstHits({ bits, trials, mode, limit }, generator(seedOf(key))) };
  }
  return kept.counts;
}

export function experiment() {
  return {
    params: [
      {
        id: 'mode',
        label: it`Che cosa si cerca`,
        choices: [
          ['collision', it`due impronte uguali`],
          ['preimage', it`un’impronta data`],
        ],
        value: 'collision',
      },
      {
        id: 'bits',
        label: it`Bit dell’impronta`,
        min: 8,
        max: ({ mode }) => (mode === 'preimage' ? 12 : 24),
        step: 1,
        value: 16,
      },
      {
        id: 'x',
        label: it`Impronte calcolate`,
        min: 0,
        max: reach,
        step: 1,
        value: 8,
        show: v => power(2, v),
      },
      { id: 'trials', label: it`Prove per ogni punto`, min: 100, max: 500, step: 100, value: 200 },
    ],
    sweep: 'x',
    axis: { x: it`esponente delle impronte calcolate`, y: it`probabilità`, low: 0, high: 1 },
    measure: (values, round) => {
      const found = counts(values, round).filter(count => count <= 2 ** values.x).length;
      const p = found / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`In ${values.trials} prove, calcolando ${power(2, values.x)} impronte di ${values.bits} bit, la ricerca riesce con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
