// The discrete logarithm by exhaustive search and by baby steps and giant steps: lesson Crittografia 5.
import { it } from '../../common/i18n.mjs';
import { decimal, whole } from '../../common/numbers.mjs';
import { logarithms } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';

/** What the theory predicts, as an exponent of 2: about n/2 operations, or m + m/2 with m = √n, for a group of order 2^bits. */
export const predicted = ({ bits, method }) => (method === 'search' ? bits - 1 : bits / 2 + Math.log2(1.5));

export function experiment() {
  return {
    params: [
      {
        id: 'method',
        label: it`Metodo`,
        choices: [
          ['search', it`ricerca esaustiva`],
          ['giant', it`passi piccoli e passi grandi`],
        ],
        value: 'giant',
      },
      {
        id: 'bits',
        label: it`Bit del modulo`,
        min: 8,
        max: ({ method }) => (method === 'search' ? 20 : 26),
        step: 1,
        value: 16,
      },
      { id: 'trials', label: it`Logaritmi per ogni punto`, min: 50, max: 250, step: 50, value: 100 },
    ],
    sweep: 'bits',
    axis: { x: it`bit del modulo`, y: it`esponente delle operazioni`, low: 0, high: 26 },
    measure: (values, round) => {
      const counts = logarithms(values, generator(seedOf([values, round])));
      const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
      const spread = Math.sqrt(counts.reduce((a, b) => a + (b - mean) ** 2, 0) / (counts.length - 1));
      return { value: Math.log2(mean), error: spread / mean / Math.LN2 / Math.sqrt(counts.length) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con un modulo di ${values.bits} bit servono in media ${whole(Math.round(2 ** measured.value))} operazioni del gruppo, cioè 2 elevato a ${decimal(measured.value, 2)}, con un errore standard di ${decimal(measured.error, 2)} nell’esponente; la teoria prevede circa ${whole(Math.round(2 ** theory))}.`,
  };
}
