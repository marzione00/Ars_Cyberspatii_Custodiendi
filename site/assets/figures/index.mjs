// The figures by name, as the lessons call them. Each one is loaded when a page shows it, and returns
// { scene, steps, show }: see engine/player.mjs.
import { Player } from './engine/player.mjs';

const FIGURES = {
  // Models
  turing: () => import('./models/turing.mjs').then(module => module.figure()),
  reticolo: () => import('./models/lattice.mjs').then(module => module.figure()),
  sistema_z: () => import('./models/systemz.mjs').then(module => module.figure()),
  politiche: () => import('./models/policies.mjs').then(module => module.figure()),
  confronto: () => import('./models/twins.mjs').then(module => module.figure()),
  // Protocols
  intermediario: () => import('./protocols/middle.mjs').then(module => module.figure()),
  biglietto: () => import('./protocols/ticket.mjs').then(module => module.figure()),
  ripetitore: () => import('./protocols/relay.mjs').then(module => module.figure()),
  sostituzione: () => import('./protocols/substitute.mjs').then(module => module.figure()),
  esponenti: () => import('./protocols/exponents.mjs').then(module => module.figure()),
  stretta: () => import('./protocols/handshake.mjs').then(module => module.figure()),
};
export const NAMES = Object.keys(FIGURES);

/** The node of a figure, with the caption written by the lesson; it opens at the given moment, counted from 0. */
export async function figureNode(name, caption, moment) {
  return new Player(await FIGURES[name](), caption, moment).node;
}
