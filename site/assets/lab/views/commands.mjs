// The commands that can be run at a moment, each with what it would change: the reader chooses one, and the run goes on.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { called, changes, extended, open } from '../../permissions/run.mjs';

const MOST = 40;
export function commands(run, at, program, choose) {
  const all = open(program, run.moments[at]);
  if (!all.length)
    return el('p', { class: 'empty' }, it`In questo stato nessun comando può cambiare la matrice.`);
  return el(
    'div',
    { class: 'orders' },
    el(
      'p',
      { class: 'aside' },
      it`Comandi che in questo stato cambiano la matrice: ${all.length}. Premendone uno lo si esegue.`,
    ),
    el(
      'ul',
      {},
      all.slice(0, MOST).map(one =>
        el(
          'li',
          {},
          button(el('code', {}, called(one)), () => choose(extended(program, run, at, one)), {
            class: 'small',
          }),
          el('span', {}, changes(one).join(', ')),
        ),
      ),
    ),
  );
}
