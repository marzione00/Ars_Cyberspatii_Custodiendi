---
titolo: The access matrix
obiettivo: Describe who can do what and how permissions change, and establish when one can foresee whether a right will end up in the wrong hands.
simbolo: tabella
fonti: B. W. Lampson, Protection, 1971 | G. S. Graham, P. J. Denning, Protection: Principles and Practice, 1972 | M. A. Harrison, W. L. Ruzzo, J. D. Ullman, Protection in Operating Systems, 1976 | A. K. Jones, R. J. Lipton, L. Snyder, A Linear Time Algorithm for Deciding Security, 1976 | M. A. Harrison, W. L. Ruzzo, Monotonic Protection Systems, 1978 | M. V. Tripunitara, N. Li, The Foundational Work of Harrison-Ruzzo-Ullman Revisited, 2006 | M. Bishop, Computer Security: Art and Science, 2003, §§2.1–2.4, 3.1–3.3 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §4.3
---
Can an office regulation be a computer? The question sounds like a joke, and the answer of this lesson is that a rich enough regulation is even a universal computer, and carries with it all the limits Turing discovered for computers. Before getting there it pays to look closely at an ordinary office.

Whoever owns a document can usually allow a colleague to read it, and the colleague, according to the rules of the system, may or may not be able to pass the permission on. Each concession is lawful and is decided by somebody who had the right to decide it; their succession, however, can lead to a state that nobody had foreseen or wanted. The question then arises whether, given the rules and the initial distribution of the permissions, it is possible to establish in advance if a certain person will ever be able to obtain a certain right.

The question was put in mathematical form in 1976 by Michael Harrison, Walter Ruzzo and Jeffrey Ullman, who gave it a negative answer: for rules of a general form no procedure decides it. This lesson sets out their model, a case in which the prediction is possible, the proof of the general case and what can be concluded from it.

## The matrix {#matrice}

In 1971 Butler Lampson proposed to represent permissions by a table, which Graham and Denning made precise the following year. There are a set $S$ of **subjects**, which act, a set $O$ of **objects**, which are acted upon, and a finite set $R$ of **rights**. A subject can in turn be the object of an action, and therefore $S \subseteq O$. The **access matrix** $a$ associates with every subject $s$ and every object $o$ the set of the rights that the first has over the second,

$$a[s, o] \subseteq R$$

| | Anna | Bruno | report |
|---|---|---|---|
| Anna | | sends | owns, reads, writes |
| Bruno | | | reads |

Systems do not keep the table, which is largely empty, and store its parts. A column, that is, the list of those who can access an object, is called an **access control list**; a row, that is, the list of what a subject can do, gathers its **capabilities**. The first form answers at once the question of who reads a document, the second that of what a program can do, and each makes the question of the other laborious.

## The commands {#comandi}

The state of the system is the triple $(S, O, a)$, and changes only through **commands**. A command has some parameters, a condition and a body. The condition requires the presence of some rights in some cells; the body is a succession of primitive operations, of which there are six: entering a right into a cell, deleting it, creating a subject or an object, destroying them. The rule described at the beginning is written as follows:

| Command | Condition | Body |
|---|---|---|
| grant(p, q, f) | owns in $a[p, f]$ | enter reads into $a[q, f]$ |
| create(p, f) | none | create the object $f$; enter owns, reads and writes into $a[p, f]$ |

A condition cannot require the absence of a right. The restriction, which seems marginal, has a consequence used further on: adding rights to a state never prevents a command that was possible before.

A command is said to **leak** the right $r$ if it enters $r$ into a cell that did not contain it. An initial state is **safe with respect to** $r$ if no succession of commands leaks $r$. The definition calls a leak even the concession wanted by the owner, and for this reason, before applying it, the subjects that are trusted are removed from the matrix: the question becomes whether the right can reach somebody without their participation.

## A case that can be decided {#decidibile}

A system is **mono-operational** if the body of every command contains a single operation. For these systems a leak can be foreseen, because the successions to be examined are finite in number.

**Proposition.** In a mono-operational system with $n$ rights, if $r$ can leak, a succession of length

$$k \leq n \, (|S| + 1)(|O| + 2) + 3$$

is enough to make it leak.

*Proof.* Consider a shortest succession, whose last command enters $r$ into a cell $x$ that does not contain it. No earlier command leaks $r$, otherwise one could stop before; and none enters $r$ where it already is, because it could be omitted. Before the last command, therefore, $r$ is never entered.

