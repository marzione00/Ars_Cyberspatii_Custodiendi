---
titolo: Trusted servers and Kerberos
obiettivo: Follow the distribution of a key by a server, recognise the danger of an old key, and distinguish what each party knows from what both know that they know.
simbolo: scambio
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§4.7.2–4.7.4 | R. M. Needham, M. D. Schroeder, Using Encryption for Authentication in Large Networks of Computers, 1978 | D. E. Denning, G. M. Sacco, Timestamps in Key Distribution Protocols, 1981 | R. M. Needham, M. D. Schroeder, Authentication Revisited, 1987 | J. G. Steiner, C. Neuman, J. I. Schiller, Kerberos: An Authentication Service for Open Network Systems, 1988 | L. Gong, A Security Risk of Depending on Synchronized Clocks, 1992 | M. Bishop, Computer Security: Art and Science, 2003, §10.2 | J. Y. Halpern, Y. Moses, Knowledge and Common Knowledge in a Distributed Environment, 1990
---
The protocols of the previous lesson assume that the two participants already share a key. Let us take this assumption seriously. In a network with $n$ users, if every pair must have its own, the keys number

$$\frac{n(n-1)}{2}$$

that is, 499500 for a thousand users, and each of them must keep 999 and update them at every new arrival. The number grows as the square of the users, and a network that doubles quadruples its keys. The secret-key protocol that Roger Needham and Michael Schroeder published in 1978, in the same article as the public-key one, reduces the number to a thousand: every user shares a single key with a **trusted server** $S$, which on request generates a **session key** for two of them. From that protocol descends Kerberos, which according to Anderson is today one of the standard tools for authentication in networks.

The idea is as old as letters of introduction. Whoever must present themselves to a stranger gets a sealed letter from a mutual friend, carries it without being able to read it, and only the addressee opens it. We shall follow the protocol of 1978, which carries out exactly this idea; the objection raised against it three years later, which concerns a letter without a date; and the solution adopted by Kerberos. At the end we shall meet a limit that no letter can overcome, and which has the shape of a tower without a top.

## The protocol of 1978 {#protocollo}

$$A \to S : A, B, N_a$$

$$S \to A : \{N_a, B, K_{ab}, \{K_{ab}, A\}_{k_{BS}}\}_{k_{AS}}$$

$$A \to B : \{K_{ab}, A\}_{k_{BS}}$$

$$B \to A : \{N_b\}_{K_{ab}}$$

$$A \to B : \{N_b - 1\}_{K_{ab}}$$

The server answers $A$ with a message that contains the new key and a second message, closed for $B$, which $A$ can only forward: this is the **ticket**, the letter of introduction of our comparison. Notice the nested structure of (3), a box within a box: a message for $A$ contains a message for $B$, and whoever opens the outer box finds a box it cannot open. The nonce $N_a$ assures $A$ that the answer is recent. The last two messages are the challenge and the answer with which $B$ makes sure that $A$ is present; the subtraction serves to make (6) different from (5), and in the program it is replaced by the digest $h(N_b)$.

As long as the keys remain secret, the search finds no attacks on the protocol. Dorothy Denning and Giovanni Maria Sacco raised in 1981 a further question, which concerns session keys already used. These are used a great deal, kept with little care and considered worthless at the end of the session, so it is prudent to admit that some of them may end up in the hands of the adversary. In the program the instruction `leaked` expresses this assumption: the adversary has recorded a past execution in full and has later obtained its key, which is marked with `#0`.

```esempio vista=deduction
// The secret-key protocol of Needham and Schroeder, with an old session key compromised.

// The two honest participants.
agent A, B;
// The server, which shares a key with each of the two.
server S;
// The number by which A recognises a recent answer of the server.
nonce Na by A;
// The number by which B puts A to the test.
nonce Nb by B;
// The session key, new at every request.
key Kab by S;

// A declares with whom it wants to speak.
A -> S : A, B, Na;
// The server delivers the key to A, together with the ticket for B.
S -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);
// A forwards the ticket, which it cannot open.
A -> B : {Kab, A}shared(B, S);
// B puts a challenge with the key found in the ticket.
B -> A : {Nb}Kab;
// A answers with the hash of the number received.
A -> B : {h(Nb)}Kab;

// The adversary has recorded a past execution and knows its key.
leaked Kab;
// When A concludes, B has taken part with the same Nb.
A authenticates B on Nb;
// When B concludes, A has taken part with the same Nb.
B authenticates A on Nb;
```
```uscita
A authenticates B on Nb | nessuno
B authenticates A on Nb | attacco 3
```

