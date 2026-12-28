// The language of the programs with secret and public variables, as the laboratory uses it. What a language must offer is
// described in index.mjs.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { RESERVED, compile } from '../../flows/compile.mjs';
import { drawRun } from '../../flows/drawing.mjs';
import { compared, memoryAt, requested, told } from '../../flows/run.mjs';
import { outcomes, search } from '../../flows/search.mjs';
import { comparison } from '../views/comparison.mjs';
import { memory } from '../views/memory.mjs';
import { rules } from '../views/rules.mjs';

const listed = values =>
  Object.entries(values)
    .map(([name, value]) => `${name} = ${value}`)
    .join(', ');
const named = ({ names }, run, at) => {
  const values = memoryAt(run, at);
  return Object.fromEntries(names.map((name, i) => [name, values[i]]));
};
/** What a run does in a step. */
const action = part => {
  if (!part) return it`è terminata`;
  const { kind, text, result } = part;
  if (kind === 'set') return it`${text}, e il valore è ${result}`;
  return result ? it`la condizione ${text} è vera` : it`la condizione ${text} è falsa`;
};
/** How two runs have ended, when they can be told apart. */
function ending(run) {
  const { runs } = run;
  const parts = [];
  if (runs.some(({ halted }) => halted === false))
    parts.push(
      runs.every(({ halted }) => halted === false)
        ? it`Il ciclo ritrova la memoria di prima: il programma non si ferma.`
        : it`Una delle due esecuzioni ritrova la memoria di prima e non si ferma, l’altra sì.`,
    );
  if (runs.some(({ cut }) => cut)) parts.push(it`I passi mostrati terminano qui, e il programma prosegue.`);
  const names = told(run);
  if (names.length)
    parts.push(
      it`I risultati pubblici sono diversi per ${names.join(', ')}: chi li legge distingue i due segreti.`,
    );
  return parts;
}
function story(run, at, program) {
  const { runs, steps } = run;
  const [one, other] = runs;
  if (!at)
    return other
      ? it`Valori iniziali della prima esecuzione: ${listed(named(program, one, 0))}. Della seconda: ${listed(named(program, other, 0))}.`
      : it`Valori iniziali: ${listed(named(program, one, 0))}.`;
  const [first, second] = steps[at - 1].parts;
  const parts = [it`Passo ${at} di ${steps.length}.`];
  parts.push(
    other
      ? it`Prima esecuzione: ${action(first)}. Seconda: ${action(second)}.`
      : it`Esecuzione: ${action(first)}.`,
  );
  if (at === steps.length) parts.push(...ending(run));
  return parts.join(' ');
}
const same = (one, other) =>
  one.names.length === other.names.length &&
  other.names.every(name => one.levels[name] === other.levels[name]);

