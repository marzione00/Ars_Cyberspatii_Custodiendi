---
titolo: Risk and its limits
obiettivo: Measure a risk by the expected loss, recognise the errors of qualitative scales, establish how far it pays to spend, and understand what the calculation leaves out when the adversary chooses.
simbolo: confronto
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§2.2.3, 8.6, 12.4.3, 27.2 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§1.5, 14.3 | B. Schneier, Attack Trees, 1999 | L. A. Cox, What’s Wrong with Risk Matrices?, 2008 | L. A. Gordon, M. P. Loeb, The Economics of Information Security Investment, 2002 | Y. Baryshnikov, IT Security Investment and Gordon–Loeb’s 1/e Rule, 2012 | J. Willemson, On the Gordon & Loeb Model for Information Security Investment, 2006 | H. R. Varian, System Reliability and Free Riding, 2004
---
The definition of the first lesson divides systems into secure and insecure, and treats alike all the attacks that the property excludes. Whoever has to decide how to spend a limited sum also needs to know which attacks are probable, what they cost and what it costs to prevent them. According to Ross Anderson, security engineering turns on decisions about priorities: how much to spend, and against what.

The lesson defines risk as expected loss, examines the qualitative scales by which it is often estimated, derives a limit to what it pays to invest, and shows where the calculation stops being valid.

## The expected loss {#attesa}

For every feared event one estimates the amount $L_i$ of the loss and the number $f_i$ of times it is expected to happen in a year. The product $f_i L_i$ is the **annual loss expectancy** of the event, and the sum

$$R = \sum_i f_i L_i$$

measures the overall risk. Anderson recalls that NIST long ago adopted this method for US government procurement, and reports some rows of the analysis of a bank, which usually has a few hundred.

| Event | Loss in dollars | Cases per year | Expected loss in dollars |
|---|---|---|---|
| fraud over the SWIFT network | $50\,000\,000$ | $0.005$ | $250\,000$ |
| large fraud at cash machines | $250\,000$ | $0.2$ | $50\,000$ |
| small fraud at cash machines | $20\,000$ | $0.5$ | $10\,000$ |
| cash taken by a teller | $3\,240$ | $200$ | $648\,000$ |

In the second row Anderson writes $100\,000$ dollars, while the product gives $50\,000$. The largest item comes from the smallest and most frequent loss, whose figures are measured: there are two hundred cases a year. The frequency of the SWIFT fraud, one case every two hundred years, cannot come from the history of the bank, and Anderson observes that for events of this kind the estimate is largely guesswork, which can at most be checked by asking for an insurance quote. With $0.02$ cases a year that fraud would become the main item, at a million dollars.

The mean, moreover, gives the same value to a loss of 50 million every two hundred years and to one of $250\,000$ dollars every year. The first may exceed what a firm can bear, and this is why it is insured.

## Qualitative scales {#matrici}

When the figures are missing, each event is given a class of probability and one of severity, usually from 1 to 5, and these are combined through a table that gives the level of risk, or multiplied. Anderson describes the method followed by the governing body of his university, with an example: the fall in income from research contracts may receive 5 for severity and 4 for probability, that is 20, and a rule on the use of those funds may bring it to 16, after a discussion in committee. Stallings and Brown present tables of this kind as the qualitative equivalent of the product of probability and cost.

The classes, however, are intervals, and their product does not preserve the order of the expected losses. Divide the annual probabilities into five classes of width $0.2$ and the losses into five classes by powers of ten, from the first, below $10^4$ euros, to the fifth, above $10^7$. An event A with probability $0.9$ and a loss of $9\,000$ euros has the classes 5 and 1, and score 5; an event B with probability $0.19$ and a loss of 4 million has the classes 1 and 4, and score 4. The score puts A ahead of B, while the expected losses are $8\,100$ and $760\,000$ euros, and B weighs almost a hundred times more than A.

Louis Anthony Cox studied these tables in general in 2008 and showed three defects: they correctly distinguish only a small part of the pairs of risks, they can assign the higher level to the smaller risk, as in the example, and when probability and severity vary in opposite directions they can do worse than a random choice.

## The limit of investment {#investimento}

Lawrence Gordon and Martin Loeb proposed a simple model in 2002. A set of information suffers a breach with probability $v$, and the breach costs $L$. Whoever invests the sum $z$ brings the probability down to $S(z)$, with $S(0) = v$ and $S$ decreasing and convex, because every additional euro yields less than the one before. The net benefit of the investment is

