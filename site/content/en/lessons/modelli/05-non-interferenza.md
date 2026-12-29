---
titolo: Non-interference
obiettivo: Define confidentiality by means of what an observer can notice, derive from it a check that for finite systems always gives an answer, and prove that no condition on single runs can take its place.
simbolo: confronto
fonti: J. A. Goguen, J. Meseguer, Security Policies and Security Models, 1982 | J. A. Goguen, J. Meseguer, Unwinding and Inference Control, 1984 | D. McCullough, Non-Interference and the Composability of Security Properties, 1988 | J. McDermott, S. Jajodia, Orange Locking: Channel-Free Database Concurrency Control via Locking, 1992 | J. Rushby, Noninterference, Transitivity, and Channel-Control Security Policies, 1992 | M. R. Clarkson, F. B. Schneider, Hyperproperties, 2010 | G. Barthe, P. R. D’Argenio, T. Rezk, Secure Information Flow by Self-Composition, 2011 | S. Eggert, R. van der Meyden, H. Schnoor, T. Wilke, The Complexity of Intransitive Noninterference, 2011 | M. Bishop, Computer Security: Art and Science, 2003, §§8.1–8.2
---
What does it mean that one person has learnt nothing from another? The answer of this lesson is counterfactual. Bruno learns nothing from Anna if the world, as he sees it, would be exactly the same in a universe in which Anna had never done anything; and security becomes a comparison between the world that is and the one that would have been.

The models examined so far control accesses: they establish who can read and who can write, and deduce from this where information can arrive. The second lesson pointed out a case that escapes this control, in which an error message reveals the existence of a secret document. The information passes, and nothing appears among the recorded accesses.

In 1982 Joseph Goguen and José Meseguer proposed to begin at the other end, with what a person receives from the system, and to require that it stay the same whatever is done by those from whom that person must learn nothing. This lesson sets out the definition; it derives from it a check to be carried out one command at a time; finally it proves what was announced in the second lesson, namely that this property is recognised only by comparing several runs with one another.

## A contended document {#conteso}

Anna works at the secret level, Bruno at the confidential one, and both of them need a confidential document: Anna reads it, Bruno updates it. The two operations respect the properties of Bell and LaPadula, because Anna reads lower down and Bruno writes at his own level. So that the text does not change while it is being read, the system locks the document when Anna opens it and frees it when she closes it. A request to write receives the answer `done` if the document is free, `busy` if it is open.

The adversary is a program started by Anna, a Trojan horse that knows a secret and wants to hand it to Bruno. To transmit the digit 1 it opens the document, to transmit 0 it leaves it closed; Bruno attempts a write at agreed intervals, and in the answers he reads the secret one digit at a time. Every access is lawful, and no content has gone down a level. A means that carries information without having been provided for this purpose is called a **covert channel**.

```figura nome=confronto
The same succession of commands in two runs, on the left in full and on the right without the commands of Anna. The transparent casing indicates the lock, the words in front of Bruno the answer that he has received. In red the answer that is different in the other run. In the last two moments the reader gives way.
```

## The definition {#definizione}

A system is described by a **machine**, with a set of states, an initial state and a set of commands, each of which belongs to a person. The command $a$ leads from the state $q$ to a determined state, written $q \cdot a$. A command of Bruno also receives an **answer**, which depends on the command and on the state in which it is given. Every state is supposed to be reachable from the initial one, since the others can be removed.

Given a succession $w$ of commands, $v(w)$ indicates the answers that Bruno receives from it, in order, and $p(w)$ the succession that remains when the commands of Anna are removed.

**Definition.** Anna **does not interfere** with Bruno if for every succession $w$

$$v(w) = v(p(w))$$

Bruno receives, that is, the answers that he would have received if Anna had done nothing. All the successions that differ only in the commands of Anna look the same to him, and no computation carried out on the answers allows him to tell them apart, however well he knows the system. In the contended document a single case is enough to refute the condition: if $w$ is made of the opening and of a write, $v(w)$ contains `busy` and $v(p(w))$ contains `done`.

The definition does not name documents, reads or levels, and it applies to every pair of people between whom information must not pass. It holds for integrity too: as in the model of Biba the parts are exchanged, and one requires that whoever is not trusted should not interfere with whoever relies on the system.

## One command at a time {#svolgimento}

The successions are infinite, and the definition does not say how to check them. A condition on single commands is needed, like the one that the basic theorem supplies for secure states.

**Proposition 1.** Let $\sim$ be an equivalence relation between the states with the following three properties.

