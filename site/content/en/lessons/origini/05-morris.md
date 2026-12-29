---
titolo: The Morris worm
obiettivo: Reconstruct the ways by which the program of 2 November 1988 entered machines, prove how trust between computers multiplied its reach, and follow the technical, institutional and judicial response that came after.
simbolo: rete
fonti: M. W. Eichin, J. A. Rochlis, With Microscope and Tweezers: An Analysis of the Internet Virus of November 1988, IEEE Symposium on Security and Privacy, 1989 | R. Morris, K. Thompson, Password Security: A Case History, Communications of the ACM 22 (11), 1979, pp. 594–597 | D. V. Klein, Foiling the Cracker: A Survey of, and Improvements to, Password Security, USENIX Security Workshop, 1990 | United States v. Morris, 928 F.2d 504, 2nd Cir., 1991 | O. Sheyner, J. Haines, S. Jha, R. Lippmann, J. M. Wing, Automated Generation and Analysis of Attack Graphs, IEEE Symposium on Security and Privacy, 2002 | R. Anderson, Security Engineering, 3rd ed., 2020, §21.3.2 | M. Bishop, Computer Security: Art and Science, 2nd ed., 2019, §§12.2.2.3, 23.3.1 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§3.2, 6.4
---
Let the reader imagine writing a program that copies itself from one computer to another and that, so as not to choke the machines it reaches, must ask itself a question before settling in: is there already, here, another copy of me? The question looks trivial, and it contains a subtle problem. If the answer comes from the machine, a defender can teach it always to answer yes, and the program will stop everywhere; if the program ignores the answer, nothing holds it back. Recognizing oneself, in an environment where others can imitate one’s voice, is a problem that immune systems know well. The program this lesson is about solved it badly, and its story begins with that mistake.

On the evening of Wednesday 2 November 1988 a program began copying itself from one computer to another on the Internet, which then connected about sixty thousand machines. It struck Unix systems derived from the Berkeley distribution, and during the night it slowed to a standstill many machines of universities and research centres. It had been written by Robert Tappan Morris, a first-year doctoral student in computer science at Cornell University.

The chapter “The threshold of contagion” of Ars Cybernetica tells how the figure of six thousand computers hit came about, which Mark Eichin and Jon Rochlis recognised as a guess, and studies the spread with the models of epidemics. Here we shall examine three other questions: by which ways the program entered, why trust between machines multiplied its reach, and what changed afterwards.

## Four ways in {#vie}

Eichin and Rochlis, of MIT, published their analysis of the program in February 1989, after decompiling it in a few days together with a group at Berkeley. They called it a virus, and devoted a section to defending the choice: a worm, in the usage of the time, was a program made of linked segments on different machines, and this one was not. The name worm has since prevailed, and this lesson uses it too.

Before attacking, the program looked for machines to reach. It read the lists of trusted machines, the files with which users forwarded their mail elsewhere and those with which they granted themselves access to remote accounts, and it queried the program that reported active network connections. The ways in were four.

The first was **sendmail**, the program that received mail. Some distributions, among them those of Berkeley and of Sun, shipped it with the debug command enabled, which allowed a command to be executed to be given as the recipient. An address, that is a piece of data, was thus treated as an instruction: the same string rose a level in passing from whoever wrote it to whoever read it. The second was **fingerd**, the service that gave information about the users of a machine. It read the request with the function `gets`, which does not check the length of what it writes: a request longer than the space reserved overwrote the return address on the stack and made the server run a command interpreter. Here too a piece of data became code. Only VAX machines with 4.3BSD were attacked this way. The mechanism is set out in chapter 2.7 of SistemiLab and in the lessons “Secure code” of Ars Programmandi.

The other two ways exploited no programming errors. The services `rsh` and `rexec` accepted commands from machines listed as trusted, in the system file `hosts.equiv` or in the `.rhosts` files of individual users. Eichin and Rochlis observe that in that mechanism a machine trusts another machine, and not any property of the person using it. The program, finally, guessed passwords. For each user it tried no password, the user’s name and some variants of it; then an internal dictionary of 432 words; then the 24 474 words of the system dictionary. A password found was reused on other machines, on the assumption that the user had the same one everywhere.

