// The entry page: the language, the theme and, next to a part that has lessons, an attack found while the page opens.
import { $ } from '../common/dom.mjs';
import { EN } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';
import { compile } from '../protocol/compile.mjs';
import { drawRun } from '../protocol/drawing.mjs';
import { attack } from '../protocol/run.mjs';
import { search } from '../protocol/search.mjs';

themeButton($('theme'));
if (!EN && !navigator.languages?.some(one => one.toLowerCase().startsWith('it'))) $('english').hidden = false;
for (const place of document.querySelectorAll('figure[data-program]')) {
  const program = compile(place.dataset.program);
  const [found] = search(program).claims;
  place.append(drawRun(attack(program, found), { compact: true }).node);
}
offline();
