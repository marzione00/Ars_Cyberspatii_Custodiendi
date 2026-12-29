---
titolo: Digital signatures
obiettivo: Define the forgery of a signature, prove why textbook RSA signatures fall and why the random value of DSA must not repeat, build a signature from a hash function and measure what it costs to use it more than once.
simbolo: lucchetto
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, IEEE Transactions on Information Theory 22 (6), 1976 | S. Goldwasser, S. Micali, R. L. Rivest, A Digital Signature Scheme Secure Against Adaptive Chosen-Message Attacks, SIAM Journal on Computing 17 (2), 1988 | L. Lamport, Constructing Digital Signatures from a One Way Function, SRI CSL-98, 1979 | M. Bellare, P. Rogaway, The Exact Security of Digital Signatures: How to Sign with RSA and Rabin, EUROCRYPT, 1996 | C. P. Schnorr, Efficient Signature Generation by Smart Cards, Journal of Cryptology 4 (3), 1991 | D. Pointcheval, J. Stern, Security Proofs for Signature Schemes, EUROCRYPT, 1996 | T. Pornin, RFC 6979, 2013 | NIST SP 800-208, 2020 | NIST FIPS 205, 2024 | Regulation (EU) No 910/2014 (eIDAS) | fail0verflow, Console Hacking 2010, 27C3, 2010 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3.5, 5.6.2, 5.7.2.3
---
Let the reader think of their own handwritten signature. Anyone can compare it with a specimen on file, and yet whoever lacks the signer’s hand imitates it badly. A digital signature asks for something stranger: that the specimen be public, open to everyone, and that the way of producing the signature cannot be derived from it. An object that everyone can check and only one person can make seems contradictory, and we shall see that the contradiction dissolves only if one is very careful about what one signs and how.

An authentication code convinces only whoever holds the key, and whoever holds it could have produced the tag themselves. In 1976 Whitfield Diffie and Martin Hellman proposed a different object: a **digital signature** that only the holder of a private key can produce and that anyone can verify with the corresponding public key. Anderson presents it as the last of the oracle primitives: the elf signs only for one holder, and verifies for anyone. Verification requires no secrets, and this is why a signature can be checked even years later, by people the signer does not know. The lesson on the public key in the Origins showed how RSA first realised the idea; here the question is what it means for a signature to be secure.

Shafi Goldwasser, Silvio Micali and Ronald Rivest gave the definition in 1988. The adversary knows the public key, obtains the signature of messages of its choice, choosing each after seeing the previous signatures, and wins if it presents a valid signature of a message it did not have signed. The scheme is **unforgeable** if no efficient adversary wins with non-negligible probability. It is the game of the previous lesson with public verification, and like that one it does not ask the false message to make sense.

## Textbook signatures {#rsa}

In its simplest form the RSA signature of a message $m$, a number smaller than the modulus $N$, is $\sigma = m^d \bmod N$, and it is verified by checking that $\sigma^e \equiv m \pmod{N}$.

**Proposition 1.** The textbook RSA signature is forged in two ways. Without any signature, the adversary chooses any $\sigma$ and sets $m = \sigma^e \bmod N$: the pair $(m, \sigma)$ is valid. With the signatures $\sigma_1$ and $\sigma_2$ of $m_1$ and $m_2$, the product $\sigma_1 \sigma_2 \bmod N$ is a valid signature of $m_1 m_2 \bmod N$.

*Proof.* In the first case $\sigma^e \equiv m$ by construction. In the second
$$(\sigma_1 \sigma_2)^e = \sigma_1^e \, \sigma_2^e \equiv m_1 m_2 \pmod{N},$$
because raising to the power $e$ respects the product. In neither case does the adversary use the private key.

∎

The signature respects the structure of the group, and it is precisely this respect that betrays it: a homomorphism carries operations from one side to the other, and whoever knows two signatures manufactures a third without ever having seen the key. The first message is random, the second is the product of two signed messages, but the game asks for nothing more. Anderson notes that this is why one signs the digest of the message and not the message: besides signing texts of any length, the algebraic structure of the scheme is taken away from the adversary. Mihir Bellare and Phillip Rogaway proved that signing with RSA a digest that covers the whole set of numbers modulo $N$ is secure in the random oracle model of the lesson on hash functions, if inverting RSA is hard, and in 1996 they proposed PSS, which adds a random value to the digest and has a tighter proof. PSS is today among the schemes of the PKCS #1 standard.

