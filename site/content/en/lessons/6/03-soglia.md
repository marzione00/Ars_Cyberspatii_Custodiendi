---
titolo: The choice of the threshold
obiettivo: Describe the curve that links the detection rate to the false alarm rate as the threshold varies, prove with the lemma of Neyman and Pearson why the best rule compares a likelihood ratio with a threshold, and derive the threshold that minimizes the expected cost, which depends on the base rate and on the price of the two errors more than on the detector.
simbolo: scambio
fonti: J. Neyman, E. S. Pearson, On the Problem of the Most Efficient Tests of Statistical Hypotheses, Philosophical Transactions of the Royal Society A 231, 1933 | W. W. Peterson, T. G. Birdsall, W. C. Fox, The Theory of Signal Detectability, Transactions of the IRE Professional Group on Information Theory 4, 1954 | J. A. Hanley, B. J. McNeil, The Meaning and Use of the Area under a Receiver Operating Characteristic (ROC) Curve, Radiology 143, 1982 | J. W. Ulvila, J. E. Gaffney, Evaluation of Intrusion Detection Systems, Journal of Research of the National Institute of Standards and Technology 108, 2003 | A. A. Cárdenas, J. S. Baras, K. Seamon, A Framework for the Evaluation of Intrusion Detection Systems, IEEE S&P, 2006
---
The smoke detector hanging in the kitchen goes off every time the toast is a little too brown, and whoever puts up with it for a few weeks ends up taking out its battery. A less sensitive detector would stay silent before the toast and respond later to a real fire. Between the two there is a knob, and no position of it removes both errors at once: the knob decides in what proportion to commit them. This lesson asks where to set it, and answers with the price of the two errors.

Almost every detector assigns each event a score, and the decision is born of a threshold: above, alarm; below, silence. Lowering the threshold makes the detection rate and the false alarm rate grow together, raising it makes them fall together, and every threshold corresponds to a pair of values. The set of these pairs is the **ROC curve**, from *receiver operating characteristic*, born in the 1950s in the theory of signal detection, which Wesley Peterson, Theodore Birdsall and William Fox formulated in 1954 for the detection of signals in noise. In the evaluation of intrusion detectors carried out in 1998 by the Lincoln Laboratory of MIT, as Jacob Ulvila and John Gaffney recall, ROC curves were used to compare the systems, looking at which curve lay above the other.

## The best rule {#neyman}

Let $p_0$ and $p_1$ be the densities of the score $x$ for normal events and for hostile ones, and let $L(x) = p_1(x)/p_0(x)$ be the **likelihood ratio**.

**Proposition 1.** Among all the rules with false alarm rate not greater than $\alpha$, the one that raises the alarm when $L(x) > k$, with $k$ chosen so that its false alarm rate is exactly $\alpha$, has the highest detection rate.

*Proof.* Let $S^\ast$ be the set of scores with $L(x) > k$ and $S$ that of another rule, with $P_0(S) \le \alpha = P_0(S^\ast)$. At every point the quantity $(\mathbf{1}_{S^\ast}(x) - \mathbf{1}_{S}(x))(p_1(x) - k\,p_0(x))$ is non-negative: inside $S^\ast$ the first factor is non-negative and the second positive, outside the first is non-positive and the second non-positive. Integrating gives $P_1(S^\ast) - P_1(S) \ge k\,(P_0(S^\ast) - P_0(S)) \ge 0$.

∎

This is the lemma that Jerzy Neyman and Egon Pearson proved in 1933. When the scores of normal and of hostile events are normal with the same standard deviation and means $\delta$ deviations apart, the ratio equals $e^{\delta x - \delta^2/2}$ and grows with $x$: the best rule is exactly a threshold on the score. The area under the ROC curve then equals $\Phi(\delta/\sqrt{2})$, and James Hanley and Barbara McNeil showed in 1982 that it is in general the probability that a hostile event chosen at random has a higher score than a normal event chosen at random.

Under the same hypothesis the curve has an explicit form: to the false alarm rate $f$ corresponds the threshold $t = \Phi^{-1}(1 - f)$, and the detection rate is $1 - \Phi(t - \delta)$. Separation counts more than the threshold. With one false alarm every hundred events the detection is about $0.37$ for $\delta = 2$ and about $0.95$ for $\delta = 4$; with one every thousand it falls to about $0.14$ and $0.82$. No choice of the threshold gives back what the separation lacks, which depends on which characteristics of the event the detector can measure: the choice of the characteristics, more than the threshold, decides the quality of a detector.

## The expected cost {#costo}

