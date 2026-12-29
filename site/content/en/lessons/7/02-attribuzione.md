---
titolo: Attribution
obiettivo: Describe the attribution of an attack as a graded judgement that joins technical clues, context and political choices, prove with Bayes’ theorem how clues combine and why a clue easy to forge weighs little, and recognize in the cases of APT1 and Olympic Destroyer the alternative hypotheses and the false flags.
simbolo: rete
fonti: T. Rid, B. Buchanan, Attributing Cyber Attacks, Journal of Strategic Studies 38 (1–2), 2015 | R. Anderson, Security Engineering, 3rd ed., 2020, §2.2.5 | Mandiant, APT1: Exposing One of China’s Cyber Espionage Units, 2013 | B. Bartholomew, J. A. Guerrero-Saade, Wave Your False Flags! Deception Tactics Muddying Attribution in Targeted Attacks, Virus Bulletin, 2016 | Kaspersky GReAT, The devil’s in the Rich header, Securelist, 2018 | Dark Reading, Olympic Destroyer’s False Flag Changes the Game, 2018 | U.S. Department of Justice, Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware, 19 October 2020 | UK Foreign, Commonwealth and Development Office, UK exposes series of Russian cyber attacks against Olympic and Paralympic Games, 19 October 2020
---
Who attacked? Thomas Rid and Ben Buchanan open their essay of 2015 with a question older than the network: who was Gavrilo Princip, who on 28 June 1914 killed the Archduke Franz Ferdinand, and was he acting on behalf of the Serbian State? In cyberspace the question is often considered a technical problem without solution, and a reason why the weak attacker would always have the advantage. Rid and Buchanan maintain the opposite: attribution is an art as much as a science, a graded process rather than a yes or no answer, and in the last instance it depends on what is at stake politically; in their formula, attribution is what States make of it. Anderson goes in the same direction: anonymity online is harder than one thinks, whoever attacks makes mistakes of operational security, and the companies that gather information on threats attribute with reasonable probability even many operations conducted under a false flag.

## The Q model {#modello}

The model that Rid and Buchanan call Q distinguishes three levels of analysis and a fourth of communication. At the **tactical** level stand the technical clues left by the attack, such as the tools, the code and the infrastructure used. At the **operational** level stand the preparation of the attack, its scope, its development over time and the geopolitical context in which it happens. At the **strategic** level stand the questions about why, about who benefits from the attack and about what is at stake politically. The last level concerns the way of communicating the attribution, which must declare its own uncertainty and take into account that publicity changes the behaviour of whoever has been named.

The case of APT1 shows the levels at work. In February 2013 the company Mandiant published a report on a group that since 2006 had breached 141 organizations in twenty sectors, and identified it with Unit 61398 of the Chinese People’s Liberation Army, which had its seat in the same district of Shanghai from which the activity seemed to come. The report accompanied the conclusion with about three thousand technical indicators and left open an alternative hypothesis, judged unlikely: a secret organization of Chinese-speaking people working outside the gates of Unit 61398, carrying out tasks similar to its own. Naming the alternative hypothesis is part of the method: an attribution that does not say against what it has been tested does not say how much it is worth.

## Clues and their weight {#indizi}

Let $A$ be the hypothesis that a certain actor is responsible and $B$ its alternative, and let $E_1, \dots, E_k$ be observed clues. The **likelihood ratio** of a clue is $L_i = P(E_i \mid A)/P(E_i \mid B)$, and the ratio between the probabilities of the two hypotheses is their **odds**.

**Proposition 1.** If the clues are independent under each hypothesis, the odds after the clues are the initial odds multiplied by $L_1 L_2 \cdots L_k$. If under the alternative hypothesis someone can produce the clue $E_i$, for example by forging it, with probability at least $q$, then $L_i \le 1/q$.

