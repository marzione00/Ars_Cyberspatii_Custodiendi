---
titolo: What it means for a system to be secure
obiettivo: Turn the word “secure” into a statement that can be proved or refuted, by declaring the system, the adversary, the property and the assumptions.
simbolo: recinto
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§1.1–1.8, 4.5 | L. Lamport, Proving the Correctness of Multiprocess Programs, 1977 | B. Alpern, F. B. Schneider, Defining Liveness, 1985 | M. R. Clarkson, F. B. Schneider, Hyperproperties, 2010 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §1.4
---
In May 2017 the hostile program WannaCry reached the machines of several British hospitals, which switched off their networks to limit its spread and were then forced to close their emergency departments, since X-rays reached the operating theatre by way of a server in another town. The episode is reported by Ross Anderson, who observes that those hospitals had generators for a loss of electricity and nothing equivalent for a loss of the network. Whoever had described them as protected against failures would have been right about one kind of event and wrong about another.

The adjective “secure” therefore presupposes a system, a set of feared events and some conditions, and as long as these terms remain implicit the sentence in which it appears cannot be assessed. This lesson makes them explicit, derives a definition from them and examines two of its consequences: the difference between what is needed to exhibit an attack and what is needed to exclude every other one, and the existence of properties that cannot be established by observing executions one at a time.

## The four terms {#termini}

Let $S$ denote a system, $C$ a class of adversaries, $P$ a property and $H$ the assumptions. Write $S \parallel E$ for the system operating in the presence of the adversary $E$, and $S \parallel E \models P$ when the property holds in every one of its executions. The system is **secure** with respect to $C$ and $P$, under the assumptions $H$, if

$$H \Rightarrow \forall E \in C : \; S \parallel E \models P$$

Each term calls for a choice.

- The **system** has an extent that must be declared. Anderson distinguishes six, from the single component, such as a card or a protocol, to the whole that includes applications, staff, users and customers. A guarantee obtained for the smallest extent is often attributed to the largest, and many of the failures collected in his book arise from this exchange.
- The **adversary** is described by what it can do and by what it knows, independently of its intentions. In the protocols of this site it coincides with the network; for an archive it may be an employee with legitimate access.
- The **property** establishes which executions are allowed.
- The **assumptions** gather everything that is believed without being checked: that a key is secret, that a clock is accurate, that an operator follows the procedure.

In the language of designers the required property is called a **security policy**, and the system supplies the **mechanisms** that enforce it. A policy is short and can be checked. Anderson’s example concerns the bookkeeping of a bank: in every transaction the sum of the debits equals the sum of the credits, and transactions above a given amount require the authorisation of two managers.

## The properties {#proprieta}

The commonest properties have names that ordinary language confuses.

| Property | What it requires |
|---|---|
| Secrecy | only the intended subjects can come to know a piece of information |
| Integrity | a piece of information has remained as its author composed it |
| Authenticity | the information is intact, comes from whoever claims to have sent it, and is recent |
| Availability | a service answers within the established time those who are entitled to use it |

The third adds to the second **freshness**, that is, the assurance that a message is not the copy of an earlier one. A cheque presented after the date set by law is intact, since nobody has altered it, and yet it is no longer valid.

Two terms of a different nature lie close to secrecy. **Confidentiality**, in Anderson’s usage, is the obligation to keep other people’s secrets, such as the one that binds a doctor to a patient; **privacy** is the right of a person to protect the information that concerns them. Secrecy is the effect of a mechanism, whereas the other two are relations between persons, which a mechanism can support without exhausting them.

## One system and three answers {#tre}

A minimal case shows that the property has to be declared. $A$ and $B$ share a key, and $A$ sends $B$ an encrypted order, whose content is represented by the value $N_a$. The adversary controls the network. The program submits the same message to three requirements, and allows $B$ to run the protocol twice.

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

The first two requirements are met and the third is false: the adversary, without knowing the key, keeps the message and delivers it again, and $B$ carries out twice an order that was given once. If the order is a reading the repetition is harmless; if it is a payment the damage is plain. The question whether the protocol is secure therefore admits three answers, and the choice between them depends on the use, which the protocol cannot know.

## The attack and the guarantee {#asimmetria}

The negation of (1) is the existence of an adversary in the class and of an execution in which the property is violated while the assumptions are true. To show that a system is insecure one example is therefore enough, and anybody can check it; to show that it is secure requires an argument about all the adversaries in the class, including those that nobody has yet imagined.

It follows that the absence of known attacks has a modest value. Anderson reports that from 1995 the cars sold in Europe had to carry an ignition-blocking device based on cryptography, and that between 2005 and 2015 all the main systems of this kind, together with those for remote opening, were broken. For years, then, the silence of the literature on these devices had said little about their resistance.

A proof, on the other hand, is worth as much as the terms that precede it. Narrowing $C$ or widening $H$ makes (1) easier to prove and less useful, and an attack that succeeds against a system proved secure is as a rule to be found outside the class considered, or in an assumption that has become false.

## Properties that a single execution does not reveal {#insiemi}

Represent a system by the set of its possible executions. A property is called a **trace property** when it is itself a set of executions, the allowed ones, and the system satisfies it if

$$S \subseteq P$$

