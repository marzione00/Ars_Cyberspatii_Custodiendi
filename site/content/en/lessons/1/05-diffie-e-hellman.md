---
titolo: The exchange of Diffie and Hellman
obiettivo: Build a common key without any shared secret, describe its security in the symbolic model and establish what the signatures must contain for the key to stay bound to the right persons.
simbolo: scambio
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | W. Diffie, P. C. van Oorschot, M. J. Wiener, Authentication and Authenticated Key Exchanges, 1992 | B. Schneier, The Secret Story of Non-Secret Encryption, 1998 | R. Zuccherato, RFC 2785, Methods for Avoiding the Small-Subgroup Attacks on the Diffie-Hellman Key Agreement Method for S/MIME, 2000 | H. Krawczyk, SIGMA: the SIGn-and-MAc Approach to Authenticated Diffie-Hellman and Its Use in the IKE Protocols, 2003 | Y. Chevalier, R. Küsters, M. Rusinowitch, M. Turuani, Deciding the Security of Protocols with Diffie-Hellman Exponentiation and Products in Exponents, 2003 | P. Zimmermann, A. Johnston, J. Callas, RFC 6189, ZRTP, 2011 | D. Adrian et al., Imperfect Forward Secrecy: How Diffie-Hellman Fails in Practice, 2015 | R. Anderson, Security Engineering, 3rd ed., 2020, §5.7.2
---
Here is a puzzle that looks like a contradiction. Two people who have never met, and who can only speak aloud in a crowded square, must agree on a secret that none of the listeners knows. Every word they utter is heard by everyone; and yet, at the end, they know something the others do not. Let the reader pause for a moment and try to become convinced that this is impossible: the reason it is not lies entirely in the difference between hearing one thing and being able to derive another from it.

In the third lesson a server reduced the number of keys, on condition that it knew them all. In November 1976 Whitfield Diffie and Martin Hellman published a procedure by which two parties without any common secret build one while speaking in public. Ralph Merkle had reached a result of the same kind by another road, and the use of exponentiation had been suggested, as the authors acknowledge, by John Gill. According to documents made public by the British GCHQ in 1997, Malcolm Williamson had described a similar procedure in 1974, which remained secret: a procedure for building secrets in public thus remained, for some years, a secret itself.

We shall see the exchange, the reason why whoever listens does not derive the key from it, and what must be added when the adversary, besides listening, can also speak.

## The exchange {#scambio}

A prime number $p$ is public, and so is an element $g$ whose powers give, modulo $p$, all the numbers from 1 to $p - 1$. $A$ chooses an exponent $x$, $B$ an exponent $y$, and both keep them to themselves:

$$A \to B : g^x \bmod p$$

$$B \to A : g^y \bmod p$$

$A$ computes $(g^y)^x$, $B$ computes $(g^x)^y$, and the two numbers coincide with $g^{xy} \bmod p$, which becomes the key. With $p = 101$, $g = 2$, $x = 13$ and $y = 58$ the messages are 11 and 47, and the key is $47^{13} \bmod 101 = 11^{58} \bmod 101 = 85$. The common secret is the opposite corner of a square: $A$ reaches it by adding its own exponent to what it received from $B$, $B$ by adding its own to what it received from $A$, and the two paths meet because the order of the exponents does not matter. Whoever listens knows the two intermediate corners, and to reach the fourth would need one of the two sides that nobody has uttered.

Exponentiation is fast: with repeated squaring at most $2b$ multiplications are enough for an exponent of $b$ bits. The inverse problem, deriving $x$ from $g^x$, is the **discrete logarithm**. The authors estimated that it required about $p^{1/2}$ operations; the number field sieve, discovered later, is faster, and according to Anderson the public record is a prime of 795 bits, solved in 2019 with 3100 years of work of one processor. Anderson also reports that 3072 bits are required today for the most confidential documents, or else groups of points on elliptic curves. A quantum computer would solve the logarithm in polynomial time with the algorithm of Shor, set out in Ars Computandi Quantica.

