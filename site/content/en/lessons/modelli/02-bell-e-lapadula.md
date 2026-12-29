---
titolo: The model of Bell and LaPadula
obiettivo: Establish which conditions prevent confidential information from moving down a level, and why checking the states of a system one by one is not enough.
simbolo: livelli
fonti: C. Weissman, Security Controls in the ADEPT-50 Time-Sharing System, 1969 | J. P. Anderson, Computer Security Technology Planning Study, 1972 | D. E. Bell, L. J. LaPadula, Secure Computer System: Unified Exposition and Multics Interpretation, 1976 | D. E. Denning, A Lattice Model of Secure Information Flow, 1976 | J. McLean, A Comment on the “Basic Security Theorem” of Bell and LaPadula, 1985 | J. McLean, Reasoning About Security Models, 1987 | D. E. Bell, Concerning “Modeling” of Computer Security, 1988 | M. Bishop, Computer Security: Art and Science, 2003, §§5.1–5.4 | R. Anderson, Security Engineering, 3rd ed., 2020, §9.3
---
A confidential piece of information resembles water: left to itself it looks for a way down, from those cleared to know it towards those who are not. The model of this lesson is a system of dams, which must stop it whatever the people and programs handling it do. The analogy holds as long as one speaks of directions, and it gives way on a point worth keeping in mind from the start: water flowing down leaves the basin it came from empty, while a copied piece of information also stays where it was, and nobody notices that it has passed.

The previous lesson closed on a limit: whoever can read one document and write another can copy its content, without anything changing in the access matrix. The copy can also be made without the knowledge of the person who makes it. A program acts with the rights of the person who starts it, and if it contains hidden instructions, in which case it is called a **Trojan horse**, it can read the documents of that person and transcribe them where others will read them. The permissions decided by the owners, which are called **discretionary**, offer no defence, because every operation is among those granted.

The problem became urgent at the end of the 1960s, when the military administrations of the United States wished to handle information of different confidentiality on the same computer. In 1972 a study by James Anderson recommended a control mechanism simple enough to be verified, and from 1973 David Bell and Leonard LaPadula built a mathematical model of it. This lesson proves what the model guarantees and under which hypotheses, and sets out the criticism addressed to it by John McLean, which concerns the very meaning of a definition of security.

## The levels {#livelli}

Every document is assigned a **level**, made of a grade and of a set of **categories**. The grades are ordered, for example public, confidential and secret; the categories indicate the subjects, and to each person only those needed for their work are open. A level $x$ **dominates** a level $y$, written $y \leq x$, when the grade of $x$ is not lower than that of $y$ and the categories of $x$ include all those of $y$.

Dominance is a partial order: of the secret level with the category of budgets and the confidential level with the category of staff, neither dominates the other. Among the levels that dominate two given ones there is however always one that is the lowest of all, which has the greater of the two grades and the union of the categories; among those dominated by both there is one that is the highest of all. An order with this property is called a **lattice**, and in 1976 Dorothy Denning made it the basis of a theory of information flow.

Subjects too, that is, people and the programs that act for them, are assigned a level. Levels are established by the organisation, and the owner of a document cannot change them: the control that derives from them is called **mandatory**.

```figura nome=reticolo
The eight levels obtained from two grades and two categories. A level dominates those that are reached by going down along the lines. In amber the level from which one starts, in ice those related to it.
```

## The state and the three properties {#proprieta}

The state of the system comprises the accesses in progress $b$, the matrix of the permissions $m$ and the levels. An element of $b$ is a triple $(s, o, p)$, and means that the subject $s$ accesses the object $o$ in the mode $p$; the modes are three, **r** for reading, **a** for appending without reading, **w** for reading and writing. Let $\ell(o)$ be the level of an object, $\ell(s)$ the highest level of a subject and $c(s) \leq \ell(s)$ its **current level**, the one at which it is working. The model also describes the hierarchy of the folders, which is left out here because it plays no part in the proofs.

A state is called **secure** if every access in progress satisfies three properties.

| Property | Condition on the access $(s, o, p)$ |
|---|---|
| simple | if $s$ reads $o$, then $\ell(o) \leq \ell(s)$ |
| star | if $s$ reads $o$, then $\ell(o) \leq c(s)$; if $s$ writes to $o$, then $c(s) \leq \ell(o)$ |
| discretionary | $p$ belongs to $m[s, o]$ |

The first forbids reading higher up, the second writing lower down, and it is the latter that stops the Trojan horse: a program that is reading a secret document works at the secret level, and cannot write to a confidential document, whatever permission it has been given. In the mode w both parts of the second hold, and the level of the object coincides with $c(s)$. The simple property follows from the star property, given that $c(s) \leq \ell(s)$; it is stated separately because the model exempts from the star property some **trusted** subjects, of which more will be said below.