Once inside a machine, the program sent it a short C source, had it compiled and used it to download the rest of itself: a small seed that, once planted, built the whole plant by itself. It presented itself as a command interpreter and encrypted its own strings. It destroyed no data and almost never obtained the administrator’s privileges. The damage came from the copies that piled up, that is, from the question we began with: one time in seven the program did not check whether another copy was already active, and the check itself, Eichin and Rochlis note, was written in a way that rarely worked.

The dictionary had an illustrious precedent. In 1979 Robert Morris, the author’s father and then at Bell Laboratories, had published with Ken Thompson a study of Unix passwords that showed how easy they were to guess. In 1990 Daniel Klein gathered from various sources almost 14 000 encrypted passwords and guessed almost a quarter of them.

## Trust that spreads {#fiducia}

The trust relation is described by a directed graph $G = (V, E)$ whose vertices are the machines: the arc $(u, v)$ belongs to $E$ when $v$ accepts commands from $u$ without asking for further proof. The relation is not symmetric, because it is $v$ that declares in its own files that it trusts $u$. Reading the files of $v$, the adversary therefore learns the arcs that enter $v$, that is, the machines that $v$ trusts, and not those that trust $v$. The program used those lists as targets betting that trust was mutual, and in many networks it was: the same configuration that opened the doors also drew the map for finding them.

**Proposition.** Suppose that the adversary controls a set of machines $S \subseteq V$ and uses only trust. The set of machines it ends up controlling is $R(S)$, the set of vertices reachable from $S$ by a path of $G$.

*Proof.* Every vertex of $R(S)$ is reached: if $s = v_0, v_1, \dots, v_k = v$ is a path from $s \in S$, by induction on $k$ the adversary controls $v_{k-1}$, and from the arc $(v_{k-1}, v_k)$ it obtains $v_k$. No other vertex is reached: if $u \in R(S)$ and $(u, v) \in E$, then $v \in R(S)$, so no arc leaves $R(S)$ and trust leads nowhere outside it.

∎

In a group of machines that all trust one another, as happened in many laboratories, $R(\{v\})$ is the whole group for every $v$: entering any machine is enough. Passwords then determine the probability of entering the first one. If each of the $n$ users of a machine has, independently of the others, probability $p$ of a guessable password, the machine falls this way with probability

$$q = 1 - (1-p)^n$$

With Klein’s proportion, $p \approx 0.24$, and twenty users, $q \approx 0.996$. The problem shows that trust leaves unchanged the probability that the adversary finds a first open door and multiplies the number of machines that door hands over. A house in which all the rooms communicate has the same front door as a house of closed rooms; what changes is what whoever crosses it finds.

The proposition is the simplest case of **attack graphs**, which since 2002, with the work of Oleg Sheyner, Jeannette Wing and others, are built automatically by combining trust relations, vulnerabilities and privileges in order to compute what an adversary can reach. It is the same reachability question that the lesson on the access matrix asks of permissions.

## The response {#risposta}

In the mail logs of Cornell, examined for the reconstruction of Eichin and Rochlis, the first sign of the program dates from 17:01:59 on 2 November; according to other accounts it was started from a machine of the MIT artificial intelligence laboratory. During the night Berkeley, SRI, MIT and many other sites were hit. At 5:58 on Thursday Keith Bostic, of Berkeley, circulated the first fix; that evening Eugene Spafford, of Purdue, opened the *phage* mailing list to coordinate the analyses, and in the following days the groups at MIT and Berkeley completed the decompilation. Some sites disconnected from the network, and some mail relays were stopped: Eichin and Rochlis judge this second choice a serious mistake, because the fixes travelled by mail, and Ross Anderson observes that the sites that stayed connected recovered faster. The network was at once the road of the contagion and that of the cure, and whoever cut it stopped both.

According to the appeal judgment, the cost of cleaning each installation ranged from 200 to more than 53 000 dollars. The consequences were lasting. At the request of DARPA, in November 1988 the Software Engineering Institute of Carnegie Mellon University set up the CERT Coordination Center, the first permanent computer incident response team. Morris was the first to be convicted under the Computer Fraud and Abuse Act of 1986: found guilty in January 1990, he received three years of probation, 400 hours of community service and a fine of 10 050 dollars. The Court of Appeals for the Second Circuit upheld the conviction on 7 March 1991, holding that the intention to access without authorisation was enough, without having to prove that of causing damage.

