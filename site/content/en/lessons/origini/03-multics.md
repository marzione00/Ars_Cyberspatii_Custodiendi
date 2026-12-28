---
titolo: Multics and the Anderson report
obiettivo: Follow the passage from shared computers to the problem of protection, reconstruct the argument by which the Anderson report rejected successive fixes, give it a quantitative form, and read its confirmation in the evaluation of Multics.
simbolo: varco
fonti: F. J. Corbató, On Building Systems That Will Fail, Communications of the ACM 34 (9), 1991, pp. 72–81 | J. H. Saltzer, Protection and the Control of Information Sharing in Multics, Communications of the ACM 17 (7), 1974, pp. 388–402 | W. H. Ware, Security Controls for Computer Systems, RAND R-609, 1970 | J. P. Anderson, Computer Security Technology Planning Study, ESD-TR-73-51, 1972 | P. A. Karger, R. R. Schell, Multics Security Evaluation: Vulnerability Analysis, ESD-TR-74-193, Vol. II, 1974 | P. A. Karger, R. R. Schell, Thirty Years Later: Lessons from the Multics Security Evaluation, ACSAC 2002 | P. G. Bishop, R. E. Bloomfield, A Conservative Theory for Long-Term Reliability-Growth Prediction, IEEE Transactions on Reliability 45 (4), 1996, pp. 550–560 | R. Anderson, Security Engineering, 3rd ed., 2020, §§9.3.1, 9.3.4, 28.3.1 | Department of Defense, Trusted Computer System Evaluation Criteria, CSC-STD-001-83, 1983 | G. Klein et al., seL4: Formal Verification of an OS Kernel, SOSP 2009
---
From 1961 Fernando Corbató and two colleagues at the MIT computation center built the Compatible Time-Sharing System, one of the first time-sharing systems: several people worked together on the same computer, each from their own terminal, and the files of all of them sat on the same disks. In his Turing Award lecture Corbató recounted an incident of that system. One administrator was editing the password file while another was editing the message shown at every login; because of an editor bug the two temporary copies were swapped, and for an afternoon whoever logged in received the list of passwords. Nobody had attacked the system. It had been enough for two activities to share a resource that the design did not separate.

The lesson follows the design of Multics, the reports in which the United States military administration asked for systems able to resist hostile users, the argument of the Anderson report against successive fixes with a quantitative form of it, and the evaluation that put Multics to the test.

## A computing utility {#multics}

The successor of CTSS was designed from 1965 by MIT’s Project MAC, General Electric and Bell Telephone Laboratories. Multics was to be a computing utility, distributed like electricity, to which users would entrust the only copy of their programs and data. Bell Laboratories withdrew in April 1969, and some of their researchers wrote Unix, which took several ideas from Multics; from the autumn of the same year MIT offered the service to its users, and in 1970 the computer division of General Electric passed to Honeywell.

In a utility of this kind protection had to be part of the design, starting from the hardware. Jerome Saltzer described its state in the summer of 1973, on the Honeywell 6180. Every segment, the unit in which Multics kept programs and data, had an access control list. Programs were distributed among eight rings, numbered from 0 to 7 with privileges decreasing from the inside outwards, and from an outer ring one could enter an inner one only through designated entry points, called gates. Passwords were stored enciphered with a non-invertible transformation. The five principles that Saltzer drew from this are examined in the lesson on Saltzer and Schroeder.

The system, Saltzer wrote, had been designed so that it could be made secure, but its implementation had not yet been completely audited. Of the roughly 2000 modules of Multics, about 300 were in the most protected area, with an average of perhaps 200 source lines each: about $60\,000$ lines, in any of which a trivial programming error could compromise protection.

## Two reports {#rapporti}

The military administrations had a more acute problem. Ross Anderson reports the account of Paul Karger, who worked for the Air Force in the 1960s: to move from a Confidential system to a Secret one he had to log off, walk across the yard, show a pass to an armed guard and log on again, over a dozen times a day. A single system for information at different levels, however, had to resist users not cleared to see all of it. In 1967 Willis Ware, of RAND, presented the problem at a public conference, and in February 1970 a Defense Science Board task force led by him delivered a report on security controls in resource-sharing systems. The report remained classified until 1975; its technical panel was chaired by Edward Glaser, one of the designers of Multics.

