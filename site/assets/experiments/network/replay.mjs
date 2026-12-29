// The anti-replay window of an IPsec receiver, which also rejects honest packets delayed too long: lesson 2 of module 4.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { rejection, replay } from '../../crypto/network.mjs';

/** What the theory predicts. */
export const predicted = rejection;

export function experiment() {
  return {
    params: [
      {
        id: 'window',
        label: it`Finestra`,
        choices: [
          ['32', it`32 pacchetti`],
          ['64', it`64 pacchetti`],
        ],
        value: '32',
      },
      { id: 'delay', label: it`Ritardo medio, in intervalli`, min: 0, max: 48, step: 2, value: 16 },
      {
        id: 'packets',
        label: it`Pacchetti per ogni punto`,
        min: 20000,
        max: 100000,
        step: 20000,
        value: 40000,
      },
    ],
    sweep: 'delay',
    axis: { x: it`ritardo medio`, y: it`pacchetti onesti rifiutati`, low: 0, high: 0.6 },
    measure: (values, round) => {
      const { rejected, counted } = replay(values, generator(seedOf([values, round])));
      const p = rejected / counted;
      return { value: p, error: Math.sqrt((p * (1 - p)) / counted) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      it`Con una finestra di ${values.window} pacchetti e un ritardo medio di ${values.delay} intervalli, il destinatario rifiuta una frazione ${decimal(measured.value, 4)} dei pacchetti onesti, con un errore standard di ${decimal(measured.error, 4)}; la teoria prevede ${decimal(theory, 4)}.`,
  };
}
