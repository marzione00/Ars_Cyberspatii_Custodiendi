// The editor: a text field with transparent text over the same text in colours.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { colours } from '../lessons/colours.mjs';
import { fit } from '../lessons/notes.mjs';

const LINE = 24;
const PAD = 10;
export class Editor {
  constructor(host, { change, run, reserved }) {
    this.reserved = reserved;
    this.typed = el('textarea', {
      id: 'editor',
      class: 'typed',
      spellcheck: 'false',
      autocapitalize: 'off',
      autocomplete: 'off',
      autocorrect: 'off',
      wrap: 'off',
      'aria-label': it`Programma`,
      'aria-describedby': 'editor-keys',
    });
    this.paint = el('pre', { class: 'paint', 'aria-hidden': 'true' });
    this.numbers = el('div', { class: 'numbers', 'aria-hidden': 'true' });
    this.mark = el('div', { class: 'mark', hidden: true });
    this.marks = el('div', { class: 'marks', 'aria-hidden': 'true' }, this.mark);
    host.append(this.numbers, el('div', { class: 'stack' }, this.marks, this.paint, this.typed));
    this.typed.addEventListener('input', () => {
      this.draw();
      this.show(null);
      change(this.text);
    });
    this.typed.addEventListener('scroll', () => this.follow());
    this.typed.addEventListener('keydown', event => {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        run();
      }
    });
  }
  get changed() {
    return this.original !== undefined && this.text !== this.original;
  }
  get text() {
    return this.typed.value;
  }
  /** How many characters a line shows: long comments are divided to stay in sight. */
  get columns() {
    const wide = 0.6 * parseFloat(getComputedStyle(this.typed).fontSize); // a character of IBM Plex Mono
    return Math.max(24, Math.floor((this.typed.clientWidth - 2 * PAD) / wide) - 2);
  }
  set text(value) {
    this.typed.value = this.typed.clientWidth ? fit(value, this.columns) : value;
    this.original = this.text;
    this.typed.scrollTop = 0;
    this.typed.scrollLeft = 0;
    this.show(null);
    this.draw();
  }
  insert(text) {
    const { selectionStart: at, value } = this.typed;
    const from = value.lastIndexOf('\n', at - 1) + 1;
    this.typed.value = value.slice(0, from) + text + '\n' + value.slice(from);
    this.typed.setSelectionRange(from + text.length + 1, from + text.length + 1);
    this.typed.dispatchEvent(new Event('input'));
    this.typed.focus();
  }
  draw() {
    // The last line needs a character, or the two layers have different heights.
    this.paint.replaceChildren(colours(this.text, this.reserved), '\n');
    this.numbers.textContent = this.text
      .split('\n')
      .map((_, i) => i + 1)
      .join('\n');
    this.follow();
  }
  follow() {
    const { scrollTop, scrollLeft } = this.typed;
    this.paint.scrollTop = scrollTop;
    this.paint.scrollLeft = scrollLeft;
    this.numbers.scrollTop = scrollTop;
    this.mark.style.top = `${PAD + (this.line - 1) * LINE - scrollTop}px`;
  }
  // Marks a line: «current» while the program is followed, «error» when it stops there.
  show(line, kind = 'current') {
    this.line = line ?? 1;
    this.mark.hidden = line === null;
    this.mark.className = `mark ${kind}`;
    if (line !== null) {
      const y = PAD + (line - 1) * LINE;
      const { scrollTop, clientHeight } = this.typed;
      if (y < scrollTop + LINE || y > scrollTop + clientHeight - 2 * LINE)
        this.typed.scrollTop = Math.max(0, y - clientHeight / 2);
    }
    this.follow();
  }
}
