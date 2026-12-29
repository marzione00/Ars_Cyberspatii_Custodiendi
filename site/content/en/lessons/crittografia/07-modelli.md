---
titolo: Symbolic model and computational model
obiettivo: Compare the two descriptions of cryptography used on the site, prove a theorem that connects them and recognize its conditions, measure how much the length of a ciphertext reveals, and see how a malleable cipher reopens Lowe’s attack against the corrected protocol.
simbolo: varco
fonti: D. Dolev, A. C. Yao, On the Security of Public Key Protocols, IEEE Transactions on Information Theory 29 (2), 1983 | M. Abadi, P. Rogaway, Reconciling Two Views of Cryptography (The Computational Soundness of Formal Encryption), IFIP TCS, 2000; Journal of Cryptology 15 (2), 2002 | J. Black, P. Rogaway, T. Shrimpton, Encryption-Scheme Security in the Presence of Key-Dependent Messages, SAC, 2002 | P. Adão, G. Bana, J. Herzog, A. Scedrov, Soundness of Formal Encryption in the Presence of Key-Cycles, ESORICS, 2005 | B. Warinschi, A Computational Analysis of the Needham-Schroeder-(Lowe) Protocol, CSFW, 2003 | D. Micciancio, B. Warinschi, Soundness of Formal Encryption in the Presence of Active Adversaries, TCC, 2004 | M. Backes, B. Pfitzmann, Limits of the Cryptographic Realization of Dolev-Yao-Style XOR, ESORICS, 2005 | C. V. Wright, L. Ballard, S. E. Coull, F. Monrose, G. M. Masson, Spot Me if You Can: Uncovering Spoken Phrases in Encrypted VoIP Conversations, IEEE Symposium on Security and Privacy, 2008 | E. Rescorla, RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3, 2018, §5.4 | R. Anderson, Security Engineering, 3rd ed., 2020, §5.3
---
The same game of chess can be described move by move or, with enormous effort, as the motion of countless atoms of wood and air. The two descriptions do not contradict each other, and yet the first is silent about many things the second contains: for instance, that a piece may slide off its square without any player having moved it. The high-level description is useful precisely because it is silent, and it stays faithful as long as what it is silent about does not happen. This lesson compares two descriptions of cryptography at different levels and looks for the conditions under which the higher one stays faithful to the lower.

The first module examined protocols assuming perfect cryptography: an encrypted message opens only with the key, and the adversary, master of the network, composes messages with the deduction rules proposed by Danny Dolev and Andrew Yao in 1983. The lessons of this part have instead treated ciphers as algorithms on bit strings, attacked by adversaries with limited time, and have measured security with a probability. In 2000 Martín Abadi and Phillip Rogaway drew attention to the distance between the two descriptions, which they called uncomfortable: a proof in the symbolic model says something about a real system only if one knows which properties of the ciphers make it valid.

The lesson compares the two models, proves a theorem that connects them and examines the three of its conditions that most often fail in practice: length, keys that encrypt themselves, malleability.

## Two descriptions of encryption {#descrizioni}

In the symbolic model messages are terms: names, fresh values, keys, pairs and encryptions $\{M\}_K$. The adversary knows what it has seen and what it deduces from it: it splits pairs, composes new terms, opens $\{M\}_K$ if it holds $K$. Encryptions under keys it does not hold remain opaque objects for it, and a term is secret if no sequence of rules produces it. The search of the laboratory, like ProVerif and Tamarin, explores these deductions automatically and finds logic errors such as Lowe’s.

In the computational model encryption is a probabilistic algorithm that turns bit strings into bit strings, the adversary is any efficient algorithm, and security is a bound on the advantage, as in the first lesson of this part. Proofs are reductions, written by hand and often long, and their statement says exactly what is assumed of the cipher.

The two descriptions diverge at precise points. A bit string has a length, which the cipher usually preserves. A bit string can be anything, even the key with which it is encrypted. Finally, an efficient algorithm can transform one ciphertext into another without opening it, if the scheme allows it, whereas in the symbolic model $\{M\}_K$ can be built only by knowing $K$.

## A correspondence theorem {#corrispondenza}

