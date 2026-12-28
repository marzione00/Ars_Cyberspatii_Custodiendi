// The model of Bell and LaPadula. A level is { rank, set }: a number, and the categories in alphabetical order; one level
// dominates another when its rank is not lower and its set contains the other set.
//
//   state   { access, matrix, clearance, current, level }
//     access      the accesses in progress, [subject, object, right]; r reads, a appends without reading, w does both
//     matrix      the rights granted by the owners, in the same form
//     clearance   the highest level of each subject, by name; current: the level at which it works; level: of each object
//
// The hierarchy of the objects, which the model also describes, has no part in what the lesson proves.

export const dominates = (high, low) =>
  high.rank >= low.rank && [...low.set].every(c => high.set.includes(c));
/** The lowest level that dominates both. */
export const join = (one, other) => ({
  rank: Math.max(one.rank, other.rank),
  set: [...new Set([...one.set, ...other.set])].sort().join(''),
});
/** The highest level that both dominate. */
export const meet = (one, other) => ({
  rank: Math.min(one.rank, other.rank),
  set: [...one.set].filter(category => other.set.includes(category)).join(''),
});
const BOTTOM = { rank: 0, set: '' };
const reads = right => right !== 'a';
const writes = right => right !== 'r';
const same = one => other => one.every((name, i) => name === other[i]);

/** The properties that an access violates in a state: simple, star, discretionary. */
export function faults({ matrix, clearance, current, level }, access) {
  const [s, o, right] = access;
  return [
    reads(right) && !dominates(clearance[s], level[o]) && 'simple',
    ((reads(right) && !dominates(current[s], level[o])) ||
      (writes(right) && !dominates(level[o], current[s]))) &&
      'star',
    !matrix.some(same(access)) && 'discretionary',
  ].filter(Boolean);
}
export const secure = state => state.access.every(access => !faults(state, access).length);

/** The rule of Bell and LaPadula for a new access: the state changes only when nothing is violated. */
export const request = (state, access) =>
  faults(state, access).length ? state : { ...state, access: [...state.access, access] };
/** The only rule of McLean's System Z: every level goes down to the lowest, and the access is granted. */
export function systemZ(state, access) {
  const lowered = levels => Object.fromEntries(Object.keys(levels).map(name => [name, BOTTOM]));
  return {
    access: [...state.access, access],
    matrix: [...state.matrix, access],
    clearance: lowered(state.clearance),
    current: lowered(state.current),
    level: lowered(state.level),
  };
}
/** What has reached whom after a run, a list of states: by subject or object, the objects whose content can be there. */
export function reached(run) {
  const held = new Map();
  const at = name => held.get(name) ?? held.set(name, new Set()).get(name);
  for (const { access, level } of run) {
    for (const o of Object.keys(level)) at(o).add(o);
    // Within a state the accesses are all in progress: what one brings, another can take further.
    for (let changed = true; changed;) {
      changed = false;
      const pass = (from, to) => {
        const before = at(to).size;
        for (const o of at(from)) at(to).add(o);
        changed ||= at(to).size > before;
      };
      for (const [s, o, right] of access) {
        if (reads(right)) pass(o, s);
        if (writes(right)) pass(s, o);
      }
    }
  }
  return held;
}