In October 1972 another panel, again chaired by Glaser and made up of specialists from industry, MITRE and the National Security Agency, delivered to the Air Force Electronic Systems Division the study written by James Anderson. The covering letter was addressed to Major Roger Schell. The report considers **open** systems, in which not all users are cleared for the highest level, and a precise adversary: a single hostile user can modify the operating system, or use a **trap door**, a hidden access left in the system by another agent. Against such a user, it concludes, contemporary systems are totally inadequate, and security not designed in from the start is hard to add later. The value of tiger teams is questionable, because even an unsuccessful penetration attempt gives no grounds for certifying the system, and the panel declares that it cannot overemphasise the futility of fixing known faults one at a time.

The proposal is the **reference monitor**, a component that validates every access of a subject to an object against the authorisations. The mechanism that implements it must satisfy three conditions: be tamper proof, always be invoked, and be small enough to be subject to analysis and tests whose completeness can be assured. The three conditions answer three ways of getting round protection: altering the mechanism, going past it, or exploiting an error of it that nobody looked for. The part of the system that satisfies them was called the **security kernel**, and the report proposed developing it on Multics itself. The lesson on Bell and LaPadula presents the mathematical model which, from the following year, was to specify what the monitor enforces.

## The limit of fixes {#correzioni}

The argument against fixes can be made quantitative with a model of reliability growth. A system contains $N$ independent faults. During testing fault $i$ shows up as a Poisson process of intensity $\lambda_i$, that is, on average $\lambda_i$ times per hour of testing; when it shows up it is fixed, without introducing new ones. After a testing time $t$ fault $i$ survives with probability $e^{-\lambda_i t}$, and the expected intensity of the residual failures is

$$\Lambda(t) = \sum_{i=1}^{N} \lambda_i e^{-\lambda_i t}$$

**Proposition.** For every choice of the intensities, $\Lambda(t) \le N/(e\,t)$.

*Proof.* For fixed $t > 0$, the function $f(\lambda) = \lambda e^{-\lambda t}$ has derivative $e^{-\lambda t}(1 - \lambda t)$, positive for $\lambda < 1/t$ and negative for $\lambda > 1/t$. Its maximum is therefore $f(1/t) = 1/(e\,t)$, and a sum of $N$ terms does not exceed $N/(e\,t)$.

∎

The bound is due to Peter Bishop and Robin Bloomfield, who published it in 1996, and it holds whatever the intensities: a fault that shows up often is found early, one that shows up rarely contributes little, and at time $t$ the faults that weigh most are those with intensity near $1/t$. The proposition thus ensures that reliability grows, and shows how slowly: to halve the bound one must double the testing time.

The bound does not describe an extreme case. If the intensities are distributed uniformly on a logarithmic scale between $\lambda_{\min}$ and $\lambda_{\max}$, with $L = \ln(\lambda_{\max}/\lambda_{\min})$ and hence $N/L$ faults per unit of $\ln \lambda$, the sum becomes an integral and

$$\Lambda(t) = \frac{N}{L\,t}\left(e^{-\lambda_{\min} t} - e^{-\lambda_{\max} t}\right) \approx \frac{N}{L\,t} \quad \text{for} \quad \frac{1}{\lambda_{\max}} \ll t \ll \frac{1}{\lambda_{\min}}$$

With intensities spread over six orders of magnitude, $L \approx 13.8$, and the residual intensity is about one fifth of the bound. Ross Anderson reports that the study of failures in IBM operating systems, and many later studies, found exactly a behaviour proportional to $1/t$, and that Robert Brady, Robin Ball and he himself gave a statistical explanation of it: with independent faults, a reliability that grows in proportion to the testing time is the best that testing can achieve.

For security the model has two consequences. The first concerns certification. Testing reduces $\Lambda$ slowly, and the bound depends on $N$, which nobody knows: a number of hours of testing, however large, does not prove the absence of faults. For this reason the Anderson report asked for a small mechanism that could be analysed completely, in which $N$ could be brought to zero by analysis rather than reduced by testing.

The second concerns the adversary. The model assumes that whoever attacks finds faults as the testers do, drawing them from the same distribution. A trap door inserted on purpose, however, has zero intensity for testing: it contributes nothing to $\Lambda$ and no test finds it, while whoever inserted it uses it with certainty. This is the case, discussed in the lesson on risk, of the adversary who chooses.

