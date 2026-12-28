// The three policies of Biba. Here a high level means that a thing can be trusted: what is low must not reach what is high.
//
//   state   { access, current, level }: the accesses in progress, as in levels.mjs, the levels of the subjects by name,
//           and those of the objects, which never change
//
// A policy says at which level a subject works after an access, or nothing when it refuses it.
import { dominates, meet } from './levels.mjs';

const reads = right => right !== 'a';
const writes = right => right !== 'r';
const below = (subject, object, right) => !writes(right) || dominates(subject, object);

export const POLICIES = {
  // Read only what is not lower, write only what is not higher: the star property with the order reversed.
  strict: (subject, object, right) =>
    (!reads(right) || dominates(object, subject)) && below(subject, object, right) ? subject : null,
  // Read everything, and go down to the level of what has been read.
  water(subject, object, right) {
    const after = reads(right) ? meet(subject, object) : subject;
    return below(after, object, right) ? after : null;
  },
  // Read everything, and stay where one was.
  ring: (subject, object, right) => (below(subject, object, right) ? subject : null),
};
/** The state after a request: the same one when the policy refuses it. */
export function ask(policy, state, access) {
  const [s, o, right] = access;
  const after = policy(state.current[s], state.level[o], right);
  if (!after) return state;
  const current = { ...state.current, [s]: after };
  // Whoever has gone down leaves the writings that are no longer allowed.
  const kept = state.access.filter(
    ([subject, object, mode]) => subject !== s || below(after, state.level[object], mode),
  );
  return { ...state, current, access: [...kept, access] };
}
