// The language of the protocols, as the laboratory uses it. What a language must offer is described in index.mjs.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { RESERVED, compile } from '../../protocol/compile.mjs';
import { drawRun } from '../../protocol/drawing.mjs';
import { attack, intended } from '../../protocol/run.mjs';
import { search } from '../../protocol/search.mjs';
import { beliefs } from '../views/beliefs.mjs';
import { deduction } from '../views/deduction.mjs';
import { knowledge } from '../views/knowledge.mjs';
import { propertyView } from '../views/properties.mjs';
import { story } from './story.mjs';

const names = ({ agents, servers }) => [...agents, '|', ...servers].join();
const claimsOf = ({ claims }) => claims.map(({ text }) => text).sort();

export const protocols = {
  id: 'protocols',
  reserved: RESERVED,
  file: it`protocollo.txt`,
  blank: it`// Un partecipante invia a un altro un numero cifrato; il programma si può modificare ed eseguire di nuovo.\n\n// I due partecipanti.\nagent A, B;\n// Un numero imprevedibile, generato da A.\nnonce Na by A;\n\n// A lo invia a B, cifrato con la chiave pubblica di B.\nA -> B : {Na}pk(B);\n\n// Il numero deve restare fra i due.\nsecret Na between A, B;\n// B vuole essere certo che provenga da A: chiunque, però, può cifrare per B.\nB authenticates A on Na;\n`,
  words: {
    result: it`Messaggi`,
    results: it`Messaggi e proprietà`,
    back: it`Torna all’esecuzione prevista`,
    updated: it`Protocollo aggiornato. Premi Esegui per cercare un attacco.`,
    path: it`Gli esempi si aprono nell’editor, dove è possibile seguirli un messaggio alla volta.`,
  },
  compile,
  search,
  first: intended,
  follow: attack,
  length: (program, found) => found.events && attack(program, found).arrows.length,
  steps: run => run.arrows,
  draw: drawRun,
  story: (run, at) => it`Messaggio ${at} di ${run.arrows.length}. ` + story(run, at),
  views: [
    { id: 'knowledge', name: it`Conoscenza`, show: knowledge },
    { id: 'deduction', name: it`Deduzioni`, show: deduction },
    { id: 'beliefs', name: it`Convinzioni`, show: beliefs },
  ],
  properties: propertyView,
  outcome({ claims, states }) {
    const found = claims.filter(({ verdict }) => verdict === 'attack').length;
    if (!claims.length) return it`Il protocollo non dichiara proprietà da verificare.`;
    if (found) return it`Ricerca conclusa: ${found} proprietà su ${claims.length} hanno un attacco.`;
    return it`Ricerca conclusa: nessun attacco fra i ${whole(states)} stati esaminati.`;
  },
  expected: ({ length }) => (length ? it`attacco in ${length} messaggi` : it`nessun attacco`),
  size: program => program.messages.length,
  differs(mine, right) {
    if (names(mine) !== names(right)) return it`I partecipanti devono rimanere quelli del testo di partenza.`;
    if (mine.sessions < right.sessions)
      return it`Il numero delle sessioni deve rimanere quello del testo di partenza.`;
    if (right.leaked.some(name => !mine.leaked.includes(name)))
      return it`Ciò che l’avversario conosce delle esecuzioni passate deve rimanere quello del testo di partenza.`;
    const kept = claimsOf(mine);
    const lost = claimsOf(right).find(claim => !kept.includes(claim));
    return lost ? it`Manca la proprietà richiesta: ${lost}.` : null;
  },
  passed: it`Corretto: la ricerca non trova attacchi.`,
  broken: ({ claim, verdict }) =>
    verdict === 'attack'
      ? it`Esiste ancora un attacco contro la proprietà ${claim.text}. Con Esegui è possibile seguirlo.`
      : it`La ricerca si è interrotta prima di esaminare tutti i casi: servono meno messaggi o meno sessioni.`,
  guide: {
    file: 'guida.md',
    instructions: [
      ['agent A, B;', it`i partecipanti onesti, ciascuno con una chiave pubblica e una privata`],
      ['server S;', it`un partecipante fidato, conosciuto da tutti`],
      ['anonymous C;', it`un partecipante il cui nome nessuno può verificare, come il client di un sito`],
      ['nonce Na by A;', it`un numero imprevedibile, generato da A in ogni sessione`],
      ['key K by A;', it`una chiave nuova, generata da A in ogni sessione`],
      ['time T;', it`l’ora corrente, nota a tutti; in un’esecuzione passata aveva un altro valore`],
      ['label fromC, fromS;', it`nomi fissi, noti a tutti, che distinguono usi diversi della stessa chiave`],
      ['leaked K;', it`l’avversario ha registrato un’esecuzione passata e ne conosce K`],
      ['A -> B : {Na, A}pk(B);', it`un messaggio da A a B`],
      ['secret Na between A, B;', it`il valore resta sconosciuto all’avversario`],
      ['B authenticates A on Na;', it`quando B conclude, A ha partecipato con lo stesso valore`],
      [
        'B authenticates A on Na once;',
        it`come sopra, con una sessione di A distinta per ogni conclusione di B`,
      ],
      ['sessions 2;', it`quante volte ciascuno ripete la propria parte, da 1 a 3`],
    ],
    terms: [
      ['pk(A)', it`la chiave pubblica di A, nota a tutti`],
      ['sk(A)', it`la chiave privata di A; {m}sk(A) è una firma`],
      ['shared(A, S)', it`la chiave che A e S condividono da sempre`],
      ['{m}k', it`il messaggio m cifrato con la chiave k`],
      ['h(m)', it`l’impronta di m`],
      ['exp(x, y)', it`g elevato a x e poi a y; exp(x) si invia in chiaro, exp(x, y) si usa come chiave`],
    ],
  },
};
