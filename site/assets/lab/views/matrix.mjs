// The access matrix at a moment: a row for each subject, a column for each name on which somebody has a right. What the last
// command has given is marked, what it has taken away is crossed out.
import { el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { factsOf, reasons, written } from '../../permissions/run.mjs';

export function matrix(run, at, program) {
  const state = run.moments[at];
  const now = factsOf(program, state);
  const { given = [], taken = [] } = run.steps[at - 1] ?? {};
  // A column stays in its place for the whole run.
  const ever = run.moments.flatMap(one => factsOf(program, one));
  const columns = program.things.filter(name => ever.some(({ object }) => object === name));
  const ends = run.claim && at === run.steps.length;
  const bad = ends && run.kind === 'attack' ? reasons(program, run.claim, state) : [];
  const has = (list, fact) => list.some(one => written(one) === written(fact));
  const chip = (fact, name) => el('li', { class: name }, fact.right);
  const cell = (subject, object) => {
    const here = one => one.subject === subject && one.object === object;
    return el(
      'td',
      {},
      el(
        'ul',
        { class: 'terms-known' },
        now
          .filter(here)
          .map(fact =>
            chip(fact, bad.includes(written(fact)) ? 'broken' : has(given, fact) ? 'new' : 'value'),
          ),
        taken.filter(here).map(fact => chip(fact, 'gone')),
      ),
    );
  };
  return el(
    'div',
    {},
    el(
      'div',
      { class: 'wide', tabindex: '0' },
      el(
        'table',
        { class: 'data rights' },
        el('caption', {}, it`La matrice degli accessi`),
        el(
          'thead',
          {},
          el(
            'tr',
            {},
            el('th', { scope: 'col' }, it`Soggetto`),
            columns.map(name => el('th', { scope: 'col' }, name)),
          ),
        ),
        el(
          'tbody',
          {},
          program.subjects.map(subject =>
            el(
              'tr',
              {},
              el('th', { scope: 'row' }, subject),
              columns.map(object => cell(subject, object)),
            ),
          ),
        ),
      ),
    ),
    el(
      'p',
      { class: 'aside' },
      it`In evidenza i diritti appena entrati nella matrice, barrati quelli appena tolti, in rosso quelli che violano una proprietà.`,
    ),
  );
}
