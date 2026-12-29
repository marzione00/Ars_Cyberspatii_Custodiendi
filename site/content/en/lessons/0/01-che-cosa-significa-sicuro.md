---
titolo: What it means for a system to be secure
obiettivo: Turn the word “secure” into a statement that can be proved or refuted, by declaring the system, the adversary, the property and the assumptions.
simbolo: recinto
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§1.1–1.8, 4.5 | L. Lamport, Proving the Correctness of Multiprocess Programs, 1977 | B. Alpern, F. B. Schneider, Defining Liveness, 1985 | M. R. Clarkson, F. B. Schneider, Hyperproperties, 2010 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §1.4
---
## A safe and four answers {#cassaforte}

I shall begin with a short story, which contains in miniature almost the whole of this lesson. The owner of a safe declares it secure. Secure for whom, against what, under what conditions? To the first question the owner answers “for me, against burglars”; to the second “against theft”, and only then realizes that it might also be feared that the jewels are swapped for imitations, or that the safe cannot be opened just when it is needed; to the third “provided the burglar has no drill and does not know the password”. The opening sentence has grown rather long, and only now does it say something.

The password, however, is known also to the technician who installed the safe. The owner makes the technician promise never to utter it, in any sentence, and reserves the right to check everything the technician says, one sentence at a time. The technician keeps the promise. Asked how the day will be spent, the technician answers with four sentences:

- After breakfast I water the plants on the balcony, then I stop by the market.
- Later I read a book about the garden of the villa where I grew up.
- Both the villa and the street had names; the garden we only ever called the garden.
- At dusk I go home and turn on the radio.

No sentence contains the word, and the owner, who has examined them one by one, is satisfied. Can the reader open the safe? The word has four letters, and the answer will come later, when we need it.

## An adjective waiting for its complements {#aggettivo}

In May 2017 the hostile program WannaCry reached the machines of several British hospitals, which shut down their networks to limit its spread and then had to close their emergency departments, since X-rays reached the operating theatre through a server located in another city. The episode is reported by Ross Anderson, who observes that those hospitals had generators for power cuts and no equivalent for network outages. Whoever had described them as protected against failures would have spoken the truth for one kind of event and a falsehood for another.

The story of the safe suggests the shortest way of saying it: “secure” is an adjective waiting for its complements. It implies a system, a set of feared events and some conditions, and as long as these terms remain implicit the sentence in which it appears cannot be assessed, just as “is taller” cannot be assessed without knowing who and compared with whom. In this lesson we shall make them explicit, derive a definition from them, and examine two of its consequences: the difference between what it takes to exhibit an attack and what it takes to exclude every other one, and the existence of properties that cannot be ascertained by looking at executions one at a time, as the owner of the safe looked at the technician’s sentences.

## The four terms {#termini}

Let us denote by $S$ a system, by $C$ a class of adversaries, by $P$ a property and by $H$ the assumptions. We write $S \parallel E$ for the system operating in the presence of the adversary $E$, and $S \parallel E \models P$ when the property holds in each of its executions. The system is **secure** with respect to $C$ and $P$, under the assumptions $H$, if

$$H \Rightarrow \forall E \in C : \; S \parallel E \models P$$

Each term calls for a choice, and the story of the safe went through all four.

- The **system** has an extent that must be declared. Anderson distinguishes six, from the single component, such as a card or a protocol, to the whole that includes applications, staff, users and customers. A guarantee obtained for the smallest extent is often attributed to the largest, and many of the failures collected in his book arise from this exchange.
- The **adversary** is described by what it can do and by what it knows, independently of its intentions. In the protocols of this site it coincides with the network; for an archive it may be an employee with legitimate access, and for the safe it was whoever can read first letters.
- The **property** establishes which executions are allowed.
- The **assumptions** gather everything that is believed without being checked: that a key is secret, that a clock is accurate, that an operator follows the procedure.

In the language of designers the required property is called a **security policy**, and the system supplies the **mechanisms** that enforce it. A policy is short and can be checked. Anderson’s example concerns the bookkeeping of a bank: in every transaction the sum of the debits equals the sum of the credits, and transactions above a given amount require the authorization of two managers.

## The properties {#proprieta}

The commonest properties have names that everyday language confuses, and it is worth fixing them once and for all.

| Property | What it requires |
|---|---|
| Secrecy | only the intended subjects can come to know a piece of information |
| Integrity | a piece of information has remained as its author composed it |
| Authenticity | the information is intact, comes from whoever claims to have sent it, and is recent |
| Availability | a service answers within the established time those who are entitled to use it |

