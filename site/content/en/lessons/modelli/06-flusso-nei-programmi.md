---
titolo: The flow of information in programs
obiettivo: Recognise the two ways by which a program transmits a secret, derive from non-interference the rules with which a compiler checks them, prove that they are enough, and establish what a check of this kind must refuse and what it neglects.
simbolo: flusso
fonti: J. S. Fenton, Memoryless Subsystems, 1974 | D. E. Denning, A Lattice Model of Secure Information Flow, 1976 | D. E. Denning, P. J. Denning, Certification of Programs for Secure Information Flow, 1977 | D. Volpano, G. Smith, C. Irvine, A Sound Type System for Secure Flow Analysis, 1996 | A. Sabelfeld, A. C. Myers, Language-Based Information-Flow Security, 2003 | A. Askarov, S. Hunt, A. Sabelfeld, D. Sands, Termination-Insensitive Noninterference Leaks More Than Just a Bit, 2008 | A. Russo, A. Sabelfeld, Dynamic vs. Static Flow-Sensitive Security Analysis, 2010 | M. Bishop, Computer Security: Art and Science, 2003, §§16.1–16.4
---
I propose a small challenge to the reader: to write a program that copies a secret number into a public variable without the secret ever appearing on the right of an assignment. It seems impossible, since every value that arrives in a variable must come from somewhere; let the reader look for the solution before finding it a few paragraphs below, where a one-line loop supplies it. The challenge contains the difficulty of this lesson: a secret travels not only inside values, but also inside decisions.

In the previous lesson non-interference was ascertained by comparing pairs of states, and the procedure requires that the states be finite in number. Those of a program are usually too many to be examined, and can be infinite. In 1977 Dorothy and Peter Denning proposed to entrust the check to the compiler, which reads the text only once and does not run it. The proof that their rules are enough, with respect to a definition of non-interference, was given in 1996 by Dennis Volpano, Geoffrey Smith and Cynthia Irvine.

This lesson follows the same path. It distinguishes the two ways by which a secret passes from one variable to another; it adapts the definition to programs; it states the rules and proves their correctness; finally it shows why every check of this kind refuses harmless programs as well, and why it is carried out before the run.

## Two ways {#vie}

A program is made of assignments, choices and loops. A level is associated with every variable, taken from a lattice like that of Bell and LaPadula; in the examples there are two levels, secret and public. Whoever observes knows the text of the program, and reads the public variables before and after the run.

With the assignment `y := x` the value of $x$ passes into $y$, and the flow is called **explicit**. The following program verifies an access code, and none of its assignments names the code.

```esempio
// A program compares the secret code with a guess, and answers.

// The code not to be revealed.
secret pin;
// The guess and the answer, which everybody can read.
public guess, answer;

// Which of the two assignments is carried out depends on the code.
if pin = guess
  then answer := 1;
  else answer := 0;

// The compiler must accept the program.
certified;
// With the same guess, the answer must always be the same.
same results;
```
```uscita
certified | violazione 2
same results | violazione 2
```

The answer depends on the code, because which assignment is carried out depends on it. This flow is called **implicit**. With a loop it can carry a whole number: if $n$ starts from $0$, `while n < x do n := n + 1;` copies $x$ into $n$ without $x$ ever appearing on the right of an assignment.

## The definition {#definizione}

A **memory** assigns a value to every variable. Whoever is authorised at the level $\ell$ sees the variables whose level is dominated by $\ell$; two memories $\mu$ and $\nu$ that give the same value to all of these are called equivalent for $\ell$, written $\mu \sim_\ell \nu$.

**Definition.** A program **does not interfere** if, for every level $\ell$, from two memories equivalent for $\ell$, starting from which it halts, it arrives at memories that are still equivalent for $\ell$.

It is the definition of the previous lesson, applied to a single command. The initial values that the observer does not see play the part of the commands of Anna, the final variables that the observer sees that of the answers to Bruno. The clause on halting is a concession, of which more will be said below.

## The rules of the compiler {#regole}

