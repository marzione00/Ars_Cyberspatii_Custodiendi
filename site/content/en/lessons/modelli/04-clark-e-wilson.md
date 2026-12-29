---
titolo: The model of Clark and Wilson
obiettivo: Protect data by means of verified procedures, recognise why an authorisation binds three terms and why separating duties requires memory, and distinguish what a system can check from what remains with people.
simbolo: varco
fonti: D. D. Clark, D. R. Wilson, A Comparison of Commercial and Military Computer Security Policies, 1987 | P. Hall, On Representatives of Subsets, 1935 | M. Bishop, Computer Security: Art and Science, 2003, §6.4 | R. Anderson, Security Engineering, 3rd ed., 2020, §12.2
---
The previous lesson closed on the endorsement of data: the model of Biba entrusts it to trusted subjects, and does not say which checks they must carry out. Companies faced the problem long before computers. In double-entry bookkeeping every sum is written in two places, and two accounts that do not agree reveal an error: it is a deliberate redundancy, like the one the lesson on Shannon found in languages, put at the service of whoever checks rather than whoever deciphers; whoever orders goods, whoever records their arrival and whoever pays for them are different people. In 1987 David Clark and David Wilson, a computer scientist and an accountant, compared these customs with the military policies and derived from them a model that gives up levels.

This lesson sets out its rules; it shows why the authorisation must bind three terms, and why the separation of duties requires remembering the past; finally it finds in the theory of computation the reason why some rules remain entrusted to people. The cases can be tried in the laboratory, with the language of permissions.

## Constrained data and procedures {#procedure}

The data whose correctness is essential are called **constrained**, and must satisfy some **integrity constraints**. For the accounts of a bank it can be

$$D + Y - W = T$$

where $D$ is the sum of the deposits of the day, $Y$ the total of the accounts on the previous evening, $W$ the sum of the withdrawals and $T$ the present total. A state that satisfies the constraints is called **valid**. A **verification procedure** ascertains that the state is valid. A **transformation procedure** modifies the data, and must preserve validity: starting from a valid state, every run of it that ends leads to a valid state. While it is in progress the constraints can be violated, because whoever transfers a sum takes it from one account before adding it to the other. The procedures are therefore run one at a time, or in such a way that the result is the same.

**Proposition 1.** If the initial state is valid, if every transformation procedure preserves validity and if the constrained data change only through these procedures, run one at a time, the state at the end of each is valid.

*Proof.* One proceeds by induction on the number of the procedures run. The initial state is valid. If the one that precedes a procedure is valid, so is the one that follows it, and until the next one the data do not change. ∎

The argument is that of the basic theorem of Bell and LaPadula, and McLean’s observation holds for it, according to which induction preserves any property. Here, however, the property has a meaning independent of the model, because the constraints are written by those who know the business, and each of the hypotheses is entrusted to somebody who answers for it.

## Nine rules {#regole}

The hypotheses of the proposition become rules, divided into two groups. Those of **certification**, marked with C, are ascertained by people; those of **enforcement**, marked with E, are imposed by the system at every request.

| Rule | Content |
|---|---|
| C1 | the verification procedures ascertain that all the constrained data are valid |
| C2 | every transformation procedure preserves the validity of the data for which it is certified |
| C3 | the authorisations respect the separation of duties |
| C4 | every procedure adds to a log what is needed to reconstruct the operation |
| C5 | a procedure that receives unconstrained data transforms them into valid data or refuses them |
| E1 | a procedure modifies only the data for which it is certified |
| E2 | a person starts a procedure on certain data only if authorised to do so |
| E3 | whoever starts a procedure is first authenticated |
| E4 | only whoever certifies a procedure can change its authorisations, and cannot run it |

Rule C5 answers the question that Biba had left open. The process that endorses the data is certified once, and the system applies it to every piece of data that arrives.

## Three terms together {#terne}

