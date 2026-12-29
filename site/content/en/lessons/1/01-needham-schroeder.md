---
titolo: The Needham–Schroeder protocol
obiettivo: Establish what a protocol guarantees before an adversary who controls the network, and recognise an attack that leaves the cryptography intact.
simbolo: scambio
fonti: R. M. Needham, M. D. Schroeder, Using Encryption for Authentication in Large Networks of Computers, 1978 | D. Dolev, A. C. Yao, On the Security of Public Key Protocols, 1983 | M. Burrows, M. Abadi, R. Needham, A Logic of Authentication, 1989 | G. Lowe, An Attack on the Needham–Schroeder Public-Key Authentication Protocol, 1995 | G. Lowe, Breaking and Fixing the Needham–Schroeder Public-Key Protocol Using FDR, 1996 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | N. Durgin, P. Lincoln, J. Mitchell, A. Scedrov, Undecidability of Bounded Security Protocols, 1999 | M. Rusinowitch, M. Turuani, Protocol Insecurity with Finite Number of Sessions Is NP-complete, 2001 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §2.5.4
---
## Dialogue: Canon with a borrowed voice {#dialogo}

**Bob.** Alice, I have found a way to know for certain that I am talking to you, even through a tube that runs through anybody’s room.

**Alice.** The tube runs through Eve’s room, unless I am mistaken.

**Bob.** Eve’s or anybody else’s, it makes no difference. Each of us keeps a box of envelopes: an envelope for Bob can be sealed by anyone, but it can be opened only by Bob. You send me a number made up on the spot, together with your name, in an envelope for Bob. I send you back your number and add a number of my own, in an envelope for Alice. You send me back my number, in an envelope for Bob. Who else could know my number, if not whoever opened the envelope I had sealed for you?

**Alice.** Three envelopes, two numbers, and no envelope opened by the wrong hands. It sounds like a canon for two voices: you take up my phrase and carry it on, then I take up yours.

**Eve.** May I join in? A canon for two voices can bear a third one perfectly well, as long as it knows how to wait for its turn.

**Bob.** The third voice of a canon repeats the melody of the others. What I am listening for is a new number, one nobody knew before; repeating it is no way of inventing it.

**Eve.** Let us try. Alice, would you write to me today instead of to Bob? I am a person like the others, with my own box of envelopes.

**Alice.** Gladly. Here is a number and the name of Alice, in an envelope for Eve.

**Eve.** *(opens the envelope and copies its contents)* Here is a number and the name of Alice, in an envelope for Bob.

**Bob.** The name of Alice. Then I answer Alice: her number and mine, in an envelope for Alice.

**Eve.** *(hands Alice the envelope without opening it, since she could not, and says nothing)*

**Alice.** My number is inside, so this is Eve’s answer. Here is your number, in an envelope for Eve.

**Eve.** *(opens and copies)* Here is your number, in an envelope for Bob.

**Bob.** It is my number indeed. So I have been talking to Alice.

**Alice.** But I have not written you a single line.

**Bob.** And yet somebody opened the envelope I had sealed for you.

**Alice.** I opened it. I thought it came from Eve.

**Eve.** During the game I did not say a single word of my own. Read my lines again: each one is a line of Alice’s with the receiver changed, or an envelope passed on in silence. Even “here is your number”, said by Alice to me and by me to Bob, changed owner without changing a word. In a canon the same phrase, coming in one beat later, sounds over a different harmony and changes its meaning. Your answer, Bob, did not say who had sealed it, and Alice set it over the wrong harmony.

**Bob.** And if I had written my name in the envelope as well?

**Alice.** I would have opened it and thought: this does not come from Eve. And I would have stopped.

**Eve.** And I would have been left without lines, since I never had one that was entirely mine.

## Three envelopes and seventeen years {#buste}