## A signature from a hash function {#lamport}

In 1979 Leslie Lamport described a signature that requires only a hash function. Anderson presents it this way: the private key is 512 random values of 256 bits, two for each of the 256 bits of the digest of the message, and the public key is their digests. To sign a message one computes its digest and, for each position, reveals the first value of the pair if the bit is $0$, the second if it is $1$. Whoever verifies computes the digest of every revealed value and compares it with the public key. The sizes are large by the standards of number-theoretic signatures: the private key takes 16 kibibytes and every signature 8, against a few hundred bytes for an RSA signature. Anderson adds that one can publish as the key only the root of a tree of digests, which will be described further on.

**Proposition 2.** If the key signs a single message, whoever forges the signature of a message with a different digest finds a preimage of one of the public values.

*Proof.* The digest of the false message differs from that of the signed message in at least one position $i$. For that position the false signature must contain the value that the true signature did not reveal, and a value that replaces it must have the same digest as the corresponding public value. The adversary knows only that digest: what it presents is a preimage of it.

∎

Every signature puts half of the private key on display, and a second signature with the same key reveals other values, and every position in which the two digests differ now has both values uncovered. After $s$ signatures on random digests, the value needed in a position has been revealed unless all the $s$ digests had the other bit, which happens with probability $2^{-s}$. Positions are independent, and a new message is signed with the revealed values alone with probability
$$\left(1 - 2^{-s}\right)^{n}$$
for digests of $n$ bits. The experiment repeats the signatures and tries to sign a new message.

```esperimento nome=lamport
The probability of signing a new message with only the values revealed by previous signatures made with the same key. With one signature forgery requires a preimage; with a few signatures the probability rises quickly.
```

The probability holds for a given message. A forger, however, can try many messages, changing a few words, until one has a digest that can be signed with the available values: the problem at the bottom of the page shows that with 256-bit digests and five signatures a few thousand attempts suffice. The signature is therefore **one-time**. Ralph Merkle showed how to build one for many messages: many one-time keys are generated and the root of the tree of their digests, in which every node is the digest of its children, is published as the public key; a signature then comprises the one-time signature and the path that ties its key to the root. The schemes derived from it are standardised by NIST: LMS and XMSS in 2020, which require the signer to remember which keys it has already used, and SLH-DSA in 2024, which chooses the keys so as not to have to remember anything. Their proofs rest only on the hash function, and this is the reason why they are considered suitable to resist quantum computers.

## The value not to repeat {#dsa}

The DSA signature, which Anderson describes as the classic example of a randomised signature, works in a group of prime order $q$ generated by $g$; the private key is $x$ and the public one $y = g^x$. To sign the digest $h$ of a message one chooses a random value $k$ and computes
$$r = (g^k \bmod p) \bmod q, \qquad s = \frac{h - x r}{k} \bmod q.$$

**Proposition 3.** If two messages with digests $h_1 \neq h_2$ are signed with the same $k$, whoever sees the two signatures computes the private key.

*Proof.* The same $k$ gives the same $r$, and the two signatures satisfy $s_1 k \equiv h_1 - x r$ and $s_2 k \equiv h_2 - x r \pmod{q}$. Subtracting, $(s_1 - s_2) k \equiv h_1 - h_2$; since $h_1 \neq h_2$, also $s_1 \neq s_2$, and
$$k \equiv \frac{h_1 - h_2}{s_1 - s_2}, \qquad x \equiv \frac{h_1 - s_1 k}{r} \pmod{q}.$$
All the quantities on the right are public.

∎

The reader will recognize the geometry of the one-time code of the previous lesson: one signature leaves the key hidden among many possibilities, while two signatures with the same $k$ form a linear system that determines it, as two points determine a line. The best-known case concerned the PlayStation 3. In December 2010 the group fail0verflow showed that Sony signed the authorised programs with the elliptic-curve variant of DSA always using the same $k$, and recovered the private key from it: from then on anyone could sign programs that the console accepted. Even a $k$ that is different but predictable, or of which some bits are known, allows the key to be recovered with more signatures. The remedy recommended today takes the responsibility away from the random generator: in 2013 Thomas Pornin described how to derive $k$ from the private key and the digest of the message with a pseudorandom function, and the EdDSA signature does the same by construction. The value stays unpredictable for whoever lacks the key, and two different messages give different values.

