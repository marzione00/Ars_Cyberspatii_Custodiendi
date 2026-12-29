---
titolo: The model of Biba
obiettivo: Protect a piece of data from those who do not deserve trust, derive the guarantee from the previous model by reversing an order, and recognise what the reversal cannot give.
simbolo: livelli
fonti: K. J. Biba, Integrity Considerations for Secure Computer Systems, 1977 | S. B. Lipner, Non-Discretionary Controls for Commercial Applications, 1982 | A. Sabelfeld, A. C. Myers, Language-Based Information-Flow Security, 2003 | Microsoft, Mandatory Integrity Control | M. Bishop, Computer Security: Art and Science, 2003, §§6.1–6.3 | R. Anderson, Security Engineering, 3rd ed., 2020, §9.3.5
---
In Escher’s woodcut “Day and Night” two flocks of birds, one white and one black, fly in opposite directions, and each serves as the background of the other: the same drawing, read by swapping figure and ground, becomes another drawing. This lesson shows that integrity stands to confidentiality as one flock to the other. The rules are the same, read with the order reversed, and along with the rules the proofs are reversed too, ready-made.

The model of Bell and LaPadula allows whoever works at a low level to write higher up. Confidentiality does not suffer from this; those who rely on what lies higher up may. An electrocardiograph, in Anderson’s example, stores the values of its own calibration, which every user must be able to read and only a technician must be able to change: what matters here is who writes, and secrecy plays no part.

The property required is called **integrity**. Kenneth Biba proposed a model of it in 1975, at the same institute where Bell and LaPadula worked, and published it in revised form in 1977. This lesson shows that the model is derived from the previous one by reversing an order, together with its proofs; it compares the three policies that Biba described; finally it examines what the reversal cannot give, because data can be spoilt even when nothing foreign reaches them.

## Levels of trust {#fiducia}

Every object and every subject is assigned an **integrity level**, denoted by $i(o)$ and $i(s)$, the higher the greater the trust accorded to it. A program supplied with the system stands high, a document downloaded from the network low. The levels form a lattice, like those of confidentiality, and are assigned independently of them: a public announcement may require the greatest integrity, and a secret report may be unreliable.

An object can be damaged in two ways. The damage is **direct** when a subject that is little trusted writes to it; it is **indirect** when a trusted subject writes to it, after having read or run something that did not deserve trust. The **strict policy** of Biba, the one that usually bears his name, forbids both.

| Rule | Condition | Damage prevented |
|---|---|---|
| reading | $s$ reads $o$ only if $i(s) \leq i(o)$ | indirect |
| writing | $s$ writes to $o$ only if $i(o) \leq i(s)$ | direct |

A third rule concerns a subject that starts another. Starting it is equivalent to passing data to it, and the condition is that of writing.

## One proof for two theorems {#dualita}

The two conditions are those of the star property, with the terms exchanged, and the observation can be made precise. Given a lattice $L$, let $L'$ be the set of the same levels with the order reversed, in which $x$ dominates $y$ when in $L$ it is $y$ that dominates $x$. $L'$ is a lattice too, because the lowest among the levels that dominate two given ones and the highest among those dominated by both exchange their roles.

**Proposition 1.** An access respects the strict policy with the levels in $L$ if and only if it respects the star property with the same levels in $L'$.

*Proof.* For reading, the star property requires that in $L'$ the level of the subject dominate that of the object, and in $L$ this is written $i(s) \leq i(o)$. For writing it requires that in $L'$ the level of the object dominate that of the subject, and in $L$ this is written $i(o) \leq i(s)$. They are the two rules of the table. ∎

Every statement of the previous lesson that depends only on the order is therefore translated into a statement on integrity, and the proof holds for both. The procedure has an illustrious precedent in projective geometry, where by swapping the words “point” and “line” throughout, every theorem yields another, with the proof already written. Here the word to swap is “dominates”. The one on the passages of information becomes the following: if every access respects the strict policy, the levels of the objects are fixed and that of every subject never goes up, information that can pass from $o$ to $o'$ satisfies

