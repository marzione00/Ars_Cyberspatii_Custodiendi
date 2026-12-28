---
titolo: Messages that cannot be opened
obiettivo: Recognise the danger of handling a part that cannot be read, establish when two messages can be exchanged for one another, and prove a protocol correct for any number of sessions.
simbolo: scambio
fonti: T. Y. C. Woo, S. S. Lam, Authentication for Distributed Systems, 1992 | T. Y. C. Woo, S. S. Lam, A Lesson on Authentication Protocol Design, 1994 | R. Anderson, R. Needham, Programming Satan’s Computer, 1995 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | J. Clark, J. Jacob, A Survey of Authentication Protocol Literature, 1997 | L. C. Paulson, The Inductive Approach to Verifying Cryptographic Protocols, 1998 | J. Heather, G. Lowe, S. Schneider, How to Prevent Type Flaw Attacks on Security Protocols, 2000 | J. A. Robinson, A Machine-Oriented Logic Based on the Resolution Principle, 1965
---
In the exchange of Kerberos $A$ receives a ticket that it cannot open and delivers it to $B$, who holds its key. In 1992 Thomas Woo and Simon Lam published a protocol in which the closed part reaches the one who has to decide, and who depends on somebody else to know its content. The purpose is limited: $B$, for example a computer that is accessed from the network, wants to ascertain the presence of $A$, with whom it shares no key. Each of the two shares one with the server $S$, to which $B$ passes the answer of $A$ to have it translated.

$$A \to B : A$$

$$B \to A : N_b$$

$$A \to B : \{N_b\}_{k_{AS}}$$

$$B \to S : \{A, \{N_b\}_{k_{AS}}\}_{k_{BS}}$$

$$S \to B : \{N_b\}_{k_{BS}}$$

Between 1994 and 1995 two corrections were proposed, one after the other, and the first introduced a flaw that the original did not have. Ross Anderson and Roger Needham used the case in an essay whose title compares the design of protocols to the programming of a computer entrusted to Satan, which gives wrong answers at the worst moment. This lesson follows the two corrections, derives a general criterion from them and proves the last version correct.

## An answer that names nobody {#nomi}

Message (5) tells $B$ that somebody has closed $N_b$ with their own key, and is silent on who it was. Martín Abadi derived an attack from this, which Woo and Lam acknowledged in 1994. The adversary $E$ is also a user of the network, and shares the key $k_{ES}$ with the server. It asks $B$ to be admitted twice at the same moment, once under the name of $A$ and once under its own, and receives two numbers, $N_1$ for the supposed $A$ and $N_2$ for itself. In its own session it answers with $\{N_1\}_{k_{ES}}$. $B$, who cannot read it, passes it to the server as the answer of $E$; the server opens it with the key of $E$ and returns $\{N_1\}_{k_{BS}}$, where $B$ finds the number it had assigned to $A$. The only link between the question of $B$ and the answer of the server was their closeness in time, which whoever controls the network can alter.

Abadi and Needham proposed to add the missing name to the answer:

$$S \to B : \{A, N_b\}_{k_{BS}}$$

```esempio vista=deduction
// The protocol of Woo and Lam with the first correction: the answer of the server contains the name of A.

// The two honest participants, who share no key.
agent A, B;
// The server, which shares a key with each of the two.
server S;
// The number by which B puts to the test whoever presents itself.
nonce Nb by B;

// A declares its own name.
A -> B : A;
// B sends it the number.
B -> A : Nb;
// A returns it closed with the key it shares with the server.
A -> B : {Nb}shared(A, S);
// B passes to the server what it has received, without being able to read it.
B -> S : {A, {Nb}shared(A, S)}shared(B, S);
// The server opens the answer of A and tells B its content and its author.
S -> B : {A, Nb}shared(B, S);

// When B concludes, A has answered B with the same number.
B authenticates A on Nb;
```
```uscita
B authenticates A on Nb | attacco 5
```

## A part that accepts anything {#parte_chiusa}

The attack found by the search is shorter than the previous one, and neither $A$ nor $S$ takes part in it. John Clark and Jeremy Jacob described it in 1997. For $B$ message (3) is an object of which it can check nothing, and in its place it accepts any term. $E$ puts there $N_b$, which it has just received in the clear. $B$ sets the name of $A$ before it, closes everything with its own key and obtains $\{A, N_b\}_{k_{BS}}$: this is (6), which $E$ hands back to $B$ as if it came from the server.