The adversary sends $B$ the ticket of that time. $B$ opens it, finds in it a key and the name of $A$, and has nothing by which to establish when it was composed; the challenge it puts is encrypted with the old key, and the adversary is able to answer. Neither the server nor $A$ appears. Freshness is guaranteed to $A$, which generated $N_a$, and is missing for $B$, whose nonce enters the protocol only after the key has been accepted. It is the letter of introduction without a date: a mutual friend really did write those lines, but may have written them ten years ago, for someone who has meanwhile sold the letter to the first comer.

Opinions differ on the meaning of the episode. The common interpretation speaks of a flaw in the protocol; Susan Pancho and Dieter Gollmann, with whom Anderson declares himself in sympathy, see in it a change of assumptions, because the article of 1978 supposed that the participants behaved correctly and that attacks came from outside. The two readings agree on the fact, and the second describes it in the terms of the first lesson of the Foundations: the property has stayed the same, and what has changed is what is granted to the adversary.

## The time in the ticket {#ora}

The remedy suggested by the comparison is obvious: date the letter. Denning and Sacco proposed to include in the ticket the instant $T$ at which it was composed, which $B$ compares with its own clock. The check replaces the two final messages. Kerberos, built at the Massachusetts Institute of Technology and described in 1988, adopts the same solution, and adds a message with which $A$ shows that it knows the key:

$$S \to A : \{T, K_{ab}, B, \{T, K_{ab}, A\}_{k_{BS}}\}_{k_{AS}}$$

$$A \to B : \{T, K_{ab}, A\}_{k_{BS}}, \{A, T\}_{K_{ab}}$$

$$B \to A : \{T\}_{K_{ab}}$$

```figura nome=biglietto
The exchange of Kerberos. In amber the messages that A can open or compose, in ice the server and the ticket, which only S and B can open.
```

In its complete form the ticket also carries an expiry, and there are two servers: one checks the identity of the user at the start of the day, the other grants the tickets for the individual services. The laboratory represents the time by a value known to all, the same for all the sessions in progress and different from that of the past execution.

```esempio vista=beliefs
// The central exchange of Kerberos, with an old session key compromised.

// The two honest participants.
agent A, B;
// The server that grants the tickets.
server S;
// The present time, known to all, the adversary included.
time T;
// The session key, new at every request.
key Kab by S;

// A asks for a ticket for B.
A -> S : A, B;
// The server delivers the key and the ticket, both with the time.
S -> A : {T, Kab, B, {T, Kab, A}shared(B, S)}shared(A, S);
// A forwards the ticket and proves that it knows the key.
A -> B : {T, Kab, A}shared(B, S), {A, T}Kab;
// B proves that it has opened the ticket.
B -> A : {T}Kab;

// The adversary has recorded a past execution and knows its key.
leaked Kab;
// The new key remains between the two participants.
secret Kab between A, B;
// When A concludes, B possesses the same key.
A authenticates B on Kab;
// When B concludes, A possesses the same key.
B authenticates A on Kab;
// Every acceptance by B corresponds to a distinct request of A.
B authenticates A on Kab once;
// Each participant can run the protocol twice.
sessions 2;
```
```uscita
secret Kab between A, B | nessuno
A authenticates B on Kab | nessuno
B authenticates A on Kab | nessuno
B authenticates A on Kab once | attacco 6
```

The old key has become useless, since the ticket that contains it bears a past time. The last property remains false, and the reader may try to guess why before going on. Within the same instant the adversary can deliver the message of $A$ twice, and $B$ accepts it twice: a date tells yesterday from today, and does not tell today’s first copy from the second. Since in reality the instant is an interval of a few minutes, the implementations of Kerberos keep the list of the messages received recently and reject duplicates. The memory that the nonce would have made superfluous comes back, bounded by the length of the interval, which the problem at the bottom of the page computes.

