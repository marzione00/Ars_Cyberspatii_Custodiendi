// The page of the credits needs only the button of the theme.
import { $ } from './dom.mjs';
import { offline } from './offline.mjs';
import { themeButton } from './theme-button.mjs';

themeButton($('theme'));
offline();
