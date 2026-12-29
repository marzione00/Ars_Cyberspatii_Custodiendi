// The bench of an experiment: the controls of its values, the chart, the sentence that compares what has been measured
// with what the theory predicts, and the commands. An experiment is an object:
//
//   params     [{ id, label, min, max, step, value, show }] for a slider, [{ id, label, choices: [[value, name]…], value }]
//              for a choice; max may be a function of the values, show writes a value
//   sweep      the id of the slider whose range the chart shows
//   axis       { x, y, low, high }: the names of the two axes, the interval of the measured quantity
//   measure(values, seed)   { value, error }: an estimate and its standard error, from numbers that depend on the seed;
//                           any other field reaches the sentence
//   theory(values)          what the theory predicts; it accepts a value of the sweep between two steps
//   sentence(values, measured, predicted)   the comparison in words
//
// The points of the chart are measured one at a time, the chosen value first, so that the page stays responsive.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { Chart } from './chart.mjs';

const CURVE = 48; // points of the predicted curve

export class Bench {
  constructor(experiment, caption) {
    Object.assign(this, { experiment, round: 0, run: 0, values: {}, placed: false });
    for (const one of experiment.params) this.values[one.id] = one.value;
    this.sentence = el('p', { class: 'moment' });
    this.chart = new Chart(experiment.axis, it`Grafico: ${experiment.axis.y} secondo ${experiment.axis.x}`);
    this.controls = el(
      'div',
      { class: 'controls' },
      experiment.params.map(one => this.control(one)),
    );
    const again = button(it`Altre prove`, () => this.measure(++this.round), { class: 'primary' });
    this.node = el(
      'figure',
      { class: 'figure experiment' },
      this.controls,
      el('div', { class: 'stage', tabindex: '0' }, this.chart.node),
      this.sentence,
      el('div', { class: 'tools' }, again),
      caption ? el('figcaption', {}, caption) : null,
    );
    this.limits();
    this.measure(0);
  }
  control(param) {
    const name = el('span', { class: 'name' }, param.label);
    if (param.choices) {
      const field = el(
        'select',
        { onchange: () => this.change(param.id, field.value) },
        param.choices.map(([value, label]) =>
          el('option', { value, selected: value === param.value }, label),
        ),
      );
      return el('label', { class: 'control' }, name, field);
    }
    const shown = el('output', {});
    const sweep = param.id === this.experiment.sweep;
    const field = el('input', {
      type: 'range',
      min: param.min,
      step: param.step,
      value: param.value,
      data: sweep ? { sweep: 'true' } : null,
    });
    field.oninput = () => (shown.textContent = this.show(param, Number(field.value)));
    field.onchange = () => this.change(param.id, Number(field.value));
    param.field = field;
    param.output = shown;
    shown.textContent = this.show(param, param.value);
    return el('label', { class: 'control' }, name, field, shown);
  }
  show(param, value) {
    return param.show ? param.show(value) : String(value);
  }
  /** The upper end of a slider that depends on the other values. */
  limits() {
    for (const param of this.experiment.params) {
      if (!param.field) continue;
      const max = typeof param.max === 'function' ? param.max(this.values) : param.max;
      param.field.max = max;
      if (this.values[param.id] > max) this.values[param.id] = max;
      param.field.value = this.values[param.id];
      param.output.textContent = this.show(param, this.values[param.id]);
    }
  }
  change(id, value) {
    this.values[id] = value;
    this.limits();
    this.sentence.setAttribute('role', 'status');
    this.measure(this.round);
  }
  /** Measures every point of the sweep, the chosen one first; a newer request stops an older one. */
  async measure(round) {
    const { experiment } = this;
    const run = ++this.run;
    const sweep = experiment.params.find(({ id }) => id === experiment.sweep);
    const from = sweep.min;
    const to = typeof sweep.max === 'function' ? sweep.max(this.values) : sweep.max;
    const chosen = this.values[sweep.id];
    const at = value => ({ ...this.values, [sweep.id]: value });
    const curve = Array.from({ length: CURVE + 1 }, (_, i) => {
      const x = from + ((to - from) * i) / CURVE;
      return [x, experiment.theory(at(x))];
    });
    const order = [chosen];
    for (let value = from; value <= to; value += sweep.step) if (value !== chosen) order.push(value);
    const points = [];
    this.node.dataset.measuring = 'true';
    for (const value of order) {
      const result = experiment.measure(at(value), round);
      points.push({ at: value, value: result.value, error: result.error });
      if (value === chosen)
        this.sentence.textContent = experiment.sentence(this.values, result, experiment.theory(this.values));
      this.chart.draw({ from, to, curve, points, chosen });
      await new Promise(done => setTimeout(done));
      // A bench that has left the page stops; one that has not yet arrived goes on.
      this.placed ||= this.node.isConnected;
      if (run !== this.run || (this.placed && !this.node.isConnected)) return;
    }
    this.node.dataset.measuring = 'false';
  }
}
