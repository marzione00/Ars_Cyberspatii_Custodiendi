// From the words of a program to a system of permissions: the names, the rights at the start, the commands that change them,
// the properties to verify. The language is described in docs/laboratorio/permessi.md.
//
//   compile(text) → { subjects, objects, rights, facts, start, cases, claims, script, given }
//
//   facts    { subject, right, object }: every right that somebody may ever hold; a state is a number whose bits say which
//            of them hold
//   start    the state at the beginning; given: its facts, as they are written
//   cases    the commands with names in the place of their variables: { command, names, line, need, forbid, add, remove,
//            when }, where need, forbid, add and remove are sets of facts written as bits, and when explains the conditions
//   claims   { kind: 'never' or 'possible', line, text, cases: [{ need, forbid }…] }
//   script   { command, names, line }: the commands that the program asks to run, in their order
import { it } from '../common/i18n.mjs';
import { Reader } from '../common/program.mjs';

/** The words with a meaning of their own, by the colour that the editor gives them. */
export const RESERVED = {
  keyword: ['subject', 'object', 'right', 'command', 'if', 'then', 'and', 'not', 'is'],
  claim: ['never', 'possible'],
  function: ['run'],
};
const LIMITS = {
  subjects: 8,
  objects: 8,
  rights: 12,
  commands: 12,
  claims: 8,
  variables: 4,
  script: 12,
  cases: 20000,
};
const WORDS = new Set(Object.values(RESERVED).flat());
const VARIABLE = /^[a-z]$/;

export const compile = text => new PermissionReader(text).program();

class PermissionReader extends Reader {
  constructor(text) {
    super(text);
    this.subjects = [];
    this.objects = [];
    this.rights = [];
    this.given = [];
    this.commands = [];
    this.claims = [];
    this.script = [];
    this.tried = 0;
  }
  program() {
    while (!this.ended) {
      const { line } = this.word;
      const text = this.statementText(() => this.statement(line));
      const claim = this.claims.at(-1);
      if (claim && !claim.text) claim.text = text;
    }
    if (!this.subjects.length)
      this.fail(it`Il programma non dichiara alcun soggetto.`, it`Per dichiararne uno: subject anna;`);
    return this.ground();
  }
  statement(line) {
    if (this.take('subject')) return this.declare(this.subjects, 'subjects', line);
    if (this.take('object')) return this.declare(this.objects, 'objects', line);
    if (this.take('right')) return this.declare(this.rights, 'rights', line);
    if (this.take('command')) return this.command(line);
    if (this.take('run')) return this.ask(line);
    for (const kind of ['never', 'possible']) if (this.take(kind)) return this.claim(kind, line);
    if (this.word.kind !== 'name' || WORDS.has(this.word.text))
      this.fail(it`Un’istruzione non può cominciare con «${this.word.text}».`);
    return this.grant();
  }

