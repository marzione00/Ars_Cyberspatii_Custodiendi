// A byte read under speculation and recovered from the cache, with or without a fence: lesson 4 of module 3.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { speculativeRead, speculativeSuccess } from '../../crypto/side.mjs';

/** What the theory predicts: the exact probability, joined by straight lines between whole numbers of attempts. */
export function predicted(values) {
  const low = Math.floor(values.attempts);
  const share = values.attempts - low;
  const at = attempts => speculativeSuccess({ ...values, attempts });
  return share ? (1 - share) * at(low) + share * at(low + 1) : at(low);
}
/** The bound of Proposition 1, from Hoeffding’s inequality: 1 − 255 e^(−R s²(1 − f)²/2). */
export function bound({ mitigation, speculation, noise, attempts }) {
  const s = mitigation === 'fence' ? 0 : speculation / 100;
  const gap = s * (1 - noise / 100);
  return Math.max(0, 1 - 255 * Math.exp((-attempts * gap * gap) / 2));
}

export function experiment() {
  return {
    params: [
      {
        id: 'mitigation',
        label: it`Dopo il controllo`,
        choices: [
          ['none', it`nessuna barriera`],
          ['fence', it`una barriera`],
        ],
        value: 'none',
      },
      { id: 'speculation', label: it`Speculazioni riuscite, %`, min: 10, max: 100, step: 10, value: 40 },
      { id: 'noise', label: it`Righe calde per rumore, %`, min: 0, max: 30, step: 5, value: 10 },
      { id: 'attempts', label: it`Tentativi`, min: 0, max: 60, step: 4, value: 12 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 100, max: 500, step: 100, value: 300 },
    ],
    sweep: 'attempts',
    axis: { x: it`tentativi`, y: it`probabilità di riuscita`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = speculativeRead(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.mitigation === 'fence'
        ? it`Con la barriera e ${values.attempts} tentativi, il byte segreto viene trovato con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}, cioè una scelta a caso.`
        : it`Con il ${values.speculation}% di speculazioni riuscite, il ${values.noise}% di righe calde per rumore e ${values.attempts} tentativi, il byte segreto viene trovato con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