Abadi and Rogaway associate with every symbolic expression a **shape**, in which every encryption under a key that the adversary does not obtain is replaced by an empty box. Two expressions with the same shape, up to renaming the keys, are equivalent for the symbolic adversary. It is the page seen through the censor: some lines blacked out, of which only the place they occupy can be seen. Their theorem states that, for a cipher that hides the content, the key used, repetitions and length, and for expressions without cycles, symbolic equivalence implies computational indistinguishability. The authors sketch a variant in which the box records the key and the length; the following proposition treats that case, which requires only the indistinguishability of the first lesson.

One writes $K \to K'$ when $K'$ appears inside an encryption under $K$; the **hidden** keys are those that the symbolic adversary does not obtain from the expression. In the game with two oracles, an adversary asks for the encryption of pairs of messages of the same length and always receives the encryption of the first, or always that of the second, under a key it does not know; its advantage is the difference between the probabilities that it answers 1 in the two cases.

**Proposition 1.** Let $E$ be an expression in which the relation $\to$ restricted to the $h$ hidden keys has no cycles, and let $E'$ be the expression obtained by replacing the content of every encryption under a hidden key with a string of zeros of the same length. If the cipher is indistinguishable in the game with two oracles, for every adversary $A$ that distinguishes $E$ from $E'$ there is an adversary $B$, with similar time, such that
$$\mathrm{Adv}(A) \le h \cdot \mathrm{Adv}_{\text{ind}}(B).$$

*Proof.* Since there are no cycles, the hidden keys can be ordered $K_1, \dots, K_h$ so that $K_j \to K_i$ implies $j < i$: every key appears only inside encryptions under keys that precede it. Let $H_i$ be the expression in which the contents of the encryptions under $K_1, \dots, K_i$ have been zeroed; then $H_0 = E$ and $H_h = E'$.

The adversary $B_i$ receives the oracle, whose unknown key plays the part of $K_i$, and chooses all the other keys itself. It builds the expression from the inside out: the encryptions under $K_j$ with $j < i$ contain zeros, those under $K_j$ with $j > i$ and under the obtainable keys it computes with the keys it knows, and for every encryption under $K_i$ with content $m$ it asks the oracle for the pair $(m, 0^{|m|})$. It never needs the value of $K_i$: by the chosen order $K_i$ appears only inside encryptions under $K_1, \dots, K_{i-1}$, already zeroed, and, being hidden, it appears neither in the clear nor under an obtainable key. With the oracle of the first message $B_i$ produces $H_{i-1}$, with that of the second $H_i$; it hands the result to $A$ and repeats its answer. The difference between the probabilities that $A$ answers 1 on $H_{i-1}$ and on $H_i$ is therefore the advantage of $B_i$, and summing the $h$ differences, with $B$ the most effective among the $B_i$, gives the inequality.

∎

Two expressions with the same shape, in which the boxes record key and length, have the same $E'$ up to renaming random keys, and the proposition makes them indistinguishable. The proof also shows where the hypotheses are needed. If $K \to K$, the adversary $B$ would have to ask the oracle for the encryption of a message that contains the oracle’s own key, which it does not know, and the argument breaks down. The zeros must have the length of the content, because the oracle accepts only pairs of the same length. The adversary, finally, only observes, whereas in a protocol it also sends messages. The three following sections examine these three conditions.

## Length {#lunghezza}

Anderson recalls, presenting security games, that the two messages must have the same length because ciphers do not hide it. A symbolic model that does not record length therefore promises more than the cipher delivers. The distance has had measurable consequences: in 2007 Charles Wright and his colleagues recognized the language of encrypted telephone conversations over the Internet from the length of the packets alone, produced by variable bit rate encoders, and in 2008 they recognized whole phrases, with an average accuracy of 50% and above 90% for some. The remedy is **padding**: TLS 1.3 allows every record to be lengthened with zeros, and RFC 8446 leaves to applications the choice of how much to lengthen it.

Suppose that a service sends one of $N$ messages, all equally likely, of lengths $1, 2, \dots, N$ bytes, and that the adversary, having seen the length, chooses one of the compatible messages.

**Proposition 2.** Let $N$ be a multiple of $b$. With padding up to the next multiple of $b$ the adversary recognizes the message with probability $1/b$; with random padding uniform from $0$ to $b - 1$ bytes, with probability
$$\frac{1}{b} + \frac{b-1}{Nb}.$$
In both cases the average padding is $(b-1)/2$ bytes.