## Meaning and limits {#limiti}

None of the four ways required a new idea: weak passwords had been described in 1979, and the other flaws were common errors of programming and configuration. The program combined them and made them automatic. Eichin and Rochlis drew lessons from it that repeat the principles of Saltzer and Schroeder: **least privilege**, which they call an elementary and often ignored principle; **cautious defaults**, because sendmail’s debug was enabled without anyone having asked for it; **diversity**, because a single variant of Unix made all the machines vulnerable in the same way. The lesson on Multics foresaw the rest: each flaw was fixed after it had been exploited. A last lesson concerns the response, and the question discusses it: the cure must not be worse than the disease, a maxim Eichin and Rochlis attribute to Chuck Cole, because measures taken in panic can harm the defender more than the attack.

The four ways are still the main ones. Memory errors, exposed administration interfaces, implicit trust between the machines of a same network and reused passwords return in the incidents of every year, and the proposition explains why an adversary who enters at any point of a flat network crosses all of it. The defence that follows is structural: reducing the arcs of the graph, by asking every machine for a cryptographic proof of identity instead of the address the request comes from, is more effective than making each door harder.

## Question: Isolating the network {#spina}

During the incident some sites disconnected from the network and some relays stopped forwarding mail. Why do Eichin and Rochlis consider the second choice a mistake, what does Ross Anderson conclude from it, under which conditions is isolating a network instead the right choice, and what must have been prepared beforehand for it to be so?

```risposta
**Why it was a mistake.** Analyses and fixes travelled by mail: Bostic’s first fix, the *phage* list, the warnings between sites. Stopping the relays slowed the spread of the remedies more than it slowed the program, which also spread by the other three ways.

**Anderson’s conclusion.** The sites that stayed connected recovered faster, because they could find out what was happening and receive the fixes. Isolation deprives the defender of information, which in an incident of this kind is the scarcest resource.

**When to isolate.** Isolation pays before the infection, to protect a part of the network that is still clean, or to contain a part already hit from which the adversary could reach the rest: in the language of the proposition, to remove arcs that would leave the reachable set. It does not help a machine already infected and still unaware of the remedy.

**What to prepare.** A communication channel independent of the network hit, a list of people to call and a way to recognise them: Eichin and Rochlis note that asking “whom to call” and recognising at night who is calling were unsolved problems. The CERT Coordination Center was born to offer exactly this point of reference.
```

## Problem: One door and fifty rooms {#porta}

A department has 50 machines, each with 20 users, and every machine trusts all the others. Each user has, independently of the others, probability $p$ of a guessable password. With $p = 0.24$ let the reader compute the probability that a given machine falls through passwords. Then, with $p = 10^{-3}$, compute: the probability that at least one machine falls; the expected number of machines controlled by the adversary, with trust and without; the value of $p$ that would bring to 1% the probability that the department falls.

```svolgimento
**One machine, $p = 0.24$.** $q = 1 - 0.76^{20} \approx 1 - 0.0041 = 0.996$: with Klein’s proportion a machine with twenty users falls almost certainly.

**At least one machine, $p = 10^{-3}$.** There are $50 \cdot 20 = 1000$ users, and the probability sought is $1 - 0.999^{1000} \approx 1 - e^{-1} \approx 0.63$. It is the same with trust and without: trust opens no new doors.

**The machines controlled.** Without trust each machine falls on its own with probability $1 - 0.999^{20} \approx 0.0198$, and the expected number is $50 \cdot 0.0198 \approx 0.99$. With trust, by the proposition, one fallen machine hands over the whole department, and the expected number is $50 \cdot 0.63 \approx 31.6$: about thirty-two times more.

**The value of $p$.** One needs $1 - (1-p)^{1000} \le 0.01$, that is, $p \le 1 - 0.99^{1/1000} \approx 1.0 \cdot 10^{-5}$. With trust each of the thousand users must protect the whole department, and the requirement on each password becomes a hundred times stricter than $10^{-3}$: it is simpler to remove the trust.
```