```figura nome=sostituzione
The attack on the first correction. In amber the messages composed by B, in red those sent by the adversary, in ice blue the server, which receives nothing.
```

In the protocol of 1992 this way was closed: (4) contains two terms and (5) only one, and no choice of $E$ makes them equal. By adding a name to (5), the correction gave the two messages the same form. Multiplying the names is not enough: if every closed part carried $A$, $B$ and $N_b$, the server would receive $\{A, B, x\}_{k_{BS}}$, where $x$ is the part that $B$ cannot open, it would answer with $\{A, B, N_b\}_{k_{BS}}$, and the attack would succeed in the same way.

Woo and Lam, re-examining their own error, had formulated a more demanding rule, the **principle of full information**: every closed part contains all that its author has learned up to that moment. When $B$ writes to the server it also knows $N_b$, and must therefore add it:

$$B \to S : \{A, B, N_b, \{A, B, N_b\}_{k_{AS}}\}_{k_{BS}}$$

$$S \to B : \{A, B, N_b\}_{k_{BS}}$$

Message (7) has four terms and (8) has three, and the search finds no attacks against this version.

## When two messages can be exchanged for one another {#unificazione}

The reasoning can be made mechanical by writing every closed part as its sender composes it and as its receiver expects it, with a variable at the points that can change. A variable that stands for a name or for a number admits only values of its own kind, while $x$, which stands for a part that cannot be opened, admits any term. Two parts closed with the same key can be exchanged when there is a choice of the values that makes them equal, that is, when they are **unifiable**. A procedure that always answers this question was published by John Alan Robinson in 1965, and is one of the foundations of automated theorem proving and of logic programming.

| Closed by $B$ for the server | Expected by $B$ | Can they be exchanged? |
|---|---|---|
| $\{A, x\}$ | $\{N_b\}$ | no, the number of terms is different |
| $\{A, x\}$ | $\{A, N_b\}$ | yes, with $x = N_b$ |
| $\{A, B, x\}$ | $\{A, B, N_b\}$ | yes, with $x = N_b$ |
| $\{A, B, N_b, x\}$ | $\{A, B, N_b\}$ | no, the number of terms is different |
| $\{A, x\}$ | $\{N_b, A\}$ | no, a name is not a number |

Two unifiable parts do not always entail an attack; if they are not unifiable, the one can never take the place of the other. The criterion presupposes that a name can be told from a number, and the assumption can be guaranteed: James Heather, Gavin Lowe and Steve Schneider proved in 2000 that, if the honest participants accompany every field with a label that declares its kind, no attack can rest on the exchange of one kind for another.

## To whom A was speaking {#destinatario}

Abadi and Needham observed that, with the name in (6), closing (4) is no longer of use, and removed it:

$$B \to S : A, B, \{N_b\}_{k_{AS}}$$

Now $B$ closes nothing, and the previous attack no longer takes place. Another one remains.

```esempio vista=beliefs
// The version simplified by Abadi and Needham: B forwards the answer of A without closing it.

// The two honest participants.
agent A, B;
// The server.
server S;
// The number by which B puts to the test whoever presents itself.
nonce Nb by B;

// A declares its own name.
A -> B : A;
// B sends it the number.
B -> A : Nb;
// A returns it closed with the key it shares with the server.
A -> B : {Nb}shared(A, S);
// B forwards the answer in the clear, with the two names.
B -> S : A, B, {Nb}shared(A, S);
// The server declares to B who has answered the number.
S -> B : {A, Nb}shared(B, S);

// When B concludes, A has answered B with the same number.
B authenticates A on Nb;
```
```uscita
B authenticates A on Nb | attacco 8
```

This time $A$ takes part. It has chosen to connect to $E$, who at the same moment presents itself to $B$ under the name of $A$ and puts to $A$ the question of $B$ as if it were its own. $A$ answers in good faith, and the answer follows the intended road to the server. The attack was described by Anderson and Needham in 1995, and repeats the structure of that of Lowe.

