// The guide: how to use the laboratory, the language, the instructions ready to be put in the program.
import { button, el, markup } from '../../common/dom.mjs';
import { LANG, it } from '../../common/i18n.mjs';

const FILE = `../../../content/${LANG}/guida.md`;
const INSTRUCTIONS = [
  ['agent A, B;', it`i partecipanti onesti, ciascuno con una chiave pubblica e una privata`],
  ['server S;', it`un partecipante fidato, conosciuto da tutti`],
  ['nonce Na by A;', it`un numero imprevedibile, generato da A in ogni sessione`],
  ['key K by A;', it`una chiave nuova, generata da A in ogni sessione`],
  ['time T;', it`l’ora corrente, nota a tutti; in un’esecuzione passata aveva un altro valore`],
  ['leaked K;', it`l’avversario ha registrato un’esecuzione passata e ne conosce K`],
  ['A -> B : {Na, A}pk(B);', it`un messaggio da A a B`],
  ['secret Na between A, B;', it`il valore resta sconosciuto all’avversario`],
  ['B authenticates A on Na;', it`quando B conclude, A ha partecipato con lo stesso valore`],
  ['B authenticates A on Na once;', it`come sopra, con una sessione di A distinta per ogni conclusione di B`],
  ['sessions 2;', it`quante volte ciascuno ripete la propria parte, da 1 a 3`],
];
const TERMS = [
  ['pk(A)', it`la chiave pubblica di A, nota a tutti`],
  ['sk(A)', it`la chiave privata di A; {m}sk(A) è una firma`],
  ['shared(A, S)', it`la chiave che A e S condividono da sempre`],
  ['{m}k', it`il messaggio m cifrato con la chiave k`],
  ['h(m)', it`l’impronta di m`],
];

export async function showGuide(host, insert) {
  const answer = await fetch(new URL(FILE, import.meta.url));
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
    table(it`Le istruzioni`, INSTRUCTIONS, true),
    table(it`I termini`, TERMS, false),
  );
}
