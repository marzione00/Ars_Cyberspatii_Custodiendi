---
titolo: The Needham–Schroeder protocol
obiettivo: Establish what a protocol guarantees before an adversary who controls the network, and recognise an attack that leaves the cryptography intact.
simbolo: scambio
fonti: R. M. Needham, M. D. Schroeder, Using Encryption for Authentication in Large Networks of Computers, 1978 | D. Dolev, A. C. Yao, On the Security of Public Key Protocols, 1983 | M. Burrows, M. Abadi, R. Needham, A Logic of Authentication, 1989 | G. Lowe, An Attack on the Needham–Schroeder Public-Key Authentication Protocol, 1995 | G. Lowe, Breaking and Fixing the Needham–Schroeder Public-Key Protocol Using FDR, 1996 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | N. Durgin, P. Lincoln, J. Mitchell, A. Scedrov, Undecidability of Bounded Security Protocols, 1999 | M. Rusinowitch, M. Turuani, Protocol Insecurity with Finite Number of Sessions Is NP-complete, 2001 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §2.5.4
---
In December 1978 Roger Needham and Michael Schroeder raised a question that the growth of networks was making pressing: how two distant parties, connected by a medium that anyone can listen to and alter, can each ascertain the identity of the other. Their article proposed two families of protocols, one based on secret keys, from which the design of Kerberos derives, and one on public keys, an idea that had been published only two years earlier. The second protocol was studied for seventeen years, with the help also of the logic that Burrows, Abadi and Needham himself had built for the purpose, before Gavin Lowe showed, in 1995, how a dishonest participant can pass for another. The attack breaks no cipher, and for this reason the case has become the starting point of the analysis of protocols.

## Protocols and nonces {#nonce}

A **protocol** is a succession of messages that each participant composes and checks according to rules known to all. One writes $A \to B : m$ to say that $A$ sends the message $m$ to $B$, and $\{m\}_{pk(B)}$ for the message encrypted with the public key of $B$, which can be opened only with the corresponding private key, $sk(B)$. A **nonce** is a number generated for the occasion, unpredictable and used only once: whoever finds it in an answer knows that the answer was composed after the question, and by somebody who was able to read it.

Leaving aside the four messages with which the participants obtain the public keys from a server, the protocol comprises three:

$$A \to B : \{N_a, A\}_{pk(B)}$$

$$B \to A : \{N_a, N_b\}_{pk(A)}$$

$$A \to B : \{N_b\}_{pk(B)}$$

(1) can be read only by $B$, and when $A$ finds $N_a$ in (2) it concludes that $B$ has answered. For the same reason $B$, finding $N_b$ in (3), concludes that $A$ is at the other end. The following program contains the protocol and the three properties that this reasoning seems to guarantee.

```esempio vista=beliefs
// The public-key protocol of Needham and Schroeder, of 1978, with the properties to be verified.

// The two honest participants, each with its own pair of keys.
agent A, B;
// The number with which A puts B to the test.
nonce Na by A;
// The number with which B puts A to the test.
nonce Nb by B;

// A sends B its own number and its own name.
A -> B : {Na, A}pk(B);
// B returns the number of A and adds its own.
B -> A : {Na, Nb}pk(A);
// A returns the number of B.
A -> B : {Nb}pk(B);

// The number of B must remain between the two participants.
secret Nb between A, B;
// When A concludes, B has taken part with the same Na.
A authenticates B on Na;
// When B concludes, A has taken part with the same Nb.
B authenticates A on Nb;
```
```uscita
secret Nb between A, B | attacco 5
A authenticates B on Na | nessuno
B authenticates A on Nb | attacco 6
```

The search finds an attack against two of the three properties. To understand where it comes from one must specify what is granted to the adversary.

## The adversary {#avversario}

The model in use goes back to Danny Dolev and Andrew Yao, who set it out in 1983. The adversary, here called $E$, coincides with the network: it hears every message, and can keep it back, send it to another receiver, compose new ones. It is moreover a user like the others, with a name and a pair of keys, so that an honest participant may choose to talk to it. Cryptography is taken to be perfect, and the adversary knows the contents of an encrypted message only if it possesses the key that opens it.

Let $T$ be the set of the terms that the adversary knows, and write $T \vdash m$ when it can derive $m$ from them. The rules that **compose** a term are

