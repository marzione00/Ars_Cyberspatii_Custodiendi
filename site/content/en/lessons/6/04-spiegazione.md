---
titolo: The explanation of decisions
obiettivo: Show why a detector must say on what it founds an alarm, define the Shapley value as a division of the score among the characteristics of an event, prove how much it costs to estimate it with random permutations and why the cost is born of interactions, and recognize the limits of an explanation before whoever can manipulate it.
simbolo: tabella
fonti: L. S. Shapley, A Value for n-Person Games, Contributions to the Theory of Games II, Annals of Mathematics Studies 28, 1953 | E. Štrumbelj, I. Kononenko, Explaining Prediction Models and Individual Predictions with Feature Contributions, Knowledge and Information Systems 41, 2014 | M. T. Ribeiro, S. Singh, C. Guestrin, “Why Should I Trust You?”: Explaining the Predictions of Any Classifier, ACM KDD, 2016 | S. M. Lundberg, S.-I. Lee, A Unified Approach to Interpreting Model Predictions, NeurIPS, 2017 | A. Warnecke, D. Arp, C. Wressnegger, K. Rieck, Evaluating Explanation Methods for Deep Learning in Security, IEEE EuroS&P, 2020 | D. Slack, S. Hilgard, E. Jia, S. Singh, H. Lakkaraju, Fooling LIME and SHAP: Adversarial Attacks on Post hoc Explanation Methods, AAAI/ACM AIES, 2020
---
Three friends go home in the same taxi. Anna lives five kilometres away, Bruno ten, Carla fifteen, along the same road, and the ride costs as much as the longest journey. How should the price be divided? Let the reader try to propose a rule before going on. Dividing into three equal parts makes Anna pay for a stretch of road she did not need; making each pay for her or his own journey counts the first five kilometres three times and the next five twice. A reasonable rule divides each stretch among those who travel it: the first five kilometres among all three, the next five between Bruno and Carla, the last to Carla alone. The rule has a name, and it comes back when one wants to divide an alarm among its causes.

An alarm that does not say why it rang costs twice: the time of whoever must reconstruct its reason, and the trust of whoever, after many obscure alarms, stops listening to them. The neural networks used to recognize hostile programs are hard to read, and Alexander Warnecke, Daniel Arp, Christian Wressnegger and Konrad Rieck observed in 2020 that a system that cannot be interpreted is hard to audit and to protect. An **explanation** attributes the score of an event to its characteristics: the connection to the outside, the executable file written, the privileged call. Marco Tulio Ribeiro, Sameer Singh and Carlos Guestrin proposed in 2016 the LIME method, which approximates the model near the event with a linear model; Scott Lundberg and Su-In Lee unified in 2017 several methods around a quantity of game theory.

## The Shapley value {#shapley}

Lloyd Shapley sought in 1953 the right way to divide among the players of a coalition what the coalition gains. The characteristics of an event are the players; the gain of a set $S$ of characteristics is the score $v(S)$ that the detector gives the event when only those are present. The **Shapley value** of characteristic $i$ is its mean marginal contribution, when the characteristics are added in an order chosen at random among all the $n!$ possible ones:
$$\phi_i = \frac{1}{n!} \sum_{\sigma} (v(P_\sigma(i) \cup \{i\}) - v(P_\sigma(i))),$$
where $P_\sigma(i)$ is the set of characteristics that precede $i$ in the order $\sigma$. Shapley proved that it is the only division that distributes the score exactly, $\sum_i \phi_i = v(N) - v(\emptyset)$, where $N$ is the set of all the characteristics, treats in the same way characteristics that count in the same way, assigns zero to a characteristic that never changes anything and adds up when the games are added. The division depends however on a reference: $v(\emptyset)$ is the score of an event lacking all the characteristics, and choosing as reference a mean event, or a typical normal event, changes the values. An explanation always answers the question “with respect to what”, and whoever reads it must know the answer.

With many characteristics the orders are too many, and Erik Štrumbelj and Igor Kononenko proposed to estimate the value on $m$ orders drawn at random. Let $\sigma_i^2$ be the variance of the marginal contribution of $i$ on a random order.

**Proposition 1.** The mean of the contributions of $i$ on $m$ orders drawn independently has mean $\phi_i$ and mean squared error $\sigma_i^2/m$. If the score is additive, that is $v(S) = \sum_{j \in S} a_j$, every $\sigma_i^2$ is zero and a single order gives the exact explanation.

