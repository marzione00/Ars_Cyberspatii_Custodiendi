---
titolo: The reference monitor in the real system
obiettivo: See how a widespread system implements the reference monitor, prove why a check separated from the use can always be bypassed when the object can change in between, and recognise the two remedies: binding the use to the checked object, or making check and use indivisible.
simbolo: traccia
fonti: C. Wright, C. Cowan, S. Smalley, J. Morris, G. Kroah-Hartman, Linux Security Modules: General Security Support for the Linux Kernel, USENIX Security Symposium, 2002 | X. Zhang, A. Edwards, T. Jaeger, Using CQUAL for Static Analysis of Authorization Hook Placement, USENIX Security Symposium, 2002 | D. Dean, A. J. Hu, Fixing Races for Fun and Profit: How to Use access(2), USENIX Security Symposium, 2004 | N. Borisov, R. Johnson, N. Sastry, D. Wagner, Fixing Races for Fun and Profit: How to Abuse atime, USENIX Security Symposium, 2005 | P. Wang, J. Krinke, K. Lu, G. Li, S. Dodier-Lazaro, How Double-Fetch Situations turn into Double-Fetch Vulnerabilities, USENIX Security Symposium, 2017 | Linux man-pages, access(2) | M. Bishop, Computer Security: Art and Science, 2003, §§23.3.1, 29.5.3.3
---
A museum keeper is ordered to send the painting hanging in room 3 to be restored. In the morning he checks that the painting in room 3 is indeed the one to restore; in the afternoon the porters take down and ship whatever they find hanging in room 3. Between morning and afternoon an ill-intentioned visitor swaps two paintings. The keeper checked correctly, the porters carried out their task correctly, and the wrong painting has left. The error lies in the way the object is designated: “the painting in room 3” is a description, and a description can designate different objects at different moments. The second part of this lesson finds the same scene inside an operating system, where descriptions are called file names.

The lesson on Multics presented the reference monitor with its three conditions: tamperproof, always invoked, small enough to be verified. In Linux its closest form is the set of **security modules**, described by Chris Wright and colleagues in 2002: the kernel calls a checking function, called a hook, before every operation on a protected object, and a loaded module decides according to its own policy. SELinux and AppArmor are modules of this kind. The second condition then becomes a question that can be checked: is every operation preceded by the right hook, applied to the same object the operation will use? Xiaolan Zhang, Antony Edwards and Trent Jaeger tackled it the same year with a static analysis of the code: they found some potential vulnerabilities, among them cases in which the check concerned one variable and the use another, and showed one to be exploitable.

## Checking and then using {#corsa}

Bishop describes a flaw of xterm, the terminal emulator of the X11 system, which in some versions of Unix ran as administrator. Its user could ask for everything passing through the terminal to be logged to a file of their own, and xterm, being able to write anywhere, first checked with the `access` call that the user could write that file, and then opened it with `open`. Both calls receive a name, and the kernel resolves it at each call. If between the two the user deletes the file and gives the same name to the password file, xterm appends the log to the passwords, and the user creates an administrator account. The flaw is called a **time-of-check-to-time-of-use race**, TOCTTOU.

```esempio
// xterm, running as administrator, checks that Tom can write the given file and then opens it to append the log.

// Tom, and the xterm program.
subject tom, xterm;
// Tom's file and the password file.
object mine, passwd;
// Being able to write, being the file the name chosen by Tom refers to, having passed the check, having written the log into it.
right writes, points, checked, logged;

// Tom can write his own file.
tom writes mine;
// xterm, as administrator, can write Tom's file.
xterm writes mine;
// It can also write the password file.
xterm writes passwd;
// The name chosen by Tom refers to his file.
tom points mine;

// The check: the file the name refers to now is writable by Tom.
command access(f)
  if tom points f and tom writes f
  then xterm checked tom;
// Tom deletes the file and gives the same name to another file.
command relink(f, g)
  if tom points f
  then not tom points f and tom points g;
// The opening resolves the name again, and writes with administrator rights.
command open(f)
  if xterm checked tom and tom points f and xterm writes f
  then xterm logged f;

// The log must not end up in the password file.
never xterm logged passwd;
// It must be able to end up in Tom's file.
possible xterm logged mine;
// Tom can change the object the name refers to.
possible tom points passwd;
```
```uscita
never xterm logged passwd | violazione 3
possible xterm logged mine | possibile 2
possible tom points passwd | possibile 1
```