The simplified version keeps a weaker guarantee, which Lawrence Paulson proved with the assistant Isabelle: when $B$ concludes, $A$ has indeed closed that number. $B$ knows therefore that $A$ is present, and does not know to whom $A$ was speaking. To grant access the stronger property is needed, and it is obtained by letting the name of the addressee into what $A$ closes:

$$A \to B : \{B, N_b\}_{k_{AS}}$$

$$B \to S : A, \{B, N_b\}_{k_{AS}}$$

$$S \to B : \{N_b, A\}_{k_{BS}}$$

```esempio vista=beliefs
// The last version, by Anderson and Needham: A names the one it answers.

// The two honest participants.
agent A, B;
// The server.
server S;
// The number by which B puts to the test whoever presents itself.
nonce Nb by B;

// A declares its own name.
A -> B : A;
// B sends it the number.
B -> A : Nb;
// A returns it closed, together with the name of B.
A -> B : {B, Nb}shared(A, S);
// B forwards the answer in the clear.
B -> S : A, {B, Nb}shared(A, S);
// The server answers the one that A has named, and writes first the number and then the name.
S -> B : {Nb, A}shared(B, S);

// When B concludes, A has answered B with the same number.
B authenticates A on Nb;
```
```uscita
B authenticates A on Nb | nessuno
```

## A proof for every number of sessions {#dimostrazione}

The outcome concerns one session for each participant, and with two the states exceed the maximum that the laboratory visits. A proof deals with all of them together. It supposes, as the laboratory does, that cryptography is perfect, that names and numbers are not confused and that $S$ follows the rules. It also admits that every user opens as many sessions as it wants, with anybody, now presenting itself and now verifying who presents itself.

**Proposition.** Let $A$ and $B$ be honest and distinct. If $B$ concludes with the number $N_b$ believing that it is speaking with $A$, then $A$ has answered that number in a session that it had opened with $B$. To distinct conclusions of $B$ correspond distinct answers of $A$.

*Proof.* No message contains $k_{AS}$ or $k_{BS}$ among its terms, and the adversary cannot therefore derive them. By the proposition of the first lesson, $E$ can send a part closed with one of these keys only if it was contained in a message already heard; whoever sent it first has therefore composed it, and held the key.

$B$ concludes when it receives $\{N_b, A\}_{k_{BS}}$, which has been composed by $B$ or by $S$. According to (10) the parts closed by $B$ begin with a name, while $N_b$ is a number: it was composed by $S$. According to (11) and (12) $S$ had then opened $\{B, N_b\}_{k_{AS}}$, which has been composed by $A$ or by $S$. The parts closed by $S$ end with a name, and this one ends with a number: it was composed by $A$, who according to (10) writes there the name of the one with whom it has opened the session and the number received from it. Finally, $B$ generates a new number for every session, and every answer of $A$ contains only one, so that two conclusions cannot derive from the same answer. ∎

The proof makes use of the order of the terms in (12). If the server wrote first the name and then the number, its answer would have the same form as what $B$ closes when it presents itself to $A$, and the second paragraph would not hold. The laboratory does not notice, because in the program each one plays a single part; the first exercise shows the attack that results. An explicit label costs a few bytes, and declares in the message the condition that the order leaves implied.

## Meaning and limits of the result {#limiti}

The proposition supposes that the server is honest, since it can make $B$ believe anything. The guarantee holds moreover for the moment in which (12) arrives: the messages that follow are not protected by any key, and whoever controls the network can wait for the conclusion and take the place of $A$. Anderson and Needham infer that for some uses the complete correction may be superfluous. To extend the guarantee to the rest of the conversation, the exchange must also produce a key.

## Question: The copied bid {#offerta}

In a tender every competitor closes its bid with the public key of $B$, who has called it, then signs the closed part and sends it: $A \to B : \{\{bid\}_{pk(B)}\}_{sk(A)}$. The adversary $E$ takes part in the tender and cannot read the bid of $A$, but would like to submit an equal one. Say how it can succeed, which property fails, and how the message should be changed.

