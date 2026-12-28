// The properties of a system of permissions, each with the outcome of the search and the way to follow it.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { many } from '../../permissions/run.mjs';

const VERDICTS = {
  attack: it`violazione`,
  none: it`nessuna violazione`,
  reached: it`possibile`,
  missing: it`impossibile`,
  unknown: it`ricerca interrotta`,
};
const MEANING = {
  attack: length =>
    it`Si arriva a uno stato vietato con ${many(length)}, rispettando ogni volta le condizioni.`,
  none: () => it`Nessuna successione di comandi conduce a uno stato vietato.`,
  reached: length => it`Lo stato richiesto si raggiunge con ${many(length)}.`,
  missing: () => it`Nessuna successione di comandi conduce allo stato richiesto.`,
  unknown: () => it`Gli stati esaminati non bastano per rispondere.`,
};
const BAD = ['attack', 'missing'];

/** open(found): follows the commands that the search has found. */
export function claimsView({ claims, states, complete }, open) {
  if (!claims.length)
    return el(
      'p',
      { class: 'empty' },
      it`Una proprietà si dichiara con never oppure con possible: la guida ne descrive la forma.`,
    );
  const follow = { attack: it`Segui la violazione`, reached: it`Segui i comandi` };
  return el(
    'div',
    { class: 'properties' },
    el(
      'ul',
      {},
      claims.map(found =>
        el(
          'li',
          {
            class: BAD.includes(found.verdict) ? 'attack' : found.verdict === 'unknown' ? 'unknown' : 'none',
          },
          el('code', {}, found.claim.text),
          el('strong', { class: 'verdict' }, VERDICTS[found.verdict]),
          el('p', {}, MEANING[found.verdict](found.events?.length)),
          found.events &&
            el(
              'p',
              { class: 'tools' },
              button(follow[found.verdict], () => open(found)),
            ),
        ),
      ),
    ),
    el(
      'p',
      { class: 'aside' },
      complete
        ? it`Stati raggiungibili: ${whole(states)}, esaminati tutti. Per i nomi dichiarati la risposta è definitiva.`
        : it`Stati esaminati: ${whole(states)}, il massimo ammesso. Le proprietà senza risposta richiedono meno nomi o meno diritti.`,
    ),
  );
}
