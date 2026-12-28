// From the words of a program to the protocol: who takes part, what is fresh, the messages, the properties to verify.
// The language is described in docs/laboratorio/linguaggio.md.
//
//   compile(text) → { agents, servers, values, leaked, messages, claims, sessions, roles }
//
//   values    by name, { type, owner, line }: 'nonce', 'key', or 'time', which has no owner
//   leaked    the values of a past execution that the adversary has come to know
//   messages  { from, to, term, line }, as they are written: the agents are variables, because each of them is a part
//             that somebody plays
//   claims    { kind, …, line, text }: 'secret' with value and between; 'agreement' with by, with, on and once
//   roles     by name, what each participant does: see roles.mjs
import { it } from '../common/i18n.mjs';
import { ProgramError, RESERVED, words } from './lexer.mjs';
import { rolesOf } from './roles.mjs';
import { ADVERSARY, agent, idOf, shared, tuple, variable } from './terms.mjs';

const LIMITS = { text: 20000, agents: 4, servers: 2, values: 12, messages: 12, depth: 8, sessions: 3 };
const WORDS = new Set(Object.values(RESERVED).flat());

export function compile(text) {
  if (text.length > LIMITS.text) throw new ProgramError(it`Il programma supera ${LIMITS.text} caratteri.`, 1);
  return new Reader(words(text)).program();
}

class Reader {
  constructor(list) {
    this.list = list;
    this.at = 0;
    this.agents = [];
    this.servers = [];
    this.values = new Map();
    this.leaked = [];
    this.messages = [];
    this.claims = [];
    this.sessions = 1;
  }
  get word() {
    return this.list[this.at];
  }
  fail(message, hint, line = this.word.line) {
    throw new ProgramError(message, line, hint);
  }
  is(text) {
    return this.word.kind !== 'end' && this.word.text === text;
  }
  take(text) {
    if (!this.is(text)) return false;
    this.at++;
    return true;
  }
  expect(text, hint) {
    if (this.take(text)) return;
    const found = this.word.kind === 'end' ? it`la fine del programma` : `«${this.word.text}»`;
    // A missing sign is an error of the line where it should have been.
    const { line } = this.list[Math.max(0, this.at - 1)];
    this.fail(it`Manca «${text}»: al suo posto c’è ${found}.`, hint, line);
  }
  name() {
    if (this.word.kind !== 'name') this.fail(it`Qui serve un nome.`);
    return this.list[this.at++].text;
  }
  names() {
    const all = [this.name()];
    while (this.take(',')) all.push(this.name());
    return all;
  }

  program() {
    while (this.word.kind !== 'end') {
      const from = this.at;
      this.statement(this.word.line);
      const text = this.list.slice(from, this.at).map(word => word.text);
      this.expect(';', it`Ogni istruzione finisce con un punto e virgola.`);
      const claim = this.claims.at(-1);
      if (claim && !claim.text) claim.text = text.join(' ').replaceAll(' ,', ',');
    }
    if (!this.messages.length)
      this.fail(
        it`Il protocollo non contiene alcun messaggio.`,
        it`Un messaggio si scrive così: A -> B : Na;`,
      );
    const { agents, servers, values, leaked, messages, claims, sessions } = this;
    const program = { agents, servers, values, leaked, messages, claims, sessions };
    const roles = rolesOf(program);
    for (const claim of claims) this.meaningful(claim, roles);
    return { ...program, roles };
  }
  /** A property speaks of values that the participants it names get to know. */
  meaningful({ kind, value, between, by, with: other, on, line }, roles) {
    const [who, what] = kind === 'secret' ? [between, [value]] : [[by, other], on];
    for (const name of who)
      for (const one of what)
        if (!roles[name].knows.has(one))
          this.fail(
            it`${name} non viene mai a conoscenza di ${one}: la proprietà non si può verificare.`,
            '',
            line,
          );
  }
  statement(line) {
    if (this.take('agent')) return this.declare(this.agents, 'agents', line);
    if (this.take('server')) return this.declare(this.servers, 'servers', line);
    for (const type of ['nonce', 'key']) if (this.take(type)) return this.fresh(type, line);
    if (this.take('time')) return this.clock(line);
    if (this.take('leaked')) return this.leak();
    if (this.take('sessions')) return this.repeat();
    if (this.take('secret')) return this.secret(line);
    if (this.word.kind !== 'name' || WORDS.has(this.word.text))
      this.fail(it`Un’istruzione non può cominciare con «${this.word.text}».`);
    const who = this.party();
    return this.take('authenticates') ? this.agreement(who, line) : this.message(who, line);
  }

