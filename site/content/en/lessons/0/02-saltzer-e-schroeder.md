---
titolo: The principles of Saltzer and Schroeder
obiettivo: Recognise in the eight principles of Saltzer and Schroeder the ideas of simplicity and restriction, examine three of them through an argument, a program and a calculation, and use them as their authors meant them, that is, as warnings.
simbolo: varco
fonti: J. H. Saltzer, M. D. Schroeder, The Protection of Information in Computer Systems, Proceedings of the IEEE 63 (9), 1975, §I.A.3 | M. Bishop, Computer Security: Art and Science, 2003, §§13.1–13.2 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §1.4 | R. E. Smith, A Contemporary Look at Saltzer and Schroeder’s 1975 Design Principles, 2012 | R. Anderson, Security Engineering, 3rd ed., 2020, §22.4.1.3 | A. Shamir, How to Share a Secret, 1979
---
Here is a doorkeeper’s riddle. We must write, for the keeper of a library, the list that decides who may enter. We can list the people admitted and turn away the rest; or list the people excluded and admit the rest. Suppose we forget a name. In which of the two cases shall we find out, and who will point it out to us? Let the reader think about it for a moment: the answer contains the first of the eight principles of this lesson, and an idea that runs through the whole site.

In September 1975 Jerome Saltzer and Michael Schroeder, of MIT, published in the *Proceedings of the IEEE* a long tutorial article on the protection of information in computers. Its first part collects eight design principles, which extend a list of five that Saltzer had drawn the year before from the experience of Multics. The authors warn that the principles are not absolute rules and serve above all as warnings: a design that violates one deserves a closer look. They are heuristics: no secure system is derived from them, and with their help one notices where to look. According to a survey by Richard Smith in 2012, textbooks that present a list of principles usually give the one of 1975.

We shall present the eight principles, examine three of them more closely, with an argument, a program and a calculation, and see why they can come into conflict with one another.

## Eight principles {#principi}

| Principle | What it asks for |
|---|---|
| Economy of mechanism | a small and simple mechanism, because the errors that open unwanted access do not show up in normal use and are found only by inspecting it |
| Fail-safe defaults | access is granted on the basis of an explicit permission, and in its absence it is refused |
| Complete mediation | every access to every object is checked, also during start-up, recovery and maintenance |
| Open design | protection does not depend on the ignorance of the adversary, and the secret lies in keys and passwords |
| Separation of privilege | a mechanism that requires two keys, entrusted to different people, is more robust than one that requires one |
| Least privilege | every program and every user works with only the privileges that the task requires |
| Least common mechanism | the mechanisms shared by all users are few, because each of them is a possible path for information |
| Psychological acceptability | the interface is easy to use and matches the idea that the user has of protection |

The authors add two principles that, in their judgement, apply only in part: the **work factor**, which compares the cost of circumventing a mechanism with the resources of the adversary, and **compromise recording**, which gives up preventing a violation and only makes it visible. Matt Bishop traces the eight principles to two ideas, **simplicity** and **restriction**: the first limits what can go wrong, the second the power of whoever acts.

## The error that gets noticed {#predefinite}

Let us go back to the riddle. Saltzer and Schroeder attribute to Edward Glaser, in 1965, the argument for fail-safe defaults. A policy establishes the set $A$ of the pairs formed by a subject and an object for which access is allowed. Whoever implements it can list the pairs in $A$ and refuse the others, or list the excluded pairs and allow the others. Suppose that a pair is missing from the list by mistake. In the first case a lawful access is refused, in the second a forbidden access is granted.

The two consequences differ in who observes them, and here lies the answer. The refused access strikes a legitimate user, who has an interest in reporting it, and the error is soon corrected. The granted access shows itself only to whoever attempts what is forbidden, as a rule the adversary, who has no reason to report it, and in normal use it remains invisible. It is the asymmetry of the previous lesson applied to the designer’s errors: the absence of reports says something about errors of the first kind and almost nothing about those of the second. A system, in other words, receives news of its own defects only from those who have an interest in giving it.