The third adds to the second **freshness**, that is, the assurance that a message is not the copy of an earlier one. A cheque presented after the date set by law is intact, since nobody has altered it, and yet it is no longer valid.

Two terms of a different nature lie close to secrecy. **Confidentiality**, in Anderson’s usage, is the obligation to keep other people’s secrets, such as the one that binds a doctor to a patient; **privacy** is the right of a person to protect the information that concerns them. Here a difference of level shows clearly: secrecy is the effect of a mechanism, whereas the other two are relations between persons, which a mechanism can support without exhausting them.

## One system and three answers {#tre}

That the property must be declared can be seen in a minimal case. $A$ and $B$ share a key, and $A$ sends $B$ an encrypted order, whose content is represented by the value $N_a$. The adversary controls the network. The program submits the same message to three requests, and allows $B$ to run the protocol twice. Before looking at the outcome, let the reader try to guess which of the three will fall.

```esempio vista=beliefs
// An order encrypted with a shared key, submitted to three different requirements.

// The two honest participants, who share a key.
agent A, B;
// The content of the order, chosen by A.
nonce Na by A;

// A sends B its own name and the order, encrypted with the common key.
A -> B : {A, Na}shared(A, B);

// The content of the order remains between the two participants.
secret Na between A, B;
// An order accepted by B was composed by A.
B authenticates A on Na;
// Every order accepted by B corresponds to a distinct sending by A.
B authenticates A on Na once;
// Each participant can run the protocol twice.
sessions 2;
```
```uscita
secret Na between A, B | nessuno
B authenticates A on Na | nessuno
B authenticates A on Na once | attacco 2
```

The first two requests are satisfied and the third is false: the adversary, without knowing the key, keeps the message and delivers it again, and $B$ carries out twice an order given only once. If the order is a reading the repetition is harmless; if it is a payment the damage is evident. The question whether the protocol is secure therefore admits three answers, and the choice among them depends on the use, which the protocol cannot know.

## The attack and the guarantee {#asimmetria}

The negation of (1) is the existence of an adversary of the class and of an execution in which the property is violated while the assumptions are true. The two halves of the sentence carry very different weights. To show that a system is insecure one example suffices, which anyone can check; to show that it is secure requires an argument about all the adversaries of the class, including those nobody has yet imagined. It is the same asymmetry that separates, in mathematics, a counterexample from a theorem.

It follows that the absence of known attacks is worth little. Anderson reports that from 1995 cars sold in Europe had to be fitted with an immobilizer based on cryptography, and that between 2005 and 2015 all the main systems of this kind, together with those for remote opening, were broken. For years, then, the silence of the literature about these devices had said little about their strength.

The proof, on the other hand, is worth as much as the terms that precede it. Narrowing $C$ or enlarging $H$ makes (1) easier to prove and less useful, and an attack that succeeds against a system proved secure is as a rule found outside the class considered, or in an assumption that has become false. Whoever read the first letters of the technician’s answers stood precisely outside the class the owner had in mind.

## Properties that a single execution does not reveal {#insiemi}

Let us represent a system by the set of its possible executions. A property is called a **trace property** when it is itself a set of executions, the allowed ones, and the system satisfies it if

$$S \subseteq P$$

The equality between debits and credits is of this kind, because it is checked on each execution taken by itself. Leslie Lamport distinguished in 1977 the properties that exclude an undesired event from those that guarantee a desired one, and in 1985 Bowen Alpern and Fred Schneider proved that every trace property is the intersection of one of the first kind and one of the second.

Secrecy in the full sense escapes this form, and here we meet the safe again. Consider a system that receives a secret bit $h$ and produces a public bit $l$, so that every execution is a pair $(h, l)$. The system does not reveal the secret if, after $l$ has been observed, both values of $h$ remain possible, that is, if for every pair

$$(h, l) \in S \; \Rightarrow \; (1 - h, l) \in S$$

**Proposition.** No trace property $P$ is satisfied by all and only the systems that satisfy (3).

*Proof.* Let $S_1$ be the system with all four pairs, in which $l$ is drawn at random, and let $S_2 = \{(0, 0), (1, 1)\}$ be the one that copies the secret into the output. The first satisfies (3); the second violates it, because $(0, 0)$ belongs to it and $(1, 0)$ does not. If $P$ existed, we would have $S_1 \subseteq P$, and since $S_2 \subseteq S_1$ also $S_2 \subseteq P$, so that $S_2$ would not reveal the secret, against what has just been seen. ∎

