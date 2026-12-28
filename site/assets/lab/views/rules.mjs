// The rules of the compiler, one assignment at a time: what the variable receives, on what the assignment depends.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { assignments } from '../../flows/certify.mjs';
import { LEVEL } from './memory.mjs';

export function rules(run, at, program) {
  const all = assignments(program);
  if (!all.length) return el('p', { class: 'empty' }, it`Il programma non contiene assegnamenti.`);
  const now = run.steps[at - 1]?.line;
  const names = list =>
    list.length ? list.map(name => `${name} (${LEVEL[program.levels[name]]})`).join(', ') : it`nulla`;
  return el(
    'div',
    {},
    el(
      'div',
      { class: 'wide', tabindex: '0' },
      el(
        'table',
        { class: 'data checks' },
        el('caption', {}, it`Le regole del compilatore`),
        el(
          'thead',
          {},
          el(
            'tr',
            {},
            [it`Assegnamento`, it`Riceve da`, it`Dipende da`, it`Esito`].map(title =>
              el('th', { scope: 'col' }, title),
            ),
          ),
        ),
        el(
          'tbody',
          {},
          all.map(({ line, text, name, from, under, allowed }) =>
            el(
              'tr',
              { class: line === now && 'now' },
              el('th', { scope: 'row' }, text, el('small', {}, LEVEL[program.levels[name]])),
              el('td', {}, names(from)),
              el('td', {}, names(under)),
              el(
                'td',
                { class: allowed ? 'verdict' : 'verdict refused' },
                allowed ? it`accettato` : it`respinto`,
              ),
            ),
          ),
        ),
      ),
    ),
    el(
      'p',
      { class: 'aside' },
      it`Una variabile pubblica non può ricevere un valore segreto, né dipendere da una condizione segreta. L’esame riguarda il testo: non cambia da un passo all’altro.`,
    ),
  );
}