The same choice decides the fate of a new object. With the list of permissions it remains inaccessible until someone grants a right; with the list of exclusions it is accessible to everyone until someone thinks of excluding them.

## Checking every access {#mediazione}

Complete mediation concerns in particular the outcome of a check kept for later use. For Saltzer and Schroeder every proposal of this kind should be examined with suspicion, and when authority changes the outcomes kept must be updated systematically. Bishop gives an example in Unix systems. A process that opens a file receives, if it has the permission, a **descriptor**, and the subsequent reads present the descriptor without further checks. If the owner withdraws the permission after the opening, the process goes on reading. The descriptor is a photograph of the permission taken at the opening, and a photograph does not age along with its subject.

The language of permissions describes the situation with four rights, and the search finds the violation.

```esempio
// A process opens a file, the owner withdraws its permission, and the process goes on reading.

// The owner of the file and the process.
subject owner, proc;
// The file.
object diary;
// To own, to be allowed to read, to hold an open descriptor, to have read since the last revocation.
right owns, reads, holds, saw;

// The owner owns the file.
owner owns diary;
// At the start the process may read the file.
proc reads diary;

// The permission is checked at the opening, and the descriptor keeps the outcome.
command open(p, f)
  if p reads f
  then p holds f;
// A read presents the descriptor and checks nothing else.
command read(p, f)
  if p holds f
  then p saw f;
// The owner withdraws the permission, and earlier reads no longer count.
command revoke(o, p, f)
  if o owns f
  then not p reads f and not p saw f;

// Nobody reads the file without the permission.
never p saw f and not p reads f;
// Whoever has the permission can read.
possible p saw f;
// The permission can be withdrawn from a process that has already opened the file.
possible p holds f and not p reads f;
```
```uscita
never p saw f and not p reads f | violazione 3
possible p saw f | possibile 2
possible p holds f and not p reads f | possibile 2
```

The process opens the file, the owner revokes the permission and the process reads. The third property shows that the revocation succeeds: the matrix is updated, and the descriptor ignores it. Checking the permission at every read has a cost, and Stallings and Brown observe that file systems rarely pay it; the exercise asks you to do so. The same principle requires a secure way of establishing where every request comes from, a problem that module 2 will tackle.

## Restricting {#restrizione}

Least privilege has two advantages for Saltzer and Schroeder: it limits the damage of an accident or an error, and it reduces the interactions among privileged programs, so that when a privilege is misused the programs to be examined are few. The military rule of need to know is a case of it. Applying it requires rights that are fine enough. Bishop observes that in Unix the root user escapes every check, and that whoever makes backups with its powers can therefore also delete the files: whoever need only photocopy the archive receives, along with the photocopier, the match. Anderson reports that on Android phones no small share of developers ask for more permissions than they need, out of ignorance or confusion.

Separation of privilege, which the authors attribute to Roger Needham, in 1973, makes an access depend on two conditions, like the two keys of a safe-deposit box or the two officers who must agree to launch a nuclear weapon. The keys can be entrusted to different people, and then no single error, deception or betrayal is enough any longer. It is the separation of duties of the lesson on Clark and Wilson, and the problem at the bottom of the page measures its gain and its cost. Stallings and Brown record a second meaning for the same name: dividing a program into parts, each with only the privileges of its own task.

## Small mechanisms, not shared {#semplice}

Economy of mechanism arises from an observation of the two authors: an error that grants undue access does not disturb whoever uses the system normally, and is found only by examining the mechanism line by line, which is possible if the mechanism is small. Bishop shows that the greatest danger lies in the interfaces between the parts, and his example deserves to be told slowly, because it contains a symbol with two meanings. The mail program sendmail read its configuration from a file compiled from a text, and trusted the checks of the compiler. If the compiler accepted a name as the default user, such as `daemon`, while sendmail expected a number, the conversion of the name failed and returned 0, which in Unix is the number of the administrator: mail was delivered with its powers. The same zero meant “conversion failed” at the level of the function that produced it and “administrator” at the level of the system that received it. Each part was correct according to its own assumptions, and the error lay in the difference between them.