The proof uses only the fact that a trace property, when it holds for a set, holds for each of its parts. Every execution of $S_2$ is in fact possible in $S_1$ as well, and whoever observes one has no way of knowing which of the two systems they are in: what reveals the secret is the absence of the others. The safe offered an image of this, which must be handled with care. The password was written in the first letters of the four answers: A, L, B, A. No sentence contained it, and their arrangement, one under the other, did. In that acrostic the secret lay in the set of sentences of a single conversation, while here it lies in the set of possible executions; in both cases a check that examines one element at a time, however scrupulous, cannot see it. A consequence follows for designers: refining a system, by removing some of the behaviours the specification left open, preserves all trace properties and may destroy secrecy. Michael Clarkson and Fred Schneider called **hyperproperties** the sets of sets of executions, with which (3) too can be expressed: to speak of the secret one must climb one level, from executions to sets of executions.

The laboratory adopts a weaker notion, which is a trace property: `secret` requires that in no execution does the adversary come to possess the value. This form ignores what could be guessed by comparing different executions, and the parts Cryptography and Side channels will take the distinction up again.

## Whom one trusts {#fiducia}

The assumptions $H$ list in particular the components whose failure can violate the policy. A component of this kind is called **trusted**, whereas one that does not in fact fail is called **trustworthy**. The two adjectives are independent: to declare an element trusted describes the place it occupies in the design and signals its danger, without attributing any merit to it. An employee who sells the keys in their possession is trusted, since the system depends on them, and is not trustworthy. The technician who knew the word was trusted in exactly this sense; how trustworthy, the acrostic has shown.

To reduce $H$ therefore means to reduce the number of elements that must be trusted, and a good part of the protocols and models of this site can be read as a way of doing so. The term left outside (1), on which Anderson insists, is the **incentive**: if whoever keeps a key does not suffer the consequences of its loss, the assumption that they keep it well is weak, whatever the quality of the mechanism.

## Meaning and limits of the definition {#limiti}

Definition (1) is a tool for asking the question, and it leaves three problems open. The first is that assumptions grow old. The standards for magnetic-stripe cards, written at the beginning of the eighties, assumed that the data on the stripe were not secret and that cards would be inserted only into devices controlled by banks; when a verification code was added to the stripe and cards began to be accepted in shops, both assumptions became false, so gradually that, according to Anderson, the industry did not notice. The second is that the definition treats all attacks alike, while whoever must decide how to spend a limited sum needs to know how likely they are and how much they cost: this is the subject of the lesson on risk. The third is that the security of two systems does not imply that of their union, as the problem at the bottom of the page shows.

## Question: The data without names {#anonimi}

A hospital hands researchers an archive of admissions from which it has removed the names, keeping sex, year of birth, diagnosis and date of operation, and states that the privacy of the patients is protected. Which of the four terms of the definition has been neglected?

```risposta
The adversary has been neglected, and in particular what it knows. Removing the name is enough against someone who possesses only the archive. Whoever knows from a newspaper that a certain person was operated on a certain day, and knows their year of birth, can look for the corresponding row and read the diagnosis in it, since the combination of the remaining fields often identifies a single person. As in the acrostic of the safe, no field by itself betrays the patient, and their combination does.

The hospital’s statement must therefore be completed by declaring what further information the adversary is supposed to possess. Since this lies outside the control of whoever publishes the data, and grows with time, the assumption that it is little is fragile. Differential privacy, which module 5 will examine, arises from the aim of obtaining a guarantee that is valid for any further knowledge.
```

## Problem: Two secure systems and their union {#unione}

Let $m$ be a secret bit and let $k$ be a bit drawn at random, with equal probabilities and independently of $m$. A first system publishes $k$; a second publishes $c = m \oplus k$, where $\oplus$ is addition modulo 2. Let the reader prove that each of the two, considered by itself, does not reveal $m$, that their union reveals it, and say which term of (1) has changed.

```svolgimento
The first system publishes a value that does not depend on $m$: for every $k$ observed, $m$ may be 0 or 1, and (3) is satisfied.

For the second, let us fix the observed value $c$. If $m = 0$ then $k = c$, if $m = 1$ then $k = 1 \oplus c$; both cases are possible and have the same probability, $1/2$, so that $c$ does not change what was known about $m$. This is the Vernam cipher, with a message of a single bit.

Whoever observes both values computes

$$c \oplus k = m \oplus k \oplus k = m$$

and knows the secret with certainty. What has changed is $C$: in the first two cases the adversaries observe a single output, in the third they observe two. The two guarantees were correct and referred to a class smaller than the one the composite system meets.
```