- If $q \sim q'$, every command of Bruno receives the same answer in $q$ and in $q'$.
- If $q \sim q'$ and $b$ is a command of Bruno, then $q \cdot b \sim q' \cdot b$.
- If $a$ is a command of Anna, then $q \sim q \cdot a$ for every state $q$.

Then Anna does not interfere with Bruno.

*Proof.* Let $q$ be the state reached with $w$ and $q'$ the one reached with $p(w)$. One proves by induction on the length of $w$ that $q \sim q'$ and that the answers received are the same. If $w$ is empty the two states coincide. If a command of Bruno is added to $w$, it is added to $p(w)$ as well: the first property gives the same answer, the second two equivalent states. If a command $a$ of Anna is added, $p(w)$ does not change, and the third property gives $q \cdot a \sim q \sim q'$. ∎

The result is called the **unwinding theorem**, and goes back to an article by Goguen and Meseguer of 1984; the form adopted here is close to that of Rushby. The relation says which states Bruno cannot tell apart, and finding it is the task of whoever designs the system. The next proposition shows that, if the condition is respected, a suitable relation always exists, and that in the finite case it can be computed. Write $q \approx q'$ when every succession of commands of Bruno alone receives the same answers starting from $q$ and starting from $q'$.

**Proposition 2.** Anna does not interfere with Bruno if and only if $q \approx q \cdot a$ for every state $q$ and for every command $a$ of Anna. If there are $n$ states, this is ascertained by examining at most $n^2$ pairs.

*Proof.* The relation $\approx$ is an equivalence and has the first two properties: a succession that told $q \cdot b$ from $q' \cdot b$, preceded by $b$, would tell $q$ from $q'$. If it has the third as well, Proposition 1 gives non-interference. Conversely, suppose that Anna does not interfere with Bruno; let the state $q$ be reached with $w$, and let $u$ be a succession of commands of Bruno. Since $p(wau) = p(wu)$, the answers to $wau$ are those to $wu$, and in particular those given to $u$ coincide, which start in the first case from $q \cdot a$ and in the second from $q$.

For the second part one begins with the pairs $(q, q \cdot a)$, and from every pair one obtains others by running the same command of Bruno on both states. There are at most $n^2$ pairs, and the examination ends. The condition is false if and only if in one of them a command of Bruno receives two different answers. ∎

For the access matrix the corresponding question was undecidable, because the commands could create subjects without limit. Here the number of states is fixed, and the answer is obtained in a time that grows like a polynomial. If the states can be infinite the question becomes undecidable again: it is enough to take a machine that reveals Anna’s action to Bruno only after a given program has halted.

## Giving way {#passo}

The contended document is corrected by establishing that it is the reader who waits. When Bruno asks to write while Anna is reading, the write is accepted, the reading is interrupted, and Anna has to begin it again. Bruno always receives `done`, and the relation that declares all the states equivalent has the three properties. Information now passes from Bruno to Anna, who learns that the write has taken place, and this direction is allowed.

Rules of this kind have been studied for databases that contain different levels. In the locks described in 1992 by McDermott and Jajodia a read from above never delays a write from below, and the lock of whoever is reading turns into a signal that the reading must be repeated. The cost falls on whoever works at the higher level, who in some variants may have to begin again an unlimited number of times.

## A property of several runs {#iperproprieta}

The second lesson proved that no set of states characterises confidentiality. For non-interference more can be said. Of every run let the commands be recorded, and the answers given to Bruno.

**Proposition 3.** No set $E$ of runs is such that a system satisfies non-interference if and only if all its runs belong to $E$.

*Proof.* Suppose that $E$ exists, and let $r$ be any run of the contended document. Consider a second system, which accepts the same commands, gives to the first command of Bruno the first of the answers that appear in $r$, to the second the second and so on, and always answers `done` when these are used up. Its answers depend only on how many commands Bruno has given, and non-interference is satisfied; all its runs therefore belong to $E$, and among them there is $r$. Since $r$ was arbitrary, every run of the contended document belongs to $E$, and it too ought to satisfy non-interference, which is false. ∎

The answer `busy` reveals nothing in a system that gives it in any case; it reveals something in one that, without Anna, would have answered otherwise. The reader will meet here again the safe of the first lesson of the Foundations, with its answers innocent one by one and revealing all together. It follows that a control which observes a run while it takes place, and stops it when it leaves an allowed set, cannot enforce exactly this property. It can enforce a stricter condition, and this is what the model of Bell and LaPadula does. Rushby proved that its rules are sufficient when the answers and the effects of a command depend only on objects that whoever gives it can read, and the command changes only objects to which they can write. In the contended document the object that was overlooked is the lock: Anna changes it and Bruno learns its value, and no level assigned to the lock allows both things.