## The evaluation of Multics {#valutazione}

Between March 1972 and June 1973 Second Lieutenant Paul Karger and Major Roger Schell, of the Electronic Systems Division, evaluated whether Multics could serve the Air Force Data Services Center, in the Pentagon, as a two-level system, Secret and Top Secret. The report, published in June 1974, distinguishes flaws of the hardware, of the software and of the procedures.

For the hardware they wrote a program that attempted an illegal access every minute, and ran it for 1100 hours over a year on the Honeywell 645 at MIT. The program detected no failures, but led to the discovery of a design error: an instruction executed by means of the execute instruction, with a particular indirect addressing, reached a third segment without the permissions of that segment being checked. According to Honeywell the error had been introduced by a field modification to the MIT processor, and then extended to those of the other installations. In the software they found, among other things, a way to enter the privileged mode of the processor at a point chosen by the user, a consequence of moving the signal handler into the user ring, decided to gain speed. In the procedures they found ways to forge the identity of a user and to read the password file.

The report estimates on the high side the hours of work spent on each of the seven attacks:

| Attack | Identification | Confirmation | Exploitation | Total |
|---|---|---|---|---|
| check bypassed by the execute instruction | 60 | 5 | 8 | 73 |
| arguments not validated | 1 | 5 | 24 | 30 |
| entry into privileged mode | 0.5 | 2 | 0 | 2.5 |
| unlocked stack base | 0.5 | 8 | 80 | 88.5 |
| forged identity | 5 | 5 | 5 | 15 |
| trap door in the kernel | 5 | 8 | 5 | 18 |
| reading the password file | 1 | 5 | 24 | 30 |
| total | 73 | 38 | 146 | 257 |

The computer time cost 1560 dollars in all. According to the authors the skills of a recent computer science graduate who had worked nine months as a Multics programmer were enough. Six flaws out of seven were identified in no more than five hours each, and the bulk of the work, 146 hours, went into exploiting them.

The trap door row calls for a comment. The authors inserted into the kernel of the 645 a hidden access that was activated only by a 72-bit key, so that no user could activate it by accident; the trap door was not distributed, because the 645 was about to be retired. The report also observes that a trap door in the PL/I compiler could reinsert itself every time the compiler compiles itself, the idea that Thompson implemented in one of the first versions of Unix, described ten years later and that the lesson on trust has discussed. In 2002 Karger and Schell revealed another trap door, inserted in the development system of the MIT 6180 and made harmless, but one instruction away from becoming active. Honeywell distributed it with the rest of the system to the Pentagon machine, and it was found about a year after the publication of the report, during a security audit at General Motors.

The conclusion of the report is that Multics was not at the time a secure system, although it was much better than other contemporary systems thanks to the structure of its supervisor. To use it in an open environment it had to be restructured around a security kernel, because in an open system malicious users cannot be ruled out.

## Meaning and limits {#limiti}

The Anderson report and the evaluation of Multics entrusted the proof of security to the kernel. In August 1983 the evaluation criteria of the United States Department of Defense, the so-called Orange Book, placed the reference monitor at the basis of their classes, and in 1985 Multics, with its security enhancements, obtained class B2. The last running Multics, at the Canadian defence site in Halifax, was shut down at the end of October 2000.

In commercial systems the small kernel fared less well. In 2002 Karger and Schell observed that ring 0 of Multics occupied about 628 kilobytes in 1973, and that the example policy of SELinux alone occupied about 1767, more than two and a half times as much, not counting Linux. A kernel small enough to be verified completely was obtained in 2009 by the group of Gerwin Klein, which proved the correctness of seL4, a microkernel of 8700 lines of C and 600 of assembler, with respect to its specification. The proof assumes the correctness of the compiler, the assembly code and the hardware, that is, exactly the elements whose weight the lesson on trust has shown.

The model of fixes has limits of its own. It assumes independent faults, whereas they are often correlated: faults of the same kind fall together under a single countermeasure, and for the model, Ross Anderson observes, they count as one. It assumes a system at rest, whereas every new version adds code and faults. Finally it gives each fault a single intensity, whereas different teams, with different methods, find different faults. These corrections change the figures of individual cases and leave intact the conclusion of 1972: tests measure the effort needed to find a fault, and do not prove that there are none.