Least common mechanism concerns what several users share. Between a function placed in the kernel of the system, common to all, and a library procedure, which each uses as its own, Saltzer and Schroeder recommend the second: whoever is not satisfied with its verification can replace it or do without it, while a common mechanism must satisfy every user. A shared mechanism is moreover a possible path between users, even when nobody foresaw it. The processor’s cache memory, common to the programs running on the same machine, is the channel of the attacks that module 3 will examine.

## What remains secret {#aperto}

Open design corresponds for computers to the rule that Auguste Kerckhoffs laid down in 1883 for military ciphers, and which the part Origins will examine: the system must be able to fall into the hands of the enemy without harm. Bishop recalls a violation of it. The CSS system, which protected films on DVD from copying, kept its algorithm secret; in 1999 a Norwegian group reconstructed it from a playback program that contained a key in the clear, and from then on every disc could be decrypted. A secret algorithm is a secret that travels inside every copy of the program, and hence a secret distributed in millions of specimens.

The work factor turns a secret into a cost. The two authors’ example is a password of four letters: the combinations are $26^4 = 456\,976$, too many for someone who must type them at a terminal and few for a program that tries a million a second, which needs less than half a second. The lesson on risk will take up the comparison between the cost of the attack and the value of what is protected. Compromise recording corresponds instead to the log, to which one can only append, required by Clark and Wilson.

## Meaning and limits {#limiti}

The principles are not theorems, and some contradict each other. Complete mediation asks for checks to be repeated, economy of mechanism for them to be kept small; least privilege asks for rights to be granted one at a time, psychological acceptability for whoever is working not to be interrupted too often, as the question at the bottom of the page shows. Rules that contradict each other work like forces pulling in different directions, and the design is the point of balance that the designer chooses. This is why the authors presented them as warnings.

Their fortune, too, has been uneven. According to Smith, least privilege, fail-safe defaults and separation of privilege have entered common practice; economy of mechanism has found little room in a market that asks for new features, and complete mediation has been eroded by the distribution of systems over networks. Most of the principles passed into the evaluation criteria of the United States Department of Defense, published in 1985 and known as the Orange Book. Module 2 will meet two of them again in the reference monitor, which must intervene at every access and be small enough to be verified.

## Exercise: A revoked permission {#revoca}

Let the reader change the mediation program so that nobody reads the file without permission and whoever has the permission can read. The descriptor belongs to the process, and the owner of the file cannot close it: the revocation must leave it open.

```inizio
// A process opens a file, the owner withdraws its permission, and the process goes on reading.
subject owner, proc;
object diary;
right owns, reads, holds, saw;

owner owns diary;
proc reads diary;

command open(p, f)
  if p reads f
  then p holds f;
command read(p, f)
  if p holds f
  then p saw f;
command revoke(o, p, f)
  if o owns f
  then not p reads f and not p saw f;

never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```soluzione
// Every read checks the current permission, besides the descriptor.

// The owner, the process, the file and the rights as before.
subject owner, proc;
object diary;
right owns, reads, holds, saw;

// The owner owns the file.
owner owns diary;
// At the start the process may read the file.
proc reads diary;

// The opening checks the permission and hands over the descriptor.
command open(p, f)
  if p reads f
  then p holds f;
// A read asks for the descriptor and, once more, for the permission.
command read(p, f)
  if p holds f and p reads f
  then p saw f;
// The revocation withdraws the permission and leaves the descriptor open.
command revoke(o, p, f)
  if o owns f
  then not p reads f and not p saw f;

