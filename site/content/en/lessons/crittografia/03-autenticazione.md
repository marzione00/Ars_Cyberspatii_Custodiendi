---
titolo: Message authentication
obiettivo: Define forgery by means of a game, prove that a code used once withstands even an adversary with unlimited computation and measure it, follow the constructions from block ciphers and from hash functions with their mistakes, and understand in which order to encrypt and authenticate.
simbolo: recinto
fonti: E. N. Gilbert, F. J. MacWilliams, N. J. A. Sloane, Codes Which Detect Deception, Bell System Technical Journal 53 (3), 1974 | M. N. Wegman, J. L. Carter, New Hash Functions and Their Use in Authentication and Set Equality, Journal of Computer and System Sciences 22 (3), 1981 | M. Bellare, J. Kilian, P. Rogaway, The Security of the Cipher Block Chaining Message Authentication Code, CRYPTO, 1994 | M. Bellare, R. Canetti, H. Krawczyk, Keying Hash Functions for Message Authentication, CRYPTO, 1996 | M. Bellare, New Proofs for NMAC and HMAC: Security without Collision-Resistance, CRYPTO, 2006 | H. Krawczyk, The Order of Encryption and Authentication for Protecting Communications, CRYPTO, 2001 | M. Bellare, C. Namprempre, Authenticated Encryption: Relations among Notions and Analysis of the Generic Composition Paradigm, ASIACRYPT, 2000 | T. Duong, J. Rizzo, Flickr’s API Signature Forgery Vulnerability, 2009 | T. Iwata, K. Kurosawa, OMAC: One-Key CBC MAC, FSE, 2003 | NIST SP 800-38B, 2005 | N. Ferguson, Authentication Weaknesses in GCM, 2005 | A. Joux, Authentication Failures in NIST Version of GCM, 2006 | NIST SP 800-38D, 2007 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.2.4, 5.5.2, 5.5.5, 5.5.6
---
A message arrives with a seal, and whoever receives it wants to know two things: that the message has not changed, and that the seal was put on by someone who shares a secret with them. Can one build a seal that nobody can forge, not even with unlimited computation? For a single message one can, and the construction fits in a line of arithmetic and in a drawing the reader could trace on squared paper.

The first lesson of this part ended with an encrypted payment order in which an adversary changes the amount without knowing the key. Confidentiality says nothing about integrity, and integrity needs another tool. A **message authentication code** associates with every message $m$, by means of a shared key $k$, a **tag** $t = \mathrm{MAC}_k(m)$; whoever receives the pair recomputes the tag and compares. A digital signature, the subject of the next lesson, does the same with a public key for verification; the code uses a single secret key, and whoever can verify can also tag.

Security is defined with a game. The adversary obtains the tags of messages of its choice, as many as it wants within its resources, and wins if it presents a valid pair $(m, t)$ with a message $m$ it never had tagged. Mihir Bellare, Joe Kilian and Phillip Rogaway gave the definition this form in 1994, studying the code obtained from cipher block chaining. The game does not ask the adversary to choose the false message: any message is enough. A code that withstands it also withstands the uses in which the message must make sense.

## A code used once {#unavolta}

In 1974 Edgar Gilbert, Jessie MacWilliams and Neil Sloane studied codes that detect deception even against an adversary with unlimited computation, as the perfect cipher does for confidentiality. Anderson presents the simplest case, and recalls that their descendants still authenticate the commands of nuclear weapons. A prime $p$ is chosen, the key is a pair $(k_1, k_2)$ of numbers between $0$ and $p - 1$, and the tag is
$$t = k_1 m + k_2 \bmod p.$$

**Proposition 1.** If the key is uniform and serves for a single message, an adversary that has seen $(m, t)$ and presents $(m', t')$ with $m' \neq m$ wins with probability exactly $1/p$, whatever its computation.

*Proof.* The adversary wins if $k_1 m' + k_2 \equiv t' \pmod{p}$. What it knows is that $k_1 m + k_2 \equiv t \pmod{p}$: this congruence is satisfied by $p$ keys, one for each value of $k_1$, all equally likely. The two congruences together form a linear system in $(k_1, k_2)$ whose determinant is $m - m'$, which is not zero modulo $p$; the system therefore has a single solution. Among the $p$ keys compatible with what the adversary knows, only one makes its tag valid, and the probability is $1/p$.

∎