## Question: Three years without vulnerabilities {#prove}

A company commissions a penetration test every year from an external team of four people, who work for two weeks of forty hours. For three years the team finds no serious vulnerabilities, and the management concludes that the system is secure. Say what the conclusion overlooks according to the Anderson report and according to the model of the lesson, what the test actually measures, and what the trap door distributed to the Pentagon teaches.

```risposta
**The Anderson report.** An unsuccessful penetration attempt gives no grounds for certifying the system: it shows that that team, with that time and those methods, found no faults, and says nothing about those that remain.

**The model.** In three years the team worked $3 \cdot 4 \cdot 80 = 960$ hours. A fault of intensity $\lambda$ escapes all the tests with probability $e^{-960\lambda}$: with $\lambda = 10^{-4}$ per hour it escapes with probability $e^{-0.096} \approx 0.91$. The bound of the proposition, $N/(960\,e)$, depends on the number $N$ of faults, which the test does not estimate. An attacker with different methods, moreover, sees intensities different from those of the team.

**What the test measures.** It measures the effort that an adversary similar to the team must spend to find a fault: if in 960 hours the team found none, an adversary with comparable skills and time will probably find few. It is useful information on the cost of an attack, and Karger and Schell grant penetration testing this usefulness, while denying that it suffices to certify a system.

**The trap door.** A trap door activated by a key has zero intensity for any test that does not know the key. With a 72-bit key, trying a billion random values a second, it would take on average $2^{72}/10^9 \approx 4.7 \cdot 10^{12}$ seconds, about $150\,000$ years. The trap door distributed to the Pentagon was found about a year later by an audit at another Multics customer, and no penetration test would have revealed it. Against an adversary who can insert code into the system, before delivery or during maintenance, tests offer no defence; what does is control over the provenance of the code and a kernel small enough to be examined line by line.
```

## Problem: Who searches and who defends {#asimmetria}

Ross Anderson proposes a simplified example. A system contains $N = 10^6$ independent faults, each with intensity $\lambda = 10^{-9}$ per hour of testing. A defender has the equivalent of $10^8$ hours of testing a year, an attacker $10^4$, and the two work independently on the same version. Compute: the expected number of faults found in a year by each; the probability that a fault found by the attacker is also known to the defender and, if the attacker has found ten, the probability that the defender knows none of them and the probability that they know all of them; the residual failure intensity after the defender’s year, compared with the bound of the proposition; the testing time the defender would need for the expected number of faults found in a year by the attacker and unknown to the defender to fall below 1.

```svolgimento
**The faults found.** A fault is found within a time $s$ with probability $1 - e^{-\lambda s}$. For the attacker $\lambda s = 10^{-5}$, and the expected number is $10^6 (1 - e^{-10^{-5}}) \approx 10$. For the defender $\lambda s = 0.1$, and the expected number is $10^6 (1 - e^{-0.1}) \approx 95\,200$; Anderson rounds it to $100\,000$.

**The attacker and the defender.** Since the two work independently, a fault found by the attacker is known to the defender with probability $1 - e^{-0.1} \approx 0.095$. Of the attacker’s ten faults the defender knows none with probability $e^{-1} \approx 0.37$, and knows all of them with probability $0.095^{10} \approx 6 \cdot 10^{-11}$. One fault is enough for the attacker, who on average holds nine unknown to the defender.

**The residual intensity.** After the defender’s year

$$\Lambda = N \lambda e^{-\lambda t} = 10^{-3} \cdot e^{-0.1} \approx 9.05 \cdot 10^{-4}$$

failures per hour, against an initial value of $10^{-3}$: a hundred million hours of testing reduced the intensity by less than ten per cent. The bound of the proposition is $N/(e\,t) = 10^6/(e \cdot 10^8) \approx 3.7 \cdot 10^{-3}$, about four times higher; it would be reached if all the faults had intensity $1/t = 10^{-8}$.

**The time needed.** In a year the attacker finds on average $N(1 - e^{-10^{-5}})\, e^{-\lambda t} \approx 10\, e^{-\lambda t}$ faults unknown to a defender who has tested for a time $t$. The number falls below 1 when $\lambda t > \ln 10 \approx 2.30$, that is, for $t > 2.3 \cdot 10^9$ hours: at the defender’s pace, twenty-three years, during which the system should not change.
```
