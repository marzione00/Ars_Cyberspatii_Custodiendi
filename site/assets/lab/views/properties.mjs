// The properties of a protocol, each with the outcome of the search and the way to follow the attack.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';

const VERDICTS = {
  attack: it`attacco`,
  none: it`nessun attacco`,
  unknown: it`ricerca interrotta`,
};
const MEANING = {
  secret: ({ value, between }) =>
    it`Chi crede di svolgere il protocollo fra ${between.join(', ')} usa un ${value} che l’avversario non conosce.`,
  agreement: ({ by, with: other, on, once }) =>
    once
      ? it`A ogni conclusione di ${by} corrisponde una sessione distinta di ${other} con gli stessi valori di ${on.join(', ')}.`
      : it`Quando ${by} conclude, ${other} ha partecipato rivolgendosi a ${by}, con gli stessi valori di ${on.join(', ')}.`,
};

/** open(found): follows an attack. */
export function propertyView({ claims, states, complete }, open) {
  if (!claims.length)
    return el(
      'p',
      { class: 'empty' },
      it`Una proprietà si dichiara con secret oppure con authenticates: la guida ne descrive la forma.`,
    );
  return el(
    'div',
    { class: 'properties' },
    el(
      'ul',
      {},
      claims.map(found =>
        el(
          'li',
          { class: found.verdict },
          el('code', {}, found.claim.text),
          el('strong', { class: 'verdict' }, VERDICTS[found.verdict]),
          el('p', {}, MEANING[found.claim.kind](found.claim)),
          found.verdict === 'attack' &&
            el(
              'p',
              { class: 'tools' },
              button(it`Segui l’attacco`, () => open(found)),
            ),
        ),
      ),
    ),
    el(
      'p',
      { class: 'aside' },
      complete
        ? it`Stati esaminati: ${whole(states)}, tutti quelli raggiungibili con le sessioni dichiarate. Un esito senza attacchi vale entro questi limiti.`
        : it`Stati esaminati: ${whole(states)}. La ricerca ha raggiunto il limite ammesso, e le proprietà senza risposta richiedono meno sessioni o meno messaggi.`,
    ),
  );
}