The proof has a geometric picture, and it is the promised drawing. Think of the pairs $(m, t)$ as the points of a plane with $p^2$ points, that of arithmetic modulo $p$: the key chooses a line, $t = k_1 m + k_2$, and a tagged message is a point on that line. Through one point pass $p$ lines, equally likely, and each crosses the column of $m'$ at a different point; whoever has seen a single point does not know which line it is following, while two points determine it. If the adversary can submit several attempts to verification, each on a different tag, with $q$ attempts it succeeds with probability $q/p$. If instead the same key has served for two messages, the adversary has two congruences, solves the system and knows the key: it forges at the first attempt. The experiment plays both games. The security of Proposition 1 has a price, which lies in the key: it is twice as long as the tag and must be renewed for every message, like the key of the perfect cipher.

```esperimento nome=etichetta
The probability of forging a tag of the code of Gilbert, MacWilliams and Sloane, with the key used for one message or for two. In the first case the measurement follows Proposition 1 whatever the number of bits; in the second the forgery always succeeds.
```

In 1981 Mark Wegman and Larry Carter showed how to use the idea for many messages with a short key. A function is chosen from a **universal** family of hash functions, in which two different messages collide with small probability over the choice of the function, and a different block for every message, taken from a stream cipher, is added to the digest. The code of the experiment belongs to a family of this type. Anderson describes GCM mode, which uses a universal function built with polynomials and adds to the digest an encrypted block that depends on the initial value of the message. The lesson also shows what happens when that value repeats: two messages authenticated with the same block resemble the case of the experiment with the key used twice, and in 2006 Antoine Joux showed that they are enough to recover the hash key and then forge any message.

## From block ciphers {#cbc}

The oldest code obtained from a block cipher is **chaining**: the first block is encrypted, the result is added to the second and encrypted again, and so on up to the last, whose encryption is the tag. Anderson describes it as cipher block chaining encryption of which only the last block is kept. Bellare, Kilian and Rogaway proved that the code is secure if the block cipher is indistinguishable from a random permutation, on one condition: that all messages have the same length. With different lengths one forges by hand, as the question at the bottom of the page shows. In 2005 NIST standardised a variant, CMAC, based on a proposal by Tetsu Iwata and Kaoru Kurosawa, which adds a derived key to the last block before the last encryption and removes the problem.

Chaining used for authentication differs from chaining used for encryption in a point that is often got wrong. To encrypt, the initial value must be fresh and unpredictable; to authenticate it must be fixed. If it travelled with the message, the adversary would change the first block and the initial value by the same amount, their sum would stay the same, and so would the tag. Anderson adds that one still meets systems in which the tag is half of the last block: the discarded half does not weaken the code, but with 32 bits the problem at the bottom of the page shows what a short tag costs.

## From hash functions {#hmac}

The simplest idea, tagging with the digest of the key followed by the message, $h(k \,\Vert\, m)$, falls with the functions built according to Merkle and Damgård. The previous lesson showed that whoever knows a digest and the length of the text can continue the computation: knowing $h(k \,\Vert\, m)$, one computes the tag of $m$ followed by the padding and by a text of one’s choice, without knowing $k$. In September 2009 Thai Duong and Juliano Rizzo showed that requests to the programming interface of Flickr were signed this way, with MD5 and an eight-byte secret, and that parameters could be added to someone else’s request while keeping the signature valid. Putting the key at the end, $h(m \,\Vert\, k)$, avoids the extension but ties security to collision resistance: whoever finds two messages with the same digest, without a key and with all the time they want, obtains two messages with the same tag.

In 1996 Mihir Bellare, Ran Canetti and Hugo Krawczyk proposed the construction most widespread today, HMAC:
$$\mathrm{HMAC}_k(m) = h\left((k \oplus \mathrm{opad}) \,\Vert\, h\left((k \oplus \mathrm{ipad}) \,\Vert\, m\right)\right),$$
where $\mathrm{ipad}$ and $\mathrm{opad}$ are two constants. The inner digest is never shown, and the extension stops at the second application, which starts from a state the adversary does not know. The proof asks of the compression function something less than collision resistance: that, with the key in place of the initial state, it be indistinguishable from a random function. This is why HMAC with MD5 or SHA-1 did not fall when the two functions fell. The construction is described in RFC 2104 of 1997 and standardised by NIST in FIPS 198-1. Sponge functions such as SHA-3 do not extend, and with them the key prefix is enough.

## Encrypting and authenticating {#composizione}