Remove the operations that delete and destroy, with a single exception: if $x$ contained $r$ in the initial state, keep the first command that deletes it from $x$. An object destroyed and then created again is treated as a new object, with another name. Every state of the reduced succession contains, cell by cell, the rights of the corresponding state, and since the conditions test only presences every command can still be run. The last one still leaks $r$, given that $r$ has not been entered by any other.

All the subjects created can be replaced by the first, and all the objects by the first: the resulting cell contains the union of the rights of the cells that it replaces, and the conditions continue to hold. There remain at most two creations, one command that deletes and the entries, each of which adds a right to a cell that does not have it. The cells are at most $(|S| + 1)(|O| + 2)$, and each can receive $n$ rights. ∎

It is therefore enough to try all the successions within that length. The exception introduced in the proof is indispensable. Take a subject $s$, an object $o$ with $a[s, o] = \{q, r\}$, and two commands: the first deletes $r$ from a cell, the second enters it where $q$ is present. The right leaks in two steps, by deleting it and putting it back; if the commands that delete are excluded, it never leaks. The proof of 1976, repeated in many textbooks among which that of Bishop, removed all the deletions, and the error was pointed out by Mahesh Tripunitara and Ninghui Li only thirty years later. The statement remains true.

## The general case {#teorema}

If a command can contain several operations, prediction becomes impossible.

**Theorem (Harrison, Ruzzo, Ullman).** There is no procedure that, given any system, an initial state and a right $r$, establishes whether the state is safe with respect to $r$.

*Proof.* It is shown that such a procedure would decide the halting of Turing machines. Let a machine be given with final state $f$, which may be supposed never to try to leave the tape on the left. The rights of the system are the symbols of the tape, the states of the machine and two marks, *own* and *end*. To every cell visited corresponds a subject $s_i$: the symbol it contains is a right of $s_i$ over itself, and the state is a right over itself of the subject under the head. The mark *own* in $a[s_i, s_{i+1}]$ indicates which cell follows, *end* in $a[s_k, s_k]$ which is the last.

Every instruction of the machine becomes a command. If in the state $q$ with the symbol $X$ it writes $Y$, moves to the left and passes to the state $p$, the command with parameters $s$ and $t$ is

| Condition | Body |
|---|---|
| own in $a[t, s]$; $q$ and $X$ in $a[s, s]$ | delete $q$ and $X$ from $a[s, s]$; enter $Y$ into $a[s, s]$ and $p$ into $a[t, t]$ |

The move to the right is analogous, with own in $a[s, t]$. If, however, the head is on the last cell, the following one does not exist yet, and a second command is needed:

| Condition | Body |
|---|---|
| end, $q$ and $X$ in $a[s, s]$ | delete end from $a[s, s]$; create the subject $t$; enter own into $a[s, t]$, end and the blank symbol into $a[t, t]$; go on as in the move to the right |

In every reachable state a single subject has a state of the machine as a right, and its symbol is only one: at most one command can be run, and it is the one that imitates the next step. The matrix thus reproduces the computation step by step, and the right $f$ leaks if and only if the machine reaches the final state. A procedure that decided safety with respect to $f$ would decide halting, which is impossible. ∎

```figura nome=turing
A Turing machine and the matrix that imitates it. Above, the tape, with the head in ice; below, the matrix, with the rows of the subjects and the columns of the objects. In ice the cells just changed, in red the one in which the right f has leaked.
```

The proof is an isomorphism in the most literal sense. To every configuration of the machine corresponds a state of the matrix, to every step a command, and whoever looked only at the matrix would see, without knowing it, a Turing machine at work, with rights in the role of symbols and subjects in that of the cells of the tape. The regulation was not written to compute; it computes because its form allows it, and the question of security thereby inherits the undecidability of halting. The proof makes essential use of the creation of subjects, which provides a tape without limit, and of commands with several operations, which change symbol and state together.

## Where the boundary runs {#confine}

The set of the unsafe states can in any case be listed, by trying the successions of commands in order of length: a leak, if there is one, is sooner or later found. It is the situation met with protocols, where the search for an attack with an unlimited number of sessions is semidecidable and security is not. By restricting the rules, prediction becomes possible again in some cases.