Diffie and Hellman proved only one direction: if logarithms are easy, the exchange breaks. It is not proved that computing $g^{xy}$ from $g^x$ and $g^y$ requires deriving an exponent. Security therefore rests on a conjecture, and the reader would do well to keep this in mind every time that, later on, a guarantee seems absolute.

## The symbolic model {#modello}

In the laboratory `exp(x)` stands for $g^x$ and `exp(x, y)` for $g^{xy}$. The typographical game of the first lesson is enriched by one symbol and one rule, which grants the adversary the power to raise a known element to a known exponent:

$$\frac{T \vdash g^S \quad T \vdash e}{T \vdash g^{S \cdot e}}$$

Two elements are equal when they have the same exponents, in whatever order these were applied. No rule removes an exponent: this is the symbolic form of the difficulty of the logarithm. The model thus turns a numerical conjecture into a rule of the game, and the reader should notice the shift of level: what in the numbers is only believed to be hard, in the symbols is simply impossible.

**Proposition.** Let $T^{\ast}$ be the decomposed set of the first lesson, where a key of the form $g^S$ opens what it has closed if it is obtained with (3). Then $T \vdash g^X$ if and only if all the exponents of $X$ can be derived from $T$, or $T^{\ast}$ contains an element $g^S$ with $S \subseteq X$ and the exponents of $X$ that are not in $S$ can be derived from $T$.