Proposition 3 has a positive side, which serves to prove security. The signature of Claus Schnorr, of 1989, has the same structure: a commitment $g^k$, a challenge derived from the digest of the message and of the commitment, a response linear in $k$ and in the key. In 1996 David Pointcheval and Jacques Stern proved that it is unforgeable in the random oracle model, if the discrete logarithm is hard, with an argument called forking: the adversary is made to repeat the same execution, with the same random choices, changing only the oracle’s answer to the decisive query. If the adversary forges both times, one has two signatures with the same commitment and different challenges, and the key is recovered as in the proof of Proposition 3. What for the signer is a fatal mistake becomes, in the hands of whoever proves, the way of turning a forger into a solver of the discrete logarithm. EdDSA descends from the Schnorr signature.

## Meaning and limits {#limiti}

Unforgeability concerns the scheme. A signature says that whoever holds the private key has signed, not who held it at that moment nor whether they used it of their own will. Anderson recalls the Mafia bookshop of the lesson on hash functions, which has a customer sign one order and presents another with the same digest, and more generally that the key sits on a device that can be stolen, infected or used by others. The lesson “Whom to trust” in the Foundations showed the opposite problem: a valid signature with a key whose link with a person is poorly guaranteed.

A signature also inherits the weaknesses of the hash function it uses: whoever finds two messages with the same digest has one signed and presents the other, as happened with MD5 and certificates. The law, for its part, takes these assumptions into account. The European eIDAS regulation of 2014 gives a qualified electronic signature the legal effect of a handwritten signature, and calls qualified a signature created with a device that has precise requirements for the custody of the key and based on a certificate issued by a supervised provider: the legal guarantee rests precisely on the conditions that unforgeability leaves out.

## Question: Signature and authentication code {#ripudio}

A bank receives an authenticated payment order. What can the bank prove to a judge if the order bears a tag of a code with a key shared with the customer, what if it bears a digital signature of the customer, and which assumption remains necessary in the second case?

```risposta
**With the code.** The tag proves to the bank that the order comes from whoever knows the key, but both the customer and the bank know the key. Before a judge the bank cannot exclude having produced it itself: whoever can verify can also tag, and the code does not distinguish between the two parties.

**With the signature.** The signature is verified with the customer’s public key and produced only with the private key, which the bank does not hold. The bank can show a third party that the order was signed with the customer’s private key, and unforgeability excludes that the bank produced it.

**The assumption.** It remains to be shown that the private key was under the customer’s control and was used with their will. If the key sits on an infected device, or is kept by a service, the signature proves the use of the key and not the will of the person. This is why the rules on signatures tie their value to the way the key is kept and to the certificate that associates it with the person.
```

## Problem: Five signatures too many {#monouso}

A Lamport key for 256-bit digests has by mistake signed $s$ different messages. Let the reader compute the probability that a message chosen at random can be signed with the revealed values alone for $s = 2, 3, 4, 5$ and $8$, and how many messages a forger must try on average, changing a few words, before finding one that can be signed.

```svolgimento
**The probability.** By the formula of the lesson it is $(1 - 2^{-s})^{256}$. With $s = 2$ it is $0.75^{256} \approx 1.0 \cdot 10^{-32}$; with $s = 3$ about $1.4 \cdot 10^{-15}$; with $s = 4$ about $6.7 \cdot 10^{-8}$; with $s = 5$ about $3.0 \cdot 10^{-4}$; with $s = 8$ about $0.37$, that is almost $e^{-1}$, because $(1 - 1/256)^{256}$ approaches $1/e$.

**The attempts.** Every message tried succeeds with that probability, independently of the others, and the average number of attempts is its inverse: about $10^{32}$ with two signatures, $7 \cdot 10^{14}$ with three, $1.5 \cdot 10^{7}$ with four, about $3400$ with five, fewer than three with eight. Already with four signatures forgery is within reach of a personal computer, and with five it takes less than a second.
```