The equality between debits and credits is of this type, because it is checked on every execution taken by itself. In 1977 Leslie Lamport distinguished the properties that exclude an undesired event from those that guarantee a desired one, and in 1985 Bowen Alpern and Fred Schneider proved that every trace property is the intersection of one of the first kind and one of the second.

Secrecy understood in the full sense escapes this form. Consider a system that receives a secret bit $h$ and produces a public bit $l$, so that every execution is a pair $(h, l)$. The system does not reveal the secret if, once $l$ has been observed, both values of $h$ remain possible, that is, if for every pair

$$(h, l) \in S \; \Rightarrow \; (1 - h, l) \in S$$

**Proposition.** No trace property $P$ is satisfied by all and only the systems for which (3) holds.

*Proof.* Let $S_1$ be the system with all four pairs, in which $l$ is drawn at random, and let $S_2 = \{(0, 0), (1, 1)\}$ be the one that copies the secret to the output. The first satisfies (3); the second violates it, because $(0, 0)$ belongs to it and $(1, 0)$ does not. If $P$ existed we would have $S_1 \subseteq P$, and since $S_2 \subseteq S_1$ also $S_2 \subseteq P$, so that $S_2$ would not reveal the secret, against what has just been seen. ∎

The proof uses only the fact that a trace property, when it holds for a set, holds for each of its parts. Every execution of $S_2$ is indeed possible in $S_1$ too, and whoever observes one has no way of knowing which of the two systems it comes from: what reveals the secret is the absence of the others. A consequence follows for designers: refining a system, by removing some of the behaviours that the specification left open, preserves all trace properties and can destroy secrecy. Michael Clarkson and Fred Schneider gave the name of **hyperproperties** to the sets of sets of executions, with which (3) can be expressed as well.

The laboratory adopts a weaker notion, which is a trace property: `secret` requires that in no execution does the adversary come to possess the value. This form ignores what might be guessed by comparing different executions, and the parts Cryptography and Side channels will take up the distinction again.

## Whom one trusts {#fiducia}

The assumptions $H$ list in particular the components whose failure can violate the policy. A component of this kind is called **trusted**, whereas one that does not in fact fail is called **trustworthy**. The two adjectives are independent: to declare an element trusted describes the place it occupies in the design and signals its danger, without attributing any merit to it. An employee who sells the keys in their possession is trusted, since the system depends on them, and is not trustworthy.

To reduce $H$ therefore means to reduce the number of elements that must be trusted, and a good part of the protocols and models of this site can be read as a way of doing so. The term left outside (1), on which Anderson insists, is the **incentive**: if whoever keeps a key does not suffer the consequences of its loss, the assumption that they keep it well is weak, whatever the quality of the mechanism.

## Meaning and limits of the definition {#limiti}

Definition (1) is an instrument for asking the question, and leaves three problems open. The first is that assumptions grow old. The standards for magnetic-strip cards, written at the beginning of the 1980s, supposed that the data on the strip were not secret and that the cards would be inserted only into machines controlled by the banks; when a verification code was added to the strip and the cards began to be accepted in shops, both suppositions became false, so gradually that, according to Anderson, the industry did not notice. The second is that the definition treats all attacks alike, whereas whoever must decide how to spend a limited sum needs to know how likely they are and what they cost: this is the subject of the lesson on risk. The third is that the security of two systems does not imply that of their union, as the problem at the foot of the page shows.

## Question: The data without names {#anonimi}

A hospital gives researchers an archive of admissions from which it has removed the names, keeping sex, year of birth, diagnosis and date of the operation, and states that the privacy of the patients is protected. Say which of the four terms of the definition has been neglected.

```risposta
The adversary has been neglected, and in particular what it knows. Removing the name is enough against someone who possesses only the archive. Whoever knows from a newspaper that a certain person was operated on a certain day, and knows their year of birth, can look for the corresponding row and read the diagnosis in it, since the combination of the remaining fields often identifies a single person.

The hospital’s statement must therefore be completed by declaring what further information the adversary is supposed to possess. Since this lies outside the control of whoever publishes the data, and grows with time, the assumption that it is little is fragile. Differential privacy, which module 5 will examine, arises from the aim of obtaining a guarantee that is valid for any further knowledge.
```

## Problem: Two secure systems and their union {#unione}

Let $m$ be a secret bit and let $k$ be a bit drawn at random, with equal probabilities and independently of $m$. A first system publishes $k$; a second publishes $c = m \oplus k$, where $\oplus$ is addition modulo 2. Prove that each of the two, taken by itself, does not reveal $m$, that their union reveals it, and say which term of (1) has changed.

```svolgimento
The first system publishes a value that does not depend on $m$: for every observed $k$, $m$ can be 0 or 1, and (3) holds.

For the second, fix the observed value $c$. If $m = 0$ then $k = c$, if $m = 1$ then $k = 1 \oplus c$; both cases are possible and have the same probability, $1/2$, so that $c$ does not change what was known about $m$. This is Vernam’s cipher, with a message of a single bit.

Whoever observes both values computes

$$c \oplus k = m \oplus k \oplus k = m$$

and knows the secret with certainty. What has changed is $C$: in the first two cases the adversaries observe a single output, in the third they observe two. The two guarantees were correct, and referred to a class smaller than the one that the composed system meets.
```
