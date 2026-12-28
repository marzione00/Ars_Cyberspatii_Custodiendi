// How the adversary obtains the last message: heard on the network and sent again, or made of pieces, each with its own
// origin. The tree is read from the message down to what the adversary had from the beginning.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { ADVERSARY, idOf } from '../../protocol/terms.mjs';

const RULES = {
  initial: () => it`noto dall’inizio`,
  past: () => it`ascoltato in un’esecuzione passata`,
  leaked: () => it`sottratto dopo un’esecuzione passata`,
  heard: ({ message }) => it`ascoltato nel messaggio ${message + 1}`,
  part: () => it`è una parte di`,
  open: () => it`si ottiene aprendo`,
  compose: () => it`si compone con`,
  raise: () => it`si ottiene elevando a potenza`,
  power: () => it`si ottiene elevando g a`,
};
const branch = one =>
  el(
    'li',
    {},
    el('code', {}, idOf(one.term)),
    ' ',
    el('span', { class: 'rule' }, RULES[one.rule](one)),
    one.from.length ? el('ul', {}, one.from.map(branch)) : null,
  );

export function deduction({ arrows, moments, kind }, at) {
  const empty = text => el('p', { class: 'empty' }, text);
  if (kind !== 'attack') return empty(it`Nell’esecuzione prevista l’avversario ascolta e non interviene.`);
  if (!at) return empty(it`L’avversario non ha ancora ascoltato alcun messaggio.`);
  const { from, to, term } = arrows[at - 1];
  const adversary = moments[at].adversary;
  if (from === ADVERSARY)
    return el(
      'div',
      { class: 'deduction' },
      el('h3', {}, it`Come l’avversario ottiene il messaggio`),
      el('ul', { class: 'tree' }, branch(adversary.explain(term))),
    );
  const opened = adversary.known.get(idOf(term));
  const found = [...adversary.known.values()].filter(
    ({ origin }) => origin.of?.includes(idOf(opened.term)) || origin.message === at - 1,
  );
  return el(
    'div',
    { class: 'deduction' },
    el('h3', {}, it`Che cosa l’avversario ricava dal messaggio`),
    el(
      'ul',
      { class: 'tree' },
      found.map(({ term: one }) => branch(adversary.explain(one))),
    ),
    to === ADVERSARY || found.length > 1
      ? null
      : el(
          'p',
          { class: 'aside' },
          it`Il messaggio resta chiuso per chi non possiede la chiave corrispondente.`,
        ),
  );
}
