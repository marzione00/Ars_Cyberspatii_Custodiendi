// The SYN flood against the queue of half-open connections, with and without SYN cookies: lesson 4 of module 4.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { refusal, synFlood } from '../../crypto/network.mjs';

/** What the theory predicts: Erlang’s formula, or nothing refused with cookies. */
export const predicted = refusal;

export function experiment() {
  return {
    params: [
      {
        id: 'defence',
        label: it`Il server`,
        choices: [
          ['backlog', it`conserva lo stato`],
          ['cookie', it`usa i SYN cookie`],
        ],
        value: 'backlog',
      },
      {
        id: 'backlog',
        label: it`Posti nella coda`,
        choices: [
          ['128', '128'],
          ['512', '512'],
        ],
        value: '128',
      },
      {
        id: 'load',
        label: it`SYN falsi per posto e per attesa`,
        min: 0,
        max: 2,
        step: 0.1,
        value: 1,
        show: v => decimal(v, 1),
      },
      {
        id: 'clients',
        label: it`Clienti onesti per ogni punto`,
        min: 1000,
        max: 5000,
        step: 1000,
        value: 2000,
      },
    ],
    sweep: 'load',
    axis: { x: it`carico dell’attacco`, y: it`clienti onesti respinti`, low: 0, high: 1 },
    measure: (values, round) => {
      const { refused, counted } = synFlood(values, generator(seedOf([values, round])));
      const p = refused / counted;
      return { value: p, error: Math.sqrt((p * (1 - p)) / counted) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.defence === 'cookie'
        ? it`Con i SYN cookie il server non conserva nulla per le connessioni aperte a metà, e respinge una frazione ${decimal(measured.value, 4)} dei clienti onesti; la teoria prevede ${decimal(theory, 4)}.`
        : it`Con ${values.backlog} posti e un carico di ${decimal(values.load, 1)} SYN falsi per posto e per attesa, il server respinge una frazione ${decimal(measured.value, 4)} dei clienti onesti, con un errore standard di ${decimal(measured.error, 4)}; la teoria prevede ${decimal(theory, 4)}.`,
  };
}
