// From the words of a program to the protocol: who takes part, what is fresh, the messages, the properties to verify.
// The language is described in docs/laboratorio/linguaggio.md.
//
//   compile(text) → { agents, servers, anonymous, values, leaked, messages, claims, sessions, roles }
//
//   anonymous the agents whose name nobody can verify: the others never know who they are speaking with
//
//   values    by name, { type, owner, line }: 'nonce', 'key', or 'time' and 'label', which have no owner
//   leaked    the values of a past execution that the adversary has come to know
//   messages  { from, to, term, line }, as they are written: the agents are variables, because each of them is a part
//             that somebody plays
//   claims    { kind, …, line, text }: 'secret' with value and between; 'agreement' with by, with, on and once
//   roles     by name, what each participant does: see roles.mjs
import { it } from '../common/i18n.mjs';
import { Reader } from '../common/program.mjs';
import { rolesOf } from './roles.mjs';
import { ADVERSARY, agent, idOf, power, shared, tuple, variable } from './terms.mjs';

/** The words with a meaning of their own, by the colour that the editor gives them. */
export const RESERVED = {
  keyword: ['agent', 'server', 'anonymous', 'nonce', 'key', 'by', 'time', 'label', 'leaked', 'sessions'],
  claim: ['secret', 'between', 'authenticates', 'on', 'once'],
  function: ['pk', 'sk', 'shared', 'h', 'exp'],
};
const LIMITS = { agents: 4, servers: 2, values: 12, messages: 12, depth: 8, sessions: 3, exponents: 4 };
const WORDS = new Set(Object.values(RESERVED).flat());

export const compile = text => new ProtocolReader(text).program();

class ProtocolReader extends Reader {
  constructor(text) {
    super(text);
    this.agents = [];
    this.servers = [];
    this.anonymous = [];
    this.values = new Map();
    this.leaked = [];
    this.messages = [];
    this.claims = [];
    this.sessions = 1;
  }

  program() {
    while (!this.ended) {
      const { line } = this.word;
      const text = this.statementText(() => this.statement(line));
      const claim = this.claims.at(-1);
      if (claim && !claim.text) claim.text = text;
    }
    if (!this.messages.length)
      this.fail(
        it`Il protocollo non contiene alcun messaggio.`,
        it`Un messaggio si scrive così: A -> B : Na;`,
      );
    const { agents, servers, anonymous, values, leaked, messages, claims, sessions } = this;
    const program = { agents, servers, anonymous, values, leaked, messages, claims, sessions };
    const roles = rolesOf(program);
    for (const claim of claims) this.meaningful(claim, roles);
    return { ...program, roles };
  }
  /** A property speaks of values that the participants it names get to know, and of names that can be verified. */
  meaningful({ kind, value, between, by, with: other, on, line }, roles) {
    if (kind === 'agreement' && this.anonymous.includes(other))
      this.fail(
        it`${other} è anonimo, e nessuno può accertare chi sia: la proprietà non si può verificare.`,
        '',
        line,
      );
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
    if (this.take('anonymous')) return this.hide(line);
    for (const type of ['nonce', 'key']) if (this.take(type)) return this.fresh(type, line);
    if (this.take('time')) return this.clock(line);
    if (this.take('label')) return this.keep(this.names(), { type: 'label', owner: null, line });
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
  /** Agents already declared, whose name the others cannot verify. */
  hide(line) {
    for (const name of this.names()) {
      if (!this.agents.includes(name))
        this.fail(
          it`Soltanto un partecipante dichiarato con agent può essere anonimo.`,
          it`Per esempio: agent C, S; anonymous C;`,
          line,
        );
      this.anonymous.push(name);
    }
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
      if (this.values.get(name).type === 'label')
        this.fail(
          it`${name} è un’etichetta, che tutti conoscono: con leaked si indica una chiave o un nonce.`,
        );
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
    if (this.is('exp')) return this.power(depth);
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
  /** exp(x, y) is g raised to x and then to y; exp(exp(x), y) is the same. The exponents are numbers declared with nonce. */
  power(depth) {
    const { line } = this.word;
    this.at++;
    this.expect('(');
    const parts = [this.term(depth + 1)];
    while (this.take(',')) parts.push(this.term(depth + 1));
    this.expect(')');
    const [first, ...rest] = parts;
    const exponents = first[0] === 'exp' ? [...first.slice(1), ...rest] : parts;
    const wrong = exponents.find(([kind, , type]) => kind !== 'var' || type !== 'nonce');
    if (wrong)
      this.fail(
        it`In exp(…) gli esponenti sono numeri dichiarati con nonce, e ${idOf(wrong)} non lo è.`,
        it`Per esempio: nonce x by A; A -> B : exp(x);`,
        line,
      );
    if (exponents.length > LIMITS.exponents)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.exponents} esponenti.`, '', line);
    return power(exponents);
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
    if (['pk', 'sk', 'shared', 'hash', 'exp'].includes(term[0]) || (term[0] === 'var' && term[2] === 'key'))
      return term;
    return this.fail(
      it`${idOf(term)} non è una chiave.`,
      it`Per cifrare si usano pk(A), sk(A), shared(A, B), una chiave dichiarata con key, h(…) oppure exp(…).`,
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