$$B(z) = (v - S(z)) L - z$$

Since $S$ is convex, $B$ is concave: its maximum $z^*$ lies where the derivative vanishes or, if the derivative is already negative at 0, at $z^* = 0$. Gordon and Loeb proved for two families of functions that $z^*$ does not exceed the fraction $1/e$, about 37 per cent, of the expected loss $vL$. Yuliy Baryshnikov, in 2012, and independently Marc Lelarge extended the result to every $S$ whose logarithm is convex.

**Proposition.** If $\ln S$ is convex, then $z^* \le vL/e$.

*Proof.* If $z^* = 0$ there is nothing to prove. Otherwise the derivative of $B$ vanishes at $z^*$, and therefore $-S'(z^*)\, L = 1$. Let $g = \ln S$, so that $g' = S'/S$ and $g'(z^*) = -1/(L\, S(z^*))$. A convex function lies above each of its tangents; for the one at $z^*$, evaluated at 0, one has

$$\ln v = g(0) \ge g(z^*) - g'(z^*)\, z^* = \ln S(z^*) + \frac{z^*}{L\, S(z^*)}$$

Writing $s = S(z^*)/v$, which lies between 0 and 1, one obtains

$$z^* \le L\, S(z^*) \ln \frac{v}{S(z^*)} = vL \cdot s \ln \frac{1}{s}$$

The function $s \ln(1/s)$ has derivative $\ln(1/s) - 1$, positive before $1/e$ and negative after; its maximum is therefore at $s = 1/e$, where it is worth $1/e$. ∎

The limit depends only on the expected loss, and it holds even when the first measures are very effective. It does not hold for every convex function: Jan Willemson built in 2006, within the assumptions of Gordon and Loeb, an example in which the best sum approaches half of the expected loss. The problem at the bottom of the page applies the model to concrete figures.

## The cost of the attack {#alberi}

The same analysis can be carried out from the side of the adversary. An **attack tree**, proposed by Bruce Schneier in 1999, has as its root the goal of the attack and as its children the ways of reaching it. An OR node is reached when one of its children is, an AND node when all of them are, and the leaves, that is, the elementary actions, carry their own cost. The minimum cost is computed from the leaves up to the root: for an OR node it is the minimum of the costs of the children, for an AND node their sum.

Suppose that the goal is to read the account of a customer, and that it can be reached by obtaining the password with a deceptive message, at a cost of 50 euros, or by breaking into the server of the bank and deciphering its archive, at costs of $10\,000$ and $5\,000$ euros. The minimum cost is 50 euros. A second authentication factor that raises the first branch to $20\,000$ euros moves the minimum to the second, at $15\,000$ euros: it pays to strengthen the cheapest branch until another one takes its place. This is the form that the principle of the weakest link takes in the tree. An adversary who reasons in economic terms attacks when the minimum cost is lower than what the goal is worth to them, and this comparison extends to several paths the work factor of the previous lesson.

## What the calculation leaves out {#trascura}

**Correlated losses.** The expected loss of several events is the sum of their expected losses, however they depend on one another; the variability of the total depends instead on the links between the events. Consider $10\,000$ firms, each exposed in a year to a loss of one million euros with probability $0.01$. The overall expected loss is 100 million. If the firms are hit independently, the standard deviation of the total is $10^6 \sqrt{10^4 \cdot 0.01 \cdot 0.99} \approx 9.95$ million euros; if they are hit all together or none at all, it is $10^{10} \sqrt{0.01 \cdot 0.99} \approx 995$ million, a hundred times more. On 27 June 2017 the program NotPetya was distributed through the update service of an accounting package used by most Ukrainian businesses, and it reached foreign firms with offices in Ukraine as well. According to Anderson, Maersk suffered damage of 300 million dollars from it, FedEx as much, Mondelez 100 million. Anderson reports that insurers, so as not to have to hold much larger reserves, exclude correlated risks from their policies or charge dearly for them; those of Mondelez refused to pay, arguing that it had been an act of war.

**The adversary chooses.** A failure has a frequency that the measures of the defender do not change. An attack has the frequency that the adversary decides, and decides after seeing the defences. Stallings and Brown therefore recommend estimating, for deliberate threats, the intent and capability of the adversary, and their interest in that particular organisation. When a defence protects only those who adopt it, the adversary turns to those who have not adopted it: Rainer Böhme and Tyler Moore described this case as the model of low-hanging fruit, and Anderson gives as an example whoever guesses enough weak passwords to replenish their stock of compromised email accounts. Hal Varian distinguished systems whose dependability rests on the weakest link, on the sum of efforts or on the best effort; adding people makes the first less dependable and the second more so. In every case the probability of a successful attack depends on choices that the table of expected losses treats as data.