```risposta
The signature of $A$ opens with $pk(A)$, which everybody holds. $E$ extracts from it $\{bid\}_{pk(B)}$, which it cannot read, puts its own signature on it and sends it to $B$, who receives two equal bids, both regularly signed. The bid of $A$ has remained secret to $E$, and each signature comes from the one who declares to have made it: the properties of secrecy and of authentication are safe. What is missing is the certainty that the signer knows what it has signed.

Abadi and Needham make this the fifth of their principles, and illustrate it with an international recommendation, X.509, which had the same flaw. The remedy consists in signing first and closing afterwards: $\{\{bid, B\}_{sk(A)}\}_{pk(B)}$. To remove the signature $E$ would have to open the closed part, and it cannot. The name of $B$ in turn prevents $B$ from presenting elsewhere, as if addressed to others, the bid signed by $A$.
```

## Problem: An encoding without ambiguity {#codifica}

The terms of a message are transmitted as a sequence of bytes. Prove that, when the fields are written one after the other, a sequence of $n$ bytes corresponds to $2^{n-1}$ different ways of dividing it into non-empty fields. Prove that, when the length of every field is written before it in two bytes, the division is unique.

In the protocol of Otway and Rees $A$ sends $\{N_a, M, A, B\}_{k_{AS}}$, where $M$ is a number also transmitted in the clear, and expects to receive $\{N_a, K\}_{k_{AS}}$. Clark and Jacob consider the case in which $M$ takes 4 bytes, a name 2 and the key $K$ 8. Describe the attack and say whether the second way of writing prevents it. Answer the same question for the attack on the first program, with a number $N_b$ of 16 bytes and a cipher that transforms a block of 16 bytes into another one of 16.

```svolgimento
Between $n$ consecutive bytes there are $n - 1$ positions, and in each of them there may or may not be a boundary between two fields. The choices are independent and give $2^{n-1}$ divisions.

With the lengths, the first two bytes say how many of the following ones form the first field, and hence where the second begins. By induction on the number of the fields the whole division is determined. Every field can contain up to $2^{16} - 1 = 65535$ bytes.

Without lengths, $M$, $A$ and $B$ take together $4 + 2 + 2 = 8$ bytes, as many as the key. $E$ returns to $A$ the part that $A$ itself has closed, and $A$ finds in it $N_a$ followed by 8 bytes that it takes for $K$, although they have travelled in the clear. With the lengths $A$ reads after $N_a$ a field of 4 bytes where it expects one of 8, and rejects the message. The laboratory supposes a way of writing of this kind when it regards two sequences with a different number of terms as different.

Against the first program the lengths are not enough. $\{N_b\}_{k_{AS}}$ takes 16 bytes like $N_b$, and in both cases $B$ receives a field of the expected length; it closes it after the name of $A$, and obtains the same bytes as the answer of the server. A label is needed that distinguishes a number from a closed part. If $E$ sends $N_b$ with its own label $B$ rejects it; if it writes there that of a closed part, the label remains in what $B$ closes, and the result is different from the answer that $B$ expects.
```

## Exercise: The two parts of B {#due_parti}

In the program $B$ plays two parts at the same time: it presents itself to $A$, answering its number, and verifies who presents itself to $B$. For brevity the request with which $A$ would have the server check the answer of $B$ is omitted. The search finds an attack in which $A$ takes no part. Change the protocol so that the property holds, without adding messages.