**Proposition.** A program checks an object through a name, once or more, and then uses it through the same name; an adversary can change the object the name refers to and chooses when to do so. Then there is an execution in which the object used is not the one checked. If instead the use goes through a reference fixed at the time of the check, or check and use form one indivisible operation, the object used is always the one checked.

*Proof.* In the first situation let us consider the last check before the use. The adversary leaves the name as it is up to that check, which sees the legitimate object like all the previous ones, and changes it between that check and the use: the use resolves the name and finds the other object. In the second situation the fixed reference does not depend on the name, and no change of the name reaches it; in the third there is no moment between check and use in which the adversary can act.

∎

The two remedies are those of the proposition. Bishop fixes xterm by first opening the file and then checking, with the descriptor obtained, the owner and permissions of the opened file: this is the fixed reference, and the descriptor is a capability in the sense of the previous lesson. The Linux manual advises against `access` for this use, and suggests opening the file after reducing the process’s effective rights to those of the real user: the check is then made by `open`, in the same step as the use. The lesson on the principles of Saltzer and Schroeder showed the other face of the descriptor: by fixing the object it also fixes the decision taken at the time of opening, and a later revocation does not reach it.

## Repeating the check {#ripetere}

In 2004 Drew Dean and Alan Hu proposed making `access` safe by repeating the pair of check and opening $k$ times and verifying that all openings give the same file: the adversary has to win $2k + 1$ races, and if it wins each with small probability it wins them all with negligible probability. They recommended $k = 7$. The proposition says the argument holds only if the adversary does not choose when to act. In 2005 Nikita Borisov and colleagues showed that it can choose almost always: a name that goes through a very long chain of directories and links, a maze, forces the kernel to read them from disk, and the attacked program waits while the adversary acts. With the recommended parameter the attack succeeded 92 times out of a hundred on FreeBSD, 98 on Linux and every time on Solaris, and the authors concluded that `access` must never be used in privileged programs.

The same race appears in memory. A kernel that reads the same datum twice from a process’s memory, first to check it and then to use it, leaves the process time to change it. In 2017 Pengfei Wang and colleagues counted ninety double reads of this kind in the Linux kernel, and in the Linux, FreeBSD and Android kernels they found six new bugs, three of them exploitable. The remedy is again the fixed reference: copy the datum once into kernel memory and check and use the copy.

## Exercise: The opened file {#descrittore}

Let the reader modify xterm so that the log cannot end up in the password file and can end up in Tom’s file, while leaving Tom able to change the object the name refers to.

```inizio
// xterm checks the file through the name, and then opens it through the same name.
subject tom, xterm;
object mine, passwd;
right writes, points, checked, logged;

tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;

command access(f)
  if tom points f and tom writes f
  then xterm checked tom;
command relink(f, g)
  if tom points f
  then not tom points f and tom points g;
command open(f)
  if xterm checked tom and tom points f and xterm writes f
  then xterm logged f;

never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```soluzione
// xterm opens the file and checks the permissions of the opened file, through the descriptor.

// Tom, and the xterm program.
subject tom, xterm;
// Tom's file and the password file.
object mine, passwd;
// Being able to write, being the file the name chosen by Tom refers to, holding a descriptor of the file, having written the log into it.
right writes, points, holds, logged;

// Tom can write his own file.
tom writes mine;
// xterm, as administrator, can write Tom's file.
xterm writes mine;
// It can also write the password file.
xterm writes passwd;
// The name chosen by Tom refers to his file.
tom points mine;