**Who pays.** The expected loss is computed for somebody. Anderson observed that many security failures are explained by the fact that whoever guards a system is not whoever bears its damage, and the question at the bottom of the page examines one case.

## Meaning and limits {#limiti}

Risk completes the definition of the first lesson. That definition establishes whether an attack exists, while the expected loss indicates which attacks to address first and how much to spend. Its figures, however, are more reliable where they matter less, for small and frequent losses, and less reliable where they matter more, for large and rare ones. Anderson describes consultants who list every threat they can think of, attach notional probabilities to them, find an expected loss greater than the income of the bank and bring it down to the figure that justifies the largest budget the security officer considers politically possible. His advice is to distinguish, in every estimate, the part that comes from data, the part that comes from guesswork and the part that comes from office politics.

## Question: On whom the loss falls {#chi}

In the United States, according to Anderson, the Federal Reserve incorporated into Regulation E the view taken in the case of Dorothy Judd against Citibank: banks refund disputed withdrawals unless they prove fraud by the customer. In Britain, the Netherlands and Norway banks maintained for years that their cash machines were infallible, and that a customer who reported a withdrawal never made was mistaken or lying. Say how the expected loss that a bank computes for fraud at cash machines changes between the two regimes, what follows for investment in security according to the model of Gordon and Loeb, and what happens to the loss of the customers.

```risposta
The cash machines and the attacks may be the same, while the loss that enters the calculation of the bank is different. Under Regulation E a fraudulent withdrawal is a loss of the bank, and it appears in full in its expected loss. In the second regime it is a loss of the customer, and for the bank the value of $L$ shrinks to the cost of disputes and of reputation.

The limit of the proposition, $vL/e$, shrinks in proportion, and with it the sum that the bank has reason to invest: an investment that paid when the loss was its own may no longer pay. The overall loss does not decrease; it moves to whoever has no way of reducing it, since the customer controls neither the machines nor the procedures of the bank. It is the case, described by Anderson, in which whoever guards a system is not whoever bears its damage. The rule on the burden of proof brings the loss back to whoever can prevent it, and with it the interest in doing so.
```

## Problem: The optimal investment {#investire}

Suppose $S(z) = v^{\alpha z + 1}$, with $v = 0.5$, $L = 10^6$ euros and $\alpha = 10^{-5}$ per euro. Check that $\ln S$ is convex, compute the best sum $z^*$, the resulting probability of a breach and the net benefit, and compare $z^*$ with the limit of the proposition. Finally say what changes with $\alpha = 10^{-6}$.

```svolgimento
**Convexity.** One has $\ln S(z) = (\alpha z + 1) \ln v$, which is linear in $z$ and therefore convex. The tangents coincide with the function, and the first inequality of the proof becomes an equality.

**The best sum.** The derivative of the benefit is

$$B'(z) = -S'(z)\, L - 1 = \alpha L \ln \frac{1}{v}\, S(z) - 1$$

At $z = 0$ it is worth $10^{-5} \cdot 10^6 \cdot 0.6931 \cdot 0.5 - 1 \approx 2.47$, which is positive, so it pays to invest. The derivative vanishes when

$$S(z^*) = \frac{1}{\alpha L \ln(1/v)} = \frac{1}{10 \ln 2} \approx 0.1443$$

that is, when $\alpha z^* + 1 = \ln 0.1443 / \ln 0.5 \approx 2.793$, and therefore $z^* \approx 179\,316$ euros.

**The comparison.** The expected loss without investment is $vL = 500\,000$ euros, and the limit is $500\,000/e \approx 183\,940$ euros. The expected loss that remains is $0.1443 \cdot 10^6 \approx 144\,270$ euros, and the net benefit is $500\,000 - 144\,270 - 179\,316 \approx 176\,414$ euros. With $s = 0.1443/0.5 \approx 0.2885$ one has $s \ln(1/s) \approx 0.3586$, which is exactly $z^*/(vL)$, as the equality of the first point requires: the sum is close to the limit.

**With $\alpha = 10^{-6}$.** At $z = 0$ the derivative is $0.3466 - 1 < 0$: the first euro invested reduces the expected loss by about 35 cents, and the following ones by less, because $S$ is convex. The best sum is $z^* = 0$. The measures available are too ineffective for it to pay to adopt them.
```
