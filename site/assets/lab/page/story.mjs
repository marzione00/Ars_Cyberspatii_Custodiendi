// A message in words: who sends it, what the adversary does with it, what the receiver finds in it.
import { both, it } from '../../common/i18n.mjs';
import { learned } from '../../protocol/run.mjs';
import { ADVERSARY, idOf } from '../../protocol/terms.mjs';

const list = names =>
  names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + it` e ` + names.at(-1);

const SAID = {
  secret: ({ value }) => it`Il valore ${value} doveva restare segreto, e l’avversario può ricavarlo.`,
  agreement: ({ by, with: other }) =>
    it`${by} ha concluso convinto di avere parlato con ${other}, e nessuna sessione di ${other} corrisponde alla sua.`,
};

const start = ({ kind }) =>
  kind === 'attack'
    ? it`Ciascuno conosce i nomi, le chiavi pubbliche e i propri valori. L’avversario E controlla la rete e possiede una chiave come gli altri.`
    : it`Ciascuno conosce i nomi, le chiavi pubbliche e i propri valori. Nessun messaggio è ancora partito.`;
/** What the adversary has from a past execution, when the program says that something has leaked. */
const past = ({ moments }) => {
  const stolen = [...moments[0].adversary.known.values()].filter(({ origin }) => origin.rule === 'leaked');
  return stolen.length
    ? ' ' +
        it`Ha inoltre registrato un’esecuzione passata, e ne ha ottenuto ${list(stolen.map(({ term }) => idOf(term)))}.`
    : '';
};

export function story(run, at) {
  if (!at) return start(run) + (run.kind === 'attack' ? past(run) : '');
  const arrow = run.arrows[at - 1];
  const [before, after] = [run.moments[at - 1], run.moments[at]];
  const first = !run.arrows.slice(0, at - 1).some(({ from }) => from === arrow.from);
  const parts = [travel(run, arrow, idOf(arrow.term), first)];
  if (arrow.to === ADVERSARY || run.kind === 'attack') parts.push(gain(before.adversary, after.adversary));
  const place = after.actors.findIndex(
    ({ role, session }) => role === arrow.to && (arrow.from === ADVERSARY ? session === arrow.session : true),
  );
  if (place >= 0) parts.push(reading(arrow.to, before.actors[place].knows, after.actors[place].knows));
  if (at === run.arrows.length && run.claim) parts.push(SAID[run.claim.kind](run.claim));
  return parts.filter(Boolean).join(' ');
}
/** A participant after «to», with the vowel that the Italian asks for: ad A, a B. */
const dest = name => both(`${/^[AEae]/.test(name) ? 'ad' : 'a'} ${name}`, `to ${name}`);

function travel(run, { from, to, as, toward, passed }, message, first) {
  if (from === ADVERSARY)
    return as
      ? it`L’avversario consegna ${dest(to)} il messaggio ${message}, presentandosi come ${as}.`
      : it`L’avversario consegna ${dest(to)} il messaggio ${message}, con il proprio nome.`;
  if (to === ADVERSARY && toward)
    return it`${from} invia ${message} ${dest(toward)}, e l’avversario lo trattiene.`;
  if (to === ADVERSARY && first) return it`${from} ha scelto di parlare con E, e gli invia ${message}.`;
  return passed && run.kind === 'attack'
    ? it`${from} invia ${message} ${dest(to)}. L’avversario lo ascolta e lo lascia passare.`
    : it`${from} invia ${message} ${dest(to)}.`;
}
function gain(before, after) {
  const { values, closed } = learned(before, after);
  if (values.length) return it`L’avversario ne ricava ${list(values)}.`;
  return closed.length ? it`L’avversario ne conserva una copia che non può aprire.` : '';
}
function reading(name, before, after) {
  const { values, closed } = learned(before, after);
  if (values.length && closed.length)
    return it`${name} vi legge ${list(values)}, e conserva ciò che non può aprire.`;
  if (values.length) return it`${name} vi legge ${list(values)}.`;
  return closed.length
    ? it`${name} non può aprirlo per intero, e conserva la parte chiusa.`
    : it`${name} vi ritrova soltanto ciò che già conosceva.`;
}