  // ---- Declarations
  free(name, line) {
    if (WORDS.has(name)) this.fail(it`«${name}» è una parola del linguaggio.`, '', line);
    if (VARIABLE.test(name))
      this.fail(
        it`«${name}» è il nome di una variabile.`,
        it`Una sola lettera minuscola indica una variabile.`,
        line,
      );
    const used = [...this.subjects, ...this.objects, ...this.rights, ...this.commands.map(one => one.name)];
    if (used.includes(name)) this.fail(it`Il nome ${name} è già usato.`, '', line);
    return name;
  }
  declare(list, kind, line) {
    for (const name of this.names()) list.push(this.free(name, line));
    if (list.length > LIMITS[kind])
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS[kind]} nomi di questo genere.`, '', line);
  }
  known(list, name, line, hint) {
    if (!list.includes(name)) this.fail(it`Il nome ${name} non è stato dichiarato.`, hint, line);
    return name;
  }
  get things() {
    return [...this.subjects, ...this.objects];
  }
  right() {
    const { line } = this.word;
    const name = this.name();
    return this.known(this.rights, name, line, it`Per dichiarare un diritto: right ${name};`);
  }
  /** «anna, bruno reads report;»: some rights that hold from the beginning. */
  grant() {
    const { line } = this.word;
    const subjects = this.names().map(name =>
      this.known(this.subjects, name, line, it`Per dichiarare un soggetto: subject ${name};`),
    );
    const right = this.right();
    const objects = this.names().map(name =>
      this.known(this.things, name, line, it`Per dichiarare un oggetto: object ${name};`),
    );
    for (const subject of subjects) for (const object of objects) this.given.push({ subject, right, object });
  }

  // ---- Commands and properties
  command(line) {
    const name = this.free(this.name(), line);
    this.expect('(', it`Un comando si scrive così: command grant(p, f) if p owns f then p reads f;`);
    const variables = this.names();
    this.expect(')');
    for (const one of variables)
      if (!VARIABLE.test(one))
        this.fail(it`Una variabile è una sola lettera minuscola: «${one}» non lo è.`, '', line);
    if (new Set(variables).size < variables.length) this.fail(it`Una variabile compare due volte.`, '', line);
    if (variables.length > LIMITS.variables)
      this.fail(it`Un comando ha al massimo ${LIMITS.variables} variabili.`, '', line);
    const when = this.take('if') ? this.conditions(variables) : [];
    this.expect('then', it`Dopo le condizioni va scritto che cosa cambia: then p reads f;`);
    const effects = this.conditions(variables);
    const same = effects.find(({ kind }) => kind === 'same');
    if (same)
      this.fail(it`Un comando può dare e togliere diritti; «is» serve soltanto nelle condizioni.`, '', line);
    this.commands.push({ name, variables, when, effects, line });
    if (this.commands.length > LIMITS.commands)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.commands} comandi.`, '', line);
  }
  claim(kind, line) {
    const when = this.conditions(null);
    const variables = [
      ...new Set(
        when.flatMap(({ left, right, object }) => [left, right, object]).filter(name => VARIABLE.test(name)),
      ),
    ];
    if (variables.length > LIMITS.variables)
      this.fail(it`Una proprietà ha al massimo ${LIMITS.variables} variabili.`, '', line);
    this.claims.push({ kind, when, variables, line });
    if (this.claims.length > LIMITS.claims)
      this.fail(it`Il laboratorio ammette al massimo ${LIMITS.claims} proprietà.`, '', line);
  }
  /** «p owns f and not q reads f and p is not q»; variables: those of the command, or null when any letter will do. */
  conditions(variables) {
    const all = [this.condition(variables)];
    while (this.take('and')) all.push(this.condition(variables));
    return all;
  }
  condition(variables) {
    const no = this.take('not');
    const left = this.place(variables, this.subjects);
    if (this.is('is')) {
      if (no) this.fail(it`La differenza si scrive così: p is not q.`);
      this.at++;
      const differ = this.take('not');
      return { kind: 'same', no: differ, left, right: this.place(variables, this.things) };
    }
    const right = this.right();
    return { kind: 'fact', no, left, held: right, object: this.place(variables, this.things) };
  }
  place(variables, names) {
    const { line } = this.word;
    const name = this.name();
    if (names.includes(name)) return name;
    if (VARIABLE.test(name) && (!variables || variables.includes(name))) return name;
    if (VARIABLE.test(name))
      this.fail(
        it`La variabile ${name} non è fra quelle del comando.`,
        it`Le variabili si elencano fra parentesi.`,
        line,
      );
    if (this.things.includes(name))
      this.fail(it`${name} è un oggetto, e un oggetto non ha diritti.`, '', line);
    return this.fail(it`Il nome ${name} non è stato dichiarato.`, '', line);
  }
  /** «run grant(anna, report);»: a command to be followed, step by step, when the program opens. */
  ask(line) {
    const name = this.name();
    const command = this.commands.find(one => one.name === name);
    if (!command) this.fail(it`Il comando ${name} non è stato dichiarato.`, '', line);
    this.expect('(');
    const names = this.names().map(one => this.known(this.things, one, line));
    this.expect(')');
    if (names.length !== command.variables.length)
      this.fail(it`Il comando ${name} chiede ${command.variables.length} nomi.`, '', line);
    const wrong = names.find((one, i) => !this.range(command, command.variables[i]).includes(one));
    if (wrong) this.fail(it`${wrong} è un oggetto, e qui serve un soggetto.`, '', line);
    this.script.push({ command: name, names, line });
    if (this.script.length > LIMITS.script)
      this.fail(it`Il laboratorio esegue al massimo ${LIMITS.script} comandi in fila.`, '', line);
  }

  // ---- From the variables to the names
  /** The names that a variable can take: the subjects, when somewhere it holds a right; otherwise every name. */
  range({ when, effects = [] }, variable) {
    const acts = [...when, ...effects].some(({ kind, left }) => kind === 'fact' && left === variable);
    return acts ? this.subjects : this.things;
  }
  /** Every way of giving names to the variables of a command or of a property. */
  *choices(one) {
    const ranges = one.variables.map(variable => this.range(one, variable));
    this.tried += ranges.reduce((all, { length }) => all * length, 1);
    if (this.tried > LIMITS.cases)
      this.fail(it`I casi da esaminare sono troppi: servono meno nomi o meno variabili.`, '', one.line);
    const pick = function* (i, names) {
      if (i === ranges.length) yield names;
      else for (const name of ranges[i]) yield* pick(i + 1, [...names, name]);
    };
    yield* pick(0, []);
  }
  ground() {
    const { subjects, objects, rights, given, claims, script } = this;
    const things = this.things;
    const facts = [];
    const places = new Map();
    /** The bit of a fact, which gets its place the first time that it is named. */
    const bit = (subject, right, object) => {
      const key = [subject, right, object].join(' ');
      if (!places.has(key)) {
        places.set(key, 1n << BigInt(facts.length));
        facts.push({ subject, right, object });
      }
      return places.get(key);
    };
    let start = 0n;
    for (const { subject, right, object } of given) start |= bit(subject, right, object);
    // A right that no command gives or takes away stays as it is: its conditions are decided here, once.
    const moving = new Set(this.commands.flatMap(({ effects }) => effects.map(({ held }) => held)));
    const read = (when, name) => {
      let [need, forbid] = [0n, 0n];
      for (const { kind, no, left, right, held, object } of when) {
        if (kind === 'same') {
          if ((name(left) === name(right)) === no) return null;
          continue;
        }
        const one = bit(name(left), held, name(object));
        if (!moving.has(held)) {
          if (Boolean(start & one) === no) return null;
        } else if (no) forbid |= one;
        else need |= one;
      }
      return need & forbid ? null : { need, forbid };
    };
    const naming = (variables, names) => one => names[variables.indexOf(one)] ?? one;
    const cases = [];
    for (const command of this.commands)
      for (const names of this.choices(command)) {
        const name = naming(command.variables, names);
        const found = read(command.when, name);
        if (!found) continue;
        let [add, remove] = [0n, 0n];
        for (const { no, left, held, object } of command.effects) {
          const one = bit(name(left), held, name(object));
          if (no) [add, remove] = [add & ~one, remove | one];
          else [add, remove] = [add | one, remove & ~one];
        }
        cases.push({ command: command.name, names, line: command.line, ...found, add, remove });
      }
    for (const claim of claims)
      claim.cases = [...this.choices(claim)]
        .map(names => read(claim.when, naming(claim.variables, names)))
        .filter(Boolean);
    const commands = Object.fromEntries(this.commands.map(command => [command.name, command]));
    return { subjects, objects, things, rights, given, facts, start, commands, cases, claims, script };
  }
}
