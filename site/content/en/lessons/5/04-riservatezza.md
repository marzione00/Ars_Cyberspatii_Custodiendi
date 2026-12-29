---
titolo: Differential privacy
obiettivo: Show why removing the names and publishing only aggregates does not protect people, define differential privacy and the Laplace mechanism, prove how much an attacker who knows everything else can learn about a person’s presence in the data, and read in this light the budget chosen for the 2020 United States census.
simbolo: confronto
fonti: L. Sweeney, Simple Demographics Often Identify People Uniquely, Carnegie Mellon University, 2000 | P. Golle, Revisiting the Uniqueness of Simple Demographics in the US Population, WPES, 2006 | I. Dinur, K. Nissim, Revealing Information while Preserving Privacy, PODS, 2003 | C. Dwork, F. McSherry, K. Nissim, A. Smith, Calibrating Noise to Sensitivity in Private Data Analysis, TCC, 2006 | S. L. Warner, Randomized Response: A Survey Technique for Eliminating Evasive Answer Bias, Journal of the American Statistical Association 60, 1965 | R. Anderson, Security Engineering, 3rd ed., 2020, §11.3 | J. M. Abowd et al., A Simulated Reconstruction and Reidentification Attack on the 2010 U.S. Census, arXiv:2312.11283, 2023 | U.S. Census Bureau, Census Bureau Sets Key Parameters to Protect Privacy in 2020 Census Results, 2021 | National Academies of Sciences, Engineering, and Medicine, Assessing the 2020 Census: Final Report, 2023
---
A personnel office agrees to answer only questions about totals, never about people. Let the reader ask: how many employees of the sales department took a day of sick leave in March? Seven. And how many, among the employees of the sales department other than Rossi? Six. These are two legitimate questions about groups, and the answer concerns a single person. The rule of totals protected the single questions, whereas the information lies in the difference between two answers. This lesson looks for a protection that withstands differences too.

A set of data about people seems harmless once the names have been removed. Latanya Sweeney showed on the data of the 1990 United States census that the postal code, sex and date of birth sufficed, by themselves, to make 87% of the population probably unique; Philippe Golle, repeating the computation on the 2000 census, found 63%. A second archive with the names and those same three fields, such as an electoral roll, is then enough for the anonymous data to have a name again. Not even publishing only aggregates is sufficient. Irit Dinur and Kobbi Nissim proved in 2003 that a database of $n$ private bits can be reconstructed almost entirely from enough answers to sums of its subsets, if the error of each answer is much smaller than $\sqrt{n}$. The Census Bureau has put its own 2010 data to the test: from only 34 published tables, John Abowd and his colleagues reconstructed five variables of every person, the block, sex, age, race and ethnicity, and an attacker can verify having reconstructed them exactly for all the people of 70% of the blocks, 97 million people.

## The definition {#definizione}