To apply rule E2 the system keeps a list of **triples**, made of a person, a procedure and some data. An access matrix would seem simpler: a procedure is a subject too, and it would be enough to write which procedures each person can start and which data each procedure can modify. In the example a single procedure writes to two registers. Anna must use it for the orders, Bruno for the payroll.

```esempio
// Two clerks use the same procedure, each for their own register.

// The people, and the procedure: it acts too, and is therefore a subject.
subject anna, bruno, post;
// The two registers.
object orders, payroll;
// To start a procedure, to be able to modify a register, to have modified it.
right runs, changes, altered;

// Both can start the procedure.
anna, bruno runs post;
// The procedure is certified for both registers.
post changes orders, payroll;

// The system checks the two pairs, one independently of the other.
command use(p, t, d)
  if p runs t and t changes d
  then p altered d;

// Anna takes care of the orders.
never anna altered payroll;
// Bruno takes care of the payroll.
never bruno altered orders;
```
```uscita
never anna altered payroll | violazione 1
never bruno altered orders | violazione 1
```

Each of the two pairs is lawful, and their combination is not. A third relation, between the people and the data, solves this case, as the first exercise asks to show. In general it is not sufficient.

**Proposition 2.** There are sets of triples that cannot be represented with three relations of pairs, between people and procedures, between procedures and data, between people and data, by authorising a triple when its three pairs are present.

*Proof.* Let the triples $(a, t, d)$, $(a, u, e)$ and $(b, t, e)$ be authorised, where $a$ and $b$ are people, $t$ and $u$ procedures, $d$ and $e$ data. The relations must contain all their pairs, and among these $(a, t)$, which comes from the first triple, $(a, e)$, which comes from the second, and $(t, e)$, which comes from the third. The triple $(a, t, e)$, which is not among those authorised, then turns out to be allowed as well. ∎

Three friends can know each other two by two without ever having been together in the same room: the three pairwise relations are true, and the three-way fact never happened. The proposition says the same of authorizations, and the whole, here, cannot be derived from the parts taken two at a time. The remedies are two. One can keep the list of the triples, as the model prescribes, or introduce a subject for every pair of person and procedure. The triples thus become pairs, between these new subjects and the data, and the access matrix is sufficient again. This is what is obtained in Unix by preparing distinct copies of the same procedure, each with its own users.

## Separating duties {#compiti}

The **separation of duties** requires that a delicate operation pass through at least two people, so that a fraud demands an agreement. It is **static** when the duties belong to groups separated once and for all; it is **dynamic** when each person can perform every duty, provided that they do not perform two for the same file. The second adapts better to work, and requires memory: what is allowed depends on what has been done. The language represents it with rights that remember the actions carried out.

```esempio
// An invoice must be entered and then approved, and the two duties belong to different people.

// Two clerks.
subject anna, bruno;
// The invoice.
object invoice;
// To be able to deal with it, to have entered it, to have approved it.
right clerk, entered, approved;

// Both can perform the two duties.
anna, bruno clerk invoice;

// Whoever is authorised enters the invoice.
command enter(p, f)
  if p clerk f
  then p entered f;
// Whoever is authorised approves an invoice that somebody has entered.
command approve(p, q, f)
  if p clerk f and q entered f
  then p approved f;

// Nobody must perform both duties.
never p entered f and p approved f;
// It must be possible to approve the invoice.
possible p approved f;
```
```uscita
never p entered f and p approved f | violazione 2
possible p approved f | possibile 2
```

The first property is violated, because nothing says that the two people are distinct. A rule that only adds rights cannot remedy it.

**Proposition 3.** In a system whose commands test only the presence of rights, and remove none, consider a state in which a person can enter a file. If from that state one can arrive at having it approved by that person, one can also arrive at a state in which the same person has performed both duties.

*Proof.* Let the person first enter the file. The state that results contains all the rights of the previous one and the one that remembers the entry. As was seen in the first lesson, adding rights never prevents a command that was possible before: the succession that led to the approval can therefore still be run, and its end also contains the entry, which nobody has removed. ∎