Let $\ell(x)$ indicate the level of a variable. The level $\ell(e)$ of an expression, or of a condition, is the lowest among those that dominate the levels of all its variables. The **context** of a statement is the lowest among the levels that dominate those of all the conditions, of choice or of loop, within which it lies; outside every condition it is the lowest level of the lattice.

**Rule.** An assignment `x := e` in the context $c$ is accepted if $\ell(e) \leq \ell(x)$ and $c \leq \ell(x)$. A program is accepted if all its assignments are.

The first condition concerns explicit flows, the second implicit ones. The compiler knows the context as it enters choices and loops, and one reading of the text is enough for it. In the program of the access code the context of the two assignments is secret and `answer` is public: both are refused.

**Proposition 1.** An accepted program does not interfere.

*Proof.* Fix a level $\ell$, and call visible what is dominated by it. A remark is needed first: if the context $c$ of a statement is not visible, running it changes no visible variable. Every assignment `x := e` that it contains has in fact a context that dominates $c$, and by the rule $c \leq \ell(x)$; if $x$ were visible, $c$ would be so too.

One now proves that every accepted statement leads from equivalent memories to equivalent memories, by induction on the number of steps of the first run.

An assignment to a variable that is not visible does not change what is seen. If `x := e` assigns to a visible variable, the rule gives $\ell(e) \leq \ell(x) \leq \ell$: the variables of $e$ are all visible, they have the same values in the two memories, and in both of them $x$ receives the same value. For two successive statements the hypothesis is applied first to the one and then to the other.

For a choice or a loop two cases are distinguished. If the condition is visible, it has the same outcome in the two memories, the runs take the same way, and the hypothesis applies to what remains to be run. If it is not visible, the runs can take different ways; the inner statements however have a context that is not visible, and by the initial remark neither of the two runs changes a visible variable. ∎

The two passages of the proof have the form of the properties of Bell and LaPadula, as Volpano and Smith themselves noted: an expression does not read higher than its own level, a statement does not write lower than its own context. The subjects have become statements, and the check takes place before they act.

## What a check must refuse {#precisione}

The program `y := x; y := 0;` is refused, although the final value of $y$ is always $0$. The rules could be refined, and the defect would be reduced without disappearing.

**Proposition 2.** For programs that compute with integers without limit, no procedure accepts all and only those that do not interfere.

*Proof.* Let $P$ be a program that assigns an initial value to every variable before using it, and that contains neither the secret variable $x$ nor the public variable $y$. Consider the program that runs $P$ and then `y := x`. If $P$ halts, two initial memories that differ only in $x$ lead to different values of $y$, and the program interferes. If $P$ does not halt, there are no runs to compare, and the definition is respected. The procedure would therefore decide whether $P$ halts, which is impossible. ∎

A correct compiler that always gives an answer therefore refuses some harmless programs, and whoever wrote them must find another that is equivalent; the first exercise proposes a case. In the laboratory the numbers go from $0$ to $7$, and all the runs can be compared: the outcome of the rules and that of the comparison appear side by side, and one sees when they differ.

## Checking during the run {#etichette}

One might hope to be more precise by observing the program while it is being run. The level is then associated with the values in place of the variables: whoever receives a value takes its level, raised to that of the conditions in progress, and at the end only what turns out to be public is published. The following program transmits the secret all the same.

```esempio
// The secret arrives in y, and a check on the statements that are run does not notice it.

// A secret number.
secret x;
// Two public variables.
public y, z;

// At the start y is 0.
y := 0;
// And z is 0 as well.
z := 0;
// If the secret is 0, z becomes 1.
if x = 0
  then z := 1;
// If z has stayed at 0, y becomes 1.
if z = 0
  then y := 1;

// The compiler must accept the program.
certified;
// The public results must not depend on the secret.
same results;
```
```uscita
certified | violazione 1
same results | violazione 2
```