*Proof.* By Bayes’ theorem
$$\frac{P(A \mid E)}{P(B \mid E)} = \frac{P(A)}{P(B)} \cdot \frac{P(E \mid A)}{P(E \mid B)},$$
and with clues independent under each hypothesis the joint probability of the clues is the product of their probabilities, so that the second factor is the product of the $L_i$. Finally $P(E_i \mid A) \le 1$ and, by hypothesis, $P(E_i \mid B) \ge q$, hence $L_i \le 1/q$.

∎

The second part explains why analysts weigh clues according to how much it would cost to forge them. A fragment of code or a header that anyone can copy has a ratio close to one, however eloquent it seems; a habit that the attacker would have no reason to imitate, or a mistake that he would not make on purpose, weighs much more. Brian Bartholomew and Juan Andrés Guerrero-Saade described in 2016 the tactics with which some groups sow false clues to confuse attribution. The independence of the first part is in its turn a hypothesis: clues that depend on the same source, such as two tools taken from the same stolen archive, must not be multiplied as if they were two proofs.

## A false flag {#bandiera}

On 9 February 2018 a destructive program, later called Olympic Destroyer, struck the computer systems of the opening ceremony of the Winter Games of PyeongChang. Some technical clues pointed to the North Korean group called Lazarus, and among them the Rich header of a file, which records the tools used to compile it and was identical to that of samples attributed to that group. Igor Soumenkov, of Kaspersky, noticed that the header did not correspond to the file in which it stood: it had been forged. A false clue is a statement written for a definite reader, the analyst, and Soumenkov unmasked it by comparing it with the text that contained it, as one exposes an invented quotation by looking for it in the book it claims to come from. On 19 October 2020 the United States Department of Justice announced charges against six officers of Unit 74455 of the Russian military intelligence service, the GRU, also for Olympic Destroyer, and the same day the British government attributed the attack to the same unit, observing that it had tried to pass itself off as North Korean and Chinese. Two governments, more than two and a half years later, chose the moment and the way of making the attribution public: the strategic level of the model of Rid and Buchanan.

## Question: The unlikely hypothesis {#improbabile}

Mandiant’s report on APT1 concluded that the group was Unit 61398, but named an unlikely alternative hypothesis. Let the reader explain why an attribution must name its own alternatives, and which clues would distinguish the two hypotheses.

```risposta
**Why name them.** By Proposition 1 the weight of a clue is the ratio between its probability under the hypothesis and under the alternative: without an explicit alternative one cannot say how much a clue supports it. The origin from the same district of Shanghai, for example, is probable under both of Mandiant’s hypotheses, and by itself distinguishes them little.

**The useful clues.** One needs clues much more probable under one hypothesis than under the other: links with the military organization, such as tasks, budgets, recruitment and official communications, or activity that coincides with the shifts and priorities of the unit. These are the clues of the operational and strategic levels, which an independent organization would find hard to reproduce.

**The limit.** Clues of this kind often come from the intelligence sources of States, which cannot always be revealed: public attribution then remains a declaration of trust in whoever makes it.
```

## Problem: Three clues {#tre}

Before the investigation an analyst assigns probability $0.2$ to the hypothesis that a certain actor is responsible for an attack. He finds three independent clues with likelihood ratios $3$, $4$ and $5$. Let the reader compute the probability after the clues. If the second clue, a fragment of code, could have been copied by others with probability $0.5$, what bound holds for the final probability?

```svolgimento
**The initial odds.** A probability of $0.2$ corresponds to the odds $0.2/0.8 = 0.25$.

**After the three clues.** The odds become $0.25 \cdot 3 \cdot 4 \cdot 5 = 15$, that is a probability of $15/16 \approx 0.94$.

**The copyable fragment.** By Proposition 1 the second ratio is at most $1/0.5 = 2$: the odds are at most $0.25 \cdot 3 \cdot 2 \cdot 5 = 7.5$, and the probability at most $7.5/8.5 \approx 0.88$. A clue that others can reproduce is worth at most as much as the difficulty of reproducing it.
```
