// The memory at a moment, in one run or in two: a row for each variable. Before the first step the reader chooses the
// initial values.
import { $, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { SIZE } from '../../flows/compile.mjs';
import { follow, memoryAt, told } from '../../flows/run.mjs';

const RUNS = [it`prima esecuzione`, it`seconda esecuzione`];
export const LEVEL = { secret: it`segreto`, public: it`pubblico` };

export function memory(run, at, program, choose) {
  const { names, levels } = program;
  const { runs, steps } = run;
  const found = at === steps.length ? told(run) : [];
  const initial = runs.map(({ start }) => Object.fromEntries(names.map((name, i) => [name, start[i]])));
  /** Another initial value: the runs are done again, and wait at their beginning. */
  const field = (name, k) => {
    const id = `start-${k}-${name}`;
    const box = el(
      'select',
      { id, 'aria-label': it`Valore iniziale di ${name}, ${RUNS[k]}` },
      Array.from({ length: SIZE }, (_, value) =>
        el('option', { value, selected: value === initial[k][name] }, value),
      ),
    );
    box.onchange = () => {
      const starts = initial.map((values, i) =>
        i === k ? { ...values, [name]: Number(box.value) } : values,
      );
      choose(follow(program, starts), 0);
      $(id).focus();
    };
    return box;
  };
  const cell = (name, i, k) => {
    const [value, before] = [memoryAt(runs[k], at)[i], memoryAt(runs[k], Math.max(0, at - 1))[i]];
    const look = found.includes(name) ? 'broken' : value !== before ? 'new' : 'value';
    return el(
      'td',
      {},
      at ? el('ul', { class: 'terms-known' }, el('li', { class: look }, value)) : field(name, k),
    );
  };
  return el(
    'div',
    {},
    el(
      'div',
      { class: 'wide', tabindex: '0' },
      el(
        'table',
        { class: 'data rights' },
        el('caption', {}, at ? it`Le variabili` : it`I valori iniziali`),
        el(
          'thead',
          {},
          el(
            'tr',
            {},
            [it`Variabile`, it`Livello`, ...(runs.length > 1 ? RUNS : [it`Valore`])].map(title =>
              el('th', { scope: 'col' }, title),
            ),
          ),
        ),
        el(
          'tbody',
          {},
          names.map((name, i) =>
            el(
              'tr',
              {},
              el('th', { scope: 'row' }, name),
              el('td', {}, LEVEL[levels[name]]),
              runs.map((_, k) => cell(name, i, k)),
            ),
          ),
        ),
      ),
    ),
    el(
      'p',
      { class: 'aside' },
      at
        ? it`In evidenza il valore appena cambiato, in rosso i risultati pubblici che distinguono le due esecuzioni.`
        : it`I valori si possono cambiare, e l’esecuzione riparte da quelli scelti.`,
    ),
  );
}
