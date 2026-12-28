// The program outside the page: a file, a link that contains it.
import { $, el } from '../../common/dom.mjs';
import { both, it } from '../../common/i18n.mjs';
import { languageOf } from '../languages/index.mjs';
import { lab, language, module, say } from './state.mjs';

const MAX_LINK = 20000;
/** The program that the address carries after the #, or an empty text. */
export function sharedProgram() {
  if (location.hash.length > MAX_LINK) return '';
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return ''; // an address cut in half: the page opens without the program
  }
}
function download() {
  const url = URL.createObjectURL(new Blob([lab.editor.text], { type: 'text/plain' }));
  el('a', { href: url, download: language.file }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function share() {
  const hash = encodeURIComponent(lab.editor.text);
  if (hash.length >= MAX_LINK) {
    say(it`Il programma è troppo lungo per un collegamento: scarica il file.`, true);
    return;
  }
  try {
    const place = new URLSearchParams({ [both('modulo', 'module')]: module.id });
    if (language !== languageOf(module)) place.set(both('linguaggio', 'language'), language.id);
    await navigator.clipboard.writeText(`${location.origin}${location.pathname}?${place}#${hash}`);
    say(it`Collegamento copiato: apre questo programma.`);
  } catch {
    location.hash = hash;
    say(it`Il collegamento è nella barra degli indirizzi.`);
  }
}
export function connect() {
  $('download').onclick = download;
  $('share').onclick = share;
}
