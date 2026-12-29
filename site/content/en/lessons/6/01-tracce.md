---
titolo: Execution traces and system calls
obiettivo: Distinguish the detection of misuse from that of anomaly, recognize in Rice’s theorem the limit of every detector, describe Forrest’s profile made of short sequences of system calls and the attack that mimics it, and prove how often a profile learned from a finite sample mistakes normal behaviour for an intrusion, and how to estimate it from the sample itself.
simbolo: traccia
fonti: D. E. Denning, An Intrusion-Detection Model, IEEE Transactions on Software Engineering 13 (2), 1987 | H. G. Rice, Classes of Recursively Enumerable Sets and Their Decision Problems, Transactions of the American Mathematical Society 74, 1953 | F. Cohen, Computer Viruses: Theory and Experiments, Computers & Security 6, 1987 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.4.2.1–21.4.2.2 | S. Forrest, S. A. Hofmeyr, A. Somayaji, T. A. Longstaff, A Sense of Self for Unix Processes, IEEE S&P, 1996 | D. Wagner, P. Soto, Mimicry Attacks on Host-Based Intrusion Detection Systems, ACM CCS, 2002 | I. J. Good, The Population Frequencies of Species and the Estimation of Population Parameters, Biometrika 40, 1953
---
Whoever has lived in a house for a long time knows its noises: the fridge starting again, the boiler switching on, the pipes in winter. At night a new noise wakes one up, although nobody could describe in advance all the suspicious noises. Whoever keeps watch in this way owns a list of the usual sounds and treats everything else as an alarm, with no need for a list of burglars. The method has two defects, which this lesson measures: a burglar who imitates the noises of the house goes unnoticed, and the first windy night produces an alarm that no burglar caused.

Protecting a system also means noticing when the protections have given way. Dorothy Denning proposed in 1987 a model of intrusion detection founded on profiles of the ordinary behaviour of users and programs, against which deviations are measured. Anderson distinguishes two families. The systems that look for **misuse** work with a model of the attacker, like the antivirus programs that look for the signature of a known program; those that look for **anomaly** work with a model of normal behaviour and report what departs from it, in the hope of recognizing also the attacks that nobody has catalogued yet.

## Rice’s limit {#rice}

In 1953 Henry Rice proved that every non-trivial property of the function computed by a program is undecidable. Let us suppose that a program $D$ recognizes such a property, possessed by a program $T$ and not by the program that never terminates. Given a program $Q$ and an input $x$, we build the program that first runs $Q$ on $x$ and then behaves like $T$: its function has the property exactly when $Q$ terminates on $x$, and $D$ would decide the halting problem, which Turing had proved undecidable. Fred Cohen applied the argument to viruses in 1987: no program decides, for every program, whether it is a virus, and Anderson draws the consequence that no complete solution can be expected from detection. Every detector therefore decides on an approximation, a syntactic signature or a sample of behaviour, and errs in both directions: it lets some intrusion pass and mistakes some lawful behaviour for an intrusion. The question becomes how often, and at what price.

## A sense of self {#se}

Stephanie Forrest, Steven Hofmeyr, Anil Somayaji and Thomas Longstaff took the idea in 1996 from the immune system: the **self** of a privileged process is its normal behaviour, described by the short sequences of system calls it executes, read through a window that slides over the trace. The profile is the set of windows observed during ordinary operation; a running process is anomalous when it produces windows absent from the profile. For sendmail the profile was built with 112 artificial messages, which produced more than one and a half million calls; with windows of length 6 it counted about 1500 entries, and the figures of the paper show that novelties ceased after about three thousand calls. The intrusions tried produced, according to the length of the window, between 0.3% and 5.3% of anomalous sequences.

In 2002 David Wagner and Paolo Soto showed the weak point: an attacker who knows the profile can interleave with the calls of the attack calls without effect, chosen so that every window of his trace appears in the profile, and keep intact what the attack does. This is the **mimicry attack**, and it repeats Rice’s theorem in small: the detector looks at an approximation of behaviour, and whoever knows the approximation crosses it.

