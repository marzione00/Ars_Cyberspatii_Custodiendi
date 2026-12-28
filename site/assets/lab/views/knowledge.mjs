// What everybody knows at a moment: one card for each participant and one for the adversary, with what is new marked.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { learned, notable } from '../../protocol/run.mjs';

export function knowledge({ moments, sessions, kind }, at) {
  const [now, before] = [moments[at], moments[Math.max(0, at - 1)]];
  const card = (name, foe, is, was, reached) => {
    const { values, closed } = notable(is);
    const fresh = learned(was, is);
    const chips = (all, added, className) =>
      all.map(text => el('li', { class: added.includes(text) ? `${className} new` : className }, text));
    return el(
      'li',
      { class: foe ? 'knower foe' : 'knower' },
      el('strong', {}, name),
      el('span', { class: 'reached' }, reached),
      el(
        'ul',
        { class: 'terms-known', 'aria-label': it`Conoscenza di ${name}` },
        chips(values, fresh.values, 'value'),
        chips(closed, fresh.closed, 'closed'),
        !values.length && !closed.length && el('li', { class: 'none' }, it`nessun valore`),
      ),
    );
  };
  const cards = now.actors.map(({ role, session, knows, at: done, total }, i) =>
    card(
      sessions > 1 ? it`${role}, sessione ${session}` : role,
      false,
      knows,
      before.actors[i].knows,
      done === total ? it`ha concluso` : it`${done} messaggi su ${total}`,
    ),
  );
  cards.push(
    card(
      it`E, l’avversario`,
      true,
      now.adversary,
      before.adversary,
      kind === 'attack' ? it`controlla la rete` : it`ascolta la rete`,
    ),
  );
  return el(
    'div',
    {},
    el('ul', { class: 'knowers' }, cards),
    el(
      'p',
      { class: 'aside' },
      it`Con il bordo intero i valori conosciuti, con quello tratteggiato i messaggi conservati e ancora chiusi. In evidenza ciò che è cambiato con l’ultimo messaggio. Nomi e chiavi pubbliche sono noti a tutti.`,
    ),
  );
}