What is needed is therefore a condition on the absence of a right, such as `not p entered f`, which the model of Harrison, Ruzzo and Ullman does not admit, or a command that takes something away from whoever has performed the first duty. The second exercise asks to correct the program, and the search shows that the order of the operations matters too.

## Certifying and enforcing {#certificare}

Why some rules are entrusted to people is understood by examining the most demanding one, C2.

**Proposition 4.** No procedure establishes, for every program and for every constraint, whether the program preserves validity.

*Proof.* Take the constraint $x = 0$. Given a program $P$ without inputs, which does not touch $x$, build the program that runs $P$ and then assigns to $x$ the value 1. If $P$ halts, the new program leads from a valid state to one that is not; if $P$ does not halt, it never ends, and the condition is respected. The procedure would then decide the halting of $P$, which is impossible. ∎

The rules of enforcement ask instead to consult a list at every request, and this is always possible. The distinction between the two groups, which Clark and Wilson derived from experience, thus corresponds to a boundary between what a system can ascertain by itself and what in general it cannot. The authors recommended reducing certifications to a minimum, because they are complex and prone to error. For procedures of a restricted form, or accompanied by a proof that a program is able to check, a part of the work passes from the first group to the second.

## Meaning and limits {#limiti}

The model protects the consistency of the data, and three questions remain outside it.

- **The truth of the data.** A deposit recorded on the wrong account preserves the total, as Anderson observes, and no constraint detects it. The constraints express relations among the data, and the correspondence with the facts requires external checks, for example counting the money.
- **Agreement between people.** The separation of duties presupposes that those who perform them do not come to an agreement, and that two people correspond to two names. Whoever administers the system and can create a fictitious user gets around it alone.
- **Work that stops.** If Anna and Bruno both enter the invoice, in the corrected program neither of them can approve it any longer. The property `possible` says that the approval is reached from the initial state, and is silent on what happens after an unfavourable choice.

The next lesson returns to confidentiality, and defines it through what an observer can notice.

## Exercise: Two registers {#registri}

The program is that of the triples, with two more properties: Anna must be able to modify the orders and Bruno the payroll. Let the reader correct the authorizations and the command so that all the properties are respected, without changing the people, the procedure and the registers.

```inizio
// Two clerks use the same procedure, each for their own register.
subject anna, bruno, post;
object orders, payroll;
right runs, changes, altered;

anna, bruno runs post;
post changes orders, payroll;

command use(p, t, d)
  if p runs t and t changes d
  then p altered d;

never anna altered payroll;
never bruno altered orders;
possible anna altered orders;
possible bruno altered payroll;
```
```soluzione
// A third relation says which register each person takes care of.

// The people, the procedure and the registers as before.
subject anna, bruno, post;
object orders, payroll;
// The new right is assigned.
right runs, changes, altered, assigned;

// The two relations as before.
anna, bruno runs post;
post changes orders, payroll;
// The relation between the people and the data.
anna assigned orders;
bruno assigned payroll;

// The command checks the three pairs.
command use(p, t, d)
  if p runs t and t changes d and p assigned d
  then p altered d;

// Each person modifies their own register, and only that.
never anna altered payroll;
never bruno altered orders;
possible anna altered orders;
possible bruno altered payroll;
```
```sbagliata
subject anna, bruno, post;
object orders, payroll;
right runs, changes, altered;
anna runs post;
post changes orders;
command use(p, t, d) if p runs t and t changes d then p altered d;
never anna altered payroll;
never bruno altered orders;
possible anna altered orders;
possible bruno altered payroll;
```
```suggerimento
The two relations present say who can start the procedure and what it can modify. The one between the people and the registers is missing.
```
```suggerimento
Declare a fourth right, for example `assigned`, write which register belongs to each person, and add the condition to the command.
```

## Exercise: Two people {#persone}

Let the reader correct the commands of the invoice so that nobody can perform both duties, whatever the order of the operations, and so that approval remains possible.