| Statement | if $x$ is $0$ | if $x$ is not $0$ |
|---|---|---|
| `z := 1` | run: $z$ is $1$ and becomes secret | not run: $z$ is $0$ and stays public |
| `y := 1` | not run: $y$ is $0$ | run, with a public condition: $y$ is $1$ |
| at the end | $y$ turns out public and is $0$ | $y$ turns out public and is $1$ |

When $x$ is not $0$, what reveals it is the assignment that is missing. It is Sherlock Holmes’s dog that did not bark in the night: the revealing fact is what did not happen, and whoever watches only what happens cannot notice it. Whoever follows a single run does not know what would have happened in the other, and this is what Proposition 3 of the previous lesson led one to expect; the compiler, which reads both branches, does know. A check during the run is possible if the levels of the variables are fixed and a forbidden assignment is ignored, as in the machine described by Fenton in 1974; it accepts more programs than the compiler, because it judges only what is run. If on the other hand the levels follow the values, Russo and Sabelfeld proved in 2010 that no check limited to the run is at once correct and as permissive as an analysis of the text that follows the values in the same way.

## The secret and halting {#arresto}

The definition compares only runs that halt. In the following program the loop repeats a statement that changes nothing, and the compiler accepts it.

```esempio
// The program halts only if the guess is right.

// The secret code.
secret pin;
// The guess.
public guess;

// A code different from the guess repeats the loop for ever.
while pin != guess
  do pin := pin;

// The compiler must accept the program.
certified;
// The runs that halt must give the same public results.
same results;
// The code must not decide whether the program halts.
same halting;
```
```uscita
certified | nessuna
same results | nessuna
same halting | violazione 2
```

Whoever waits for the end of the program, and does not see it arrive, concludes that the guess was wrong. In this way a run reveals at most whether the secret belongs to a certain set. A program that publishes some results during the computation can reveal more; Askarov, Hunt, Sabelfeld and Sands proved in 2008 that, if it is accepted, it cannot do better than somebody who tries the secrets one by one. A stricter rule, the subject of the problem that closes the lesson, eliminates this way as well, at the price of other programs refused.

## Meaning and limits {#limiti}

The rules transform a property of pairs of runs into a condition on the text, which is checked in one reading. Three questions remain outside them.

- **Quantity.** The verification of a code must answer after all, and nobody would give it up because the compiler refuses it. One guess distinguishes two sets of codes, while `y := x` distinguishes them all; the rules treat the two cases in the same way. The languages that adopt them, like Jif, which extends Java, allow exceptions declared in the text, for whose advisability whoever writes them is answerable.
- **What lies beneath the program.** The time of the computation and the traces left in the memory of the machine do not appear in the text, and two runs with the same results can differ in this. Module 3 will deal with it.
- **Trust in the compiler.** The guarantee presupposes that the check is carried out as it is described, and that the program in operation is the one that was examined.

The part on models ends here. Module 2 will take up its controls again in the form that they assume in an operating system.

## Exercise: A superfluous passage {#passaggio}

The program adds a bonus to a secret salary and makes the bonus public. It also uses `total` as a temporary store, and the compiler refuses it, although its final value reveals nothing. Let the reader write a program that gives all the variables the same final values, and that is accepted.

```inizio
// The public variable total contains the salary for a moment.
secret salary;
public bonus, total;

total := salary + bonus;
salary := total;
total := bonus;

certified;
same results;
```
```soluzione
// The salary no longer passes through a public variable.

// The salary, the bonus and the variable to be published.
secret salary;
public bonus, total;

// The sum stays in the secret variable.
salary := salary + bonus;
// The bonus becomes public.
total := bonus;

// The two properties are respected.
certified;
same results;
```
```sbagliata
secret salary;
public bonus, total;
total := bonus;
certified;
same results;
```
```sbagliata
secret salary;
public bonus, total;
salary := salary + bonus;
total := salary;
total := bonus;
certified;
same results;
```
```suggerimento
The Rules tab shows which assignment is refused. It receives a secret value, and the variable on the left is public.
```
```suggerimento
A variable can appear on the right and on the left of the same assignment: `salary` can receive the sum directly.
```

## Exercise: The distance from the code {#distanza}