A message that must stay secret and intact goes through two operations, and the order matters. One can encrypt and then tag the ciphertext; tag the message and encrypt message and tag together; or encrypt the message and tag it separately, sending both. In 2000 Bellare and Chanathip Namprempre proved that the first order is secure in general, if the encryption passes the game of the first lesson and the code is secure, while for the other two there are combinations of secure components that give an insecure scheme. The third, in particular, tags the plaintext message, and a deterministic code reveals when two messages are equal. In 2001 Hugo Krawczyk showed that the second order is secure with the two encryptions SSL used, chaining and the stream, provided that the receiver does not reveal why a message is rejected; the condition turned out to be the hardest to respect.

The order that Bellare and Namprempre advise against in general is the one that SSL and TLS up to version 1.2 used with chaining encryption. Anderson recalls the attack Serge Vaudenay published in 2002: whoever alters the ciphertext and watches whether the receiver complains of a wrong padding of the last block or of a wrong tag decrypts the message one byte at a time, and variants of the attack hit SSL, IPsec and TLS as late as 2016. The receiver checked integrity after decrypting, and the answer of the decryption reached the adversary before the check. The error message, meant for whoever administers the system, spoke at a level the adversary should not have been able to reach: the receiver had become an oracle, answering questions about the content of ciphertexts it should not have revealed. TLS 1.3 admits only schemes that encrypt and authenticate together, such as GCM, and it is the point of arrival of the lesson on the protocol in module 1.

The forgery game has another limit, which concerns protocols more than codes. A valid pair stays valid forever, and whoever records it can present it again: the code does not see repetitions. This is why protocols put a counter or a fresh value in the tagged message, as the lessons of module 1 show, and use different keys for encrypting and for authenticating, derived from the same session key.

There remains an implementation detail that the definition does not see: the comparison between the received tag and the computed one. If it stops at the first different byte, its time reveals how many initial bytes are right, and an adversary who measures times builds a valid tag one byte at a time. The module on side channels deals with these attacks and with the constant-time comparison that avoids them.

## Question: Chaining with different lengths {#lunghezze}

In the chaining code the tag of a one-block message is $t = E_k(m)$, and that of a two-block message $m_1 m_2$ is $E_k(E_k(m_1) \oplus m_2)$. An adversary has obtained the tag $t$ of the one-block message $m$. Let the reader build a two-block message, never tagged, whose tag the adversary knows, and say why the problem disappears if all messages have the same length.

```risposta
**The forgery.** Take the two-block message $m \,\Vert\, (m \oplus t)$. Its tag is $E_k(E_k(m) \oplus m \oplus t) = E_k(t \oplus m \oplus t) = E_k(m) = t$. The adversary therefore presents a valid pair for a two-block message it never had tagged, without any computation with the key.

**Why a fixed length is needed.** The tag of a one-block message is also the state of the computation after the first block of a longer message. Whoever knows it continues the chaining, as whoever knows a Merkle–Damgård digest continues the chain. If all messages have the same number of blocks, a tag is never an intermediate state of another computation that verification accepts, and the proof of Bellare, Kilian and Rogaway reduces every forgery to a distinction between the cipher and a random permutation.

**The remedies.** One can put the length in the first block, encrypt the last result again with a second key, or, like CMAC, add a derived key to the last block before the last encryption.
```

## Problem: Short tags {#corte}

An ideal code with tags of $\tau$ bits is forged, with $q$ attempts submitted to verification, with probability at most $q / 2^{\tau}$. Let the reader compute this probability with $q = 2^{20}$ for tags of 32, 64 and 96 bits, say how many attempts are needed to reach one half with 32 bits, and then explain why NIST has proposed to remove from GCM mode the tags shorter than 96 bits, which the 2007 standard admitted for particular applications.

```svolgimento
**The ideal code.** With $q = 2^{20}$: $2^{20-32} = 2^{-12}$, about $2.4 \cdot 10^{-4}$, for 32 bits; $2^{-44}$, about $5.7 \cdot 10^{-14}$, for 64 bits; $2^{-76}$ for 96 bits. To reach one half with 32 bits about $2^{31}$ attempts are needed, two billion, within reach of whoever can send requests for a few days to a service that does not limit them.

**GCM mode.** Its universal function has a collision probability that grows with the length of the messages, and in 2005 Niels Ferguson showed that with short tags and long messages the probability of a forgery per attempt far exceeds $2^{-\tau}$; he also showed that every successful forgery gives information on the hash key, and makes the following ones easier. The bound $q / 2^{\tau}$ holds for the ideal code and not for GCM with short tags.

**The proposal.** In 2024 NIST announced a revision of the standard that, among other things, removes tags shorter than 96 bits: with 96 bits even a large number of attempts stays far from success, while with 32 or 64 bits security depends on how many verifications the adversary can obtain.
```