The curve says which pairs are possible, not which to choose. Ulvila and Gaffney proposed to choose according to the **expected cost**, and Alvaro Cárdenas, John Baras and Karl Seamon brought it together in 2006 with the other measures in a common framework: a false alarm costs the time of whoever examines it, a missed intrusion the damage it produces. Let $c_A$ be the cost of a false alarm, $c_M$ that of a missed hostile event, $\pi$ the base rate.

**Proposition 2.** With normal scores of equal deviation and means $\delta$ apart, the expected cost per event of the threshold $t$ is
$$C(t) = c_A (1 - \pi)(1 - \Phi(t)) + c_M\, \pi\, \Phi(t - \delta),$$
and it is minimal for
$$t^\ast = \frac{\delta}{2} + \frac{1}{\delta} \ln \frac{c_A (1 - \pi)}{c_M\, \pi}.$$

*Proof.* A normal event exceeds the threshold with probability $1 - \Phi(t)$, a hostile event stays below with probability $\Phi(t - \delta)$; weighting the two errors with their costs and with the frequencies of the two kinds of event gives $C(t)$. The derivative is $-c_A (1 - \pi)\varphi(t) + c_M \pi\, \varphi(t - \delta)$, where $\varphi$ is the normal density; it vanishes when $\varphi(t - \delta)/\varphi(t) = e^{\delta t - \delta^2/2}$ equals $c_A(1 - \pi)/(c_M \pi)$, that is at $t^\ast$. The ratio grows with $t$, so the derivative is negative before $t^\ast$ and positive after, and $t^\ast$ is the minimum.

∎

```esperimento nome=soglia
The mean cost per event, measured in units of the cost of always being wrong, as the threshold varies. The curve has its minimum at the threshold of Proposition 2.
```

The best threshold depends on the detector only through $\delta$; the rest is the base rate and the price of the two errors, which change from one place to another and from one month to another. If a miss costs more, the logarithm decreases and the threshold falls: more false alarms are accepted in order to lose fewer intrusions. If hostile events become rarer, the logarithm grows and the threshold rises. A detector calibrated in the laboratory, with many attacks, is put to work where attacks are rare, and the threshold that was right becomes too low. Cárdenas and his colleagues added the adversary who adapts: whoever attacks chooses the way of attacking after having seen the threshold, and the evaluation must consider the worst of his choices.

## Question: Two curves that cross {#incrocio}

Two detectors have ROC curves that cross: A detects more when false alarms are few, B when they are many, and the area under the curve of B is larger. Which of the two suits a service in which intrusions are one in a hundred thousand events?

```risposta
**The area.** The area under the curve summarizes all thresholds, including those at which the detector will never work: it is the probability that a hostile event has a higher score than a normal one, and it says nothing of the point at which one operates.

**The operating point.** With a base rate of $10^{-5}$ the previous lesson imposes very low false alarm rates, and by Proposition 2, unless the costs of a miss are enormous, the best threshold is high. The region that counts is the beginning of the curve, where A lies above B.

**The choice.** A suits, despite the smaller area. The comparison between curves that cross is decided only with the costs and with the base rate of the place where the detector will work.
```

## Problem: The price of a miss {#mancanza}

The scores have $\delta = 2$, hostile events are ten in a thousand, a false alarm costs $1$ and a missed hostile event costs $50$. Let the reader compute the threshold of minimum cost, the false alarm and detection rates corresponding to it and the expected cost per event, and compare it with the threshold halfway between the two means. Where does the threshold go if a miss costs $500$? What is the area under the ROC curve?

```svolgimento
**The threshold.** $t^\ast = 1 + \frac{1}{2}\ln\frac{0.99}{0.5} \approx 1.342$; the false alarms are $1 - \Phi(1.342) \approx 0.090$, the detection $1 - \Phi(-0.658) \approx 0.745$.

**The cost.** $C(t^\ast) \approx 0.99 \cdot 0.090 + 0.5 \cdot 0.255 \approx 0.217$ per event, against $0.99 \cdot 0.159 + 0.5 \cdot 0.159 \approx 0.236$ with the threshold at $1$, where the two errors have the same probability: about 9% more.

**A miss at 500.** $t^\ast = 1 + \frac{1}{2}\ln\frac{0.99}{5} \approx 0.190$: the threshold falls, the false alarms rise to about $0.42$ and the detection to about $0.965$.

**The area.** $\Phi(2/\sqrt{2}) = \Phi(1.414) \approx 0.921$: the same in both cases, because it does not depend on the costs.
```