$$i(o') \leq i(o)$$

and what is less trusted never reaches what is more trusted. The table gathers the other correspondences.

| Confidentiality | Integrity |
|---|---|
| reading higher up is forbidden | reading lower down is forbidden |
| writing lower down is forbidden | writing higher up is forbidden |
| information can only go up | information can only go down |
| a trusted subject declassifies | a trusted subject endorses |
| System Z: everyone at the lowest level | everyone at the highest level |

The last row translates McLean’s criticism: a system that at every request brings everyone to the highest level satisfies the strict policy in every state, and protects nothing.

## Three policies {#politiche}

The strict policy is inconvenient, because a program of high level cannot even open a downloaded document. Biba described two others.

In the policy of the **low-water mark** every reading is allowed, and the subject goes down to the highest among the levels dominated both by its own and by that of the object read. It is the reverse of the high-water mark, and by Proposition 1 the guarantee on the passages is kept: the argument is that of the problem that closes the previous lesson. The drawback, which Biba himself pointed out, is that by reading a subject loses the possibility of writing, sometimes without noticing it, and to regain it must start again from the beginning.

In the **ring** policy every reading is allowed and the level of the subject stays fixed. Only the rule on writing remains in force.

```figura nome=politiche
The same two requests, to read a downloaded document and then to write to a calibration, with the three policies. The height indicates trust. In ice what comes from the network and whoever has read it, in red the trusted object that may have been reached by it.
```

**Proposition 2.** In the ring policy whoever writes to an object has a level that dominates it. Information can nevertheless pass from $o$ to $o'$ even if $i(o')$ is higher than $i(o)$.

*Proof.* The first part is the rule on writing. For the second two levels are enough: let $s$ and $o'$ be at the high level, $o$ at the low level. The subject $s$ reads $o$, as is always allowed, and then writes to $o'$, which is at its own level. ∎

Against indirect damage this policy therefore offers no defence, and Biba said so, leaving to the programs the task of checking what they read. Bishop’s textbook instead extends to it too the theorem on the passages of information; the counterexample shows that the extension is not possible.

The difference has a practical interest. Since the Vista version Windows has assigned to processes and objects an integrity level, low, medium, high or system, and unless instructed otherwise it forbids only writing higher up, as in the ring policy. The start of a program follows a stricter rule, because the new process receives the lesser of the level of whoever starts it and that of the file, as in the low-water mark. A program of low level is thus confined, while a document of low level can act through the program that opens it.

## Confidentiality and integrity together {#insieme}

A system can apply at the same time the model of Bell and LaPadula and that of Biba, with two levels for every subject and for every object. That the levels must be two, and independent, is seen from what happens when they coincide.

**Proposition 3.** If the confidentiality level and the integrity level coincide for every subject and for every object, an access respects both models only when subject and object have the same level.

*Proof.* For reading, the first model requires that the level of the subject dominate that of the object, and the second that it be dominated by it; for writing, the requirements are exchanged. In both cases each of the two levels dominates the other, and in an order this happens only if they are equal. ∎

The system would be divided into compartments without communication. With independent levels one obtains useful combinations, and in 1982 Steven Lipner showed how to express in this way the needs of a company, in which those who develop the programs must not touch the data in use and those who use them must not be able to modify them. The problem at the end of the lesson proposes a reduced case.

## What the reversal does not give {#correttezza}

The correspondence between the two models concerns the passages of information, and these are all there is to confidentiality: a secret stays such as long as its content does not reach those who must not know it. Data can instead become false without anything having reached them from outside, as Andrei Sabelfeld and Andrew Myers observe, because a program of the highest level contains an error of calculation. Biba called threats of this kind internal and entrusted them to the verification of programs. The strict policy therefore guarantees that damage originates at the level of the object or higher up, and says nothing of the competence of those who are found there.

A second limit concerns both properties. Levels take into account the possible passages, and a policy founded on them also refuses harmless accesses. An exact control would be preferable, one that intervened only when the content of $o$ really influences that of $o'$.

