// The access matrix of Harrison, Ruzzo and Ullman. Rows are subjects, columns are objects, every subject is an object too;
// a cell holds rights. A command tests that some rights are present, never that they are absent, and then changes the
// matrix with a few primitive operations. A right leaks when a command enters it into a cell that did not hold it.
//
//   state     { subjects, objects, cells }: the names, and by «subject object» the set of the rights
//   command   { name, params, when: [[right, subject, object]…], then: [[operation, …]…] }, where the names are params
//
// The operations: enter and delete, with right, subject, object; createSubject, createObject, destroySubject and
// destroyObject, with a name.

const at = (subject, object) => subject + ' ' + object;

export function matrix(subjects, objects, rights = []) {
  const state = {
    subjects: [...subjects],
    objects: [...new Set([...subjects, ...objects])],
    cells: new Map(),
  };
  for (const [right, subject, object] of rights) hold(state, subject, object).add(right);
  return state;
}
function hold({ cells }, subject, object) {
  const key = at(subject, object);
  if (!cells.has(key)) cells.set(key, new Set());
  return cells.get(key);
}
export const rightsOf = ({ cells }, subject, object) => [...(cells.get(at(subject, object)) ?? [])];

const PRIMITIVES = {
  enter(state, right, subject, object) {
    const cell = hold(state, subject, object);
    const leaks = !cell.has(right);
    cell.add(right);
    return leaks ? { right, subject, object } : null;
  },
  delete(state, right, subject, object) {
    hold(state, subject, object).delete(right);
  },
  createSubject(state, name) {
    state.subjects.push(name);
    state.objects.push(name);
  },
  createObject(state, name) {
    state.objects.push(name);
  },
  destroySubject(state, name) {
    state.subjects = state.subjects.filter(one => one !== name);
    PRIMITIVES.destroyObject(state, name);
  },
  destroyObject(state, name) {
    state.objects = state.objects.filter(one => one !== name);
    for (const key of state.cells.keys()) if (key.split(' ').includes(name)) state.cells.delete(key);
  },
};

/** Whether the command can be run with these names, given in the order of its parameters. */
export function allowed(state, { params, when, then }, names) {
  const name = Object.fromEntries(params.map((param, i) => [param, names[i]]));
  if (!when.every(([right, s, o]) => state.cells.get(at(name[s], name[o]))?.has(right))) return false;
  const made = new Set();
  return then.every(([operation, ...rest]) => {
    if (operation === 'enter' || operation === 'delete') {
      const [, s, o] = rest;
      return (
        (state.subjects.includes(name[s]) || made.has(name[s])) &&
        (state.objects.includes(name[o]) || made.has(name[o]))
      );
    }
    if (!operation.startsWith('create')) return state.objects.includes(name[rest[0]]);
    if (state.objects.includes(name[rest[0]])) return false;
    return Boolean(made.add(name[rest[0]]));
  });
}
/** The state after a command, and the rights that it leaks; null when it cannot be run. */
export function run(state, command, names) {
  if (!allowed(state, command, names)) return null;
  const name = Object.fromEntries(command.params.map((param, i) => [param, names[i]]));
  const after = {
    subjects: [...state.subjects],
    objects: [...state.objects],
    cells: new Map([...state.cells].map(([key, rights]) => [key, new Set(rights)])),
  };
  const leaks = command.then
    .map(([operation, ...rest]) => {
      const names = rest.map((one, i) => (rest.length === 3 && i === 0 ? one : name[one]));
      return PRIMITIVES[operation](after, ...names);
    })
    .filter(Boolean);
  return { state: after, leaks };
}
