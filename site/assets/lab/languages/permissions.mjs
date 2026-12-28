// The language of the permissions, as the laboratory uses it. What a language must offer is described in index.mjs.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { RESERVED, compile } from '../../permissions/compile.mjs';
import { drawRun } from '../../permissions/drawing.mjs';
import {
  called,
  changes,
  factsOf,
  followed,
  many,
  reasons,
  scripted,
  written,
} from '../../permissions/run.mjs';
import { search } from '../../permissions/search.mjs';
import { claimsView } from '../views/claims.mjs';
import { commands } from '../views/commands.mjs';
import { matrix } from '../views/matrix.mjs';

const same = (one, other) => one.length === other.length && one.every(name => other.includes(name));
/** The facts that hold at the start, of the rights that a property speaks of. */
const watched = (program, rights) =>
  factsOf(program, program.start)
    .filter(({ right }) => rights.includes(right))
    .map(written)
    .sort();

/** A moment in words: the command, what it has changed, or why it has been refused. */
function story(run, at, program) {
  if (!at)
    return run.steps.length
      ? it`Stato iniziale. Nessun comando è ancora stato eseguito.`
      : it`Stato iniziale. La scheda Comandi elenca quelli che si possono eseguire.`;
  const step = run.steps[at - 1];
  const parts = [it`Comando ${at} di ${run.steps.length}: ${called(step)}.`];
  if (!step.granted) parts.push(it`Viene respinto, perché non vale la condizione ${step.missing[0]}.`);
  else if (!step.given.length && !step.taken.length) parts.push(it`Le condizioni valgono, e nulla cambia.`);
  else parts.push(it`Le condizioni valgono; la matrice cambia: ${changes(step).join(', ')}.`);
  if (run.claim && at === run.steps.length) {
    const found = reasons(program, run.claim, run.moments[at]).join(', ');
    parts.push(
      run.kind === 'attack'
        ? it`La proprietà è violata: ${found}.`
        : it`Lo stato richiesto è raggiunto: ${found}.`,
    );
  }
  return parts.join(' ');
}

export const permissions = {
  id: 'permissions',
  reserved: RESERVED,
  file: it`permessi.txt`,
  blank: it`// Un documento passa di mano in mano; il programma si può modificare ed eseguire di nuovo.\n\n// Le persone.\nsubject anna, bruno, carla;\n// Il documento.\nobject report;\n// Leggere, e fidarsi di qualcuno.\nright reads, trusts;\n\n// Anna legge il documento e si fida di Bruno, che si fida di Carla.\nanna reads report;\nanna trusts bruno;\nbruno trusts carla;\n\n// Chi legge un documento lo può mostrare a chi gode della sua fiducia.\ncommand share(p, q, f)\n  if p reads f and p trusts q\n  then q reads f;\n\n// Anna non vorrebbe che arrivasse a Carla.\nnever carla reads report;\n`,
  words: {
    result: it`Esecuzione`,
    results: it`Comandi eseguiti e proprietà`,
    back: it`Torna ai comandi del programma`,
    updated: it`Permessi aggiornati. Premi Esegui per esaminare gli stati raggiungibili.`,
    path: it`Gli esempi si aprono nell’editor, dove è possibile seguirli un comando alla volta e sceglierne altri.`,
  },
  compile,
  search,
  first: scripted,
  follow: followed,
  length: (_, { events }) => events?.length ?? null,
  steps: run => run.steps,
  draw: drawRun,
  story,
  views: [
    { id: 'matrix', name: it`Matrice`, show: matrix },
    { id: 'commands', name: it`Comandi`, show: commands },
  ],
  properties: claimsView,
  outcome({ claims, states }) {
    const bad = claims.filter(({ verdict }) => verdict === 'attack' || verdict === 'missing').length;
    if (!claims.length) return it`Il programma non dichiara proprietà da verificare.`;
    if (bad) return it`Ricerca conclusa: proprietà non rispettate, ${bad} su ${claims.length}.`;
    return it`Ricerca conclusa: proprietà rispettate in tutti i ${whole(states)} stati esaminati.`;
  },
  expected: ({ verdict, length }) =>
    ({
      attack: it`violazione con ${many(length)}`,
      none: it`nessuna violazione`,
      reached: it`possibile con ${many(length)}`,
      missing: it`impossibile`,
    })[verdict],
  size: program => Object.keys(program.commands).length,
  differs(mine, right) {
    if (!same(mine.subjects, right.subjects) || !same(mine.objects, right.objects))
      return it`Soggetti e oggetti devono rimanere quelli del testo di partenza.`;
    const kept = mine.claims.map(({ text }) => text);
    const lost = right.claims.find(({ text }) => !kept.includes(text));
    if (lost) return it`Manca la proprietà richiesta: ${lost.text}.`;
    const rights = right.claims.flatMap(({ when }) => when.map(({ held }) => held));
    if (watched(mine, rights).join() !== watched(right, rights).join())
      return it`I diritti di cui parlano le proprietà devono avere all’inizio il valore del testo di partenza.`;
    return null;
  },
  passed: it`Corretto: le proprietà sono rispettate in ogni stato raggiungibile.`,
  broken: ({ claim, verdict }) =>
    ({
      attack: it`La proprietà ${claim.text} si può ancora violare. Con Esegui è possibile vedere come.`,
      missing: it`Lo stato richiesto da ${claim.text} non si raggiunge più: i comandi impediscono anche ciò che è lecito.`,
      unknown: it`La ricerca si è interrotta prima di esaminare tutti gli stati: servono meno nomi o meno diritti.`,
    })[verdict],
  guide: {
    file: 'guida-permessi.md',
    instructions: [
      ['subject anna, bruno;', it`chi può compiere azioni: persone, programmi`],
      ['object report;', it`ciò su cui si agisce`],
      ['right owns, reads;', it`i diritti, e tutto ciò che la matrice deve ricordare`],
      ['anna owns report;', it`un diritto che vale dall’inizio`],
      [
        'command grant(p, q, f)\n  if p owns f\n  then q reads f;',
        it`una regola: se la condizione vale, la matrice cambia`,
      ],
      ['run grant(anna, bruno, report);', it`un comando da seguire quando il programma si apre`],
      ['never bruno reads report;', it`nessuna successione di comandi deve portare a questo stato`],
      ['possible anna reads report;', it`qualche successione di comandi deve portare a questo stato`],
    ],
    terms: [
      ['p, q, f', it`una sola lettera minuscola è una variabile, che sta per un nome qualsiasi`],
      ['p owns f and q reads f', it`entrambe le condizioni valgono`],
      ['not p reads f', it`nelle condizioni, il diritto manca; dopo then, viene tolto`],
      ['p is not q', it`i due nomi sono diversi; senza questa condizione possono coincidere`],
    ],
  },
};
