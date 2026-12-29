---
titolo: The nature of conflict in cyberspace
obiettivo: Compare the theses of those who see in cyberspace a new battlefield and of those who see in it above all sabotage, espionage and subversion, examine Stuxnet and the attack on the Ukrainian power grid of 2015, and prove with a model of Axelrod and Iliev why an offensive capability that is consumed by use is kept for the occasions of high stakes.
simbolo: emissione
fonti: T. Rid, Cyber War Will Not Take Place, Journal of Strategic Studies 35 (1), 2012 | E. Gartzke, The Myth of Cyberwar: Bringing War in Cyberspace Back Down to Earth, International Security 38 (2), 2013 | N. Falliere, L. O Murchu, E. Chien, W32.Stuxnet Dossier, Symantec, 2011 | R. M. Lee, M. J. Assante, T. Conway, Analysis of the Cyber Attack on the Ukrainian Power Grid, E-ISAC, 2016 | R. Axelrod, R. Iliev, Timing of Cyber Conflict, Proceedings of the National Academy of Sciences 111 (4), 2014 | R. Anderson, Security Engineering, 3rd ed., 2020, §23.8.4
---
The word *cyberspace* was born in a science fiction story, and the word war was soon set beside it. Anderson recalls that the Pentagon adopted the expression “information warfare” in 1998, changed it to “information operations” in 2006 and to “cyberspace operations” in 2013, and that many initial ideas have been abandoned along the way: that attribution was impossible, and that it sufficed to strike the power grid of an adversary to win without casualties. The most developed countries are also the most exposed, and an attack that struck mostly civilians would make its authors war criminals. The basic question remains: is conflict in cyberspace a war, or something else?

## The war that will not take place {#guerra}

Thomas Rid answered in 2012, with a title that takes up Jean Giraudoux: cyber war will not take place. Following Clausewitz, he called war an act of force that is violent, instrumental and political, and observed that no known computer attack possessed the three qualities together. The political attacks seen until then, he maintained, are refined versions of three activities as old as war: **sabotage**, **espionage** and **subversion**. Erik Gartzke objected the following year from another side: the damage of a computer attack is temporary, and to translate into a lasting political advantage it must be exploited by other means, including conventional force; for this reason cyber conflict serves above all those who are already strong, as a complement to existing weapons.

## Two cases {#casi}

Stuxnet was reported on 17 June 2010 by the Belarusian company VirusBlokAda, but it had existed for at least a year. According to the analysis of Nicolas Falliere, Liam O Murchu and Eric Chien for Symantec, it used four Windows vulnerabilities not yet corrected, a driver signed with the valid certificate of a semiconductor manufacturer, and the first known program capable of hiding in an industrial controller; it looked for the Siemens software that programs those controllers, and most of the infections were in Iran. In Rid’s classification it is sabotage: physical damage obtained without explosions, aimed at a precise plant. Robert Axelrod observed that its effectiveness depended on four vulnerabilities remaining open at the same time, and that it therefore could not wait long.

On 23 December 2015 three Ukrainian electricity distribution companies were attacked almost at the same moment, and about 225,000 customers were left without power for a few hours. The analysis of Robert Lee, Michael Assante and Tim Conway described months of reconnaissance, the use of stolen credentials to operate the control systems remotely, the erasure of data to delay restoration and the blocking of telephone call centres so that customers could not report the failure. It was the first publicly acknowledged attack that took power away from a grid; the technicians restored it by hand, and violence, in Rid’s sense, remained absent.

## The right moment {#momento}

Whoever owns a bottle of fine wine knows the problem in small. Opening it for an ordinary dinner wastes years of waiting; keeping it too long exposes it to the risk that the cork gives way and the wine is lost. The decision depends on two quantities: how much the occasions that arise are worth, and how likely it is that the bottle reaches the next occasion intact.

Robert Axelrod and Rumen Iliev studied in 2014 when it pays to use an offensive capability, such as a vulnerability that only the attacker knows. They distinguished **stealth**, the probability that use does not get it discovered, and **persistence**, the probability that it remains usable if it is not used. In a simplified version of their model use always reveals and consumes it, that is stealth is zero; in every period an occasion of value $S$ arises, distributed uniformly between $0$ and $1$, and whoever possesses the capability can use it, gaining $S$, or wait, keeping it with probability $p$.

**Proposition 1.** The best strategy uses the capability at the first occasion with $S \ge t$, where
$$t = \frac{1 - \sqrt{1 - p^2}}{p},$$
and the value of possessing it is $t/p$. The threshold grows with persistence and tends to $1$ as $p$ tends to $1$.

*Proof.* Let $V$ be the value of possessing the capability at the beginning of a period, before seeing the occasion. Waiting is worth $pV$, because the capability survives with probability $p$ and the problem presents itself again unchanged; using is worth $S$. Hence it pays to use when $S \ge pV$, and $V = E[\max(S, pV)]$. With $t = pV$ and $S$ uniform, $E[\max(S, t)] = t \cdot t + \int_t^1 s\,ds = (1 + t^2)/2$, so that $t = p(1 + t^2)/2$, that is $p t^2 - 2t + p = 0$. The root between $0$ and $1$ is that of the statement, and $V = t/p$. Written as $t = p/(1 + \sqrt{1 - p^2})$, the threshold grows with $p$ and equals $1$ for $p = 1$.

∎

The proposition explains why calm does not reassure: a rational adversary who possesses persistent capabilities keeps them for the few occasions in which the stakes are high, and their not being used does not say that they do not exist. Capabilities of little persistence, like that of Stuxnet, must instead be used early. The complete model of Axelrod and Iliev adds stealth: a capability that use does not reveal can be used several times, and waiting costs less.

## Question: Sabotage or war {#sabotaggio}

The attack on the Ukrainian power grid of 2015 took power away from about 225,000 customers. According to Rid’s criteria, was it an act of war? Let the reader explain what Gartzke would object.

```risposta
**Rid’s criteria.** The attack was instrumental, because it used the interruption of power as a means, and probably political, given the target and the moment; it was not violent in Clausewitz’s sense, because it killed or wounded nobody and power returned in a few hours. Rid would classify it as sabotage, with a component of subversion in the pressure on the population.

**Gartzke’s objection.** Gartzke would look at the effects: damage of a few hours does not by itself change the balance of forces, and acquires political weight only if it accompanies other means of pressure, including military ones. Its value lies in what it announces or accompanies, more than in what it destroys.

**What remains.** The two authors agree on the essential point: the computer attacks seen so far resemble sabotage and espionage more than war, and their weight depends on the context in which they happen.
```

## Problem: Stakes and patience {#posta}

In the model of Proposition 1, let the reader compute the threshold and the value of a capability with persistence $0.5$, $0.9$ and $0.99$. With persistence $0.9$, how many occasions pass on average before the capability is used or lost?

```svolgimento
**The thresholds.** With $p = 0.5$, $t = (1 - \sqrt{0.75})/0.5 \approx 0.268$ and the value is about $0.536$; with $p = 0.9$, $t = (1 - \sqrt{0.19})/0.9 \approx 0.627$ and the value is about $0.696$; with $p = 0.99$, $t \approx 0.868$ and the value is about $0.876$.

**The wait.** With $p = 0.9$ in every period the occasion exceeds the threshold with probability $1 - 0.627 = 0.373$; otherwise the capability survives with probability $0.9$. The story continues to the following period with probability $0.627 \cdot 0.9 \approx 0.564$, and the mean number of occasions observed is $1/(1 - 0.564) \approx 2.3$.
```
