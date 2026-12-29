---
titolo: Access control lists and capabilities
obiettivo: Compare the two forms of the access matrix in real systems, recognise the confused deputy, and understand why a capability, which designates the object and grants the right at once, avoids it, and where it meets its limits.
simbolo: catena
fonti: N. Hardy, The Confused Deputy (or why capabilities might have been invented), ACM Operating Systems Review 22 (4), 1988 | J. B. Dennis, E. C. Van Horn, Programming Semantics for Multiprogrammed Computations, Communications of the ACM 9 (3), 1966 | W. E. Boebert, On the Inability of an Unmodified Capability Machine to Enforce the *-Property, 7th DoD/NBS Computer Security Conference, 1984 | D. D. Redell, R. S. Fabry, Selective Revocation of Capabilities, 1974 | R. N. M. Watson, J. Anderson, B. Laurie, K. Kennaway, Capsicum: Practical Capabilities for UNIX, USENIX Security, 2010 | M. Bishop, Computer Security: Art and Science, 2003, §15.2 | R. Anderson, Security Engineering, 3rd ed., 2020, §§6.2.2–6.2.4, 6.4.3
---
At a theatre cloakroom whoever leaves a coat receives a numbered token, and at the end of the evening the coat goes back to whoever presents the token: the attendant does not ask for a name. At the entrance of a private party the opposite happens, and the doorman looks for the guest's name in a list. The two keepers solve the same problem with inverted structures, and each has its own way of failing. The token changes hands without anyone noticing; the list obeys anyone who can pronounce the right name, even on behalf of others. This lesson examines the two ways of failing, and the second will turn out to be subtler than the first.

The lesson on the access matrix showed that systems keep either its columns, the **access control lists**, or its rows, the **capabilities**. Here the difference is seen from the side of a running program. With lists, the program designates an object by its name, and the system looks in the list to see whether the identity the program works for appears there. With capabilities, the program presents a protected object, handed out by the system, that designates the object and at the same time says what may be done with it: Bishop observes that without the capability the program cannot even name the object in a way that gives it access. Jack Dennis and Earl Van Horn proposed the term in 1966.

Unix uses lists in a reduced form, with three groups of permissions for the owner, the group and everyone else. Anderson notes that lists contain the names of users and not of programs, while many problems have three dimensions: who, with which program, on which data. Unix answers with the *setuid* bit, which runs a program with the rights of its owner, and programmers often use it with the most powerful owner, the administrator. Unix also contains capabilities, though: a **file descriptor**, returned by the system after checking the list, keeps designating the same file even if the file is deleted and another takes its name, and keeps granting access even if the list changes.

## The confused deputy {#vice}

In 1988 Norm Hardy told of an episode at Tymshare, a company that sold computing time, about eleven years earlier. A compiler recorded statistics on language usage in a file of its own directory, and to write it the compiler held the licence on the files of that directory. Whoever used the compiler could give the name of a file for debugging output. The billing file was in the same directory. Someone gave its name, the system saw that the compiler could write that file, and the billing information was lost.

```esempio
// The Tymshare compiler writes statistics into its own directory, and whoever uses it chooses the file for debugging output.

// Whoever uses the compiler, and the compiler.
subject user, fort;
// The billing file and the statistics file, in the compiler's directory, and a file of the person.
object bill, stat, out;
// Being able to write a file, having named it to the compiler, having written debugging output into it.
right writes, names, filled;

// The licence on its own directory lets the compiler write the billing file.
fort writes bill;
// The same licence lets it write the statistics.
fort writes stat;
// The person can write their own file.
user writes out;

// The person names any file for debugging output.
command name(f)
  then user names f;
// The system lets the named file be written if the right belongs to whoever started the compiler.
command debug(f)
  if user names f and user writes f
  then fort filled f;
// It also lets it be written if the right belongs to the compiler.
command debugsys(f)
  if user names f and fort writes f
  then fort filled f;
// Whoever holds the licence writes the statistics.
command stats(c)
  if c writes stat
  then c filled stat;

// The billing file must not be overwritten.
never fort filled bill;
// Debugging output must be able to reach the person's file.
possible fort filled out;
// The statistics must be writable.
possible fort filled stat;
```
```uscita
never fort filled bill | violazione 2
possible fort filled out | possibile 2
possible fort filled stat | possibile 1
```

