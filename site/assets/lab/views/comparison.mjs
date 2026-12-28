// The properties of a program, each with its outcome and, when two runs give it the lie, the way to follow them.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';

const VERDICTS = {
  certified: { none: it`accettato`, attack: it`respinto` },
  results: { none: it`uguali`, attack: it`diversi` },
  halting: { none: it`uguale`, attack: it`diverso` },
};
const MEANING = {
  certified: {
    none: () => it`Ogni assegnamento rispetta le regole del compilatore.`,
    attack: ({ length }) =>
      length === 1
        ? it`Un assegnamento non rispetta le regole: la scheda Regole dice quale.`
        : it`${length} assegnamenti non rispettano le regole: la scheda Regole dice quali.`,
  },
  results: {
    none: () =>
      it`Con gli stessi valori pubblici iniziali, tutte le esecuzioni che si fermano danno gli stessi risultati pubblici.`,
    attack: ({ length }) =>
      it`Con gli stessi valori pubblici iniziali si ottengono fino a ${length} risultati pubblici diversi, secondo il segreto.`,
  },
  halting: {
    none: () => it`Con gli stessi valori pubblici iniziali, il programma si ferma sempre oppure mai.`,
    attack: () => it`Con gli stessi valori pubblici iniziali, il segreto decide se il programma si ferma.`,
  },
};

/** open(found): follows the two runs that the search has found. */
export function comparison({ claims, states, complete }, open) {
  if (!claims.length)
    return el(
      'p',
      { class: 'empty' },
      it`Una proprietà si dichiara con certified, same results, same halting: la guida ne descrive il significato.`,
    );
  return el(
    'div',
    { class: 'properties' },
    el(
      'ul',
      {},
      claims.map(found => {
        const { claim, verdict, events } = found;
        const known = verdict !== 'unknown';
        return el(
          'li',
          { class: known ? verdict : 'unknown' },
          el('code', {}, claim.text),
          el('strong', { class: 'verdict' }, known ? VERDICTS[claim.kind][verdict] : it`ricerca interrotta`),
          el(
            'p',
            {},
            known
              ? MEANING[claim.kind][verdict](found)
              : it`Le esecuzioni esaminate non bastano per rispondere.`,
          ),
          events &&
            el(
              'p',
              { class: 'tools' },
              button(it`Segui le due esecuzioni`, () => open(found)),
            ),
        );
      }),
    ),
    el(
      'p',
      { class: 'aside' },
      complete
        ? it`Esecuzioni confrontate: ${whole(states)}, una per ogni scelta dei valori iniziali.`
        : it`Esecuzioni confrontate: ${whole(states)}. Il programma richiede troppi passi per esaminarle tutte.`,
    ),
  );
}