The disguise in the dialogue is thin. Envelopes that anyone can seal and only the receiver can open are public-key encryption; numbers made up for the occasion are nonces; Eve is the network. Bob’s protocol bears the names of Roger Needham and Michael Schroeder, who in December 1978 raised a question that the growth of networks was making pressing: how two distant parties, connected by a medium that anyone can listen to and alter, can each ascertain the identity of the other. Their article proposed two families of protocols, one based on secret keys, from which the design of Kerberos derives, and one on public keys, an idea that had been published only two years earlier. The second protocol was studied for seventeen years, with the help also of the logic that Burrows, Abadi and Needham himself had built for the purpose, before Gavin Lowe showed, in 1995, Eve’s move.

I would like the reader to notice something the dialogue only hints at: in the whole scene no envelope is forced. The attack breaks no cipher, and for this reason the case has become the starting point of the analysis of protocols. The security of an exchange is decided at a level above that of the locks, the level at which messages acquire a meaning.

## Protocols and nonces {#nonce}

Let us give the pieces of the game their names. A **protocol** is a succession of messages that each participant composes and checks according to rules known to all. We write $A \to B : m$ to say that $A$ sends the message $m$ to $B$, and $\{m\}_{pk(B)}$ for the message encrypted with the public key of $B$, which can be opened only with the corresponding private key, $sk(B)$. A **nonce** is a number generated for the occasion, unpredictable and used only once: whoever finds it in an answer knows that the answer was composed after the question, and by somebody who was able to read it.

Leaving aside the four messages with which the participants obtain the public keys from a server, Bob’s protocol consists of three:

$$A \to B : \{N_a, A\}_{pk(B)}$$

$$B \to A : \{N_a, N_b\}_{pk(A)}$$

$$A \to B : \{N_b\}_{pk(B)}$$

These three lines can be read at two levels. At the level of symbols they are strings passed from hand to hand. At the level of meaning, (1) can be read only by $B$, and when $A$ finds $N_a$ in (2) it concludes that $B$ has answered; for the same reason $B$, finding $N_b$ in (3), concludes that $A$ is at the other end. Going from the first level to the second is an interpretation, and the reasoning is worth exactly as much as the interpretation it rests on. The following program contains the protocol and the three properties that this reasoning seems to guarantee.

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

The search finds an attack on two of the three properties, and the reader already knows which. What remains to understand is how a machine that knows nothing of envelopes and canons manages to find it; for that we must state precisely what the adversary is granted.

## The adversary {#avversario}

The model in use goes back to Danny Dolev and Andrew Yao, who set it out in 1983, and it looks very much like Eve. The adversary, here called $E$, coincides with the network: it hears every message, and can keep it back, send it to another receiver, compose new ones. It is moreover a user like the others, with a name and a pair of keys, so that an honest participant may choose to talk to it; in the dialogue Alice writes to Eve without any imprudence. Cryptography is taken to be perfect, and the adversary knows the contents of an encrypted message only if it possesses the key that opens it.

What the adversary can do lends itself to being described as a small formal system, a typographical game in which certain strings yield others. Let $T$ be the set of the terms that the adversary knows, and write $T \vdash m$ when it can derive $m$ from them. The rules that **compose** a term are

$$\frac{T \vdash m \quad T \vdash n}{T \vdash (m, n)} \qquad \frac{T \vdash m \quad T \vdash k}{T \vdash \{m\}_k}$$

while those that **decompose** it are

$$\frac{T \vdash (m, n)}{T \vdash m} \qquad \frac{T \vdash (m, n)}{T \vdash n} \qquad \frac{T \vdash \{m\}_k \quad T \vdash k^{-1}}{T \vdash m}$$

where $k^{-1}$ is the key that opens what $k$ has closed. The game has an unsettling side: the rules of (4) produce ever larger terms and can be applied in infinitely many ways. Someone who wanted to know whether a given message is derivable could go on generating terms forever without meeting it, and without ever being able to say that it will not turn up. Fortunately the question has a computable answer, and the reason is instructive.