*Proof.* If $n_\ell$ equally likely messages correspond to the observed length $\ell$, the adversary guesses with probability $1/n_\ell$, and the overall probability is the sum of the terms $\Pr[\ell]/n_\ell$. In the first case the observed lengths are the $N/b$ multiples of $b$, each with $b$ messages and probability $b/N$, and the sum is $(N/b) \cdot (b/N) \cdot (1/b) = 1/b$. In the second, every pair of message and padding has probability $1/(Nb)$, and to every message compatible with $\ell$ there corresponds a single padding: hence $\Pr[\ell] = n_\ell/(Nb)$, and every possible length contributes $1/(Nb)$. The possible lengths range from $1$ to $N + b - 1$, and the sum is $(N + b - 1)/(Nb)$. The average padding is $(b-1)/2$ in the second case by construction, and in the first because every group of $b$ consecutive lengths receives the paddings $b-1, b-2, \dots, 0$.

∎

At equal cost random padding reveals more, because the extreme lengths, such as $1$ or $N + b - 1$, identify the message. The experiment plays the game with the two paddings.

```esperimento nome=lunghezza
The probability that the adversary recognizes the message from the length of the ciphertext, as the padding block grows. The choice of padding lets one compare the multiple with chance.
```

Every byte of padding costs bandwidth. The extreme case, all messages brought to the maximum length, hides every difference at the highest price; the choice depends on how many distinct messages an application sends and on how much it is worth to tell them apart.

## Keys that encrypt themselves {#cicli}

A key that encrypts itself is a loop, and like every loop it troubles proofs that proceed by levels: the proof of Proposition 1 ordered the keys from the outside inwards, and a loop has no outside. In the symbolic model $\{K\}_K$ does not reveal $K$, because opening it requires $K$. In the computational model indistinguishability says nothing about a message that depends on the key, because in the game the messages are chosen by whoever does not know the key. Abadi and Rogaway observe that their theorem does not allow one to compare $\{0\}_K$ with $\{K\}_K$, and Proposition 1 shows the point where the argument stops. One can even modify an indistinguishable cipher so that, when the message coincides with the key, the ciphertext is the key itself: the new cipher remains indistinguishable, because an adversary able to ask for the encryption of the key would already know it, and yet $\{K\}_K$ hands it to anyone.

In 2002 John Black, Rogaway and Thomas Shrimpton defined for these cases a stronger security, for messages that depend on the key, and separated it from ordinary indistinguishability. In 2005 Pedro Adão, Gergei Bana, Jonathan Herzog and Andre Scedrov proved that with this security the correspondence theorem holds even in the presence of cycles. Cycles also appear in carefully designed systems: in 2001 Jan Camenisch and Anna Lysyanskaya used them on purpose in a system of anonymous credentials, which required precisely a cipher that stays secure even with keys encrypted in a circle.

## An adversary that intervenes {#malleabilita}

The theorem of Abadi and Rogaway concerns an adversary that observes. In a protocol the adversary also sends messages, and the symbolic model forbids it to build an encryption without the key. In the Needham and Schroeder protocol with Lowe’s correction, examined in the first lesson of the first module, the messages are three.

1. $A \to B : \{N_a, A\}_{pk(B)}$
2. $B \to A : \{N_a, N_b, B\}_{pk(A)}$
3. $A \to B : \{N_b\}_{pk(B)}$

The search of the laboratory finds no attack on the secrecy of $N_b$ or on the two authentications.

Now let public-key encryption be implemented with a variant of the ElGamal scheme seen in the lesson on key exchange, in which the quantity $y_X^{\,a}$ goes through a hash function $H$ and is added to the message bit by bit: $\{M\}_{pk(X)} = \left(g^a, H(y_X^{\,a}) \oplus M\right)$, with $a$ random and $y_X$ the public key of $X$. With $H$ treated as a random oracle the scheme is indistinguishable under the assumptions of that lesson, and it is **malleable**: whoever adds a string $\Delta$ to the second component obtains the encryption of $M \oplus \Delta$ without knowing $M$. In 2003 Bogdan Warinschi, from an idea of Jonathan Millen, described an attack on the corrected version that exploits this property.

The adversary $I$, a registered user, receives from $A$ the opening of a session with itself, $\{N_a, A\}_{pk(I)}$, and re-encrypts it for $B$ as in Lowe’s attack. $B$’s answer, $\{N_a, N_b, B\}_{pk(A)}$, has the three fields in known positions: $I$ adds the string $B \oplus I$ to the part with the name and delivers to $A$ the encryption of $(N_a, N_b, I)$, which $A$ accepts as $I$’s answer. $A$ then sends $\{N_b\}_{pk(I)}$, and $I$ learns $N_b$ and completes the session with $B$ in the name of $A$. The name added by Lowe served to prevent exactly this substitution, and malleability makes it possible again.

