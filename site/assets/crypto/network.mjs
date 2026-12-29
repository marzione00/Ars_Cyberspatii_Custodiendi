// The games of the network lessons, module 4: calculations only, with numbers from a seeded generator.

/** The space of values an off-path forger must guess: the 16-bit query identifier, and with port randomization 15 more bits. */
export const guesses = protection => 2 ** (protection === 'port' ? 31 : 16);

/**
 * The race of Kaminsky’s attack, lesson 1 of module 4. In each race the resolver asks a new name and waits for the
 * answer; the forger sends `forged` answers with distinct guesses, and wins the race if one of them is right. The races
 * are independent, so the first race won follows a geometric law: it is drawn directly, which is the same game played
 * faster. Returns the trials in which the cache is poisoned within 2^races races.
 */
export function poisoning({ protection, forged, races, trials }, next) {
  const p = Math.min(1, forged / guesses(protection));
  const allowed = 2 ** races;
  let poisoned = 0;
  for (let trial = 0; trial < trials; trial++) {
    const first = p >= 1 ? 1 : Math.ceil(Math.log(1 - next()) / Math.log(1 - p));
    if (first <= allowed) poisoned++;
  }
  return poisoned;
}

/** The probability of Proposition 1: at least one race won among R. */
export const poisoned = ({ protection, forged, races }) =>
  1 - (1 - Math.min(1, forged / guesses(protection))) ** (2 ** races);
