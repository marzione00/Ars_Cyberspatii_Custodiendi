---
titolo: Norms
obiettivo: Distinguish the three kinds of rules that States have given cyberspace, the treaties on cybercrime, the interpretations of existing international law and the voluntary norms, and prove with a repeated game when mutual restraint sustains itself and why it depends on the capacity to attribute.
simbolo: livelli
fonti: Council of Europe, Convention on Cybercrime, ETS No. 185, 2001 | United Nations, Convention against Cybercrime, General Assembly resolution 79/243, 2024 | M. N. Schmitt (ed.), Tallinn Manual 2.0 on the International Law Applicable to Cyber Operations, 2017 | United Nations, Report of the Group of Governmental Experts, A/70/174, 2015 | United Nations, General Assembly resolution 70/237, 2015 | R. Axelrod, The Evolution of Cooperation, 1984 | R. Anderson, Security Engineering, 3rd ed., 2020, §23.8.4
---
Two neighbours share a thin wall. Each could play music loudly whenever it suits him, and enjoy it at the other's expense; each knows that the other could do the same. Usually neither does, although no law compels them, for two reasons the reader will easily recognise: the two will meet again for years, and each knows where the music comes from. If one of them were to move out tomorrow, or if the noise could come from any flat in the building, courtesy would become fragile. Between States, in cyberspace, the same two reasons hold, and the second is the harder to guarantee.

The rules of cyberspace were not written by a single legislator. States have produced three kinds of them, with different force: treaties that oblige them to prosecute cybercrime and to cooperate in investigations; interpretations of the international law that already existed, applied to a domain that those who wrote it could not imagine; norms of behaviour that States declare they want to follow without being obliged to. Their effectiveness depends on what the two previous lessons speak of: on the dependences that bind States, and on the possibility of knowing who has violated the rule.

## The treaties {#trattati}

The Council of Europe Convention on Cybercrime, opened for signature in Budapest on 23 November 2001 and in force since 1 July 2004, defines offences such as illegal access to a system, interception and interference with data and systems, and establishes the powers with which authorities gather electronic evidence and cooperate across borders. For twenty years it remained the only international treaty on the matter. On 24 December 2024 the General Assembly of the United Nations adopted without a vote, with resolution 79/243, a Convention against Cybercrime, opened for signature in Hanoi on 25 October 2025; it will enter into force ninety days after the fortieth ratification. Both treaties concern crime, that is the acts of persons that States undertake to prosecute, and leave out what States themselves do against one another.

## Existing law {#diritto}

For the acts of States the question is whether the international law already in force, the Charter of the United Nations, the law of armed conflict, the rules on sovereignty and on the responsibility of States, applies to cyberspace, and how. An international group of experts, gathered at the invitation of the NATO Cooperative Cyber Defence Centre of Excellence in Tallinn and directed by Michael Schmitt, answered first in 2013 for armed conflicts, then in 2017 with the **Tallinn Manual 2.0**, which extends the analysis to peacetime and formulates 154 rules, each with a commentary that also records the disagreements among the experts. The manual binds nobody: it is the opinion of scholars and practitioners on the law that already binds. Anderson observes that, in the case of an attack that struck mostly civilians, the manual would serve the prosecution even against a NATO country.

## Voluntary norms {#volontarie}

In July 2015 a group of governmental experts from twenty States delivered to the General Assembly a report with eleven norms of responsible behaviour, declared voluntary and non-binding. Among these, that a State should not conduct or knowingly support computer activity that intentionally damages the critical infrastructure of another, and that it should respond to the requests for assistance of a State whose critical infrastructure is attacked. On 23 December 2015 the General Assembly, with resolution 70/237 adopted by consensus, invited States to be guided by that report. A norm without sanction rests on the interest of whoever respects it, and game theory says when that interest exists.

## Repeated restraint {#moderazione}

Two States face each other in every period and choose between restraint and attack. If both restrain themselves they receive $R$; whoever attacks a restrained State receives $T > R$ and leaves the other $S < P$, while if both attack they receive $P < R$. The future counts with the factor $\delta \in (0, 1)$ per period. Each follows the rule that the theory of repeated games calls the trigger: it restrains itself until it discovers an attack by the other, and from that moment it always attacks. Robert Axelrod called the shadow of the future the weight that $\delta$ measures. An attack is attributed to its author with probability $a$.

**Proposition 1.** Mutual restraint is stable, that is neither of the two gains by deviating, exactly when
$$\delta \ge \frac{T - R}{(T - R) + a(R - P)}.$$
With certain attribution the condition is $\delta \ge (T - R)/(T - P)$; as $a$ tends to zero, no $\delta < 1$ suffices.

*Proof.* By the one-shot deviation principle it suffices to compare perpetual restraint, which is worth $R/(1 - \delta)$, with a single attack followed by the return to the rule. The attack yields $T$ at once; then, with probability $a$, it is attributed and the other attacks forever, so that the best that remains, against one who always attacks, is to attack in turn and receive $P$ in every period, and with probability $1 - a$ it passes unnoticed and one returns to $R$. The deviation does not pay when
$$\frac{R}{1 - \delta} \ge T + \frac{\delta\,(aP + (1 - a)R)}{1 - \delta},$$
that is $R - \delta R + \delta a R \ge (1 - \delta) T + \delta a P$, which rearranges into $\delta\,((T - R) + a(R - P)) \ge T - R$. With $a = 1$ one obtains the classical condition; the right-hand side of the inequality of the statement tends to $1$ as $a$ tends to zero.

∎

The proposition links the three lessons of the module. Norms hold where the future weighs, that is between States that know they must meet again, and where attribution works: every progress in the capacity to attribute widens the set of States for which restraint pays. The dependences of supply chains add a third element, because whoever attacks a shared infrastructure also damages himself.

## Question: Norms that do not oblige {#obbligo}

The eleven norms of 2015 are voluntary and non-binding, and no court punishes their violation. Let the reader explain what they can serve for, in the light of Proposition 1.

```risposta
**Expectations.** A declared norm establishes what counts as restraint and what as attack: without this understanding each State could consider restrained what the other considers an attack, and the trigger rule would unleash retaliation by misunderstanding.

**Attribution and reputation.** The norm gives a common criterion for denouncing whoever violates it, and makes deviation more costly: a public attribution, perhaps agreed among several governments as in the case of Olympic Destroyer, adds to the damage of retaliation that of reputation, which in the model increases the difference between $R$ and $P$.

**The limit.** Everything depends on the weight of the future and on the probability of attributing: between States that do not expect future encounters, or against attacks that remain anonymous, Proposition 1 says that the norm does not sustain itself.
```

## Problem: The shadow of the future {#futuro}

With the payoffs of Axelrod’s tournaments, $T = 5$, $R = 3$ and $P = 1$, let the reader compute the minimum factor $\delta$ that makes restraint stable when attacks are attributed always, once in two and once in four. What probability of attribution is needed if $\delta = 0.75$?

```svolgimento
**The threshold.** With $T - R = 2$ and $R - P = 2$ the condition is $\delta \ge 2/(2 + 2a) = 1/(1 + a)$.

**Three probabilities.** With $a = 1$ the threshold is $0.5$; with $a = 0.5$ it is $1/1.5 \approx 0.667$; with $a = 0.25$ it is $1/1.25 = 0.8$.

**With δ = 0.75.** One needs $1/(1 + a) \le 0.75$, that is $a \ge 1/3$: at least one attack in three must be attributed to its author.
```
