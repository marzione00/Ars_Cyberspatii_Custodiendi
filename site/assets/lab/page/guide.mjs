// The guide: how to use the laboratory, the language, the instructions ready to be put in the program.
import { button, el, markup } from '../../common/dom.mjs';
import { LANG, it } from '../../common/i18n.mjs';

export async function showGuide(host, { file, instructions, terms }, insert) {
  const answer = await fetch(new URL(`../../../content/${LANG}/${file}`, import.meta.url));
  const text = answer.ok ? await answer.text() : '';
  const row = ([code, meaning], ready) =>
    el(
      'tr',
      {},
      el('th', { scope: 'row' }, code),
      el('td', {}, meaning),
      ready &&
        el(
          'td',
          {},
          button(it`Inserisci`, () => insert(code), { class: 'small', 'aria-label': it`Inserisci ${code}` }),
        ),
    );
  const table = (title, rows, ready) =>
    el(
      'table',
      { class: 'data gates' },
      el('caption', {}, title),
      el(
        'tbody',
        {},
        rows.map(one => row(one, ready)),
      ),
    );
  host.replaceChildren(
    el('h2', {}, it`Guida`),
    el('div', { class: 'prose guide' }, [...markup(text).childNodes]),
    table(it`Le istruzioni`, instructions, true),
    table(it`I termini`, terms, false),
  );
}