*Proof.* The condition is sufficient: starting from $g$ or from $g^S$ one applies (3) once for each missing exponent. For its necessity we proceed by induction on the derivation. If the last rule is (3), then $g^X = (g^{X'})^e$ with $e$ derivable, and by hypothesis $g^{X'}$ is obtained from $g$ or from some $g^S$ with $S \subseteq X'$; adding $e$, the condition holds for $X$. Otherwise $g^X$ was obtained by decomposing, and belongs to $T^{\ast}$. ∎

```figura nome=esponenti
The elements obtained from g with three exponents, on the corners of a cube. In amber what the honest participants compute, in red what the adversary computes, in ice the common key.
```

The figure is the earlier square, grown by one dimension: one climbs along the edges by adding exponents, and no edge can be travelled downwards. Chevalier, Küsters, Rusinowitch and Turuani proved in 2003 that, with a bounded number of sessions, the search for an attack remains an NP-complete problem even when products in the exponents are admitted. The laboratory uses a simpler model: it ignores the inverses of exponents and the product of two elements, and in place of an element that a participant cannot check the adversary sends one of those it has heard or else $g^{N_e}$.

## The adversary in the middle {#intermediario}

The puzzle of the square had a tacit premise: that the listeners would only listen. Let us remove it.

```esempio vista=deduction
// The exchange of Diffie and Hellman, without any authentication.

// The two honest participants, who have no keys in common.
agent A, B;
// The exponent of A, which never leaves A.
nonce x by A;
// The exponent of B.
nonce y by B;
// A value that A sends with the key just built.
nonce Na by A;

// A sends g raised to its own exponent.
A -> B : exp(x);
// B does the same.
B -> A : exp(y);
// A uses as key g raised to both exponents.
A -> B : {Na}exp(x, y);

// The value remains between the two participants.
secret Na between A, B;
```
```uscita
secret Na between A, B | attacco 3
```

$E$ answers $A$ with its own element, and $A$ computes $g^{x N_e}$, which $E$ obtains from $g^x$ with its own exponent. With $B$ it can do the same, and then pass between the two what it reads. The exchange has produced two perfect secrets, one between $A$ and $E$ and one between $E$ and $B$, and none between the people who wanted to talk to each other. Anderson recalls the remedy of the STU-2 telephone, in which the parties read aloud eight digits of a hash of the key, which in the presence of $E$ would have been different; the question at the bottom of the page examines its limits.

## The signatures {#firme}

To prevent the substitution each party signs the two elements. The simplest form, which Hugo Krawczyk calls BADH, is the following:

$$B \to A : g^y, \{g^x, g^y\}_{sk(B)}$$

$$A \to B : \{g^y, g^x\}_{sk(A)}$$

```esempio vista=beliefs
// The exchange with the signatures of the two elements, and a value that B sends with the key.

// The two honest participants, each with its own pair of keys.
agent A, B;
// The exponent of A.
nonce x by A;
// The exponent of B.
nonce y by B;
// The value that B sends at the end.
nonce Nb by B;

// A sends its own element.
A -> B : exp(x);
// B answers with its own, and signs both.
B -> A : exp(y), {exp(x), exp(y)}sk(B);
// A signs the two elements in reverse order.
A -> B : {exp(y), exp(x)}sk(A);
// B sends a value with the common key.
B -> A : {Nb}exp(x, y);

// The value remains between the two participants.
secret Nb between A, B;
// When A concludes, B has taken part with the same value.
A authenticates B on Nb;
```
```uscita
secret Nb between A, B | nessuno
A authenticates B on Nb | attacco 8
```

The key remains secret, and yet it is bound to the wrong person. $E$ replaces the signature of $A$ with its own, which it can compose because it knows both elements: $A$ believes it shares the key with $B$, and $B$ believes it shares it with $E$. Diffie, van Oorschot and Wiener described the attack in 1992. Krawczyk illustrates the damage with a customer $A$ who deposits electronic money at the bank $B$: the bank credits it to $E$, who never knew the key. Notice the oddity: the adversary gains without knowing anything. It has not stolen a secret; it has changed the name written on a secret that remains inaccessible to it as well.

In the variant of the ISO protocol examined by Krawczyk each party also signs the name of the other:

$$B \to A : g^y, \{g^x, g^y, A\}_{sk(B)}$$

$$A \to B : \{g^y, g^x, B\}_{sk(A)}$$

```esempio vista=beliefs
// The exchange with signatures that name the other party.

// The two honest participants.
agent A, B;
// The exponent of A.
nonce x by A;
// The exponent of B.
nonce y by B;
// The value that B sends at the end.
nonce Nb by B;

// A sends its own element.
A -> B : exp(x);
// B signs the two elements and the name of A.
B -> A : exp(y), {exp(x), exp(y), A}sk(B);
// A signs the two elements and the name of B.
A -> B : {exp(y), exp(x), B}sk(A);
// B sends a value with the common key.
B -> A : {Nb}exp(x, y);

// The value remains between the two participants.
secret Nb between A, B;
// When A concludes, B has taken part with the same value.
A authenticates B on Nb;
```
```uscita
secret Nb between A, B | nessuno
A authenticates B on Nb | nessuno
```

Krawczyk observes that in this form each party must know the name of the other before signing, so that both names are revealed to whoever intervenes, and that the signature on the other’s name proves to a third party that the conversation took place. The second exercise leads to the solution he proposed, on which the signature modes of IKE, the key exchange of IPsec private networks, are based.

## Meaning and limits of the result {#limiti}

The exponents are chosen anew at every session, and the private keys serve only to sign: whoever takes them later does not derive the keys of past conversations, as the problem shows. This is **forward secrecy**, which according to Anderson TLS 1.3 made mandatory by imposing an exchange of Diffie and Hellman at the start of every session.

The symbolic model is silent on what depends on the numbers, and here reality steps out of the formal system once more. An element of small order, such as $p - 1$, makes the key predictable or reveals part of an exponent; when the exchange takes place in the subgroup of prime order $q$, RFC 2785 prescribes checking that the received value lies between 2 and $p - 1$ and that, raised to $q$, it gives 1. Adrian and others showed in 2015 that many servers used the same few primes: with one week of preliminary computation on a prime of 512 bits, each logarithm required about one minute, and for a prime of 1024 bits the preliminary computation is within the reach of a State. In the symbolic model every element is a fresh symbol; in the numbers, many servers had chosen the same playing field.

## Question: The digits read aloud {#impronta}

Two parties read aloud the first eight decimal digits of a hash of the key. How could an adversary in the middle make the digits match at the two ends, how many attempts does it need on average, and how can a protocol prevent it?

```risposta
With $A$ the adversary obtains the key $g^{x e_1}$, which is fixed as soon as it receives $g^x$. With $B$ it can choose $e_2$ after receiving $g^y$, and try exponents until the eight digits of the hash of $g^{y e_2}$ coincide with those of the other. Every attempt succeeds with probability $10^{-8}$, and the average number of attempts is $10^8$. If an exponentiation takes a thousandth of a second, this is $10^5$ seconds, about 28 hours of one processor, and much less with more processors.

The adversary must be deprived of the possibility of choosing after having seen. ZRTP, described in RFC 6189, has the party that begins send a hash of its own element before knowing the other one, and only afterwards the element itself. The adversary must in turn commit itself before seeing the honest elements, and has a single attempt: with a hash of 16 bits, according to the RFC, one chance in 65536.
```

## Problem: The past kept safe {#passato}

The adversary has recorded the execution of the third program, and later obtains the private keys of $A$ and of $B$. Let the reader prove with the proposition of the lesson that it does not derive $N_b$, and show that in the protocol of Needham and Schroeder as corrected by Lowe, in the first lesson, the private key of just one of the two is enough to derive both numbers.

```svolgimento
The adversary has heard $g^x$, $g^y$, the two signatures and $\{N_b\}_{g^{xy}}$. The signatures open with the public keys, and the private keys add nothing, because no message is encrypted with a public key. The decomposed set therefore contains $g^x$, $g^y$, the names and the content of the signatures; the exponents $x$ and $y$ appear there only as exponents, from which no rule extracts them.

To open the last message $g^{xy}$ is needed. By the proposition, $x$ and $y$ would be required, or a known element $g^S$ with $S \subseteq \{x, y\}$ and the missing exponents derivable. With $S = \{x\}$ $y$ is missing, with $S = \{y\}$ $x$ is missing, and $g^{xy}$ does not belong to the decomposed set. $N_b$ therefore remains secret.

In the protocol of Lowe the messages are $\{N_a, A\}_{pk(B)}$, $\{N_a, N_b, B\}_{pk(A)}$ and $\{N_b\}_{pk(B)}$. With $sk(B)$ the adversary opens the first and the third, and obtains $N_a$ and $N_b$; with $sk(A)$ it opens the second, which contains both. The difference lies in the way the secret is born: there it travels encrypted with keys that last, here it never travels.
```

## Exercise: A stolen exponent {#esponente}

In the program each party signs only its own element. The adversary has recorded a past execution and has obtained from it the exponent of $A$, as happened in the third lesson to a session key. Let the reader change the protocol, without adding messages, so that the two properties hold.

```inizio
// Each party signs its own element, and the exponent of a past session is known to the adversary.

// The two honest participants.
agent A, B;
// The exponent of A.
nonce x by A;
// The exponent of B.
nonce y by B;
// The value that A sends with the key.
nonce Na by A;

// A sends its own element, signed.
A -> B : exp(x), {exp(x)}sk(A);
// B does the same.
B -> A : exp(y), {exp(y)}sk(B);
// A sends a value with the common key.
A -> B : {Na}exp(x, y);

// The adversary has recorded a past execution and knows the exponent of A.
leaked x;
// The value remains between the two participants.
secret Na between A, B;
// When B concludes, A has taken part with the same value.
B authenticates A on Na;
```
```soluzione
// Each party signs the two elements and the name of the other.

// The two honest participants.
agent A, B;
// The exponent of A.
nonce x by A;
// The exponent of B.
nonce y by B;
// The value that A sends with the key.
nonce Na by A;

// A sends its own element.
A -> B : exp(x);
// B signs the two elements and the name of A.
B -> A : exp(y), {exp(x), exp(y), A}sk(B);
// A signs what has just arrived and the name of B, and sends the value.
A -> B : {exp(y), exp(x), B}sk(A), {Na}exp(x, y);

// The adversary has recorded a past execution and knows the exponent of A.
leaked x;
// The value remains between the two participants.
secret Na between A, B;
// When B concludes, A has taken part with the same value.
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x);
B -> A : exp(y), {exp(x), exp(y)}sk(B);
A -> B : {exp(y), exp(x)}sk(A), {Na}exp(x, y);
leaked x;
secret Na between A, B;
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x), {exp(x), B}sk(A);
B -> A : exp(y), {exp(y), A}sk(B);
A -> B : {Na}exp(x, y);
leaked x;
secret Na between A, B;
B authenticates A on Na;
```
```suggerimento
In the attack $E$ repeats the first message of that time: the signature of $A$ contains nothing that $B$ recognizes as fresh.
```
```suggerimento
A signature that includes the element just received from the other party is not valid in another session. The attack of the second program then remains to be avoided.
```
```regola messaggi=3
The protocol must keep three messages.
```

## Exercise: The name under the key {#nome}

In the program the signatures contain no names, and each party adds the hash of the common key, which only whoever knows the key can compose. The search still finds an attack. Let the reader correct the protocol without writing names in the signatures.

```inizio
// The signatures of the two elements, accompanied by the hash of the common key.

// The two honest participants.
agent A, B;
// The exponent of A.
nonce x by A;
// The exponent of B.
nonce y by B;
// The value that A sends with the key.
nonce Na by A;

// A sends its own element.
A -> B : exp(x);
// B signs the two elements and shows that it knows the key.
B -> A : exp(y), {exp(x), exp(y)}sk(B), h(exp(x, y));
// A does the same, and sends the value.
A -> B : {exp(y), exp(x)}sk(A), h(exp(x, y)), {Na}exp(x, y);

// The value remains between the two participants.
secret Na between A, B;
// When B concludes, A has taken part with the same value.
B authenticates A on Na;
```
```soluzione
// Each party binds its own name to the common key.

// The two honest participants.
agent A, B;
// The exponent of A.
nonce x by A;
// The exponent of B.
nonce y by B;
// The value that A sends with the key.
nonce Na by A;

// A sends its own element.
A -> B : exp(x);
// B signs the two elements, and writes its own name in the hash of the key.
B -> A : exp(y), {exp(x), exp(y)}sk(B), h(B, exp(x, y));
// A does the same with its own name, and sends the value.
A -> B : {exp(y), exp(x)}sk(A), h(A, exp(x, y)), {Na}exp(x, y);

// The value remains between the two participants.
secret Na between A, B;
// When B concludes, A has taken part with the same value.
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x);
B -> A : exp(y), {exp(x), exp(y)}sk(B), B, h(exp(x, y));
A -> B : {exp(y), exp(x)}sk(A), A, h(exp(x, y)), {Na}exp(x, y);
secret Na between A, B;
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x);
B -> A : exp(y), {exp(x), exp(y)}sk(B), h(exp(x, y));
A -> B : {exp(y), exp(x)}sk(A), h(A, exp(x, y)), {Na}exp(x, y);
secret Na between A, B;
B authenticates A on Na;
```
```suggerimento
In the attack $A$ believes it is talking to $E$. It pays to look, in what $B$ sends, for something that could prove it wrong.
```
```suggerimento
A name written in the clear can be replaced. A hash that contains a name and the key can be composed only by whoever knows the key.
```
```regola messaggi=3
The protocol must keep three messages.
```
```regola vieta="\{[^{}]*\b[AB]\b[^{}]*\}sk"
The signatures must not contain names.
```
