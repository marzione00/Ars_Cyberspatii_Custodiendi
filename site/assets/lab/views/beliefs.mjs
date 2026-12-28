// What each participant believes, next to what is happening: the distance between the two columns is the attack.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { deceived } from '../../protocol/run.mjs';
import { ADVERSARY, idOf } from '../../protocol/terms.mjs';

export function beliefs({ moments, sessions }, at, program) {
  const now = moments[at];
  const rows = now.actors.map(actor => {
    const { role, session, values, at: done, total } = actor;
    const others = program.agents.filter(name => name !== role && values[name]);
    const met = done ? others.map(name => idOf(values[name])) : [];
    const borrowed = deceived(now, actor, program);
    const truth = !met.length
      ? '–'
      : borrowed
        ? it`E, che si presenta come ${borrowed}`
        : met.map(name => (name === ADVERSARY ? it`E, come crede` : name)).join(', ');
    return el(
      'tr',
      { class: borrowed ? 'deceived' : null },
      el('th', { scope: 'row' }, sessions > 1 ? it`${role}, sessione ${session}` : role),
      el('td', {}, met.join(', ') || '–'),
      el('td', {}, truth),
      el('td', {}, done === total ? it`ha concluso` : it`${done} messaggi su ${total}`),
    );
  });
  return el(
    'div',
    { class: 'wide', tabindex: '0', role: 'region', 'aria-label': it`Convinzioni dei partecipanti` },
    el(
      'table',
      { class: 'data beliefs' },
      el('caption', {}, it`Con chi ciascuno crede di parlare, e con chi parla.`),
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          [it`Partecipante`, it`Crede di parlare con`, it`Parla con`, it`Stato`].map(text =>
            el('th', { scope: 'col' }, text),
          ),
        ),
      ),
      el('tbody', {}, rows),
    ),
  );
}