```inizio
// An invoice must be entered and then approved, and the two duties belong to different people.
subject anna, bruno;
object invoice;
right clerk, entered, approved;

anna, bruno clerk invoice;

command enter(p, f)
  if p clerk f
  then p entered f;
command approve(p, q, f)
  if p clerk f and q entered f
  then p approved f;

never p entered f and p approved f;
possible p approved f;
```
```soluzione
// Each command checks that the same person has not already performed the other duty.

// The people, the invoice and the rights as before.
subject anna, bruno;
object invoice;
right clerk, entered, approved;

// Both can perform the two duties.
anna, bruno clerk invoice;

// Whoever has approved the invoice can no longer enter it.
command enter(p, f)
  if p clerk f and not p approved f
  then p entered f;
// Whoever has entered it cannot approve it.
command approve(p, q, f)
  if p clerk f and q entered f and not p entered f
  then p approved f;

// The two properties are respected.
never p entered f and p approved f;
possible p approved f;
```
```sbagliata
subject anna, bruno;
object invoice;
right clerk, entered, approved;
anna, bruno clerk invoice;
command enter(p, f) if p clerk f then p entered f;
command approve(p, q, f) if p clerk f and q entered f and not p entered f then p approved f;
never p entered f and p approved f;
possible p approved f;
```
```sbagliata
subject anna, bruno;
object invoice;
right clerk, entered, approved;
anna, bruno clerk invoice;
command enter(p, f) if p clerk f then p entered f;
command approve(p, q, f) if p clerk f and q entered f and p is not q then p approved f;
never p entered f and p approved f;
possible p approved f;
```
```suggerimento
The condition `p is not q` asks that another person has entered the invoice, and does not exclude that whoever approves has entered it too.
```
```suggerimento
After correcting `approve`, follow the violation that remains: whoever approves can enter afterwards. The condition is needed in both commands.
```

## Question: Who certifies {#certificatore}

Rule E4 forbids whoever certifies a procedure to run it. Which abuse does it prevent, to which principle does it correspond, and why does rule C4 remain necessary even when E4 is respected?

```risposta
Whoever can certify a procedure and then start it has the whole system at their disposal alone: they write a program that transfers money to their own account, declare it correct, authorise themselves to use it and run it. Every check of enforcement is passed, because the list of the triples says that the operation is allowed.

The rule is a separation of duties applied to the mechanism itself. It distinguishes who establishes what is lawful from who carries out the operations, and makes the authorisations mandatory in the sense of Bell and LaPadula, because those who use them cannot change them.

It remains possible that whoever certifies makes a mistake, or comes to an agreement with whoever runs. Against these cases there is no prevention, and one must be able to reconstruct what happened: the log required by C4, to which one can only add, allows a third person to recognise the damage and to attribute it.
```

## Problem: Enough people {#sufficienti}

A file requires $k$ operations, which must be carried out by $k$ different people, and each person is authorised for some operations. Let the reader say under which condition the file can be completed, and build an assignment with three people and three operations in which for every operation there is somebody authorised, and the file cannot be completed. Finally let the reader show that, even when the condition is satisfied, a wrong choice at the beginning can block the file, and say when this never happens.

```svolgimento
**The condition.** To complete the file means to choose for every operation an authorised person, without repetitions. If the choice is possible, however one takes $j$ operations there are at least $j$ people authorised to carry out at least one of them, namely those chosen. Philip Hall’s theorem, of 1935, states that the condition is also sufficient: if it holds for every group of operations, the choice exists.

**An insufficient assignment.** Let Anna be the only one authorised for the first two operations, and all three people for the third. For every operation there is somebody, but to the first two corresponds a single person, and the group made of them violates the condition.

**A wrong choice.** Let Anna be authorised for both operations of a file that has two, and Bruno only for the first. The condition holds, because Bruno can carry out the first and Anna the second. If, however, Anna carries out the first, the second is left with nobody.

**When it never happens.** If every person is authorised for all the operations and there are at least $k$ people, at every step fewer than $k$ have been engaged, and at least one is left free. More generally it is enough that for every operation there are at least $k$ authorised people: the other operations engage at most $k - 1$ of them.
```
