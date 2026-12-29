---
titolo: Messages that cannot be opened
obiettivo: Recognise the danger of handling a part that cannot be read, establish when two messages can be exchanged for one another, and prove a protocol correct for any number of sessions.
simbolo: scambio
fonti: T. Y. C. Woo, S. S. Lam, Authentication for Distributed Systems, 1992 | T. Y. C. Woo, S. S. Lam, A Lesson on Authentication Protocol Design, 1994 | R. Anderson, R. Needham, Programming Satan’s Computer, 1995 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | J. Clark, J. Jacob, A Survey of Authentication Protocol Literature, 1997 | L. C. Paulson, The Inductive Approach to Verifying Cryptographic Protocols, 1998 | J. Heather, G. Lowe, S. Schneider, How to Prevent Type Flaw Attacks on Security Protocols, 2000 | J. A. Robinson, A Machine-Oriented Logic Based on the Resolution Principle, 1965
---
In the Kerberos exchange $A$ receives a ticket it cannot open and hands it to $B$, which holds its key. Let us turn the situation around: what happens if the closed box reaches precisely the one who must decide, and that one, to know what it contains, has to ask someone else to open it? Thomas Woo and Simon Lam published in 1992 a protocol built this way. Its aim is limited: $B$, for instance a computer accessed over the network, wants to ascertain the presence of $A$, with whom it shares no key. Each of the two shares one with the server $S$, to which $B$ passes the answer of $A$ to have it translated.

$$A \to B : A$$

$$B \to A : N_b$$

$$A \to B : \{N_b\}_{k_{AS}}$$

$$B \to S : \{A, \{N_b\}_{k_{AS}}\}_{k_{BS}}$$

$$S \to B : \{N_b\}_{k_{BS}}$$

Between 1994 and 1995 two successive corrections were proposed, and the first introduced a flaw the original did not have. Ross Anderson and Roger Needham made use of the case in an essay whose title compares the design of protocols to programming a computer entrusted to Satan, which answers wrongly at the worst possible moment. The image is more precise than it looks. An ordinary program must work for the inputs that happen to come along; a protocol must work also for inputs chosen by someone who knows the program and is looking for the point where it gives way. We shall follow the two corrections, draw a general criterion from them, and finally prove the correctness of the last version.

## An answer that names nobody {#nomi}

Message (5) tells $B$ that somebody has closed $N_b$ with their own key, and is silent on who it was. Martín Abadi derived an attack from this, which Woo and Lam acknowledged in 1994. The adversary $E$ is also a user of the network, and shares the key $k_{ES}$ with the server. It asks $B$ to log in twice at the same moment, once under the name of $A$ and once under its own, and receives two numbers, $N_1$ for the supposed $A$ and $N_2$ for itself. In its own session it answers with $\{N_1\}_{k_{ES}}$. $B$, which cannot read it, passes it to the server as the answer of $E$; the server opens it with the key of $E$ and returns $\{N_1\}_{k_{BS}}$, in which $B$ finds the number it had assigned to $A$. What linked the challenge of $B$ to the answer of the server was only nearness in time, which whoever controls the network can alter.

Abadi and Needham proposed to add to the answer the name that was missing:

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

The attack found by the search is shorter than the previous one, and neither $A$ nor $S$ takes part in it. John Clark and Jeremy Jacob described it in 1997. For $B$, message (3) is an object of which it can check nothing, an empty slot in which it accepts any term whatever. $E$ puts in it $N_b$, which it has just received in the clear. $B$ puts the name of $A$ in front of it, closes everything with its own key and obtains $\{A, N_b\}_{k_{BS}}$: this is (6), which $E$ hands back to it as though it came from the server. $B$ has manufactured by itself the proof it was waiting for.

```figura nome=sostituzione
The attack on the first correction. In amber the messages composed by B, in red those sent by the adversary, in ice the server, which receives nothing.
```

In the protocol of 1992 this road was closed: (4) contains two terms and (5) only one, and no choice of $E$ makes them equal. By adding a name to (5), the correction gave the two messages the same form. Here lies the more general lesson, and it is worth stating with care. Whoever receives a closed part recognizes it by its form, exactly as a formal system recognizes its strings: it looks at how many terms it contains and of what kind they are, and cannot know who composed it or with what intention. Two messages of the same form are, for the receiver, the same message. Multiplying names is not enough: if every closed part carried $A$, $B$ and $N_b$, the server would receive $\{A, B, x\}_{k_{BS}}$, where $x$ is the part that $B$ cannot open, would answer with $\{A, B, N_b\}_{k_{BS}}$, and the attack would succeed in the same way.

Woo and Lam, re-examining their own mistake, had formulated a more demanding rule, the **principle of full information**: every closed part contains everything its composer has learnt up to that moment. When it writes to the server $B$ also knows $N_b$, and must therefore add it:

$$B \to S : \{A, B, N_b, \{A, B, N_b\}_{k_{AS}}\}_{k_{BS}}$$

$$S \to B : \{A, B, N_b\}_{k_{BS}}$$

