// The share of a user’s browsing that a coalition of trackers can join in one profile, with third-party cookies
// shared between sites or partitioned by site: lesson 3 of module 5.
import { it } from '../../common/i18n.mjs';
import { decimal } from '../../common/numbers.mjs';
import { generator, seedOf } from '../../crypto/random.mjs';
import { tracked, tracking } from '../../crypto/web.mjs';

/** What the theory predicts. */
export const predicted = tracked;

export function experiment() {
  return {
    params: [
      {
        id: 'cookies',
        label: it`I cookie di terze parti`,
        choices: [
          ['shared', it`sono comuni`],
          ['partitioned', it`sono divisi per sito`],
        ],
        value: 'shared',
      },
      {
        id: 'presence',
        label: it`Presenza per sito`,
        min: 0.02,
        max: 0.5,
        step: 0.02,
        value: 0.1,
        show: v => decimal(v, 2),
      },
      { id: 'visits', label: it`Siti visitati`, min: 10, max: 100, step: 10, value: 50 },
      { id: 'trackers', label: it`Tracciatori alleati`, min: 1, max: 30, step: 1, value: 5 },
      { id: 'trials', label: it`Prove per ogni punto`, min: 500, max: 2500, step: 500, value: 1000 },
    ],
    sweep: 'trackers',
    axis: { x: it`tracciatori alleati`, y: it`storia collegata`, low: 0, high: 1 },
    measure: (values, round) => {
      const { sum, squares } = tracking(values, generator(seedOf([values, round])));
      const mean = sum / values.trials;
      const variance = Math.max(0, squares / values.trials - mean * mean);
      return { value: mean, error: Math.sqrt(variance / values.trials) };
    },
    theory: predicted,
    sentence: (values, measured, theory) =>
      values.cookies === 'partitioned'
        ? it`Con i cookie divisi per sito, ${values.trackers} tracciatori alleati, ciascuno presente su un sito con probabilità ${decimal(values.presence, 2)}, raccolgono nel profilo più grande in media una frazione ${decimal(measured.value, 3)} delle ${values.visits} visite, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`
        : it`Con i cookie comuni e gli identificativi sincronizzati, ${values.trackers} tracciatori alleati, ciascuno presente su un sito con probabilità ${decimal(values.presence, 2)}, raccolgono nel profilo più grande in media una frazione ${decimal(measured.value, 3)} delle ${values.visits} visite, con un errore standard di ${decimal(measured.error, 3)}; la teoria prevede ${decimal(theory, 3)}.`,
  };
}
