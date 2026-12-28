// The frame of a figure: the drawing, the sentence of the step, the commands. A figure without steps is only a drawing.
//
// A figure is an object { scene, steps, show }:
//   steps       the sentences, one for each moment
//   show(k, t)  draws the moment k; t goes from 0 to 1 while the moment arrives from the one before
// show() depends on nothing else, so that a moment can be reached from any other.
import { button, el, still } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { smooth } from './space.mjs';

const MOVE = 1300; // milliseconds of a movement
const READING = 24; // milliseconds for each character of a sentence
const SHORTEST = 1500;

export class Player {
  constructor({ scene, steps = [], show }, caption, moment = 0) {
    const at = Math.min(moment, Math.max(0, steps.length - 1));
    Object.assign(this, { steps, show, at, playing: false, frame: 0, timer: 0 });
    this.sentence = el('p', { class: 'moment' });
    const stage = el('div', { class: 'stage', tabindex: '0' }, scene.frame());
    this.node = el('figure', { class: 'figure' }, stage);
    // In a narrow column the drawing is wider than its frame: it opens on the middle, where the action is.
    const placed = new ResizeObserver(() => {
      stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
      placed.disconnect();
    });
    placed.observe(stage);
    if (steps.length) this.node.append(this.sentence, this.commands());
    if (caption) this.node.append(el('figcaption', {}, caption));
    if (steps.length) this.arrive(false);
  }
  commands() {
    this.start = button('', () => (this.playing ? this.pause() : this.play()), { class: 'primary' });
    this.back = button(it`Indietro`, () => this.go(this.at - 1, false));
    this.next = button(it`Passo`, () => this.go(this.at + 1, true));
    this.count = el('span', { class: 'count' });
    return el('div', { class: 'tools' }, this.start, this.back, this.next, this.count);
  }
  /** Goes to a moment by the hand of the user: the sentence is also said by a screen reader. */
  go(moment, moving) {
    this.pause();
    this.sentence.setAttribute('role', 'status');
    this.at = Math.max(0, Math.min(this.steps.length - 1, moment));
    this.arrive(moving);
  }
  play() {
    if (this.at === this.steps.length - 1) this.at = 0;
    this.sentence.removeAttribute('role');
    this.playing = true;
    this.arrive(false);
    this.wait();
  }
  wait() {
    const rest = Math.max(SHORTEST, READING * this.steps[this.at].length);
    this.timer = setTimeout(() => {
      // A figure that has left the page stops.
      if (!this.playing || !this.node.isConnected) return;
      if (this.at === this.steps.length - 1) {
        this.pause();
        return;
      }
      this.at++;
      this.arrive(true);
      this.wait();
    }, rest + MOVE);
  }
  pause() {
    this.playing = false;
    clearTimeout(this.timer);
    this.refresh();
  }
  refresh() {
    const last = this.at === this.steps.length - 1;
    this.start.textContent = this.playing ? it`Pausa` : last ? it`Ricomincia` : it`Avvia`;
    this.back.disabled = !this.at;
    this.next.disabled = last;
    this.count.textContent = `${this.at + 1} / ${this.steps.length}`;
  }
  arrive(moving) {
    cancelAnimationFrame(this.frame);
    this.sentence.textContent = this.steps[this.at];
    this.refresh();
    if (!moving || still()) {
      this.show(this.at, 1);
      return;
    }
    const from = performance.now();
    const draw = now => {
      const share = Math.max(0, Math.min(1, (now - from) / MOVE));
      this.show(this.at, smooth(share));
      if (share < 1) this.frame = requestAnimationFrame(draw);
    };
    this.show(this.at, 0);
    this.frame = requestAnimationFrame(draw);
  }
}