$$\frac{T \vdash m \quad T \vdash n}{T \vdash (m, n)} \qquad \frac{T \vdash m \quad T \vdash k}{T \vdash \{m\}_k}$$

while those that **decompose** it are

$$\frac{T \vdash (m, n)}{T \vdash m} \qquad \frac{T \vdash (m, n)}{T \vdash n} \qquad \frac{T \vdash \{m\}_k \quad T \vdash k^{-1}}{T \vdash m}$$

where $k^{-1}$ is the key that opens what $k$ has closed. The rules can be applied in infinitely many ways, since those of (4) produce ever larger terms; the question whether a given message can be derived has nevertheless a computable answer.

**Proposition.** Let $T^{\ast}$ be the set obtained from $T$ by applying the rules (5) as long as they add something, where the key $k^{-1}$ may be an element of the set or be composed with its elements. Then $T \vdash m$ if and only if $m$ is obtained from $T^{\ast}$ with the rules (4) alone.

*Proof.* The set $T^{\ast}$ is finite, because every element added is a part of an element of $T$. That the condition is sufficient is evident. For its necessity one proceeds by induction on the number of rules applied, assuming that the premises of the last one are obtained from $T^{\ast}$ by composition. If the last rule composes, the conclusion is immediate. If instead it opens $\{m\}_k$ with $k^{-1}$, there are two cases: either $\{m\}_k$ was composed, and then $m$ could already be obtained, or it belongs to $T^{\ast}$, and in that case $m$ belongs to it in turn, because the construction of the set has already applied the same rule. The reasoning is identical for pairs. ∎

To decide whether the adversary can send a message it is therefore enough to decompose once and for all what it has heard, and then to try to compose the message from its parts. The laboratory proceeds in this way, and the view **Deductions** shows the derivation of every message sent by $E$.

## Lowe’s attack {#attacco}

The attack begins when $A$ freely chooses to talk to $E$, as it might do with any service on the network. $E$ opens the message received, which was meant for it, encrypts it again for $B$ and poses as $A$.

```figura nome=intermediario
Lowe’s attack in six messages. In amber the messages composed by the honest participants, in red those sent by the adversary; the plates report what each one believes.
```

The decisive passage is the fourth. $E$ cannot open the answer of $B$, encrypted for $A$, and passes it on to $A$ without changing it; $A$ finds its own nonce in it, takes it to come from $E$ and returns $N_b$ encrypted for $E$, which can now read it and complete the session with $B$. The adversary has used $A$ as an instrument for opening a message that it could not open by itself.

At the end $B$ is convinced that it has talked to $A$, which has never written to it. The view **Beliefs** compares, at every message, the party that each one believes it is talking to with the actual one. If $B$ were a bank, and took the knowledge of the two nonces as a proof of identity, the adversary could dispose of the money of $A$: the example is Lowe’s own.

The guarantee offered to $A$ remains valid instead, and the search finds no attack against the second property. The two participants receive assurances of different strength from the same exchange, although the messages seem to be arranged symmetrically.

## The correction {#correzione}

The answer of $B$ does not say from whom it comes, and $A$ attributes it to the party it expects. Lowe proposed adding the name of the sender:

$$B \to A : \{N_a, N_b, B\}_{pk(A)}$$

When $E$ passes on (6), $A$ reads the name of $B$ where it expects that of $E$, and breaks off the session before returning $N_b$.

```esempio vista=beliefs
// The protocol of Needham and Schroeder with the correction proposed by Lowe.

// The two honest participants.
agent A, B;
// The number generated by A.
nonce Na by A;
// The number generated by B.
nonce Nb by B;

// The first message remains that of 1978.
A -> B : {Na, A}pk(B);
// The answer now contains the name of the one who composed it.
B -> A : {Na, Nb, B}pk(A);
// The third message is unchanged as well.
A -> B : {Nb}pk(B);

// The number of B must remain between the two participants.
secret Nb between A, B;
// The guarantee of A concerns the participation of B.
A authenticates B on Na;
// The guarantee of B concerns the participation of A.
B authenticates A on Nb;
```
```uscita
secret Nb between A, B | nessuno
A authenticates B on Na | nessuno
B authenticates A on Nb | nessuno
```