The sealed box of the symbolic model, in reality, lets itself be retouched from outside: the adversary does not read the name, and yet changes it. Warinschi also proved that the corrected protocol is secure with a cipher indistinguishable under chosen-ciphertext attacks, the notion that excludes these transformations. In 2004 Daniele Micciancio and Warinschi extended the correspondence theorem to adversaries that intervene, with the same assumption on the cipher. In 2005 Michael Backes and Birgit Pfitzmann proved that the XOR operation cannot be added to a symbolic model with the generality obtained for encryption and signatures, except against adversaries that only observe.

## What follows {#conseguenze}

A symbolic proof states that, if the primitives behave as the rules say, the protocol has no logic errors. Correspondence theorems indicate which computational properties suffice for the rules to be respected: security under chosen ciphertext against malleability, security for key-dependent messages against cycles, length hidden or recorded in the model. Without these properties the symbolic result remains useful for logic errors, such as Lowe’s, which does not depend on the cipher, and is silent on attacks that work on the bits.

The second route avoids the distance by working directly in the computational model, as CryptoVerif does, cited in the previous lesson. For the draft of TLS 1.3 Karthikeyan Bhargavan, Bruno Blanchet and Nadim Kobeissi built in 2017 both a symbolic model with ProVerif and a computational proof with CryptoVerif, and the two results complement each other. The laboratory of this site works in the symbolic model: when its search finds no attack, the result holds for ciphers that satisfy the hypotheses of this lesson.

## Question: A key encrypted with itself {#ciclo}

A system stores the value $\{K\}_K$ next to the data encrypted with $K$, and the search of the laboratory would say that $K$ stays secret. Let the reader explain why the result is correct in the symbolic model, why Proposition 1 does not transfer it to the real cipher even when this is indistinguishable, and which property of the cipher would be needed.

```risposta
**In the symbolic model.** The only rule that opens $\{K\}_K$ requires $K$, and no other visible term contains $K$ in the clear or under an obtainable key; no sequence of deductions therefore produces $K$, and the result of the search is correct for the rules it applies.

**Why the proposition is not enough.** The relation between keys contains the cycle $K \to K$. In the proof the adversary $B$ would have to ask the oracle for the encryption of a message that contains the oracle’s key, which it does not know, and the argument stops. Indistinguishability, moreover, says nothing about messages that depend on the key: a cipher modified to return the key in the clear when it encrypts it remains indistinguishable and hands $K$ to whoever reads the file.

**The property needed.** One needs a cipher secure for key-dependent messages, in the sense of Black, Rogaway and Shrimpton; with this assumption Adão, Bana, Herzog and Scedrov extend the correspondence theorem to cycles. In practice it is better to avoid the cycle, encrypting $K$ with a different key.
```

## Problem: Forty answers {#riempimento}

A service answers with one of 40 messages, equally likely, of lengths from 1 to 40 bytes. Let the reader compute the probability that the adversary recognizes the message with padding up to a multiple of 8 bytes and with random padding from 0 to 7 bytes, the average padding in the two cases, and the smallest block that with padding to multiples brings the probability below $0.1$.

```svolgimento
**The two paddings.** The number 40 is a multiple of 8, and Proposition 2 gives $1/8 = 0.125$ for padding to multiples: the observed lengths are 8, 16, 24, 32 and 40, each with eight messages. For random padding it gives $1/8 + 7/320 = 47/320 \approx 0.147$, with 47 possible lengths, from 1 to 47. The average padding is $3.5$ bytes in both cases.

**The smallest block.** With block $b$ the observed lengths are $\lceil 40/b \rceil$, and the probability is $\lceil 40/b \rceil / 40$. It falls below $0.1$ when the observed lengths are at most 3, that is for $b \ge 14$: with $b = 13$ they are still 4 and the probability is exactly $0.1$. With $b = 14$ the groups have 14, 14 and 12 messages, the probability is $3/40 = 0.075$ and the average padding rises to $272/40 = 6.8$ bytes.

**The comparison.** Bringing every message to 40 bytes leaves a single observable length and a probability of $1/40 = 0.025$, equal to a random choice, with an average padding of $19.5$ bytes.
```