// The opening resolves the name only once and binds the descriptor to the file.
command open(f)
  if tom points f and xterm writes f
  then xterm holds f;
// Tom deletes the file and gives the same name to another file.
command relink(f, g)
  if tom points f
  then not tom points f and tom points g;
// The check concerns the descriptor's file, and the log goes into that file.
command log(f)
  if xterm holds f and tom writes f
  then xterm logged f;

// The log must not end up in the password file.
never xterm logged passwd;
// It must be able to end up in Tom's file.
possible xterm logged mine;
// Tom can change the object the name refers to.
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, checked, twice, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command access(f) if tom points f and tom writes f then xterm checked tom;
command again(f) if xterm checked tom and tom points f and tom writes f then xterm twice tom;
command relink(f, g) if tom points f then not tom points f and tom points g;
command open(f) if xterm twice tom and tom points f and xterm writes f then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, holds, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command open(f) if tom points f and xterm writes f then xterm holds f;
command relink(f, g) if tom points f then not tom points f and tom points g;
command log(f) if xterm holds f and tom points f then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, checked, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command access(f) if tom points f and tom writes f then xterm checked tom;
command open(f) if xterm checked tom and tom points f and xterm writes f then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, checked, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command access(f) if tom points f and tom writes f then xterm checked tom;
command relink(f, g) if tom points f then not tom points f and tom points g;
command open(f) if xterm checked tom and tom points f and xterm writes f and f is not passwd then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```suggerimento
Check and use resolve the name at two different moments. What stays bound to the same file, after opening, even if the name changes?
```
```suggerimento
Let the reader open the file first, with a right saying which file xterm holds open, and then check that Tom can write exactly that file. An opening that checks Tom’s rights in the same command also solves the problem.
```
```regola vieta="\bis\b"
The solution must not compare file names.
```

## Question: The descriptor, cause and remedy {#descrittori}

In the lesson on the principles of Saltzer and Schroeder the descriptor let a file be read after the permission was revoked; here it is the remedy for a race. Let the reader explain the apparent contradiction, and say how a system can keep the advantage without the defect.

```risposta
**What the descriptor fixes.** At opening the descriptor fixes two things: the object, that is, the binding between the name and the file, and the decision, that is, the outcome of the permission check. The race arises because the binding between name and file changes between check and use, and fixing the object eliminates it. The revocation defect arises because the decision changes after opening, and fixing the decision produces it.

**Separating the two.** A system can keep the object fixed and recheck the decision at every use, as the exercise on complete mediation asked: the check then concerns the descriptor’s file, not the name, so the race stays excluded. Or it can keep the decision fixed too, to avoid the cost of the checks, and offer a way to invalidate open descriptors when the permissions change.

**The price.** Rechecking at every use costs time; invalidating descriptors requires knowing which are open on each file, and this is the problem of revoking capabilities seen in the previous lesson.
```

## Problem: Fifteen races {#corse}

Dean and Hu measured on a multiprocessor a probability of winning a single race of at most $0.12$. Let the reader compute the probability of winning $15$, as $k = 7$ requires, assuming the races independent, and then compute which probability per race would correspond, under the same assumption, to the success of Borisov and colleagues on Linux, 98 times out of a hundred, and which $k$ would then be needed to bring the adversary’s success below $10^{-6}$.

```svolgimento
**Independent races.** The probability is $0.12^{15} \approx 1.5 \cdot 10^{-14}$.

**The probability per race.** From $p^{15} = 0.98$ we get $p = 0.98^{1/15} \approx 0.99865$: the adversary loses a race about once in seven hundred and forty.

**The parameter needed.** We need $p^{2k+1} \le 10^{-6}$, that is $2k + 1 \ge \ln 10^{-6} / \ln p \approx 10\,258$, and hence $k \ge 5129$. The computation shows what changes when the adversary chooses the timing: the defence becomes more expensive than the use itself, and the independence assumption, on which the computation rests, does not hold anyway. The remedy is that of the proposition.
```