## The incomplete profile {#profilo}

The opposite error is born of the sample. A profile learned from a finite number of windows lacks the rarest normal windows, and every new normal window absent from the profile is a **false alarm**. In the model the normal windows are drawn independently from a distribution $p_1, \dots, p_K$ over $K$ kinds, and the profile contains the kinds that appeared among the first $N$.

**Proposition 1.** A new normal window is missing from the profile, on average, with probability $\sum_i p_i (1 - p_i)^N$. The share $N_1/N$ of the observed windows whose kind appears only once has mean $\sum_i p_i (1 - p_i)^{N-1}$, which exceeds the previous one by at most $1/N$.

*Proof.* The new window is of kind $i$ with probability $p_i$, and that kind is absent from $N$ independent observations with probability $(1 - p_i)^N$; summing over the kinds gives the first mean. Kind $i$ appears exactly once with probability $N p_i (1 - p_i)^{N-1}$, so $N_1$ has mean $\sum_i N p_i (1 - p_i)^{N-1}$, and $N_1/N$ has the mean of the statement. The difference between the two means is $\sum_i p_i^2 (1 - p_i)^{N-1}$. The function $p (1 - p)^{N-1}$ has its maximum at $p = 1/N$, where it equals $(1/N)(1 - 1/N)^{N-1} \le 1/N$; hence every term is at most $p_i/N$, and the sum at most $1/N$.

∎

```esperimento nome=profilo
The probability that a new normal window is missing from the profile, as the observed windows grow, with equally likely windows or with a long tail of rare windows.
```

The estimate $N_1/N$ is the one that Irving John Good published in 1953 attributing it to Alan Turing, born to estimate the total probability of the species that a sample has not yet met. For the detector it has a precise meaning: the training sample suffices to estimate how many false alarms it will produce, without test data. When the distribution has a long tail, like the one in which the frequency of a kind is inverse to its rank, rare windows keep surfacing for a long time, and the probability of a false alarm falls slowly.

## Question: Longer windows {#lunghe}

A detector like Forrest’s uses windows of length 6, and an attacker who knows the profile evades it by mimicry. The administrator proposes to move to longer windows. Let the reader explain what he gains and what he pays.

```risposta
**The gain.** A longer window prescribes a longer stretch of behaviour: fewer sequences are admitted, and mimicry requires finding harmless calls that respect tighter constraints. The attack becomes harder, but remains possible as long as there exists a sequence of windows of the profile that achieves the same effect; Rice’s limit stays where it was.

**The price.** Every window of length 7 contains a window of length 6, so the kinds of window can only grow and the probabilities split among more kinds. By Proposition 1, with the same training the probability that a new normal window is missing from the profile grows: more false alarms, or more data to avoid them. The estimate of Good and Turing on the new sample says by how much.
```

## Problem: Twelve rare windows {#rare}

A profile has observed 3000 windows, and 12 kinds appear in it only once. Let the reader estimate with Proposition 1 the probability that a new normal window produces a false alarm and the mean number of false alarms in a normal trace of 10,000 windows; by how much can the estimate err on average? If the normal windows were of 200 equally likely kinds, how many windows would be needed for the probability of a false alarm to fall below 1%?

```svolgimento
**The estimate.** The share of the windows whose kind appears once is $12/3000 = 0.004$: about four false alarms every thousand normal windows.

**The trace.** By the linearity of the mean, a trace of $10\,000$ windows produces on average about $10\,000 \cdot 0.004 = 40$ false alarms: a detector that reports every window absent from the profile is not usable, and a threshold on the number or the share of anomalous windows is needed, like the percentage used by Forrest.

**The error.** On average the estimate exceeds the true probability by at most $1/3000 \approx 0.00033$.

**Two hundred kinds.** The probability is $(1 - 1/200)^N$, and falls below $0.01$ when $N \ge \ln 0.01 / \ln 0.995 \approx 918.7$: 919 windows are needed.
```