## Where information can arrive {#flusso}

The three properties concern one instant. To know where a piece of information can arrive one must follow a **run**, that is, a succession of states. Information is said to be able to pass from $o$ to $o'$ if a subject reads $o$ and in the same state, or in a later one, writes to another object, which a second subject reads in its turn, and so on up to $o'$. The definition is cautious: it considers as transmitted everything that could be, without examining what the programs do.

**Proposition 1.** In a run let all the states be secure, let the levels of the objects stay fixed and let the current level of every subject never go down. If information can pass from $o$ to $o'$, then $\ell(o) \leq \ell(o')$.

*Proof.* Since dominance is transitive, it is enough to consider a single link of the chain. Let a subject $s$ read $o$ in a certain state, in which its current level is $c(s)$, and write to $o'$ in the same state or in a later one, in which it is $c'(s)$. The star property applied to the reading, the hypothesis on the current level and the star property applied to the writing give, in this order, the three relations

$$\ell(o) \leq c(s) \leq c'(s) \leq \ell(o')$$

and therefore the claim. ∎

Whoever reads $o'$ then has a level that dominates that of $o$, so that the information reaches only people authorised to receive it. The proof does not use the matrix $m$. According to the previous lesson the evolution of the matrix cannot in general be foreseen; here the prediction becomes superfluous, because the constraint on the levels holds whatever right is granted.

## The basic theorem {#fondamentale}

Bell and LaPadula expressed the guarantee in another form. Their **basic security theorem** states that all the reachable states of a system are secure if and only if the initial state is secure and every transition leads from a secure reachable state to a secure state. The proof is an induction on the number of the transitions. The result is useful to those who build a system, because it reduces a property of infinitely many runs to the check of each single rule.

In 1985 McLean observed that the induction makes no use of the content of the three properties. If the star property is replaced by the opposite condition, which allows writing only downwards, the theorem stays true with the same proof, and calls secure a system that discloses what it ought to keep. The theorem therefore shows that a property, whichever it is, is preserved; whether the property chosen corresponds to confidentiality is a distinct question, on which it gives no indication.

It is the instructive case of a correct theorem that says less than its name promises. The proof manipulates the form of the definitions, and the form is the same whatever content is put into it: a theorem that stays true when the property it speaks of is reversed does not, in reality, speak of that property.

## System Z {#sistema_z}

Two years later McLean gave the criticism a stronger form. **System Z** has a single rule: when a subject requests any access, all the subjects and all the objects are brought to the lowest level, the permission is written in the matrix and the access is granted.

**Proposition 2.** If the initial state of System Z is secure, all the reachable states are; and yet every subject can read every object.

*Proof.* After a request all the levels coincide, and the conditions on the levels reduce to $x \leq x$, both for the new access and for those already in progress. The permission for the new access has just been written in the matrix, and the permissions for the others were already there. Since the rule accepts every request, everyone reads what they wish. ∎

```figura nome=sistema_z
The same request with the rule of Bell and LaPadula and in System Z. The height of the two platforms indicates the level. In red the information that arrives where it was not authorised.
```

A hypothesis of Proposition 1 is missing here, because the levels of the objects change. Bell replied that changing them was an operation foreign to the model, and McLean answered that nothing in the published definition forbade it; indeed, among the rules that Bell and LaPadula had written for the Multics system there was one that modifies the level of an object. The remedy consists in adding a principle of **tranquility**. In the strong form the levels never change; in the weak form they do not change in ways that violate the policy to be applied, and it then remains to say which ways these are.

## Why states are not enough {#successioni}

One could look for a more demanding definition of secure state, which excludes System Z. McLean maintained that every definition founded on states alone is destined to fail, and for the passage of information this is proved with a single subject. Let $s$ be authorised at the secret level, $o$ a secret document, $o'$ a confidential document, and consider four states, all secure.

| State | Current level of $s$ | Accesses in progress |
|---|---|---|
| 1 | confidential | none |
| 2 | confidential | $s$ appends text to $o'$ |
| 3 | secret | none |
| 4 | secret | $s$ reads $o$ |

**Proposition 3.** Call lawful a run in which information passes only from a level to one that dominates it. There is no set $Q$ of states such that a run is lawful if and only if all its states belong to $Q$.

*Proof.* The run 1, 2, 1, 3, 4 is lawful, because $s$ writes before having read; if $Q$ existed, it would therefore contain all four states. The run 3, 4, 3, 1, 2 is made of the same states, and it too would thus be lawful; in this one, however, $s$ reads the secret document, goes down a level and writes to the confidential one. ∎

