// The text of a lesson or of a collection of examples: the heading and the blocks. The format is described in
// docs/scrivere-le-lezioni.md. The blocks are:
//   { kind: 'text', text }
//   { kind: 'example', text, view, expected }   expected: the lines of the block «uscita», { claim, verdict, length }
//   { kind: 'figure', name, text }            text: the caption
//   { kind: 'experiment', name, text }        an experiment with sliders, and its caption
//   { kind: 'question', id, title, blocks, answer, worked }   answer: the text of the block «risposta»; worked: it is a
//                                             problem to be solved on paper, and the answer is the block «svolgimento»
//   { kind: 'exercise', id, title, blocks, start, solution, wrong, hints, rules }
const FENCE = /^```(\w*)(.*)$/;
const EXERCISE = /^## (?:Esercizio|Exercise): (.+?) \{#([a-z0-9_]+)\}$/;
const QUESTION = /^## (Domanda|Question|Problema|Problem): (.+?) \{#([a-z0-9_]+)\}$/;
const HEAD = /^## (.+?) \{#([a-z0-9_-]+)\}$/;

const attributes = text =>
  Object.fromEntries(
    [...text.matchAll(/([\w-]+)=(?:"([^"]*)"|(\S+))/g)].map(([, name, quoted, plain]) => [
      name,
      quoted ?? plain,
    ]),
  );
// «secret Nb between A, B | attacco 5»: the property, the outcome of the search, the steps of the shortest way to it.
const OUTCOMES = {
  attacco: 'attack',
  violazione: 'attack',
  possibile: 'reached',
  nessuno: 'none',
  nessuna: 'none',
  impossibile: 'missing',
};
const expectation = text =>
  text
    .trim()
    .split('\n')
    .map(line => {
      const found = /^(.+?) \| (\w+)(?: (\d+))?$/.exec(line.trim());
      if (!found || !OUTCOMES[found[2]]) throw Error('Esito scritto male: ' + line);
      const [, claim, outcome, length] = found;
      return { claim, verdict: OUTCOMES[outcome], length: length ? Number(length) : null };
    });

/** The heading between two lines of dashes: titolo, obiettivo, simbolo, fonti. */
export function heading(source) {
  const found = /^---\n([\s\S]*?)\n---\n/.exec(source);
  if (!found) throw Error('Manca l’intestazione');
  const lines = found[1].split('\n').map(line => /^(\w+): (.+)$/.exec(line).slice(1));
  return { values: Object.fromEntries(lines), length: found[0].length };
}
export function readLesson(source) {
  const { values, length } = heading(source);
  return { ...values, blocks: readBlocks(source.slice(length)) };
}
function readBlocks(source) {
  const blocks = [];
  let target = blocks;
  let exercise = null;
  let text = [];
  const flush = () => {
    const whole = text.join('\n').trim();
    if (whole) target.push({ kind: 'text', text: whole });
    text = [];
  };
  const rows = source.split('\n');
  for (let i = 0; i < rows.length; i++) {
    const head = EXERCISE.exec(rows[i]);
    if (head) {
      flush();
      exercise = {
        kind: 'exercise',
        title: head[1],
        id: head[2],
        blocks: [],
        hints: [],
        rules: [],
        wrong: [],
      };
      blocks.push(exercise);
      target = exercise.blocks;
      continue;
    }
    const question = QUESTION.exec(rows[i]);
    if (question) {
      flush();
      const [, word, name, id] = question;
      exercise = {
        kind: 'question',
        title: name,
        id,
        blocks: [],
        answer: '',
        worked: word.startsWith('Problem'),
      };
      blocks.push(exercise);
      target = exercise.blocks;
      continue;
    }
    const title = HEAD.exec(rows[i]);
    if (title) {
      flush();
      exercise = null;
      target = blocks;
      blocks.push({ kind: 'title', text: title[1], id: title[2] });
      continue;
    }
    const fence = FENCE.exec(rows[i]);
    if (!fence || !fence[1]) {
      text.push(rows[i]);
      continue;
    }
    const inside = [];
    while (++i < rows.length && rows[i] !== '```') inside.push(rows[i]);
    const body = inside.join('\n');
    const [, name, rest] = fence;
    const given = attributes(rest);
    flush();
    if (name === 'esempio') target.push({ kind: 'example', text: body, view: given.vista ?? null });
    else if (name === 'uscita') target.findLast(one => one.kind === 'example').expected = expectation(body);
    else if (name === 'figura') target.push({ kind: 'figure', name: given.nome, text: body });
    else if (name === 'esperimento') target.push({ kind: 'experiment', name: given.nome, text: body });
    else if (name === 'risposta' || name === 'svolgimento') exercise.answer = body;
    else if (name === 'inizio') exercise.start = body;
    else if (name === 'soluzione') exercise.solution = body;
    else if (name === 'sbagliata') exercise.wrong.push(body);
    else if (name === 'suggerimento') exercise.hints.push(body);
    else if (name === 'regola')
      exercise.rules.push({
        refuse: given.vieta,
        demand: given.richiede,
        most: given.messaggi && Number(given.messaggi),
        message: body,
      });
    else throw Error(`Blocco sconosciuto: ${name}`);
  }
  flush();
  return blocks;
}
