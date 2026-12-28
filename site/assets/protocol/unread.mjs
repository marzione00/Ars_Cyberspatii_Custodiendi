// The parts that a participant receives and cannot open. It accepts anything in their place, and what the adversary puts
// there matters for two reasons: the participant may close the part inside a message of its own, which may then be taken
// for another one; or it may receive the part again, and check that it is the same.
//
//   unreadOf(roles) → by the name of the part, { counts, readings }
//
//   counts     whether one of the two reasons holds. A part that is only sent on in the clear gives the adversary nothing,
//              since it could have sent the same thing itself
//   readings   the patterns that somebody has in the same place, in a closed message that may be the same; for a part that
//              does not count, what the next one to receive it expects
export function unreadOf(roles) {
  const events = Object.values(roles).flatMap(({ events: all }) => all);
  const [sent, received] = ['send', 'receive'].map(kind =>
    events.filter(event => event.kind === kind).map(({ pattern }) => pattern),
  );
  const closed = [...sent, ...received].flatMap(sealed);
  const again = received.flatMap(unread);
  const sealedAway = new Set(sent.flatMap(sealed).flatMap(unread));
  const table = new Map();
  for (const name of new Set(again)) {
    const counts = sealedAway.has(name) || again.indexOf(name) !== again.lastIndexOf(name);
    const pairs = [];
    for (const one of counts ? closed : sent)
      if (unread(one).includes(name))
        for (const other of counts ? closed : received) {
          const found = [];
          if (same(one, other, found)) pairs.push(...found);
        }
    // The same reading comes from many places, and a part says nothing of itself.
    const readings = pairs
      .filter(([who, [, what]]) => who === name && what !== name)
      .map(([, reading]) => reading);
    table.set(name, {
      counts,
      readings: [...new Map(readings.map(one => [JSON.stringify(one), one])).values()],
    });
  }
  return table;
}
const inner = term => term.slice(1).filter(Array.isArray);
/** What a key closes or a hash hides, one inside the other. */
const sealed = term => [
  ...(term[0] === 'crypt' || term[0] === 'hash' ? [term] : []),
  ...inner(term).flatMap(sealed),
];
const isUnread = ([kind, , type]) => kind === 'var' && type === 'opaque';
const unread = term => (isUnread(term) ? [term[1]] : inner(term).flatMap(unread));

/** Whether two patterns can be the same message; pairs: each unread part of the first, with what the second has there. */
function same(one, other, pairs) {
  // An unread part holds the place of one term, and never of a sequence.
  if (isUnread(one)) return other[0] !== 'tuple' && Boolean(pairs.push([one[1], other]));
  if (isUnread(other)) return one[0] !== 'tuple';
  // Two group elements may be the same, whatever their exponents.
  const kinds = [one, other].map(([kind, , type]) =>
    kind === 'pow' || type === 'group' ? 'exp' : kind === 'var' ? type : kind,
  );
  if (kinds[0] !== kinds[1]) return false;
  if (kinds[0] === 'exp') return true;
  if (one[0] === 'var' || other[0] === 'var' || one[0] === 'shared') return true;
  if (!Array.isArray(one[1])) return one[1] === other[1];
  return one.length === other.length && one.slice(1).every((part, i) => same(part, other[i + 1], pairs));
}
