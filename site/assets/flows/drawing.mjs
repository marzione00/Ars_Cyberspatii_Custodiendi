// The drawing of a run: a line for each variable, a column for each step. An arrow goes from the variables that are read to
// the one that is written; it is broken when only a condition depends on them. Two runs are drawn one above the other.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { timeline } from '../common/timeline.mjs';

const ROW = 50;
/** The name of a variable in a run: the second run has a prime. */
const placed = (name, run) => name + (run ? '′' : '');
const said = ({ kind, result }) => (kind === 'set' ? `= ${result}` : result ? it`vero` : it`falso`);

/** Whether a step carries a secret to a public variable. */
const leaks = ({ kind, name, from, under }, { levels }) =>
  kind === 'set' && levels[name] === 'public' && [...from, ...under].some(one => levels[one] === 'secret');

function shapes(part, program, run, x, y) {
  const bad = leaks(part, program);
  const at = name => y(placed(name, run));
  const { kind, name, from, under, text } = part;
  const target = kind === 'set' ? at(name) : at(from[0] ?? program.names[0]);
  const ends = names => names.filter(one => one !== name).map(at);
  const marks = [];
  if (kind === 'set') {
    const implied = under.filter(one => !from.includes(one));
    for (const [names, look] of [
      [implied, 'shaft broken'],
      [from, 'shaft'],
    ])
      for (const side of [-1, 1]) {
        const far = ends(names).filter(one => Math.sign(one - target) === side);
        if (!far.length) continue;
        const from_ = side < 0 ? Math.min(...far) : Math.max(...far);
        const tip = target + side * 3;
        marks.push(
          svg('path', { class: look, d: `M${x} ${from_}V${tip + side * 7}` }),
          svg('path', { class: 'head', d: `M${x - 5} ${tip + side * 9}h10L${x} ${tip}Z` }),
        );
      }
    marks.push(
      ...ends(from).map(cy => svg('circle', { class: 'source', cx: x, cy, r: 4 })),
      ...ends(implied).map(cy => svg('circle', { class: 'source open', cx: x, cy, r: 4 })),
      svg('rect', { class: 'source', x: x - 4, y: target - 4, width: 8, height: 8 }),
    );
  } else
    marks.push(
      ...(from.length ? from.map(at) : [target]).map(cy =>
        svg('circle', { class: 'source open', cx: x, cy, r: 4 }),
      ),
    );
  return svg(
    'g',
    { class: bad ? 'part foe' : 'part' },
    marks,
    svg('text', { class: 'content', x: x + 11, y: target + 18 }, kind === 'set' ? text : `${text} ?`),
    svg('text', { class: 'note', x: x + 11, y: target + 32 }, said(part)),
  );
}
/** onpick(index): a step has been pressed. */
export function drawRun(run, { onpick = null } = {}) {
  const { program } = run;
  return timeline({
    lanes: run.runs.flatMap((_, i) =>
      program.names.map(name => ({
        name: placed(name, i),
        look: [program.levels[name], i && 'second'].filter(Boolean).join(' '),
      })),
    ),
    row: ROW,
    bottom: 40,
    label: summary(run),
    onpick,
    steps: run.steps.map(({ parts }) => ({
      labels: parts.filter(Boolean).flatMap(part => [part.text + ' ?', said(part)]),
      name: 'message',
      title: parts.filter(Boolean).map(describe).join('; '),
      draw: (x, y) => parts.map((part, i) => part && shapes(part, program, i, x, y)),
    })),
  });
}
const describe = part => `${part.text} : ${said(part)}`;

function summary({ runs, steps }) {
  if (!steps.length) return it`Lo stato iniziale, senza alcun passo`;
  const [one, other] = runs.map(run => run.steps.map(describe).join('; '));
  return other === undefined
    ? it`Esecuzione: ${one}`
    : it`Prima esecuzione: ${one}. Seconda esecuzione: ${other}`;
}