export const flows = {
  id: 'flows',
  reserved: RESERVED,
  file: it`programma.txt`,
  blank: it`// Un programma confronta un numero segreto con un tentativo; si può modificare ed eseguire di nuovo.\n\n// Il numero da non rivelare.\nsecret pin;\n// Il tentativo, e la risposta che tutti possono leggere.\npublic guess, answer;\n\n// La risposta dipende dal confronto.\nif pin = guess\n  then answer := 1;\n  else answer := 0;\n\n// Il compilatore accetta il programma?\ncertified;\n// Con lo stesso tentativo, la risposta è sempre la stessa?\nsame results;\n`,
  words: {
    result: it`Passi`,
    results: it`Passi e proprietà`,
    back: it`Torna all’esecuzione del programma`,
    updated: it`Programma aggiornato. Premi Esegui per confrontare le esecuzioni.`,
    path: it`Gli esempi si aprono nell’editor, dove è possibile seguirli un passo alla volta e cambiarne i valori iniziali.`,
  },
  compile,
  search,
  first: requested,
  follow: compared,
  length: (program, { length }) => length ?? null,
  steps: run => run.steps,
  draw: drawRun,
  story,
  views: [
    { id: 'memory', name: it`Memoria`, show: memory },
    { id: 'rules', name: it`Regole`, show: rules },
  ],
  properties: comparison,
  outcome({ claims, states }) {
    const bad = claims.filter(({ verdict }) => verdict === 'attack').length;
    if (!claims.length) return it`Il programma non dichiara proprietà da verificare.`;
    if (bad) return it`Ricerca conclusa: proprietà non rispettate, ${bad} su ${claims.length}.`;
    return it`Ricerca conclusa: proprietà rispettate, dopo il confronto di ${whole(states)} esecuzioni.`;
  },
  expected: ({ claim, verdict, length }) =>
    ({
      certified: {
        none: it`accettato`,
        attack: length === 1 ? it`respinto: un assegnamento` : it`respinto: ${length} assegnamenti`,
      },
      'same results': { none: it`risultati uguali`, attack: it`${length} risultati distinguibili` },
      'same halting': { none: it`arresto uguale`, attack: it`arresto diverso` },
    })[claim][verdict],
  size: program => program.body.length,
  differs(mine, right) {
    if (!same(mine, right))
      return it`Le variabili e i loro livelli devono rimanere quelli del testo di partenza.`;
    const lost = right.claims.find(({ kind }) => !mine.claims.some(one => one.kind === kind));
    if (lost) return it`Manca la proprietà richiesta: ${lost.text}.`;
    // The answer computes what the solution computes, from any initial values.
    const wanted = new Map(
      [...outcomes(right)].map(({ start, halted, end }) => [listed(sorted(start)), { halted, end }]),
    );
    for (const { start, halted, end } of outcomes(mine)) {
      const goal = wanted.get(listed(sorted(start)));
      if (halted && !goal.halted) return it`Con ${listed(start)} il programma non deve fermarsi.`;
      if (!halted && goal.halted) return it`Con ${listed(start)} il programma non si ferma.`;
      const name = halted && mine.names.find(one => end[one] !== goal.end[one]);
      if (name)
        return it`Con i valori iniziali ${listed(start)}, il valore finale di ${name} dev’essere ${goal.end[name]}, e qui è ${end[name]}.`;
    }
    return null;
  },
  passed: it`Corretto: il compilatore accetta il programma, e i risultati sono quelli richiesti.`,
  broken: ({ claim, verdict }) =>
    verdict === 'unknown'
      ? it`Il programma richiede troppi passi per confrontare tutte le esecuzioni.`
      : {
          certified: it`Il compilatore respinge ancora il programma. La scheda Regole mostra l’assegnamento da cambiare.`,
          results: it`I risultati pubblici dipendono ancora dal segreto. Con Esegui è possibile seguire due esecuzioni che li distinguono.`,
          halting: it`Il segreto decide ancora se il programma si ferma.`,
        }[claim.kind],
  guide: {
    file: 'guida-flussi.md',
    instructions: [
      ['secret pin;', it`una variabile il cui valore iniziale non va rivelato`],
      ['public guess, answer;', it`variabili che chiunque può leggere quando il programma si ferma`],
      ['answer := guess + 1;', it`la variabile a sinistra riceve il valore a destra`],
      ['if pin = guess\n  then answer := 1;\n  else answer := 0;', it`una scelta; la parte else può mancare`],
      ['while guess > 0 do {\n  guess := guess - 1;\n}', it`un ciclo; le graffe riuniscono più istruzioni`],
      [
        'run pin = 3, guess = 1;',
        it`i valori iniziali dell’esecuzione da seguire; due righe run ne confrontano due`,
      ],
      ['certified;', it`il compilatore deve accettare il programma`],
      ['same results;', it`gli stessi valori pubblici iniziali devono dare gli stessi risultati pubblici`],
      ['same halting;', it`il segreto non deve decidere se il programma si ferma`],
    ],
    terms: [
      ['+  -  *', it`le operazioni; i numeri vanno da 0 a 7, e dopo 7 si ricomincia da 0`],
      ['=  !=  <  >  <=  >=', it`i confronti, che si uniscono con and e si negano con not`],
      ['answer′', it`nel disegno, la variabile della seconda esecuzione`],
    ],
  },
};
const sorted = values => Object.fromEntries(Object.entries(values).sort(([a], [b]) => (a < b ? -1 : 1)));