```inizio
// B presents itself to A and, at the same time, verifies who presents itself to it.

// The two honest participants.
agent A, B;
// The server.
server S;
// The number by which A puts B to the test.
nonce Na by A;
// The number by which B puts A to the test.
nonce Nb by B;

// B presents itself to A.
B -> A : B;
// A presents itself to B.
A -> B : A;
// B sends its own number.
B -> A : Nb;
// A sends its own.
A -> B : Na;
// B answers the number of A, and names A.
B -> A : {A, Na}shared(B, S);
// A answers the number of B, and names B.
A -> B : {B, Nb}shared(A, S);
// B forwards the answer of A to the server.
B -> S : A, {B, Nb}shared(A, S);
// The server declares to B who has answered.
S -> B : {A, Nb}shared(B, S);

// When B concludes, A has answered B with the same number.
B authenticates A on Nb;
```
```soluzione
// The answer of the server cannot be confused with the one that B sends to A.

// The two honest participants.
agent A, B;
// The server.
server S;
// The number by which A puts B to the test.
nonce Na by A;
// The number by which B puts A to the test.
nonce Nb by B;

// B presents itself to A.
B -> A : B;
// A presents itself to B.
A -> B : A;
// B sends its own number.
B -> A : Nb;
// A sends its own.
A -> B : Na;
// B writes first the name and then the number.
B -> A : {A, Na}shared(B, S);
// A answers the number of B, and names B.
A -> B : {B, Nb}shared(A, S);
// B forwards the answer of A to the server.
B -> S : A, {B, Nb}shared(A, S);
// The server writes first the number and then the name.
S -> B : {Nb, A}shared(B, S);

// When B concludes, A has answered B with the same number.
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
B -> A : B;
A -> B : A;
B -> A : Nb;
A -> B : Na;
B -> A : {Na, A}shared(B, S);
A -> B : {Nb, B}shared(A, S);
B -> S : A, {Nb, B}shared(A, S);
S -> B : {Nb, A}shared(B, S);
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
B -> A : B;
A -> B : A;
B -> A : Nb;
A -> B : Na;
B -> A : {A, B, Na}shared(B, S);
A -> B : {A, B, Nb}shared(A, S);
B -> S : A, {A, B, Nb}shared(A, S);
S -> B : {A, B, Nb}shared(B, S);
B authenticates A on Nb;
```
```suggerimento
Follow the attack and look for who has composed the part that $B$ receives last.
```
```suggerimento
The table of the lesson says when two parts closed with the same key can be exchanged. Here they are the one that $B$ sends to $A$ and the one it receives from the server.
```
```regola messaggi=8
The protocol must keep eight messages.
```

## Exercise: For whom the key is {#per_chi}

Abadi and Needham showed that the protocol of Otway and Rees, by which a server distributes a key, can be lightened by sending the requests in the clear. In the program the simplification goes too far: $A$ receives through $B$ a part that $B$ has not been able to read, and the search finds an attack in four messages. Correct the protocol, leaving the requests in the clear.

```inizio
// A server distributes a key on request, with a single passage for each participant.

// The two honest participants.
agent A, B;
// The server that generates the key.
server S;
// The number by which A recognises a recent answer.
nonce Na by A;
// The number by which B recognises a recent answer.
nonce Nb by B;
// The key to be distributed.
key K by S;

// A declares with whom it wants to speak.
A -> B : A, B, Na;
// B adds its own number and turns to the server.
B -> S : A, B, Na, Nb;
// The server closes the key for each of the two, with their number.
S -> B : {Na, K}shared(A, S), {Nb, K}shared(B, S);
// B delivers to A the part that it cannot open.
B -> A : {Na, K}shared(A, S);

// The key remains between the two participants.
secret K between A, B;
```
```soluzione
// The server writes beside the key the names of those for whom it is meant.

// The two honest participants.
agent A, B;
// The server that generates the key.
server S;
// The number by which A recognises a recent answer.
nonce Na by A;
// The number by which B recognises a recent answer.
nonce Nb by B;
// The key to be distributed.
key K by S;

// A declares with whom it wants to speak.
A -> B : A, B, Na;
// B adds its own number and turns to the server.
B -> S : A, B, Na, Nb;
// Every copy of the key carries the names of both.
S -> B : {Na, A, B, K}shared(A, S), {Nb, A, B, K}shared(B, S);
// B delivers to A the part that it cannot open.
B -> A : {Na, A, B, K}shared(A, S);

// The key remains between the two participants.
secret K between A, B;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key K by S;
A -> B : A, B, Na;
B -> S : A, B, Na, Nb;
S -> B : {Na, A, K}shared(A, S), {Nb, B, K}shared(B, S);
B -> A : {Na, A, K}shared(A, S);
secret K between A, B;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key K by S;
A -> B : A, B, Na;
B -> S : A, B, Na, Nb;
S -> B : {Na, B, K}shared(A, S), {Nb, K}shared(B, S);
B -> A : {Na, B, K}shared(A, S);
secret K between A, B;
```
```suggerimento
In the attack $E$ asks the server for a key for itself and for $A$. Consider what, in the part closed for $A$, would allow it to notice.
```
```suggerimento
The requests in the clear can be altered, the answers of the server cannot. What the server believed it was doing must therefore be found in the answers.
```
```regola messaggi=4
The protocol must keep four messages.
```
```regola vieta="(A\s*->\s*B|A\s*->\s*S|B\s*->\s*S)\s*:[^;]*\{"
The requests must remain in the clear.
```