**Proposition 4.** No procedure establishes, for every program authorised to read $o$ and to write to $o'$, whether in some run the content of $o$ can influence that of $o'$.

*Proof.* Given a program $P$ without inputs, which does not touch the two objects, build the program that runs $P$ and then copies $o$ to $o'$. The content of $o$ influences that of $o'$ if and only if $P$ halts. The procedure would then decide the halting of $P$, which is impossible. ∎

A control that always terminates must therefore approximate. The strict policy and that of the low-water mark do so on the side of caution: they may refuse a harmless access, and they admit no passage from low to high among those that the model records.

## Meaning and limits {#limiti}

The model establishes what can happen between levels that have been assigned, and leaves open the question of how they are assigned. What comes in from outside, a figure that is typed or a form that is filled in, is born at the lowest level, and in order to be of use must be endorsed. A system in use endorses data continually, and the model entrusts the task to trusted subjects, without indicating which checks they must carry out before doing so.

In 1987 David Clark and David Wilson started from this point, observing how companies work: there the important data are modified only through certain procedures, which somebody has verified, and nobody carries out a whole operation alone. Their model is the subject of the next lesson.

## Question: A document and a program {#scaricato}

In a system that applies the ring policy, with the starting rule described in the text, a program and a document are received from the network, both at the low level. A user, who works at the medium level, starts the first and opens the second with their own word processor. What is guaranteed in the two cases, and how could the protection of the first be extended to the second?

```risposta
The program received is started at the lesser of the two levels, the low one. It can read the user’s documents, because the ring policy does not limit reading, and it cannot modify them. The integrity of the documents is safe; their confidentiality depends on other controls, for example on access to the network.

The document is opened by a process of medium level, which stays such after having read it. If the document is built so as to exploit an error in the word processor, the instructions that result from it act at the medium level, and can modify everything that the user can modify. It is the indirect damage of Proposition 2.

The protection is extended by applying the low-water mark to reading as well, or by opening documents of external origin with a separate process, started at the low level. The second remedy keeps for the main program the possibility of writing, and requires that the passage of a document to the medium level be an explicit decision.
```

## Problem: Development, use, audit {#azienda}

A company has three groups of people and four objects: the code in development, the code in use, the data and the log of the operations. Users must read the code in use, read and modify the data, append lines to the log without reading it. Developers must read and modify the code in development and append lines to the log, and have no other accesses. Auditors must read everything and write nothing. Let the reader assign the levels, with two grades and two categories for confidentiality and three grades for integrity, so that the models of Bell and LaPadula and of Biba allow these accesses and no others, and then say which operation necessary to the company remains excluded.

```svolgimento
The categories of confidentiality are “use” and “development”, and separate the first two groups. Auditors read everything, and therefore have the high grade and all the categories; the log, which the others must not read, stands at their same level. As for integrity, whoever reads everything must have an integrity dominated by that of every object: auditors receive the lowest grade, lower than that of the log, which they could otherwise modify. The code in use stands higher than the users, who read it and must not alter it.

| Subject or object | Confidentiality | Integrity |
|---|---|---|
| users | low, {use} | 1 |
| developers | low, {development} | 1 |
| auditors | high, {use, development} | 0 |
| code in use | low, {use} | 2 |
| data | low, {use} | 1 |
| code in development | low, {development} | 1 |
| log | high, {use, development} | 1 |

Users have the same level as the data for both properties, and can read and modify them; they read the code in use and do not write to it, because its integrity is greater; they write to the log, which is higher in confidentiality, and do not read it. For developers the argument is the same, and the category separates them from the rest. Auditors could write, as far as confidentiality is concerned, only to the log, and integrity prevents it.

Installation remains excluded, that is, the passage of a program from development to use: whoever carries it out must read an object of the category “development” and write to one that has only the category “use” and integrity 2, and no level allows it. A trusted subject is needed, which changes the category and endorses the program after having checked it. The exception concerns a single operation, on which verification can therefore be concentrated.
```