The program measures by how much the code exceeds the guess, and writes it in the secret variable `gap`, which is $0$ if the code does not exceed it. In doing so it changes `guess`, which at the end reveals the code. Let the reader rewrite it so that `gap` receives the same value and `guess` keeps the initial one.

```inizio
// The loop takes guess up to the code.
secret pin, gap;
public guess;

gap := 0;
while guess < pin do {
  guess := guess + 1;
  gap := gap + 1;
}

certified;
same results;
```
```soluzione
// The loop changes only the secret variable.

// The code, the distance and the guess.
secret pin, gap;
public guess;

// The distance starts from 0.
gap := 0;
// It grows until, added to the guess, it reaches the code.
while guess + gap < pin
  do gap := gap + 1;

// The two properties are respected.
certified;
same results;
```
```sbagliata
secret pin, gap;
public guess;
gap := pin - guess;
certified;
same results;
```
```sbagliata
secret pin, gap;
public guess;
gap := 0;
while guess < pin do { guess := guess + 1; gap := gap + 1; }
guess := guess - gap;
certified;
same results;
```
```suggerimento
The context of the statements in the loop is secret, because the condition reads `pin`. Only secret variables can be changed there.
```
```suggerimento
The sum `guess + gap` takes the place of `guess` in the condition. Alternatively the loop can be avoided, by distinguishing the case in which the code exceeds the guess.
```

## Question: Stopping with a message {#errore}

A check during the run, in which the levels of the variables are fixed, meets a forbidden assignment. Let the reader compare three behaviours: stopping the program with a message that everybody can read; ignoring the assignment and going on; ignoring it and noting the event in a log.

```risposta
The message reveals that the statement was reached, and therefore the outcome of the conditions that contain it. If the program is `if x = 0 then y := 1;`, with $x$ secret and $y$ public, the message appears when $x$ is $0$ and only then: the check itself has become a channel. Stopping the program without saying anything is not enough, because the public results that follow would be missing, and their absence would say the same thing: it is the passage through halting, which the definition neglects.

If the assignment is ignored, $y$ keeps its own value in both cases and the runs remain indistinguishable. It is the choice of Fenton’s machine. The program however no longer computes what its author intended, and nobody is told.

The log allows one to notice it, provided that its level dominates that of the conditions in progress: it will be read only by those who were already authorised to know $x$. A log that everybody can consult is equivalent to the message.
```

## Problem: Loops without secrets {#cicli}

Let a third rule be added: the condition of a loop has the lowest level of the lattice, and so does the context in which the loop lies. Let the reader prove that an accepted program, from two memories equivalent for a level $\ell$, halts in both cases or in neither, and then give a harmless program, which always halts, accepted by the first two rules and refused by the third.

```svolgimento
**The proof.** One shows that, if a statement halts starting from $\mu$, it also halts starting from every $\nu$ equivalent for $\ell$; exchanging the two memories gives the thesis. One proceeds by induction on the number of steps of the first run.

An assignment always halts. For two successive statements, the first halts from $\nu$ too by hypothesis, and by Proposition 1 it leaves equivalent memories; the hypothesis then applies to the second.

Let a choice be given. If its condition is visible, it has the same outcome in the two memories, and the hypothesis applies to the branch that is run. If it is not visible, the branches have a context that is not visible, and hence is not the lowest, which is dominated by every level. By the third rule they contain no loops, and without loops every run ends.

Let a loop be given. Its condition has the lowest level, and is visible for every $\ell$: it has the same outcome in the two memories. If it is false, both runs end. If it is true, the hypothesis applies first to the body, then to the rest of the loop, which in the first run requires fewer steps.

**The refused program.** Let $x$ be secret. The program `while x > 0 do x := x - 1;` always halts, after a number of steps equal to the initial value of $x$, and leaves $x$ at $0$. The first two rules accept it, because it assigns only to a secret variable; the third refuses it, because the condition of the loop reads $x$. The result is obtained with `x := 0`, which all the rules accept, and which also has the advantage of always requiring the same time.
```