## What each one knows of the other {#conoscenza}

At the end of the protocol of 1978 $B$ has received (6) and knows that $A$ possesses the key. $A$, who sent it, knows from (5) that $B$ possesses it, and does not know whether (6) has arrived: it does not know, then, whether $B$ knows. A confirmation message would transfer the uncertainty to $B$, and a confirmation of the confirmation would bring it back to $A$. The reader will already suspect that the ladder has no end. The suspicion is well founded, and it can be turned into a theorem.

**Proposition.** Suppose that every message can be lost. There is no protocol in which $A$ and $B$ decide whether to use the key in such a way that, in every execution, both of them use it or neither does, that nobody uses it if no message arrives, and that in some execution both use it.

*Proof.* If the protocol existed, let us choose, among the executions in which both use the key, one with the least number $m$ of messages arrived, where $m \geq 1$ by the second condition. Consider the execution equal to the previous one up to the sending of the last message that arrived, in which this message and all the following ones are lost. The sender has received the same messages in both, cannot tell them apart and uses the key; by the first condition the other uses it too. In this execution, however, $m - 1$ messages have arrived, against the choice of $m$. ∎

The proof is a descent: from every good execution a shorter one is obtained, and a sequence of natural numbers cannot go down forever. Joseph Halpern and Yoram Moses showed in 1990 that the obstacle is **common knowledge**: for two parties to act in agreement each must know, must know that the other knows, must know that the other knows that it knows, and so on without end, and a network that can lose messages never produces this state. Every message adds a storey to the tower, and the tower has no top, like the regress by which Lewis Carroll’s Tortoise forces Achilles to add one premise after another. An authentication protocol reaches only a finite level. The properties of the laboratory respect the limit, because each concerns only one of the participants: when $B$ concludes, $A$ has done its part.

## Meaning and limits of the result {#limiti}

The gain in the number of keys has two costs. The first is the position of $S$, which knows all the session keys, can read every conversation and, if it stops, prevents new ones from beginning. It is a trusted component in the precise sense of the word, and the absence of attacks holds as long as it behaves well; the mutual friend who writes the letters of introduction could also read them all. The second is the clock: with the nonce each relied on a number it generated itself, with the time it relies on a measurement that someone else can alter, and whoever sets $B$’s clock back makes the tickets of that time valid again. A clock that runs fast is dangerous too, as Li Gong observed in 1992: a message dated in the future can be held back and delivered when the receiver will judge it recent, and resetting the clock to the right time does not cancel the messages already sent. Synchronization must therefore be protected in its turn, and the problem of trust, moved from the key to the clock, starts again one level further down.

Outside the model remain the users’ passwords, from which Kerberos derives the key between $A$ and the first server. If the password is weak, a message encrypted with that key lets the adversary try the commonest passwords on its own, without the network noticing.

## Question: What the server sees {#server}

An organization adopts the Kerberos protocol and fears that the server $S$, while answering every request correctly, keeps a copy of the keys. Which of the properties verified in the second program suffers from this, and what change of design would take this possibility away from $S$?

```risposta
A server that answers correctly and keeps the keys leaves authentication intact, because the messages between $A$ and $B$ are still composed by them. What fails is the secrecy of $K_{ab}$ with respect to $S$, and with it that of everything the two write to each other. The program does not declare it: `secret Kab between A, B` concerns the adversary $E$, and the server is supposed to be honest.

To exclude $S$ the key must arise from $A$ and $B$ alone. This is what the exchange of Diffie and Hellman obtains, in which each contributes a number that it does not transmit, and the third party is asked only to guarantee to whom a public key belongs. Trust is reduced without disappearing: a dishonest third party can still attest what is false, and in this way place itself in the middle, but it must act during the exchange and leaves a trace.
```

## Problem: The window of validity {#finestra_ora}

Every clock in the network deviates from the true time by at most $\delta$, and a message takes at most a time $D$ to arrive. $A$ writes in a message the time $T$ of its own clock, and $B$ accepts it if the difference between its own clock and $T$ lies in a certain interval. Let the reader determine the smallest interval with which $B$ never rejects a legitimate message; show for how long a copy is still accepted; and compute how many messages $B$ must remember if it receives 50 a second, with $\delta = 2$ minutes and $D = 1$ minute.

