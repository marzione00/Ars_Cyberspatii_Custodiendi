// The entry page: the language, the theme and, next to a part that has programs, what the search finds while the page opens.
import { $ } from '../common/dom.mjs';
import { EN } from '../common/i18n.mjs';
import { offline } from '../common/offline.mjs';
import { themeButton } from '../common/theme-button.mjs';
import * as permissions from '../permissions/compile.mjs';
import { drawRun as drawCommands } from '../permissions/drawing.mjs';
import { followed } from '../permissions/run.mjs';
import { search as explore } from '../permissions/search.mjs';
import * as protocol from '../protocol/compile.mjs';
import { drawRun } from '../protocol/drawing.mjs';
import { attack } from '../protocol/run.mjs';
import { search } from '../protocol/search.mjs';

const DRAWN = {
  protocol(text) {
    const program = protocol.compile(text);
    return drawRun(attack(program, search(program).claims[0]), { compact: true });
  },
  permissions(text) {
    const program = permissions.compile(text);
    return drawCommands(followed(program, explore(program).claims[0]));
  },
};
themeButton($('theme'));
if (!EN && !navigator.languages?.some(one => one.toLowerCase().startsWith('it'))) $('english').hidden = false;
for (const place of document.querySelectorAll('figure[data-program]'))
  place.append(DRAWN[place.dataset.language ?? 'protocol'](place.dataset.program).node);
offline();