*Proof.* On a random order the contribution of $i$ has mean $\phi_i$, by the very definition of the value, and variance $\sigma_i^2$. The mean of $m$ independent contributions has the same mean and variance $\sigma_i^2/m$; since the estimate has no bias, the mean squared error is the variance. If the score is additive, the contribution of $i$ equals $a_i$ in every order, the variance is zero, and $\phi_i = a_i$.

∎

The cost of the explanation is therefore born of **interactions**, of the parts of the score that depend on several characteristics together. In the model of the lesson an event has five characteristics, the connection to the outside, the writing of an executable file, the creation of a child process, the use of privileged calls and activity at an unusual hour, with weights $1$, $1$, $0.5$, $0.5$ and $0.25$. The model with interactions adds $\lambda$ when the first two appear together, the program that downloads and writes an executable, $\lambda$ when the third and the fourth appear together, and $\lambda$ when the first, the second and the fourth appear together.

```esperimento nome=spiegazione
The square root of the mean squared error of the estimated explanation, averaged over the five characteristics, as the drawn orders grow. With the additive model the error is zero from the first order.
```

## Explanations that can be manipulated {#manipolabili}

An explanation also has an adversary. LIME and the methods founded on Shapley query the model on artificial events, obtained by removing or altering characteristics, which often do not resemble true events. Dylan Slack, Sophie Hilgard, Emily Jia, Sameer Singh and Himabindu Lakkaraju built in 2020 a scaffolding that recognizes these artificial events: on true events it decides with the biased model to be hidden, on artificial ones with an innocuous model, and the explanations show the second. Warnecke and his colleagues, comparing six explanation methods on four systems for the recognition of hostile programs and the search for vulnerabilities, found marked differences among the methods, and added to the general criteria, the accuracy and the conciseness of the explanation, criteria proper to security: completeness, stability, efficiency and robustness against whoever manipulates it. An explanation is a second model, and must be evaluated like the first.

## Question: The simplest explanation {#semplice}

Let us consider only the first two characteristics of the detector of the lesson, the connection to the outside and the writing of an executable, with weights $1$ and $1$ and the interaction $\lambda$ when they appear together. An analyst proposes to explain every alarm by showing, for each characteristic, the change of the score when it is removed leaving the other. Let the reader explain what this method shows for the two characteristics and why it does not respect the exact division of the score.

```risposta
**The analyst’s method.** Removing the connection with the writing present the score falls by $1 + \lambda$, because the interaction also disappears; the same happens removing the writing. The method therefore attributes $1 + \lambda$ to each of the two.

**The division.** The joint contribution of the two characteristics is $2 + \lambda$, and the method attributes $2 + 2\lambda$ of it: it counts the interaction twice. The Shapley value divides it in half, $1 + \lambda/2$ each for the pair alone, because in half of the orders one precedes the other.

**The consequence.** With interactions naive explanations inflate the characteristics that act together, and it is precisely there that the Shapley estimate costs most.
```

## Problem: The variance of a characteristic {#varianza}

In the model with interactions of the lesson, let the reader compute the Shapley value of each characteristic, verify that their sum is the score of the complete event and compute the variance of the contribution of the third characteristic. The mean of the five variances is $\lambda^2/2$: how many orders are needed, with $\lambda = 2$, for the square root of the mean squared error to fall below $0.1$?

```svolgimento
**The values.** An interaction among $k$ characteristics is divided in equal parts among them, because each is the last to arrive in one order out of $k$. Hence $\phi_1 = \phi_2 = 1 + \lambda/2 + \lambda/3$, $\phi_3 = 0.5 + \lambda/2$, $\phi_4 = 0.5 + \lambda/2 + \lambda/3$, $\phi_5 = 0.25$.

**The sum.** $\sum_i \phi_i = 3.25 + 3\lambda$, which is the score of the complete event, with the five characteristics and the three interactions.

**The third characteristic.** Its contribution equals $0.5 + \lambda$ if the fourth precedes it and $0.5$ otherwise, each with probability one half: the variance is $\lambda^2/4$.

**The orders.** The error is $\sqrt{\lambda^2/(2m)} = \lambda/\sqrt{2m}$; with $\lambda = 2$ one needs $2/\sqrt{2m} < 0.1$, that is $m > 200$: 201 orders, against a single one for the additive model.
```
