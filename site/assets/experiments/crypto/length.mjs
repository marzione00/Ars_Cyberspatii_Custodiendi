// What the length of a ciphertext reveals, with two kinds of padding: lesson Crittografia 7.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { lengths } from '../../crypto/games.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';

/** What the theory predicts: one guess per observed length, so the number of observable lengths over the cases. */
export const predicted = ({ messages, bytes, mode }) =>
  mode === 'block' ? Math.ceil(messages / bytes) / messages : (messages + bytes - 1) / (messages * bytes);

export function experiment() {
  return {
    params: [
      {
        id: 'mode',
        label: it`Il riempimento`,
        choices: [
          ['block', it`a multipli`],
          ['random', it`casuale`],
        ],
        value: 'block',
      },
      { id: 'messages', label: it`Messaggi possibili`, min: 8, max: 64, step: 8, value: 32 },
      { id: 'bytes', label: it`Byte del blocco`, min: 1, max: 32, step: 1, value: 8 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 200, max: 1000, step: 200, value: 600 },
    ],
    sweep: 'bytes',
    axis: { x: it`byte del blocco`, y: it`probabilità di indovinare`, low: 0, high: 1 },
    measure: (values, round) => {
      const p = lengths(values, generator(seedOf([values, round]))) / values.trials;
      return { value: p, error: Math.sqrt((p * (1 - p)) / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.mode === 'block'
        ? it`Con ${values.messages} messaggi e il riempimento fino a un multiplo di ${values.bytes} byte, l’avversario riconosce il messaggio con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`
        : it`Con ${values.messages} messaggi e un riempimento casuale da 0 a ${values.bytes - 1} byte, l’avversario riconosce il messaggio con frequenza ${decimal(measured.value, 3)}, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
