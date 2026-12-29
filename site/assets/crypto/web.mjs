// The games of the web lessons, module 5: calculations only, with numbers from a seeded generator.
import { normal, phi } from './side.mjs';

/**
 * History sniffing through the cache, lesson 1 of module 5, after Felten and Schneider. The user has visited the target
 * site with probability one half; the attacking page loads `resources` resources of that site and times them. A
 * resource in the cache is faster by `gap` standard deviations, but with a partitioned cache the attacking page never
 * shares the entry. The attacker answers “visited” when the mean time is below the midpoint. Returns the right answers.
 */
export function sniffing({ partition, gap, resources, trials }, next) {
  let right = 0;
  for (let trial = 0; trial < trials; trial++) {
    const visited = next() < 0.5;
    const hit = visited && partition !== 'partitioned';
    let sum = 0;
    for (let i = 0; i < resources; i++) sum += (hit ? 0 : gap) + normal(next);
    if (sum / resources < gap / 2 === visited) right++;
  }
  return right;
}

/** The accuracy of Proposition 1: Φ(δ√k / 2), or one half when the cache is partitioned. */
export const sniffed = ({ partition, gap, resources }) =>
  partition === 'partitioned' ? 0.5 : phi((gap * Math.sqrt(resources)) / 2);