In 2006 Cynthia Dwork, Frank McSherry, Kobbi Nissim and Adam Smith proposed to measure protection on what a result reveals about a person, whatever the attacker already knows. Two databases are **neighbouring** if they differ in the data of a single person. A random mechanism $M$ is **differentially private** with parameter $\varepsilon$ if, for every pair of neighbouring databases $D$ and $D'$ and for every set $S$ of results,
$$\Pr[M(D) \in S] \le e^{\varepsilon} \Pr[M(D') \in S].$$
Whatever happens, happens with almost the same probability whether the person is there or not; $\varepsilon$ measures the **privacy loss**, and Anderson observes that setting it to 1000 amounts to publishing the raw data. The simplest mechanism answers a counting query by adding to the exact value a **Laplace** noise of scale $1/\varepsilon$, with density proportional to $e^{-\varepsilon |x|}$: a count changes by at most one between neighbouring databases, and the densities of the two answers are then at most in the ratio $e^{\varepsilon}$. The definition composes: $k$ mechanisms with parameters $\varepsilon_1, \dots, \varepsilon_k$, applied to the same data, give together a mechanism with parameter $\varepsilon_1 + \dots + \varepsilon_k$, and every query consumes a part of a **budget**.

## The attacker {#attaccante}

The attacker knows the data of everyone except one person, who with probability one half is in the data, and sees the answer of the mechanism; he must say whether the person is there. The model is the most unfavourable for the defender, and for this reason the result holds for every real attacker.

**Proposition 1.** Against every differentially private mechanism with parameter $\varepsilon$, no rule guesses with probability greater than $e^{\varepsilon}/(1 + e^{\varepsilon})$. Randomized response, which reports the true presence with probability $e^{\varepsilon}/(1 + e^{\varepsilon})$ and the opposite one otherwise, has parameter $\varepsilon$ and reaches the bound. Against the count with Laplace noise, the best rule answers “present” when the answer exceeds by one half the count without the person, and guesses with probability $1 - \frac{1}{2} e^{-\varepsilon/2}$, which lies below the bound.

*Proof.* Let $S$ be the set of answers for which the rule says “present”, and let $a$ and $b$ be the probabilities of $S$ with the person and without. The rule guesses with probability $\frac{1}{2}(a + 1 - b)$. The definition, applied to $S$ and to its complement, gives $a \le e^{\varepsilon} b$ and $1 - b \le e^{\varepsilon}(1 - a)$. Adding the first inequality to the second multiplied by $e^{\varepsilon}$, one obtains $(1 + e^{\varepsilon})(a - b) \le e^{2\varepsilon} - 1$, that is $a - b \le (e^{\varepsilon} - 1)/(e^{\varepsilon} + 1)$, and the probability of guessing is at most $\frac{1}{2}\left(1 + \frac{e^{\varepsilon} - 1}{e^{\varepsilon} + 1}\right) = e^{\varepsilon}/(1 + e^{\varepsilon})$. Randomized response gives every answer probability $e^{\varepsilon}/(1 + e^{\varepsilon})$ or $1/(1 + e^{\varepsilon})$ according to whether it coincides with the truth, with ratio exactly $e^{\varepsilon}$, and whoever believes it guesses with the first probability. For the Laplace mechanism, with equal probabilities the best rule chooses the more likely hypothesis; setting to zero the count without the person, the density with the person exceeds the other exactly when $|x - 1| < |x|$, that is for $x > \frac{1}{2}$. The rule errs when the noise exceeds $\frac{1}{2}$ in the wrong direction, with probability $\frac{1}{2} e^{-\varepsilon/2}$ in both cases. Finally $1 - \frac{1}{2} e^{-\varepsilon/2} < e^{\varepsilon}/(1 + e^{\varepsilon})$ for every $\varepsilon > 0$, because the difference between the two sides equals $\frac{1}{2}e^{-\varepsilon/2} - 1/(1 + e^{\varepsilon})$, and $e^{-\varepsilon/2}(1 + e^{\varepsilon}) = e^{-\varepsilon/2} + e^{\varepsilon/2} > 2$.

∎

```esperimento nome=appartenenza
The frequency with which the attacker guesses whether the person is in the data, as ε grows, against Laplace noise and against randomized response, which touches the bound of the definition.
```

## The census budget {#bilancio}

Protection is paid for with error: Laplace noise of scale $1/\varepsilon$ has standard deviation $\sqrt{2}/\varepsilon$, and every further query consumes the budget. For the 2020 census the Census Bureau adopted differential privacy and, in June 2021, fixed for the data used in redrawing the districts a total budget $\varepsilon = 19.61$, of which $17.14$ for persons and $2.47$ for housing units, higher than the $12.2$ of the demonstration data published in April. Some counts remain exact by choice, such as the population of every state. The final report of the National Academies on the census observes that with such high values the protection actually obtained is harder to know. Proposition 1 shows the reason: the bound that the definition guarantees against the attacker who knows everything else approaches $1$ as $\varepsilon$ grows, and the protection that remains then depends on what the attacker does not know and on the way the budget is distributed among the queries.

## Question: Warner’s randomized response {#warner}

In 1965 Stanley Warner proposed a method for embarrassing questions, such as membership in a group $A$: the respondent spins, unobserved, a wheel that points to $A$ with probability $3/4$ and to the opposite group otherwise, and says only, truthfully, whether the wheel points to the group to which he belongs. Let the reader explain why the method is differentially private, with what parameter, how well an attacker guesses the true answer, and how the share of “yes” in the population can still be estimated.

```risposta
**The parameter.** Whoever belongs to $A$ says “yes” with probability $3/4$, whoever does not with probability $1/4$: every observed answer coincides with the truth with probability $3/4$. The ratio between the probabilities of the same answer, for the two possible truths, is at most $3$, and the parameter is $\varepsilon = \ln 3 \approx 1.10$.

**The attacker.** Whoever believes the answer guesses with probability $3/4$, which is exactly $e^{\varepsilon}/(1 + e^{\varepsilon})$ with $e^{\varepsilon} = 3$: by Proposition 1 nobody does better.

**The estimate.** If $\pi$ is the true share of “yes”, the expected share of observed “yes” is $\frac{3}{4}\pi + \frac{1}{4}(1 - \pi) = \frac{1}{4} + \frac{1}{2}\pi$. From the observed share $y$ one therefore estimates $\pi = 2y - \frac{1}{2}$: the population remains measurable while every single answer remains uncertain.
```

## Problem: Ten queries {#dieci}

A database answers counting queries with Laplace noise. Let the reader compute, for $\varepsilon = 0.1$ and for $\varepsilon = 1$, the probability that the attacker of Proposition 1 guesses, the bound of the definition and the standard deviation of the noise. An analyst asks ten queries about the same person, each with $\varepsilon = 0.1$: what bound holds? What does the bound say with $\varepsilon = 17.14$?

```svolgimento
**ε = 0.1.** The attacker guesses with probability $1 - \frac{1}{2}e^{-0.05} \approx 0.524$, the bound is $e^{0.1}/(1 + e^{0.1}) \approx 0.525$, and the standard deviation of the noise is $\sqrt{2}/0.1 \approx 14.1$.

**ε = 1.** The attacker guesses with probability $1 - \frac{1}{2}e^{-0.5} \approx 0.697$, the bound is $e/(1 + e) \approx 0.731$, and the standard deviation is $\sqrt{2} \approx 1.41$: less noise, less protection.

**Ten queries.** By composition the ten answers together have parameter $10 \cdot 0.1 = 1$, and the bound is again $0.731$: ten cautious queries protect as much as a single less cautious query.

**ε = 17.14.** The bound is $1/(1 + e^{-17.14})$, which differs from $1$ by about $3.6 \cdot 10^{-8}$: by itself, against an attacker who knows all the other data, it excludes almost nothing. The protection of the published data, if there is any, comes from what the bound does not consider.
```