The search finds the violation in two commands. Hardy observes that no line of the compiler was wrong: the compiler works for two masters, with part of the rights of each, and has no way to say which it intends to use when it opens a file. Checking for the name of the billing file is not enough, because the directory holds other sensitive files and more will be added; Hardy recalls that the rules for opening a file, exception after exception, had grown to fourteen logical operators. Anderson calls every situation of this kind a **confused deputy**: a program acts on behalf of another, its authority comes from both, and it exceeds the authority of the caller. Logicians distinguish the use of a word from its mention: whoever writes “London has six letters” mentions the word, whoever writes “London is on the Thames” uses it to point at the city. The compiler's client mentions a file, and the compiler, opening it with its own rights, turns that mention into a use the client could not have made.

With capabilities, whoever uses the compiler does not pass it a name: they pass it the capability to write their own file, and the compiler writes debugging output with that capability alone. The exercise asks you to rewrite the program in this way.

**Proposition.** Suppose the deputy opens objects on behalf of a client only with capabilities received from that client, and a capability for an object can be created or handed over only by someone who has the corresponding right on that object. Then every object the deputy opens on behalf of the client is an object on which the client had that right.

*Proof.* We reason by induction on the steps of the execution, with the invariant: every capability the deputy holds on behalf of the client concerns an object on which the client had the right. At the start the deputy holds none. A step that adds one is a handover by the client, who by hypothesis has the right; the other steps add none. Every opening on behalf of the client uses one of these capabilities, hence an object on which the client had the right.

∎

The proposition says nothing about the deputy's own rights, which remain intact: the compiler still writes the statistics with its licence. It says that the two authorities do not mix, because each travels with the object it refers to. The same confusion appears on the web, when the browser attaches to a request prepared by a hostile site the credentials it holds for another site; the Web module returns to it.

## The limits of capabilities {#limiti}

A capability can be copied, and a copy is a handover. In 1984 William Boebert showed that a capability machine without controls on copying cannot enforce the star property of Bell and LaPadula.

```esempio
// Lou, cleared for the low level, stores in the file lough his own capability to write it; Heidi, at the high level, reads the file.

// Heidi, at the high level, and Lou, at the low level.
subject heidi, lou;
// A file of the low level.
object lough;
// Reading, writing, having stored in the file a capability to write it.
right reads, writes, stored;

// Lou can read the file.
lou reads lough;
// Lou can write it.
lou writes lough;
// Heidi can read it, because her level dominates that of the file.
heidi reads lough;

// Whoever can write a file copies their own capability into it.
command store(p, f)
  if p writes f
  then p stored f;
// Whoever reads the file takes the capabilities found in it.
command take(q, p, f)
  if q reads f and p stored f
  then q writes f;

// Heidi must not write into a file of the low level.
never heidi writes lough;
```
```uscita
never heidi writes lough | violazione 2
```

Reading the file is enough for Heidi to take the capability to write it. Bishop reports the remedies: attach a level to the capability, let the kernel decide every handover, or distinguish the right to read a capability from the right to take it, as the *take-grant* model does. In the program, one more right in the condition of `take`, which Heidi lacks, is enough.

The second limit is revocation. To remove an access, every copy of the capability has to be found. In 1974 David Redell and Robert Fabry proposed routing capabilities through a table: the capability designates an entry of the table, the entry designates the object, and deleting the entry makes useless all the copies that pass through it. The problem measures the gain.

Capabilities have come back into widespread systems alongside lists. Anderson cites Windows, FreeBSD and iOS; in FreeBSD, the Capsicum system, presented by Robert Watson and colleagues in 2010, lets a process give up global names and work only with the descriptors it has already received. Anderson adds the example of a hospital, taken up by the question.

## Exercise: The name and the right {#capacita}

Let the reader rewrite the program with capabilities: the person no longer gives the compiler a name, but hands it the capability for the file where they want the debugging output. The billing file must not be overwritten, debugging output must be able to reach the person's file, the statistics must be writable, and the compiler's licence on its own directory stays as it is.

```inizio
// The compiler receives the name of the file for debugging output and opens it with the union of its own rights and those of its user.
subject user, fort;
object bill, stat, out;
right writes, names, filled;
fort writes bill;
fort writes stat;
user writes out;
command name(f)
  then user names f;
command debug(f)
  if user names f and user writes f
  then fort filled f;
command debugsys(f)
  if user names f and fort writes f
  then fort filled f;
command stats(c)
  if c writes stat
  then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```soluzione