Message (7) has four terms and (8) three, the two forms no longer overlap, and against this version the search finds no attacks.

## When two messages can be exchanged for one another {#unificazione}

The remark about form can be made mechanical. Let us write each closed part as its sender composes it and as its receiver expects it, with a variable at the points that can change. A variable that stands for a name or a number admits only values of its own kind, while $x$, which stands for a part that cannot be opened, admits any term. Two parts closed with the same key can be exchanged when there is a choice of values that makes them equal, that is, when they are **unifiable**. A procedure that always answers this question was published by John Alan Robinson in 1965, and is one of the foundations of automated theorem proving and of logic programming. Let the reader try to fill in the right-hand column before reading it.

| Closed by $B$ for the server | Expected by $B$ | Can they be exchanged? |
|---|---|---|
| $\{A, x\}$ | $\{N_b\}$ | no, the number of terms is different |
| $\{A, x\}$ | $\{A, N_b\}$ | yes, with $x = N_b$ |
| $\{A, B, x\}$ | $\{A, B, N_b\}$ | yes, with $x = N_b$ |
| $\{A, B, N_b, x\}$ | $\{A, B, N_b\}$ | no, the number of terms is different |
| $\{A, x\}$ | $\{N_b, A\}$ | no, a name is not a number |

Two unifiable parts do not always entail an attack; if they are not unifiable, one can never take the place of the other. The criterion is therefore lopsided like a sieve: it lets too much through, and what it holds back it holds with certainty. It presupposes that a name can be told from a number, and the assumption can be guaranteed: James Heather, Gavin Lowe and Steve Schneider proved in 2000 that, if the honest participants accompany every field with a label declaring its kind, no attack can rest on exchanging one kind for another.

## To whom A was speaking {#destinatario}

Abadi and Needham observed that, with the name in (6), closing (4) no longer serves any purpose, and they removed it:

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

This time $A$ takes part. It has chosen to connect to $E$, who at the same moment presents itself to $B$ under its name and puts to it the challenge of $B$ as though it were its own. $A$ answers in good faith, and the answer travels the expected road up to the server. The attack was described by Anderson and Needham in 1995, and the reader of the first lesson will recognize it: it repeats the structure of Lowe’s, with a server along the way.

The simplified version keeps a weaker guarantee, which Lawrence Paulson proved with the Isabelle proof assistant: when $B$ concludes, $A$ has really closed that number. $B$ therefore knows that $A$ is present, and does not know to whom $A$ was speaking. To grant access the stronger property is needed, and it is obtained by bringing the name of the receiver into what $A$ closes:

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

The outcome concerns one session for each participant, and with two the states exceed the maximum the laboratory visits. A machine exploring states one by one will never reach the end; to deal with all of them at once one has to step out of the search and reason about the system from outside. Let us suppose, as in the laboratory, that cryptography is perfect, that names and numbers are not confused and that $S$ follows the rules. Let us also admit that every user opens as many sessions as it likes, with anybody, now presenting itself and now checking who presents itself.

**Proposition.** Let $A$ and $B$ be honest and distinct. If $B$ concludes with the number $N_b$ believing it is talking to $A$, then $A$ has answered that number in a session it had opened with $B$. To distinct conclusions of $B$ correspond distinct answers of $A$.

*Proof.* No message contains $k_{AS}$ or $k_{BS}$ among its terms, and the adversary therefore cannot derive them. By the proposition of the first lesson, $E$ can send a part closed with one of these keys only if it was contained in a message already heard; whoever sent it first, then, composed it, and possessed the key.

$B$ concludes when it receives $\{N_b, A\}_{k_{BS}}$, which was composed by $B$ or by $S$. According to (10) the parts closed by $B$ begin with a name, while $N_b$ is a number: $S$ composed it. According to (11) and (12), $S$ had then opened $\{B, N_b\}_{k_{AS}}$, which was composed by $A$ or by $S$. The parts closed by $S$ end with a name, and this one ends with a number: $A$ composed it, and according to (10) it writes in it the name of the one with whom it opened the session and the number it received from that one. Finally $B$ generates a fresh number for every session, and every answer of $A$ contains only one, so that two conclusions cannot derive from the same answer. ∎

The proof traces the history of a message back as a detective traces a chain of clues, and every link is a property of form: who begins with a name, who ends with a number. In particular it makes use of the order of the terms in (12). If the server wrote first the name and then the number, its answer would have the same form as what $B$ closes when it is $B$ that presents itself to $A$, and the second paragraph would not stand. The laboratory does not notice, because in the program each plays only one part; the first exercise shows the resulting attack. An explicit label costs a few bytes, and declares in the message the condition that the order leaves implicit.

## Meaning and limits of the result {#limiti}

The proposition assumes an honest server, which can make $B$ believe anything. The guarantee moreover holds for the moment at which (12) arrives: the messages that follow are protected by no key, and whoever controls the network can wait for the conclusion and take the place of $A$. Anderson and Needham conclude that for some uses the complete correction may be superfluous. To extend the guarantee to the rest of the conversation the exchange must also produce a key, and that is the subject of the next lesson.