// The three properties hold.
never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```sbagliata
subject owner, proc;
object diary;
right owns, reads, holds, saw;
owner owns diary;
proc reads diary;
command open(p, f) if p reads f then p holds f;
command read(p, f) if p holds f then p saw f;
command revoke(o, p, f) if o owns f then not p reads f and not p holds f and not p saw f;
never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```sbagliata
subject owner, proc;
object diary;
right owns, reads, holds, saw;
owner owns diary;
proc reads diary;
command open(p, f) if p reads f then p holds f;
command read(p, f) if p holds f then p saw f;
command revoke(o, p, f) if o owns f and not p holds f then not p reads f and not p saw f;
never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```suggerimento
The descriptor keeps the outcome of a check made at the opening. It pays to look for the command that should repeat it.
```
```suggerimento
Closing the descriptor or refusing to revoke an open file makes the third property unreachable. What remains is to change the condition of the read.
```

## Question: Every permission at installation {#consenso}

In the early versions of Android an application declared the rights it needed, and the user, in order to use it, had to approve all of them at installation. Which principles did the scheme respect in appearance, which one did it violate, and what limit does the remedy adopted later have?

```risposta
In appearance it respected fail-safe defaults and least privilege: no access without an explicit permission, and every permission decided by the user. It violated psychological acceptability. The decision came when the user only wanted to install, it was all or nothing, and it concerned rights that the user could not assess. Anderson reports that in 2012 only 17 per cent of users paid attention during installation, and 3 per cent could answer basic questions about what was going on. A permission approved out of habit limits nothing, and least privilege remained on paper.

In 2015 Android 6 moved to asking for approval at the first use of a resource, when the request makes sense to whoever receives it. The remedy has the opposite limit: requests that are too frequent produce the same habit. Between the two principles there is no point that satisfies both of them fully, and the designer has to choose where to stop.
```

## Problem: Two keys out of three {#soglia}

A delicate operation requires keys entrusted to different people. Each person, independently of the others, is willing to misuse their key with probability $p$ and is available when needed with probability $q$. Compare three schemes: a single key, two keys both required, any two keys out of three. For each, let the reader compute, with $p = 0.05$ and $q = 0.9$, the probability that the operation can be performed by misuse and the probability that it can be performed when needed. Then prove that the third scheme improves both with respect to the first whenever $p < 1/2$ and $q > 1/2$, and say which assumption makes the result possible.

```svolgimento
**The probabilities.** With one key the two probabilities are $p$ and $q$. With two keys required both people are needed, and the probabilities are $p^2$ and $q^2$. With two keys out of three it suffices that at least two people out of three are in the required condition; for a probability $x$ one has

$$f(x) = 3x^2(1 - x) + x^3 = 3x^2 - 2x^3$$

| Scheme | Misuse | Availability |
|---|---|---|
| one key | $0.05$ | $0.9$ |
| two keys out of two | $0.0025$ | $0.81$ |
| two keys out of three | $0.00725$ | $0.972$ |

The second row divides the probability of misuse by twenty and loses one in ten of the occasions on which the operation could be performed. The third divides it by almost seven and increases availability.

**The comparison.** One has

$$f(x) - x = x\,(1 - x)\,(2x - 1)$$

and for $0 < x < 1$ the first two factors are positive. Hence $f(x) < x$ when $x < 1/2$ and $f(x) > x$ when $x > 1/2$. With $x = p < 1/2$ misuse becomes less probable, with $x = q > 1/2$ availability grows. The same function thus pushes small values towards zero and large ones towards one, like a lens that sharpens blurred images. John von Neumann used it in 1956 to build reliable circuits from unreliable components, with an organ that takes the majority of three inputs.

**The assumption.** The calculation multiplies probabilities, that is, it assumes that the three people are independent. An adversary who can bribe or coerce all of them together, or a single event that makes all of them unreachable, such as a failure in the building where they work, cancels the advantage: it is the assumption that the first lesson speaks of, and it must be declared. Adi Shamir showed in 1979 how to divide a key into $n$ parts, any $k$ of which suffice to rebuild it while $k - 1$ reveal nothing.
```