**Proposition.** Let $T^{\ast}$ be the set obtained from $T$ by applying the rules (5) as long as they add something, where the key $k^{-1}$ may be an element of the set or be composed with its elements. Then $T \vdash m$ if and only if $m$ is obtained from $T^{\ast}$ with the rules (4) alone.

*Proof.* The set $T^{\ast}$ is finite, because every element added is a part of an element of $T$. That the condition is sufficient is evident. For its necessity we proceed by induction on the number of rules applied, assuming that the premises of the last one are obtained from $T^{\ast}$ by composition. If the last rule composes, the conclusion is immediate. If instead it opens $\{m\}_k$ with $k^{-1}$, there are two cases: either $\{m\}_k$ was composed, and then $m$ could already be obtained, or it belongs to $T^{\ast}$, and in that case $m$ belongs to it in turn, because the construction of the set has already applied the same rule. The reasoning is identical for pairs. ∎

The secret of the proposition lies in keeping the two directions of the game apart. The rules that take things apart make terms smaller and soon run dry; those that put things together make terms larger, but they are needed only at the end, to build the required message out of the pieces. To decide whether the adversary can send a message it is therefore enough to decompose once and for all what it has heard, and then to try to compose the message from its parts. The laboratory proceeds in this way, and the view **Deductions** shows the derivation of every message sent by $E$.

## Lowe’s attack {#attacco}

Let us now watch the scene of the dialogue without disguises. The attack begins when $A$ freely chooses to talk to $E$, as it might with any service on the network. $E$ opens the message it received, which was meant for it, encrypts it again for $B$ and presents itself as $A$.

```figura nome=intermediario
Lowe’s attack in six messages. In amber the messages composed by the honest participants, in red those sent by the adversary; the tags show what each one believes.
```

The decisive step is the fourth, and it deserves to be watched in slow motion. $E$ cannot open the answer of $B$, encrypted for $A$, and forwards it to $A$ unchanged; $A$ finds its own nonce in it, believes that it comes from $E$ and returns $N_b$ encrypted for $E$, who can now read it and complete the session with $B$. The adversary has used $A$ as a tool to open a message it could not open by itself. We shall meet this figure often on the site: a system that faithfully carries out its own rules and, in doing so, works for whoever is turning them against it.

At the end $B$ is convinced it has talked to $A$, who never wrote to it. The view **Beliefs** compares, at every message, the party each one believes it has with the actual one. If $B$ were a bank, and took knowledge of the two nonces as proof of identity, the adversary could dispose of $A$’s money: the example is Lowe’s own.

The guarantee offered to $A$, on the other hand, still holds, and the search finds no attack on the second property. Whoever trusts symmetry is in for a surprise. The three messages seem arranged like the two hands that, in Escher’s lithograph, draw each other; and yet the two participants receive from the very same exchange assurances of different strength. The question at the bottom of the page asks the reader to find the point where the symmetry breaks.

## The correction {#correzione}

In the dialogue Bob finds the repair by himself, and it is the one Lowe proposed. The answer of $B$ does not say whom it comes from, and $A$ attributes it to the party it expects; it is enough to add the name of the sender:

$$B \to A : \{N_a, N_b, B\}_{pk(A)}$$

When $E$ forwards (6), $A$ reads in it the name of $B$ where it expects that of $E$, and breaks off the session before returning $N_b$. Eve, as she foresaw, is left without lines.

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

Abadi and Needham later drew from it a rule of design: when the identity of a participant is needed to interpret a message, the message must name it. The first version of the protocol left the name to the context, that is, to a supposition of the receiver, and the attack consists in making the same message correspond to two different contexts, like the phrase that in the canon of the dialogue changes its meaning according to the voice that sings it. The analogy holds this far and no further: in music the change of meaning is intended, and is indeed the pleasure of the canon, while in a protocol it is a mistake. A message that names its own author carries its own context with it, and can no longer be transplanted elsewhere.

