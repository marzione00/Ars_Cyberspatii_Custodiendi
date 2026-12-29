// The experiments by name, as the lessons call them. Each one is loaded when a page shows it: see engine/bench.mjs.
import { Bench } from './engine/bench.mjs';

const EXPERIMENTS = {
  appartenenza: () => import('./web/membership.mjs').then(module => module.experiment()),
  avvelenamento: () => import('./network/poisoning.mjs').then(module => module.experiment()),
  cache: () => import('./channels/cache.mjs').then(module => module.experiment()),
  canale: () => import('./channels/covert.mjs').then(module => module.experiment()),
  chiave: () => import('./crypto/key.mjs').then(module => module.experiment()),
  compleanno: () => import('./crypto/birthday.mjs').then(module => module.experiment()),
  compressione: () => import('./web/compression.mjs').then(module => module.experiment()),
  confronto: () => import('./channels/comparison.mjs').then(module => module.experiment()),
  etichetta: () => import('./crypto/tag.mjs').then(module => module.experiment()),
  finestra: () => import('./network/replay.mjs').then(module => module.experiment()),
  frequenza: () => import('./detection/base.mjs').then(module => module.experiment()),
  inondazione: () => import('./network/flood.mjs').then(module => module.experiment()),
  lamport: () => import('./crypto/lamport.mjs').then(module => module.experiment()),
  logaritmo: () => import('./crypto/logarithm.mjs').then(module => module.experiment()),
  lunghezza: () => import('./crypto/length.mjs').then(module => module.experiment()),
  profilo: () => import('./detection/profile.mjs').then(module => module.experiment()),
  prospettive: () => import('./network/validation.mjs').then(module => module.experiment()),
  scambio: () => import('./crypto/switching.mjs').then(module => module.experiment()),
  soglia: () => import('./detection/threshold.mjs').then(module => module.experiment()),
  speculazione: () => import('./channels/speculation.mjs').then(module => module.experiment()),
  spiegazione: () => import('./detection/explanation.mjs').then(module => module.experiment()),
  storia: () => import('./web/history.mjs').then(module => module.experiment()),
  tracciamento: () => import('./web/tracking.mjs').then(module => module.experiment()),
  validazione: () => import('./detection/validation.mjs').then(module => module.experiment()),
  verifica: () => import('./channels/welch.mjs').then(module => module.experiment()),
};
export const NAMES = Object.keys(EXPERIMENTS);

/** The node of an experiment, with the caption written by the lesson. */
export async function experimentNode(name, caption) {
  return new Bench(await EXPERIMENTS[name](), caption).node;
}