// The person hands the compiler the capability for the file where they want the debugging output.

// Whoever uses the compiler, and the compiler.
subject user, fort;
// The billing file and the statistics file, in the compiler's directory, and a file of the person.
object bill, stat, out;
// Being able to write a file, holding the capability received for a file, having written debugging output into it.
right writes, holds, filled;

// The licence on its own directory lets the compiler write the billing file.
fort writes bill;
// The same licence lets it write the statistics.
fort writes stat;
// The person can write their own file.
user writes out;

// The person hands over a capability only for a file they can write themselves.
command give(f)
  if user writes f
  then fort holds f;
// The compiler writes debugging output with the capability received, and with no other right.
command debug(f)
  if fort holds f
  then fort filled f;
// Whoever holds the licence writes the statistics.
command stats(c)
  if c writes stat
  then c filled stat;

// The billing file must not be overwritten.
never fort filled bill;
// Debugging output must be able to reach the person's file.
possible fort filled out;
// The statistics must be writable.
possible fort filled stat;
// The licence on the directory stays as it is.
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, holds, filled;
fort writes bill;
fort writes stat;
user writes out;
command give(f) then fort holds f;
command debug(f) if fort holds f then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, holds, filled;
fort writes bill;
fort writes stat;
user writes out;
command give(f) if fort writes f then fort holds f;
command mine(f) if user writes f then fort holds f;
command debug(f) if fort holds f then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, holds, filled;
fort writes stat;
user writes out;
command give(f) if user writes f then fort holds f;
command debug(f) if fort holds f then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, names, filled;
fort writes bill;
fort writes stat;
user writes out;
command name(f) then user names f;
command debug(f) if user names f and user writes f then fort filled f;
command debugsys(f) if user names f and fort writes f and f is not bill then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```suggerimento
Let the reader declare a right that says which capability the compiler has received, and a command with which the person hands it over.
```
```suggerimento
The person can hand over only what they possess: the handover command requires that they themselves can write the file. Debugging output is then written with the received capability alone.
```
```regola vieta="\bnames\b"
The compiler no longer receives a name: it receives the capability.
```
```regola vieta="\bis\b"
The solution must not compare file names.
```

## Question: The wards of a hospital {#ospedale}

Anderson describes a hospital rule: a nurse has access to the records of the patients on his or her ward, or who have been there in the last ninety days. Let the reader say what it involves to implement it with access control lists and what with capabilities, and which cost remains in the second solution.

```risposta
**With lists.** Every decision requires knowing which ward the nurse and the patient are on, and since when. The lists of the records change at every admission and every shift, or the check has to query at every access the personnel system and the admissions system. Anderson reports that early systems worked this way, and that the two administrative databases became critical to patient safety, at the expense of the reliability of the whole.

**With capabilities.** Nurses are given cards with certificates that authorise access to the records of some wards. The decision is taken with what the nurse presents, and the structure of the rights follows that of the hospital, divided into wards.

**The cost.** Revocation remains: a nurse who changes ward or leaves the hospital keeps the certificate until it expires or is cancelled. Short-lived certificates are therefore needed, or a list of revoked ones, and a log of accesses to examine afterwards.
```

## Problem: A capability passed from hand to hand {#revoca}

The owner of a file hands a capability to three people; each hands it to three others, and so on down to the fourth generation. Let the reader count the copies besides the original, and then the entries to delete in order to remove access from one of the three people of the first generation and from those who received the capability through her, first without a table, then with a table modelled on Redell and Fabry, in which every handover creates an entry pointing to the entry of the person handing over.

```svolgimento
**The copies.** The generations count $3$, $9$, $27$ and $81$ people, and the copies are $3 + 9 + 27 + 81 = 120$.

**Without a table.** The branch of a person of the first generation comprises her and her descendants, $1 + 3 + 9 + 27 = 40$ copies, all of which must be found, even if meanwhile they have been copied elsewhere.

**With the table.** There are $121$ entries, one for the original capability and one for every handover. Every copy of the branch reaches the object through the entry of the first person, and deleting that entry is enough: one operation instead of forty, and no copy to look for. The price is one more step for every access, one per generation.
```