## Question: The copied bid {#offerta}

In a tender every bidder closes its bid with the public key of $B$, who runs the tender, then signs the closed part and sends it: $A \to B : \{\{bid\}_{pk(B)}\}_{sk(A)}$. The adversary $E$ takes part in the tender and cannot read the bid of $A$, but would like to submit an identical one. How can it succeed, which property goes missing, and how must the message be changed?

```risposta
The signature of $A$ opens with $pk(A)$, which everybody holds. $E$ extracts from it $\{bid\}_{pk(B)}$, which it cannot read, puts its own signature on it and sends it to $B$, who receives two equal bids, both regularly signed. The bid of $A$ has remained secret to $E$, and each signature comes from the one who declares to have made it: the properties of secrecy and of authentication are safe. What is missing is the certainty that the signer knows what it has signed. $E$ has signed a closed box, like someone who puts their name to a letter without having read it.

Abadi and Needham make this the fifth of their principles, and illustrate it with an international recommendation, X.509, which had the same flaw. The remedy consists in signing first and closing afterwards: $\{\{bid, B\}_{sk(A)}\}_{pk(B)}$. To remove the signature $E$ would have to open the closed part, and it cannot. The name of $B$ in turn prevents $B$ from presenting elsewhere, as if addressed to others, the bid signed by $A$.
```

## Problem: An encoding without ambiguity {#codifica}

The terms of a message are transmitted as a sequence of bytes. Let the reader prove that, writing the fields one after another, a sequence of $n$ bytes corresponds to $2^{n-1}$ different ways of dividing it into non-empty fields, and that, writing before every field its length in two bytes, the division is unique.

In the protocol of Otway and Rees $A$ sends $\{N_a, M, A, B\}_{k_{AS}}$, where $M$ is a number also transmitted in the clear, and expects to receive $\{N_a, K\}_{k_{AS}}$. Clark and Jacob consider the case in which $M$ takes 4 bytes, a name 2 and the key $K$ 8. Describe the attack and say whether the second way of writing prevents it. Answer the same question for the attack of the first program, with a number $N_b$ of 16 bytes and a cipher that turns a block of 16 bytes into another of 16.

```svolgimento
Between $n$ consecutive bytes there are $n - 1$ positions, and in each of them there may or may not be a boundary between two fields. The choices are independent and give $2^{n-1}$ divisions.

With the lengths, the first two bytes say how many of the following ones form the first field, and hence where the second begins. By induction on the number of the fields the whole division is determined. Every field can contain up to $2^{16} - 1 = 65535$ bytes.

Without lengths, $M$, $A$ and $B$ take together $4 + 2 + 2 = 8$ bytes, as many as the key. $E$ returns to $A$ the part that $A$ itself has closed, and $A$ finds in it $N_a$ followed by 8 bytes that it takes for $K$, although they have travelled in the clear. With the lengths $A$ reads after $N_a$ a field of 4 bytes where it expects one of 8, and rejects the message. The laboratory supposes a way of writing of this kind when it regards two sequences with a different number of terms as different.

Against the first program the lengths are not enough. $\{N_b\}_{k_{AS}}$ takes 16 bytes like $N_b$, and in both cases $B$ receives a field of the expected length; it closes it after the name of $A$, and obtains the same bytes as the answer of the server. A label is needed that distinguishes a number from a closed part. If $E$ sends $N_b$ with its own label $B$ rejects it; if it writes there that of a closed part, the label remains in what $B$ closes, and the result is different from the answer that $B$ expects.
```

## Exercise: The two parts of B {#due_parti}

In the program $B$ plays two parts at the same time: it presents itself to $A$, answering its number, and checks who presents itself to it. Omitted for brevity is the request with which $A$ would have the server check the answer of $B$. The search finds an attack in which $A$ takes no part. Let the reader change the protocol so that the property holds, without adding messages.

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
It pays to follow the attack and look for who composed the part that $B$ receives last.
```
```suggerimento
The table in the lesson says when two parts closed with the same key can be exchanged. Here they are the one $B$ sends to $A$ and the one it receives from the server.
```
```regola messaggi=8
The protocol must keep eight messages.
```

## Exercise: For whom the key is {#per_chi}

Abadi and Needham showed that the protocol of Otway and Rees, with which a server distributes a key, can be lightened by sending the requests in the clear. In the program the simplification goes too far: $A$ receives through $B$ a part that $B$ could not read, and the search finds an attack in four messages. Let the reader correct the protocol leaving the requests in the clear.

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
In the attack $E$ asks the server for a key for itself and for $A$. It pays to look at what, in the part closed for $A$, would allow one to notice it.
```
```suggerimento
Requests in the clear can be altered, the answers of the server cannot. What the server believed it was doing must therefore be found in the answers.
```
```regola messaggi=4
The protocol must keep four messages.
```
```regola vieta="(A\s*->\s*B|A\s*->\s*S|B\s*->\s*S)\s*:[^;]*\{"
The requests must remain in the clear.
```