```svolgimento
Let $t_0$ be the true instant of the sending and $t_1$ that of the arrival, with $0 \leq t_1 - t_0 \leq D$. The time written by $A$ lies between $t_0 - \delta$ and $t_0 + \delta$, the one read by $B$ between $t_1 - \delta$ and $t_1 + \delta$. The difference $d$ therefore satisfies

$$-2\delta \leq d \leq D + 2\delta$$

and both ends are reached, so that the interval cannot be narrowed. With the given values it lies between $-4$ and $5$ minutes, and 5 minutes is also the deviation that Kerberos allows when nothing else is configured.

A copy delivered at the instant $t_2$ is accepted only if the clock of $B$ exceeds $T$ by at most $D + 2\delta$. Since that clock shows at least $t_2 - \delta$, and $T$ is at most $t_0 + \delta$, we have

$$t_2 - t_0 \leq D + 4\delta$$

that is, 9 minutes.

$B$ can forget a message when its own clock exceeds $T + D + 2\delta$. The message may have reached it when the clock showed $T - 2\delta$, and the memory therefore lasts at most $D + 4\delta = 540$ seconds. With 50 messages per second there must be room for $50 \cdot 540 = 27000$ of them.
```

## Exercise: Freshness without a clock {#senza_ora}

In the program $B$ sends its own nonce before any other message, and yet an old key is still enough to deceive it. Let the reader change the protocol so that $B$ recognizes a recent ticket, without resorting to the time and without adding messages.

```inizio
// A ticket that B cannot date, although it put its own challenge at the beginning.

// The two honest participants.
agent A, B;
// The server that generates the key.
server S;
// The number by which A recognises a recent answer.
nonce Na by A;
// The number generated by B before any other message.
nonce Nb by B;
// The session key.
key Kab by S;

// B communicates its own number.
B -> A : Nb;
// A asks for a key to speak with B.
A -> S : A, B, Na;
// The server delivers the key and the ticket.
S -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);
// A forwards the ticket and answers B.
A -> B : {Kab, A}shared(B, S), {Nb}Kab;

// The adversary has recorded a past execution and knows its key.
leaked Kab;
// The key accepted by B remains secret.
secret Kab between A, B;
// When B concludes, A has answered its number.
B authenticates A on Nb;
```
```soluzione
// A ticket that contains the number of B, and that B recognises as recent.

// The two honest participants.
agent A, B;
// The server that generates the key.
server S;
// The number by which A recognises a recent answer.
nonce Na by A;
// The number generated by B before any other message.
nonce Nb by B;
// The session key.
key Kab by S;

// B communicates its own number.
B -> A : Nb;
// A transmits it to the server together with the request.
A -> S : A, B, Na, Nb;
// The server closes it in the ticket.
S -> A : {Na, B, Kab, {Kab, A, Nb}shared(B, S)}shared(A, S);
// B finds in the ticket the number that it generated.
A -> B : {Kab, A, Nb}shared(B, S), {Nb}Kab;

// The adversary has recorded a past execution and knows its key.
leaked Kab;
// The key accepted by B remains secret.
secret Kab between A, B;
// When B concludes, A has answered its number.
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key Kab by S;
B -> A : Nb;
A -> S : A, B, Na, Nb;
S -> A : {Na, B, Nb, Kab, {Kab, A}shared(B, S)}shared(A, S);
A -> B : {Kab, A}shared(B, S), {Nb}Kab;
leaked Kab;
secret Kab between A, B;
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key Kab by S;
B -> A : Nb;
A -> S : A, B, Na;
S -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);
A -> B : {Kab, A}shared(B, S), {A, B, Nb}Kab;
leaked Kab;
secret Kab between A, B;
B authenticates A on Nb;
```
```suggerimento
$B$ can trust only what the server has closed for it. That part must contain something recent for $B$.
```
```suggerimento
The server knows the number of $B$ only if $A$ passes it on. Needham and Schroeder corrected the protocol in this way in 1987.
```
```regola messaggi=4
The protocol must keep four messages.
```
```regola vieta="\btime\b"
The solution must not use the time.
```
