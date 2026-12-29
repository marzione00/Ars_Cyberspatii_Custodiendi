---
titolo: The base rate
obiettivo: Show that the quality of an alarm depends on the rarity of what it reports as well as on the detector, prove with Bayes’ theorem what share of the alarms is true and what false alarm rate is needed for most of them to be, and redo with Axelsson’s numbers the computation that makes the false alarm rate the limit of detection.
simbolo: livelli
fonti: S. Axelsson, The Base-Rate Fallacy and the Difficulty of Intrusion Detection, ACM Transactions on Information and System Security 3 (3), 2000 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., §8.2 and Appendix I
---
In Aesop's fable the shepherd boy cries “wolf” as a joke, the villagers run up and find nothing; when the wolf really comes, nobody runs up any more. The fable is usually read as a lesson about lying. It can also be read as a theorem about alarms: a signal that often sounds without reason loses its meaning, however honest whoever emits it may be. A detector that never gets its own measurements wrong can become Aesop's shepherd boy for a purely arithmetical reason, and this lesson shows which.

A detector that recognizes 99% of intrusions and errs on 1% of normal traffic seems excellent. If however intrusions are one every hundred thousand events, for every intrusion reported about a thousand false alarms ring, and whoever receives them soon learns to ignore them. The error of judgement that makes that detector seem excellent has a name, the **base-rate fallacy**: one looks at the precision of the test and forgets how rare is what the test looks for. Stallings and Brown report its classic form: a clinical test correct in 87% of cases, for a disease that strikes 1% of the population, gives a false positive result in 93.7% of the cases in which it is positive, while most of the people asked answered 13%, and the great majority, including many physicians, gave a number below 50%.

## Bayes’ theorem {#bayes}

Let $\pi$ be the **base rate**, the probability that an event is hostile; let $d$ be the detection rate, the probability of an alarm on a hostile event, and $f$ the false alarm rate, the probability of an alarm on a normal event.

**Proposition 1.** The share of the alarms that report a hostile event is
$$P = \frac{d\pi}{d\pi + f(1 - \pi)}.$$
The alarms are true in their majority exactly when $f \le d\pi/(1 - \pi)$, and for every fixed pair of $d$ and $f > 0$ the share tends to zero as $\pi$ tends to zero.

*Proof.* An alarm is born of a detected hostile event, with probability $d\pi$, or of a normal event mistaken for hostile, with probability $f(1 - \pi)$; by the definition of conditional probability, the share of the alarms of the first kind is the ratio of the statement, which is Bayes’ theorem. The ratio is at least one half when the numerator is at least equal to the other term of the denominator, that is when $d\pi \ge f(1 - \pi)$. Finally the numerator tends to zero with $\pi$, while the denominator tends to $f > 0$.

∎

The second part says where the limit lies: the false alarm rate must stay below the base rate, multiplied by the detection rate. Improving detection moves the threshold little, because $d$ does not exceed $1$; reducing false alarms moves it by orders of magnitude. A second way of reading the proposition starts from whoever receives the alarms. If an operator can examine $A$ of them a day, and $E$ events pass every day, the false alarms alone impose $f(1 - \pi)E \le A$, that is a false alarm rate of the order of $A/E$: with one million events and twenty alarms that can be examined, $f$ must stay around $2 \cdot 10^{-5}$, whatever the detector does with the hostile events. The detector of the previous lesson, with four false alarms every thousand windows, stands two orders of magnitude above this threshold, and cannot report every anomalous window.

```esperimento nome=frequenza
The share of the alarms that report a hostile event, as the exponent k of the false alarm rate grows, which equals 10 to the −k, on one million events a day.
```

## Axelsson’s numbers {#axelsson}

Stefan Axelsson applied the computation to intrusion detection in 2000, starting himself from a clinical example: a test correct in 99% of cases, for a disease that strikes one person in ten thousand, gives a positive result that corresponds to the disease only in about 1% of cases. He supposed a system that produces about one million audit records a day, one or two intrusions a day, which he counted as two, and ten records touched by each intrusion: the base rate is then $\pi = 2 \cdot 10^{-5}$. With a detector perfect on intrusions and one false alarm every hundred thousand normal records, about two alarms out of three are true; with a detection rate of $0.7$, about 58%. He concluded that the factor that limits the performance of a detector is the false alarm rate, which must fall to the order of one every hundred thousand events, a value that perhaps cannot be reached; he supposed that the operator tolerated about one half of false alarms, and observed that already at that level an operator risks losing faith in the system.

The base rate also depends on what one chooses to call an event. The same detector, applied to sessions instead of single records, sees one hostile event among a smaller number of events, and a higher base rate; the Forrest detector of the previous lesson counted the anomalous windows over the whole trace, and thus reasoned by traces. The gain is real, but it is paid for with the loss of detail: an alarm on the session does not say which record to look at.

## Question: Two detectors {#due}

Hostile events are one every hundred thousand. Detector A recognizes 99% of the hostile events and gives one false alarm every thousand normal events; detector B recognizes only 60% of them, with one false alarm every million. Which of the two suits whoever must examine the alarms?

```risposta
**Detector A.** With Proposition 1, the share of true alarms is $0.99 \cdot 10^{-5} / (0.99 \cdot 10^{-5} + 10^{-3}(1 - 10^{-5})) \approx 0.0098$: on one million events about 10 true alarms ring and about a thousand false ones.

**Detector B.** The share is $0.6 \cdot 10^{-5} / (0.6 \cdot 10^{-5} + 10^{-6}(1 - 10^{-5})) \approx 0.857$: on one million events about 6 true alarms ring and one false.

**The choice.** B loses four hostile events out of ten, but its alarms are true six times out of seven; those of A are true less than once in a hundred, and an operator who receives a thousand of them a day stops reading them, losing also the ten true ones. The comparison depends on the cost of the two errors, which is the subject of the next lesson.
```

## Problem: Axelsson’s log {#registro}

With Axelsson’s numbers, one million records a day and a base rate of $2 \cdot 10^{-5}$, let the reader compute the share of true alarms with a false alarm rate of $10^{-5}$ and a detection rate of $1$ and of $0.7$, and the mean number of false alarms a day. What false alarm rate is needed, with a detection of $0.7$, for 90% of the alarms to be true?

```svolgimento
**The two shares.** With $d = 1$ the share is $2 \cdot 10^{-5} / (2 \cdot 10^{-5} + 10^{-5} \cdot 0.99998) \approx 0.667$; with $d = 0.7$ it is $1.4 \cdot 10^{-5} / (1.4 \cdot 10^{-5} + 10^{-5} \cdot 0.99998) \approx 0.583$, Axelsson’s two thirds and 58%.

**The false alarms.** The normal records are $999\,980$ a day, and produce on average about $10$ false alarms, against $20$ or $14$ true alarms.

**90%.** From Proposition 1, $P \ge 0.9$ when $f \le d\pi(1 - P)/(P(1 - \pi)) = 0.7 \cdot 2 \cdot 10^{-5} \cdot 0.1 / (0.9 \cdot 0.99998) \approx 1.56 \cdot 10^{-6}$: about one false alarm every 640,000 normal records, that is one and a half false alarms a day against 14 true alarms.
```