Abadi and Needham later drew from it a rule of design: when the identity of a participant is necessary to interpret a message, the message must name it. The first version of the protocol left it to the context, that is, to an assumption of the receiver, and the attack consists in making the same message fit two different contexts.

The absence of attacks reported above concerns one session for each participant. In 1996 Lowe proved that for this protocol the small case is sufficient, because from an attack with any number of sessions one could derive an attack in the reduced system that he had examined automatically.

## The counterpart in the theory of computation {#computazione}

The search visits the states that the protocol can reach, each made of the point at which the participants have arrived and of what the adversary knows. The cost depends on the hypotheses. If the number of sessions is fixed, establishing the existence of an attack is an **NP-complete** problem, as Rusinowitch and Turuani proved in 2001: an attack, once found, is a short witness, which is easily verified, while the search for it can take exponential time.

If the number of sessions is not bounded the problem becomes **undecidable**, even when the size of the messages is bounded: Durgin, Lincoln, Mitchell and Scedrov proved it in 1999. By enumerating the executions according to their length every existing attack is found sooner or later, so that insecurity can be semi-decided, like the halting of a Turing machine; no general procedure, on the other hand, can recognise all the secure protocols. The tools that deal with an unbounded number of sessions, among them ProVerif and Tamarin, give up for this reason the guarantee of termination, and in some cases report as possible an attack that does not exist.

## Meaning and limits of the result {#limiti}

The result concerns the protocol, considered independently of the ciphers and of the programs that implement it. An attack found in the model carries over to reality, since it makes use only of operations that the adversary can carry out. The converse calls for caution: the laboratory assumes that nobody can mistake a nonce for a name, that an altered message is recognised, that the private keys remain secret and that the time taken by a participant reveals nothing. Each of these hypotheses can be false in an implementation, and to each there corresponds a class of attacks that the later parts of the site will examine.

## Question: The guarantee of A {#garanzia}

In the original protocol the second property withstands the search. Explain why Lowe’s attack has no counterpart against $A$.

```risposta
When $A$ chooses to talk to $B$, it sends $N_a$ encrypted with the public key of $B$, and only $B$ can read it. The nonce comes back to $A$ in (2), encrypted with the public key of $A$, where again the adversary cannot read it. For $A$ to conclude, therefore, somebody must have opened (1), and this can only be $B$, which also finds the name of $A$ in the message and answers $A$.

The difference depends on the contents of the messages: (1) contains the name of the sender, (2) lacks it. $B$ receives a nonce accompanied by a name, to which it addresses the answer, while $A$ has no way of knowing who generated $N_b$, and attributes it to the party it has chosen. Lowe’s correction makes the two situations equal.
```

## Exercise: A signature for one receiver only {#destinatario}

With a private key one can sign: anybody is able to open $\{m\}_{sk(A)}$ with the public key of $A$, and only $A$ can have composed it. In the program $A$ sends $B$ a signed number, and $B$ would like to conclude that $A$ has addressed it. The search, however, finds an attack in two messages, which is worth following before going on.

Change the message so that the property holds, without adding others.

```inizio
// A signed number, which B attributes to A.

// The two honest participants.
agent A, B;
// The number generated by A.
nonce Na by A;

// A sends B the number with its own signature.
A -> B : {Na}sk(A);

// When B concludes, A has addressed B with the same number.
B authenticates A on Na;
```
```soluzione
// A signed number, together with the name of the one who must receive it.

// The two honest participants.
agent A, B;
// The number generated by A.
nonce Na by A;

// The signature includes the name of B, and does not hold for another receiver.
A -> B : {Na, B}sk(A);

// When B concludes, A has addressed B with the same number.
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce Na by A;
A -> B : {Na, A}sk(A);
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce Na by A;
A -> B : {{Na}sk(A)}pk(B);
B authenticates A on Na;
```
```suggerimento
Open the view **Beliefs** during the attack: $A$ signs the number for $E$, and the same signature is delivered to $B$.
```
```suggerimento
Encrypting the signature with the public key of $B$ is not enough, because $E$ can open the message meant for it and encrypt its contents again. The signature itself must say for whom it was made.
```
```regola messaggi=1
The protocol must keep a single message.
```