The properties that concern sets of runs have been called **hyperproperties** by Clarkson and Schneider. Non-interference is among the simplest, because two runs are enough to refute it. These can take place side by side, in a system composed of two copies of the first, and the question becomes whether a state can be reached in which the answers differ: it is the form of the questions that the laboratory can treat.

The trick deserves a comment: to speak of two runs one places them side by side inside a single larger run, and a question about sets of runs comes down to the level of a question about one, at the price of doubling the system. In the program the document appears twice. In `real` both Anna and Bruno act, in `purged` Bruno alone, and in each copy Bruno makes the same request. The copies have nothing in common, so that it does not matter which one goes first.

```esempio
// The same document in two copies: in the first Anna acts as well, in the second Bruno alone.

// Anna works at the secret level, Bruno at the confidential one.
subject anna, bruno;
// The document in the whole run, and in the one without the commands of Anna.
object real, purged;
// To be allowed to view and to edit, to be reading, to have written, to have been refused.
right views, edits, reads, wrote, refused;

// Anna can act only in the first copy.
anna views real;
// Bruno acts in both.
bruno edits real, purged;

// Whoever can view the document opens it.
command open(p, f)
  if p views f
  then p reads f;
// Whoever wants to write while somebody is reading is refused.
command refuse(p, q, f)
  if p edits f
  and q reads f
  and not p wrote f
  then p refused f;
// If Anna is not reading, the request to write is accepted.
command write(p, f)
  if p edits f
  and not anna reads f
  and not p refused f
  then p wrote f;

// Bruno must not be refused where, without Anna, he would have been accepted.
never bruno refused real
  and bruno wrote purged;
// The opposite must not happen either.
never bruno wrote real
  and bruno refused purged;
```
```uscita
never bruno refused real and bruno wrote purged | violazione 3
never bruno wrote real and bruno refused purged | nessuna
```

## Meaning and limits {#limiti}

The definition includes covert channels together with the others, provided that the answers of the machine contain everything that can be observed. Its limits derive from this.

- **Time.** If Bruno measures how long he waits, the duration is part of the answer and must be written in the machine. A description that neglects it can satisfy the condition while the real system transmits; channels of this type will be the subject of module 3.
- **Severity.** A system that encrypts a message of Anna and delivers it to Bruno violates the condition, because the encrypted text depends on the message. The same holds for a declassification. For these cases Rushby and others have studied policies in which information can go down only through an established intermediary.
- **Choice and composition.** If the system can react to the same command in several ways, the definition must be extended, and the extensions that have been proposed are not equivalent. McCullough moreover showed that by joining systems that satisfy it one can obtain one that violates it, when the messages that are waiting occupy a limited space.

The next lesson applies the same definition to programs, and shows how a compiler can guarantee it by examining their text.

## Exercise: The reader gives way {#passo_ceduto}

The program contains the two copies of the document, a right `stopped`, which remembers the interrupted reading, and three more properties: Anna must not read a document that has been changed, Bruno’s write must be able to interrupt her reading, and it must remain possible where Anna is absent as well. Let the reader correct the commands so that all the properties are respected.