  // ---- Declarations
  claimName(name, line) {
    if (WORDS.has(name)) this.fail(it`«${name}» è una parola del linguaggio.`, '', line);
    if (name === ADVERSARY)
      this.fail(it`«${ADVERSARY}» è il nome dell’avversario.`, it`Scegli un altro nome.`, line);
    if ([...this.agents, ...this.servers, ...this.values.keys()].includes(name))
      this.fail(it`Il nome ${name} è già usato.`, '', line);
  }
  declare(list, kind, line) {
    for (const name of this.names()) {
      this.claimName(name, line);
      list.push(name);
    }
    if (list.length > LIMITS[kind])
      this.fail(
        it`Il laboratorio ammette al massimo ${LIMITS[kind]} partecipanti di questo genere.`,
        '',
        line,
      );
  }
  fresh(type, line) {
    const names = this.names();
    this.expect('by', it`Dopo il nome va scritto chi genera il valore: nonce Na by A;`);
    this.keep(names, { type, owner: this.party(), line });
  }
  /** The present time: everybody knows it, and nobody makes it. */
  clock(line) {
    this.keep(this.names(), { type: 'time', owner: null, line });
  }
  keep(names, value) {
    const { line } = value;
    for (const name of names) {
      this.claimName(name, line);
      this.values.set(name, value);
    }
    if (this.values.size > LIMITS.values)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.values} valori.`, '', line);
  }
  leak() {
    do {
      const name = this.value();
      if (this.values.get(name).type === 'time')
        this.fail(it`${name} è l’ora, che tutti conoscono: con leaked si indica una chiave o un nonce.`);
      this.leaked.push(name);
    } while (this.take(','));
  }
  repeat() {
    const count = Number(this.word.text);
    if (this.word.kind !== 'number' || count < 1 || count > LIMITS.sessions)
      this.fail(it`Le sessioni sono da 1 a ${LIMITS.sessions}.`);
    this.at++;
    this.sessions = count;
  }
  party() {
    const { line } = this.word;
    const name = this.name();
    if (!this.agents.includes(name) && !this.servers.includes(name))
      this.fail(
        it`Il partecipante ${name} non è stato dichiarato.`,
        it`Per dichiararlo: agent ${name};`,
        line,
      );
    return name;
  }
  value() {
    const { line } = this.word;
    const name = this.name();
    if (!this.values.has(name))
      this.fail(
        it`Il valore ${name} non è stato dichiarato.`,
        it`Per dichiararlo: nonce ${name} by A;`,
        line,
      );
    return name;
  }

  // ---- Messages
  message(from, line) {
    this.expect('->', it`Un messaggio si scrive così: A -> B : Na;`);
    const to = this.party();
    if (from === to) this.fail(it`Un messaggio ha un mittente e un destinatario diversi.`);
    this.expect(':');
    this.messages.push({ from, to, term: this.sequence(0), line });
    if (this.messages.length > LIMITS.messages)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.messages} messaggi.`, '', line);
  }
  sequence(depth) {
    const terms = [this.term(depth)];
    while (this.take(',')) terms.push(this.term(depth));
    return tuple(terms);
  }
  term(depth) {
    if (depth > LIMITS.depth) this.fail(it`Troppe parentesi una dentro l’altra.`);
    if (this.take('{')) {
      const text = this.sequence(depth + 1);
      this.expect('}');
      return ['crypt', text, this.key(depth + 1)];
    }
    if (this.is('h')) return this.hash(depth);
    if (['pk', 'sk', 'shared'].includes(this.word.text)) return this.longTerm();
    const { text: name, kind } = this.word;
    if (kind !== 'name') this.fail(it`Qui serve un nome, una graffa o una funzione.`);
    this.at++;
    if (this.values.has(name)) return variable(name, this.values.get(name).type);
    if (this.agents.includes(name)) return variable(name, 'agent');
    if (this.servers.includes(name)) return agent(name);
    this.at--;
    return this.fail(it`Il nome ${name} non è stato dichiarato.`, it`Per dichiararlo: nonce ${name} by A;`);
  }
  hash(depth) {
    this.at++;
    this.expect('(');
    const text = this.sequence(depth + 1);
    this.expect(')');
    return ['hash', text];
  }
  longTerm() {
    const kind = this.name();
    this.expect('(');
    const parties = this.names().map(name => {
      if (this.agents.includes(name)) return variable(name, 'agent');
      if (this.servers.includes(name)) return agent(name);
      return this.fail(it`Il partecipante ${name} non è stato dichiarato.`);
    });
    this.expect(')');
    if (parties.length !== (kind === 'shared' ? 2 : 1))
      this.fail(
        kind === 'shared'
          ? it`Una chiave condivisa appartiene a due partecipanti: shared(A, B).`
          : it`Una chiave pubblica o privata appartiene a un solo partecipante: pk(A).`,
      );
    return kind === 'shared' ? shared(...parties) : [kind, parties[0]];
  }
  key(depth) {
    const { line } = this.word;
    const term = this.term(depth);
    if (['pk', 'sk', 'shared', 'hash'].includes(term[0]) || (term[0] === 'var' && term[2] === 'key'))
      return term;
    return this.fail(
      it`${idOf(term)} non è una chiave.`,
      it`Per cifrare si usano pk(A), sk(A), shared(A, B), una chiave dichiarata con key oppure h(…).`,
      line,
    );
  }

  // ---- Properties
  secret(line) {
    const value = this.value();
    this.expect('between', it`Una proprietà di segretezza si scrive così: secret Na between A, B;`);
    const between = [this.party()];
    while (this.take(',')) between.push(this.party());
    this.claims.push({ kind: 'secret', value, between, line });
  }
  agreement(by, line) {
    const other = this.party();
    if (by === other) this.fail(it`Un partecipante autentica qualcuno diverso da sé.`);
    this.expect('on', it`Una proprietà di autenticazione si scrive così: B authenticates A on Nb;`);
    const on = [this.value()];
    while (this.take(',')) on.push(this.value());
    this.claims.push({ kind: 'agreement', by, with: other, on, once: this.take('once'), line });
  }
}
