// The search among the states that the commands can reach. Nobody is created, so the states are finite, and when all of them
// have been seen the answer is final. The states are taken in order of distance: what is found is reached with the fewest
// commands.
//
//   search(program) → { claims: [{ claim, verdict, events }…], states, complete }
//
//   verdict   of a «never»: attack, or none; of a «possible»: reached, or missing; unknown, when the search stops before
//   events    the cases that lead to the state found
const MOST = 20000;
const WORK = 8e6; // commands tried on a state: with many commands fewer states are examined

export const holds = (state, { need, forbid }) => (state & need) === need && !(state & forbid);
export const after = (state, { add, remove }) => (state & ~remove) | add;

export function search(program, limit = MOST) {
  const { start, cases } = program;
  const most = Math.min(limit, Math.ceil(WORK / (cases.length + 1)));
  const from = new Map([[start, null]]);
  const found = new Map();
  const list = [start];
  const look = state => {
    for (const claim of program.claims)
      if (!found.has(claim) && claim.cases.some(one => holds(state, one))) found.set(claim, state);
  };
  look(start);
  let complete = true;
  for (let i = 0; i < list.length; i++) {
    if (list.length > most) {
      complete = false;
      break;
    }
    for (const one of cases) {
      if (!holds(list[i], one)) continue;
      const next = after(list[i], one);
      if (from.has(next)) continue;
      from.set(next, { state: list[i], one });
      list.push(next);
      look(next);
    }
  }
  const way = state => {
    const events = [];
    for (let step = from.get(state); step; step = from.get(step.state)) events.unshift(step.one);
    return events;
  };
  const verdict = ({ kind }, seen) => {
    if (seen) return kind === 'never' ? 'attack' : 'reached';
    if (!complete) return 'unknown';
    return kind === 'never' ? 'none' : 'missing';
  };
  return {
    claims: program.claims.map(claim => {
      const seen = found.has(claim);
      return { claim, verdict: verdict(claim, seen), events: seen ? way(found.get(claim)) : null };
    }),
    states: Math.min(list.length, most),
    complete,
  };
}