The same pack of states, shuffled into another order, tells a different story, as the same letters make up “listen” and “silent”. A check that looks at the states one by one sees only the letters.

Confidentiality thus depends on the order of the events, which can be taken into account in two ways. The first consists in placing conditions on the transitions from one state to another, as in Proposition 1. The second consists in keeping the history inside the state: if the current level can only go up, it remembers the highest of the levels read, and the comparison with the level of the object being written to becomes sufficient. This procedure, called the **high-water mark**, was already in use at the end of the 1960s in the ADEPT-50 system. Whoever has to go back to work at a lower level opens a new session, without any memory of the previous one, which the model treats as another subject.

In the verification of programs a property of all the reachable states is called an **invariant**, and it is the simplest kind to check, one rule at a time. The absence of downward passages is instead a property of runs. Noninterference, which will be treated in a later lesson, is of a third kind, because it is recognised only by comparing several runs with one another.

## Meaning and limits {#limiti}

The model defines confidentiality with respect to the accesses that it records, and Proposition 1 holds within this boundary.

- **Trusted subjects.** An organisation must be able to declassify a document, and to carry out operations, such as backups, that cross all the levels. The model entrusts them to subjects exempt from the star property; the guarantee then depends on the correctness of these, which has to be ascertained by other means.
- **Covert channels.** If a confidential program tries to create a document with a name already used at the secret level and receives an error, it learns that that document exists. The outcome of an operation and the time that it takes carry information without any access appearing in $b$.
- **Integrity.** Nothing forbids writing upwards, and a subject of the lowest level can alter what lies higher up. The model of Biba, the subject of the next lesson, reverses the two conditions in order to protect integrity.

There is finally an effect of prolonged use, observed by Anderson: since information can only go up, documents tend to gather at the highest levels, where few can read them. To bring them back down one must resort to the trusted subjects, on which the model gives no guarantee.

## Question: Writing without reading {#verso_alto}

The star property allows whoever works at the confidential level to append text to a secret document, which they cannot read. Why is confidentiality not harmed by it, what harm can derive from it, and what is obtained by requiring the equality of the levels for every writing?

```risposta
The information passes from the confidential level to the secret one, which dominates it, as Proposition 1 allows: the writer learns nothing of the document, and whoever reads it was already authorised to know the text added.

The harm concerns integrity. Whoever works at the secret level may take as good a text that comes from a less controlled source, and whoever wrote it cannot read it again to correct a mistake. The outcome of the operation is delicate too, because a message that reports a missing document or a lack of space carries downwards a piece of news about the higher level.

With equality, required for example by the DG/UX system described by Bishop, the first drawback disappears and the second is reduced. In exchange, every communication from a level to a higher one requires that the recipient be the one to read below.
```

## Problem: A level that can only go up {#piena}

A system applies the high-water mark. A request to read is accepted if $\ell(o) \leq \ell(s)$ and the matrix allows it; the current level of $s$ then becomes the lowest among those that dominate both $c(s)$ and $\ell(o)$, and the writings that the new level does not allow are closed. A writing is accepted if $c(s) \leq \ell(o)$ and the matrix allows it. The levels of the objects are fixed. Let the reader show that, starting from a secure state, the hypotheses of Proposition 1 hold, then determine at which level a subject works who, starting from the lowest, reads a secret document with the category of budgets and a confidential one with the category of staff, and finally establish how many times, at most, the current level of a subject can change if there are $h$ grades and $k$ categories.

```svolgimento
**The hypotheses.** The new current level dominates the previous one by construction, and therefore never goes down. It dominates $\ell(o)$, and the new reading respects the star property; so do the readings already in progress, because the level has gone up, and the writings that remain, because the others have been closed. Both $c(s)$ and $\ell(o)$ are dominated by $\ell(s)$; the new level, which is the lowest among those that dominate them both, is therefore dominated by $\ell(s)$ in its turn. The simple property follows from the star property, the discretionary one from the check on the matrix.

**The example.** After the first reading the level is secret with the category of budgets. The second does not change the grade and adds a category: the level becomes secret with budgets and staff. From that moment the subject can no longer write at the level of either of the two documents that it has read.

**The number of the changes.** Every change raises the grade or adds at least one category. The grade can go up at most $h - 1$ times, and the categories are $k$: the changes are at most

$$h - 1 + k$$

and the limit is reached when one goes up a single step at a time. With four grades and ten categories, thirteen readings are therefore enough to bring a subject to the highest level, where it can write only documents that very few will read.
```