| Restriction | Is safety decidable? |
|---|---|
| one operation per command | yes |
| no creation | yes, but the problem is complete for **PSPACE** |
| no command deletes or destroys | no, not even with at most two conditions per command |
| as above, with at most one condition per command | yes |
| fixed rules for taking and granting rights (*take-grant*) | yes, in time linear in the size of the graph |

The last row concerns a particular system, studied in the same year by Anita Jones, Richard Lipton and Lawrence Snyder, in which the commands are four and do not depend on the case. The difference is that between a question about all systems and a question about a given system: the theorem excludes the first, and leaves the second open.

The laboratory applies the second row of the table. Its language of permissions writes the commands of Harrison, Ruzzo and Ullman except those that create, and the search examines all the reachable states: for the names declared the answer is final. The example takes up the situation described at the beginning. Every step is lawful, and the document arrives at a person to whom Anna would not have entrusted it.

```esempio
// A document passes from hand to hand, always between people who trust one another.

// The people.
subject anna, bruno, carla;
// The document.
object report;
// To read the document, and to trust somebody.
right reads, trusts;

// At the start only Anna reads the document.
anna reads report;
// Anna trusts Bruno.
anna trusts bruno;
// Bruno trusts Carla.
bruno trusts carla;

// Whoever reads a document can show it to those they trust.
command share(p, q, f)
  if p reads f and p trusts q
  then q reads f;

// Anna does not trust Carla, who should not read the document.
never carla reads report;
```
```uscita
never carla reads report | violazione 2
```

## Meaning and limits of the result {#limiti}

It does not follow from the theorem that the security of permissions is out of reach. What follows is that designers must choose: either rules simple enough for their consequences to be foreseen, or freer rules, whose consequences will have to be watched. Operating systems in fact follow the first way, with a few fixed commands, and the models that impose levels and flows, which the next lesson will treat, add to them constraints that no subject can remove.

The notion of safety used here concerns, moreover, the matrix, and not the program that applies it. Bishop observes that a system can be safe in this sense and still allow, through an error in the call that deletes a document, the reading of any other document: the right has never leaked, and the check has been bypassed. Finally, what a subject does with a piece of information after having lawfully read it remains outside. Whoever can read one document and write another can copy its content, without anything changing in the matrix.

## Question: Lists and capabilities {#liste}

An employee leaves an organisation, and on the same day it is discovered that a confidential document has been read by too many people. Which of the two representations of the matrix, by columns or by rows, makes each of the two necessary interventions easier, and why?

```risposta
To remove every permission from the employee one needs the row of the matrix that corresponds to them. With capabilities it is gathered in a single place; with lists those of all the objects must be examined, and one oversight leaves an access open.

To know who reads the document and to restrict access to it one needs the column. With lists it is already there, beside the document; with capabilities one has to look among those of all the subjects, and if these can be copied from one subject to another even finding them is difficult. The two representations contain the same information and differ in the cost of the questions, so that many systems keep the lists as reference and derive from them capabilities of short duration.
```

## Problem: A right that goes backwards {#take_grant}

In the *take-grant* system a state is a graph, whose edges are labelled with sets of rights. A subject $x$ with the right $t$ over $z$ can **take** every right that $z$ possesses; a subject $z$ with the right $g$ over $x$ can **grant** it every right that it possesses; every subject can **create** a new vertex and have over it the rights it wants. Let $x$ and $z$ be two subjects, and suppose that $z$ has $t$ over $x$ and a right $\alpha$ over $y$. The edge allows $z$ to take from $x$, in the direction opposite to the desired one. Let the reader show that, if the two cooperate, $x$ can obtain $\alpha$ over $y$.

```svolgimento
An intermediate vertex is needed, over which both have a right. Four steps are enough.

1. $x$ creates a vertex $v$, with the rights $t$ and $g$ over it.
2. $z$ has $t$ over $x$, and takes from $x$ the right $g$ over $v$.
3. $z$ now has $g$ over $v$ and possesses $\alpha$ over $y$: it grants to $v$ the right $\alpha$ over $y$.
4. $x$ has $t$ over $v$, and takes from $v$ the right $\alpha$ over $y$.

The direction of the edge between two subjects is therefore irrelevant when they cooperate. If $x$ were an object, the first and the fourth step would not be possible, because an object does not act: on this asymmetry depends the general condition that decides, in linear time, who can obtain what.
```