```inizio
// Bruno is refused when Anna is reading.
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;

anna views real;
bruno edits real, purged;

command open(p, f)
  if p views f
  and not bruno wrote f
  then p reads f;
command refuse(p, q, f)
  if p edits f
  and q reads f
  and not p wrote f
  then p refused f;
command write(p, f)
  if p edits f
  and not anna reads f
  and not p refused f
  then p wrote f;

never bruno refused real
  and bruno wrote purged;
never bruno wrote real
  and bruno refused purged;
never anna reads f
  and bruno wrote f;
possible anna stopped real
  and bruno wrote real;
possible bruno wrote purged;
```
```soluzione
// Bruno always writes; if Anna is reading, the reading is interrupted.

// The people, the two copies and the rights of before.
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
// Anna can act only in the first copy.
anna views real;
// Bruno acts in both.
bruno edits real, purged;

// Whoever can view the document opens it, as long as it has not changed.
command open(p, f)
  if p views f
  and not bruno wrote f
  then p reads f;
// The document is free, and Bruno writes.
command write(p, f)
  if p edits f
  and not anna reads f
  then p wrote f;
// The document is open: Bruno writes, and whoever was reading is told to begin again.
command overtake(p, q, f)
  if p edits f
  and q reads f
  then p wrote f
  and not q reads f
  and q stopped f;

// The five properties are respected.
never bruno refused real
  and bruno wrote purged;
never bruno wrote real
  and bruno refused purged;
never anna reads f
  and bruno wrote f;
possible anna stopped real
  and bruno wrote real;
possible bruno wrote purged;
```
```sbagliata
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
anna views real;
bruno edits real, purged;
command open(p, f) if p views f and not bruno wrote f then p reads f;
command write(p, f) if p edits f and not anna reads f then p wrote f;
never bruno refused real and bruno wrote purged;
never bruno wrote real and bruno refused purged;
never anna reads f and bruno wrote f;
possible anna stopped real and bruno wrote real;
possible bruno wrote purged;
```
```sbagliata
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
anna views real;
bruno edits real, purged;
command open(p, f) if p views f and not bruno wrote f then p reads f;
command write(p, f) if p edits f then p wrote f and anna stopped f;
never bruno refused real and bruno wrote purged;
never bruno wrote real and bruno refused purged;
never anna reads f and bruno wrote f;
possible anna stopped real and bruno wrote real;
possible bruno wrote purged;
```
```sbagliata
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
anna views real;
bruno edits real;
command open(p, f) if p views f and not bruno wrote f then p reads f;
command refuse(p, q, f) if p edits f and q reads f and not p wrote f then p refused f;
command overtake(p, q, f) if p edits f and q reads f then p wrote f and not q reads f and q stopped f;
never bruno refused real and bruno wrote purged;
never bruno wrote real and bruno refused purged;
never anna reads f and bruno wrote f;
possible anna stopped real and bruno wrote real;
possible bruno wrote purged;
```
```suggerimento
As long as there is a rule that refuses Bruno when Anna is reading, the first property is violated. Removing that rule alone would leave Bruno waiting, and waiting is in its turn an answer.
```
```suggerimento
In place of `refuse` write a command with the same variables, for the document that `q` is reading: it must insert `p wrote f` and `q stopped f`, and take away `q reads f`.
```

## Question: An encrypted message {#cifrato}

Anna entrusts a message to the system, which encrypts it and transmits it over a network observed by Bruno. Why is non-interference violated, what does Bruno learn even if the encryption cannot be broken, and in which ways can the desired guarantee be made precise?

```risposta
If Anna sends nothing, nothing passes over the network. The presence of an encrypted text is therefore enough to tell the two runs apart, and the condition is violated even before its content is considered. With an encryption that cannot be broken Bruno does not obtain the message, and he learns nonetheless that Anna has transmitted, when, and approximately how much.

Part of the loss can be removed: if the system transmits texts of equal length at fixed intervals, with empty messages when Anna is silent, the traffic no longer depends on her. There remains the content, which changes with the message, and the definition, which compares the answers symbol by symbol, considers it a difference.

The ways of making the guarantee precise are of two kinds. One can allow the passage through an intermediary, the cipher, and require non-interference for every other way, entrusting the remaining part to the intermediary. Or one can replace equality with the impossibility of telling the two texts apart in a reasonable time, which is the definition proper to modern cryptography.
```

## Problem: A counter {#contatore}

A counter contains a number from $0$ to $N - 1$ and starts from $0$; after $N - 1$ it begins again from $0$. The command of Anna increases it by $k$. Bruno has two commands: `advance` increases it by $1$, without giving any news, and `read` answers with the remainder of the division of the counter by $m$, where $m$ is a divisor of $N$. Let the reader determine for which $k$ Anna does not interfere with Bruno. Suppose then that $N$ is $6$, $k$ is $2$, and that `read` says only whether the counter is at least $3$: show that from the initial state the first reading after a command of Anna reveals nothing, and that Anna interferes nonetheless.

```svolgimento
**The remainder.** Let $q \sim q'$ when $q$ and $q'$ have the same remainder in the division by $m$. The relation is an equivalence, and has the first property of Proposition 1 by definition. It has the second, because increasing both by $1$ keeps the remainders equal; this holds also when the counter begins again from $0$, given that $N$ is subtracted, which is a multiple of $m$. The third requires that $q$ and $q + k$ have the same remainder, and this happens if and only if $m$ divides $k$. In that case Anna does not interfere.

If $m$ does not divide $k$, give from the initial state the command of Anna, and then `read`. The answer is the remainder of $k$, which is different from $0$; without the command of Anna it would be $0$. The condition is therefore necessary and sufficient.

**The threshold.** From the state $0$ the command of Anna leads to $2$, and in both states `read` answers that the counter is less than $3$. If however Bruno advances by $1$ before reading, he finds $3$ with the command of Anna and $1$ without it, and the answers differ.

The example shows why Proposition 1 requires the second property. The relation that joins the states with the same immediate answer has the first and is not enough: among the states that look the same there are some that Bruno tells apart by going on.
```