The absence of attacks reported above concerns one session for each participant, and the reader would do well to ask whether a longer attack, with many interleaved sessions, might escape the search. In 1996 Lowe proved that for this protocol the small case is enough, because from an attack with any number of sessions one could derive one in the reduced system he had examined automatically.

## The counterpart in the theory of computation {#computazione}

The search visits the states the protocol can reach, each made of the point the participants have got to and of what the adversary knows. How much does the visit cost? The answer depends on the assumptions, and it crosses two of the best-known borders in the theory of computation. If the number of sessions is fixed, deciding whether an attack exists is an **NP-complete** problem, as Rusinowitch and Turuani proved in 2001: an attack, once found, is a short witness that is easy to check, while finding it may take exponential time.

If the number of sessions is unbounded the problem becomes **undecidable**, even when the size of the messages is bounded: Durgin, Lincoln, Mitchell and Scedrov proved it in 1999. By enumerating the executions in order of length one sooner or later finds every attack that exists, so that insecurity is semi-decidable, like the halting of a Turing machine; no general procedure, on the other hand, can recognize all secure protocols. An attack resembles a proof in a formal system: it can be checked line by line, and whoever patiently lists all derivations will meet it sooner or later. Security resembles instead the absence of a proof, which no list, however long, is able to certify. This is why Lowe’s result of 1996 has a special flavour: to rule out attacks with many sessions he had to reason about the system from outside, like someone who shows that a string is not a theorem by discovering a property that all the rules preserve, instead of generating derivations.

The tools that handle an unbounded number of sessions, among them ProVerif and Tamarin, give up for this reason the guarantee of termination, and in some cases report as possible an attack that does not exist.

## Meaning and limits of the result {#limiti}

The result concerns the protocol, considered apart from the ciphers and the programs that implement it: it holds, to use this lesson’s word, at the level of messages. An attack found in the model carries over to reality, since it uses only operations the adversary can perform. The converse calls for caution, because the model is a formal system and reality is under no obligation to respect its rules. The laboratory assumes that nobody can mistake a nonce for a name, that an altered message is recognized, that private keys stay secret, and that the time taken by a participant reveals nothing. Each of these assumptions may be false in an implementation, and each falsehood is a door out of the system: to each corresponds a class of attacks that later parts of the site will examine.

## Question: The guarantee of A {#garanzia}

In the original protocol the second property withstands the search. Let the reader explain why Lowe’s attack has no counterpart against $A$, and where the symmetry between the two participants breaks.

```risposta
Let us follow the nonce of $A$. When $A$ chooses to talk to $B$, it sends $N_a$ encrypted with the public key of $B$, and only $B$ can read it. The nonce comes back to $A$ in (2), encrypted with the public key of $A$, where again the adversary cannot read it. For $A$ to conclude, therefore, somebody must have opened (1), and this can only be $B$, which also finds the name of $A$ in the message and answers $A$.

The symmetry breaks in the contents of the messages: (1) contains the name of the sender, (2) lacks it. $B$ receives a nonce accompanied by a name, to which it addresses the answer, while $A$ has no way of knowing who generated $N_b$, and attributes it to the party it has chosen. Lowe’s correction makes the two situations equal.
```

## Exercise: A signature for one receiver only {#destinatario}

With a private key one can sign: anybody is able to open $\{m\}_{sk(A)}$ with the public key of $A$, and only $A$ can have composed it. In the program $A$ sends $B$ a signed number, and $B$ would like to conclude that $A$ has addressed it. The search, however, finds an attack in two messages, which I recommend following before going on: it is the canon of the dialogue reduced to a single line.

Let the reader change the message so that the property holds, without adding others.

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
It pays to open the view **Beliefs** during the attack: $A$ signs the number for $E$, and the same signature is delivered to $B$.
```
```suggerimento
Encrypting the signature with the public key of $B$ is not enough, because $E$ can open the message meant for it and encrypt its contents again, as Eve copied the envelopes in the dialogue. The signature itself must say for whom it was made.
```
```regola messaggi=1
The protocol must keep a single message.
```
