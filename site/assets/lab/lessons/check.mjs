// Checks the answer to an exercise. The protocol must keep the participants and the properties of the solution, respect the
// constraints that the text declares, and leave no attack to the search: every protocol that does it is accepted.
import { it } from '../../common/i18n.mjs';
import { compile } from '../../protocol/compile.mjs';
import { search } from '../../protocol/search.mjs';

const no = message => ({ passed: false, message });
const names = ({ agents, servers }) => [...agents, '|', ...servers].join();
const claimsOf = ({ claims }) => claims.map(({ text }) => text).sort();

export function check(text, exercise) {
  const code = text.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
  for (const { refuse, demand, message } of exercise.rules)
    if ((refuse && new RegExp(refuse).test(code)) || (demand && !new RegExp(demand).test(code)))
      return no(message);
  let mine;
  try {
    mine = compile(text);
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    return no(it`Riga ${error.line}. ` + error.message);
  }
  const right = compile(exercise.solution);
  if (names(mine) !== names(right))
    return no(it`I partecipanti devono rimanere quelli del testo di partenza.`);
  if (mine.sessions < right.sessions)
    return no(it`Il numero delle sessioni deve rimanere quello del testo di partenza.`);
  if (right.leaked.some(name => !mine.leaked.includes(name)))
    return no(
      it`Ciò che l’avversario conosce delle esecuzioni passate deve rimanere quello del testo di partenza.`,
    );
  const kept = claimsOf(mine);
  const lost = claimsOf(right).find(claim => !kept.includes(claim));
  if (lost) return no(it`Manca la proprietà richiesta: ${lost}.`);
  for (const { messages, message } of exercise.rules)
    if (messages && mine.messages.length > messages) return no(message);
  const { claims } = search(mine);
  const broken = claims.find(({ verdict }) => verdict !== 'none');
  if (!broken) return { passed: true, message: it`Corretto: la ricerca non trova attacchi.` };
  return no(
    broken.verdict === 'attack'
      ? it`Esiste ancora un attacco contro la proprietà ${broken.claim.text}. Con Esegui è possibile seguirlo.`
      : it`La ricerca si è interrotta prima di esaminare tutti i casi: servono meno messaggi o meno sessioni.`,
  );
}
