---
titolo: Proofs by reduction
obiettivo: Understand what a security proof states, prove the switch from random permutations to random functions and measure its cost, carry out in full a reduction for counter mode, and assess what a proof guarantees and where proofs have gone wrong.
simbolo: livelli
fonti: M. Bellare, A. Desai, E. Jokipii, P. Rogaway, A Concrete Security Treatment of Symmetric Encryption, FOCS, 1997 | M. Bellare, P. Rogaway, The Security of Triple Encryption and a Framework for Code-Based Game-Playing Proofs, EUROCRYPT, 2006 | K. Bhargavan, G. Leurent, On the Practical (In-)Security of 64-bit Block Ciphers, ACM CCS, 2016 | M. Luby, C. Rackoff, How to Construct Pseudorandom Permutations from Pseudorandom Functions, SIAM Journal on Computing 17 (2), 1988 | V. Shoup, OAEP Reconsidered, CRYPTO, 2001 | E. Fujisaki, T. Okamoto, D. Pointcheval, J. Stern, RSA-OAEP Is Secure under the RSA Assumption, CRYPTO, 2001 | N. Koblitz, A. Menezes, Another Look at Provable Security, Journal of Cryptology 20 (1), 2007 | B. Blanchet, A Computationally Sound Mechanized Prover for Security Protocols, IEEE Symposium on Security and Privacy, 2006 | NIST SP 800-131A Rev. 2, 2019 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3, 5.4.1.1, 5.4.3.1
---
What can it mean to prove that a cipher is secure, if nobody can prove that any problem is hard? The answer is one of the most ingenious ideas of cryptography, and it has the shape of a translation: one shows how to turn every attacker of the scheme into an attacker of something else, believed unassailable. The attacker of the scheme thus becomes a cog inside a larger machine, which uses it without knowing how it works.

Nobody can prove that a cipher is secure in an absolute sense, because a proof of this kind would solve open problems of complexity theory, as the lesson on the discrete logarithm recalled. What cryptography proves is a **reduction**: if there is an adversary $A$ that wins the game against the scheme, then there is an adversary $B$, built from $A$, that wins the game against a simpler and better studied assumption, for example that a block cipher cannot be told apart from a random permutation. Anderson describes the typical form this way: a probabilistic algorithm that learns what it should not would give an efficient discriminator for a primitive already trusted.

In the concrete form of the first lesson a reduction is an inequality,
$$\mathrm{Adv}_{\text{scheme}}(A) \le c \cdot \mathrm{Adv}_{\text{assumption}}(B) + \delta,$$
with the time of $B$ close to that of $A$. The factor $c$ and the term $\delta$ say how much of the security of the assumption passes to the scheme, and the reduction is called **tight** when they are small. A reduction must also be efficient: if $B$ could work as long as it liked, trying every key would be enough, and the inequality would say nothing.

## Permutations and functions {#scambio}

A block cipher with a fixed key is a permutation of the $n$-bit blocks: different blocks give different ciphertext blocks. The natural assumption is that, with a random key, it cannot be told apart from a permutation chosen at random among all. Many proofs, however, reason more conveniently with a random function, which can give the same answer to two different questions. The switch from one to the other has a cost, which the following proposition measures.

That a block cipher can behave like a random permutation is not only a hope about DES or AES. In 1988 Michael Luby and Charles Rackoff proved that three Feistel rounds, with round functions indistinguishable from random functions, give a permutation indistinguishable from a random one, and four give one that resists even whoever can ask for inverses; Anderson recalls the result when discussing Feistel ciphers. The cipher in miniature of the first lesson has the same structure, but with round functions that carry no guarantee, and this is why it serves only to count keys.

**Proposition 1.** An adversary that asks $q$ distinct questions to a box distinguishes a random permutation of the $n$-bit blocks from a random function with advantage at most
$$\frac{q(q-1)}{2^{n+1}}.$$

*Proof.* Imagine the random function built while the adversary queries it: at every new question an answer is chosen uniformly among the $2^n$ blocks. Call **bad** the event that an answer coincides with a previous one. As long as the event does not happen, the answers are distinct blocks, each uniform among those not yet used, that is, exactly the answers of a random permutation built in the same way. The two boxes therefore behave identically until the bad event happens, and the probability that the adversary answers differently in the two cases does not exceed the probability of that event, which by Proposition 1 of the lesson on hash functions is at most $q(q-1)/2^{n+1}$.

∎

The proof looks harmless, and its history shows that it is not. In 2006 Mihir Bellare and Phillip Rogaway noted that the version widespread in the literature conditioned the probability on the absence of coincidences in a way that, with an adversary choosing its questions according to the answers, is not correct. The result was true, the proof was not. It is a distinction that Gödel made famous in a far deeper context: the truth of a statement and the existence of a correct proof of it are different things, and here the second had been missing for years without anybody noticing. From that observation came the method of **games written as programs**: every step of a proof is a game described precisely, and two games that coincide until a bad event differ at most by the probability of that event, as in the proof just given.

The experiment plays the game: a box answers as a function or as a permutation, at random, and the adversary says “function” if it sees two equal answers.

```esperimento nome=scambio
The advantage of the adversary that tells a random function from a random permutation by checking whether two answers coincide. The curve rises when the questions approach the square root of the number of possible blocks.
```

The adversary of the experiment almost exactly achieves the bound of the proposition, which therefore cannot be improved: with $n$-bit blocks, after about $2^{n/2}$ questions a permutation and a function can be told apart.

## A complete reduction {#contatore}

The first lesson introduced counter mode with a random value, $c = (r, E_k(r) \oplus m)$. The following reduction shows that it is indistinguishable if the block cipher is indistinguishable from a random permutation.

**Proposition 2.** For every adversary $A$ that has $q$ one-block messages encrypted there is an adversary $B$, with about the same time, that distinguishes $E_k$ from a random permutation by asking $q + 1$ questions, and such that
$$\mathrm{Adv}_{\text{ind}}(A) \le 2 \, \mathrm{Adv}_{\text{prp}}(B) + \frac{(q+1)^2}{2^n}.$$

*Proof.* Three worlds are compared, differing only in the box used in place of $E_k$: the real cipher, a random permutation, a random function.

From the first to the second. $B$ receives a box, plays the part of the encryptor for $A$ using the box in place of $E_k$, chooses the coin of the challenge itself and answers $1$ if $A$ guesses. If the box is the cipher, $A$ plays in the first world; if it is a permutation, in the second. The difference between $A$’s probabilities of winning in the two worlds is therefore at most the advantage of $B$.

From the second to the third. The questions to the box are at most $q + 1$, and by Proposition 1 the difference is at most $(q+1)q/2^{n+1}$.

In the third world. If the value $r$ of the challenge differs from all those used for $A$’s queries, the function’s answer on $r$ is uniform and independent of everything $A$ has seen: the message is hidden by a perfectly random block, as in the perfect cipher, and $A$ wins with probability $1/2$. The value of the challenge coincides with one of the $q$ previous ones with probability at most $q/2^n$.

The reasoning by intermediate worlds, called **hybrids**, is the pattern of almost all proofs: one passes from the real scheme to an ideal one by small changes, each of which costs at most the advantage of an adversary against an assumption or the probability of a rare event, and in the ideal world one concludes with an information-theoretic argument. Whoever knows Escher’s woodcuts entitled “Metamorphosis” will recognize the same procedure: one drawing turns into another through passages each almost invisible. In the proof, unlike the woodcut, every passage must have a measured cost, and the total cost is the sum of the costs.

Summing up, the probability that $A$ wins in the first world is at most $\frac{1}{2} + \mathrm{Adv}_{\text{prp}}(B) + (q+1)q/2^{n+1} + q/2^{n+1}$, and the advantage, which is twice that minus one, is at most $2\,\mathrm{Adv}_{\text{prp}}(B) + (q+1)^2/2^n$.

∎

The term $(q+1)^2/2^n$ does not depend on the cipher: it is the price of the block size, and it comes close to $1$ when the number of blocks encrypted with the same key approaches $2^{n/2}$. For AES, with 128-bit blocks, the limit is far away. For ciphers with 64-bit blocks, such as triple DES and Blowfish, it is at $2^{32}$ blocks, 32 gibibytes. In 2016 Karthikeyan Bhargavan and Gaëtan Leurent turned it into an attack, called Sweet32: in a long HTTPS connection encrypted with triple DES, a coincidence between two ciphertext blocks reveals the sum of two plaintext blocks, and with about 785 gigabytes of traffic, collected in a time between 19 and 38 hours, they recovered an authentication cookie. The proof had indicated the limit years before; the attack showed that the limit is reached. Anderson uses the same argument, with 16-bit blocks and a coincidence expected after a few hundred blocks, to explain why practical ciphers have blocks of 64 or 128 bits. NIST then disallowed triple DES for encryption after 31 December 2023.

## What a proof is worth {#valore}

A tight reduction transfers to the scheme almost all the security of the assumption; a reduction that loses a large factor, for example the number of queries or of users, forces keys longer than they seem. In 2007 Neal Koblitz and Alfred Menezes argued that many proofs, taken literally with the parameters in use, guarantee much less than their statements suggest, and that some concern a model far from the real system. The criticism made the explicit computation of losses more common.

Propositions 1 and 2 are proved in the **standard model**: the only assumption concerns the block cipher. Many proofs of public-key schemes, such as those of PSS and of the Schnorr signature in the lesson on signatures, rely instead on the random oracle, and the result of Canetti, Goldreich and Halevi recalls that the switch from the oracle to a concrete function is one more assumption, which no reduction covers.

Proofs can also be wrong. In 1994 Bellare and Rogaway proposed the OAEP scheme for encrypting with RSA, with a proof in the random oracle model. In 2001 Victor Shoup showed that the proof had a gap and that, for an arbitrary trapdoor permutation, the statement could not be obtained that way; the same year Eiichiro Fujisaki, Tatsuaki Okamoto, David Pointcheval and Jacques Stern proved that for RSA the conclusion remains true, with a different argument and a less tight reduction. The case, together with that of Proposition 1, pushed towards proofs checked by a computer: in 2006 Bruno Blanchet presented CryptoVerif, which produces reductions like that of Proposition 2 for protocols, and tools of this kind have been used for TLS 1.3.

A proof, finally, concerns the model. Proposition 2 says nothing about the time taken to encrypt, about the error that reveals a wrong padding or about the generator that chooses $r$. Its value lies in separating what depends on the cipher from what depends on the construction, and in indicating with a number, such as $2^{n/2}$, where the construction stops protecting.

## Question: An inefficient reduction {#efficienza}

Let us consider this “proof”: if an adversary $A$ wins the indistinguishability game against counter mode, then the adversary $B$ that tries all the $2^k$ keys of the cipher distinguishes it from a random permutation; hence if the cipher is secure so is the mode. What is wrong, and what must hold for the time of $B$ in a useful reduction?

```risposta
**The mistake.** The adversary $B$ distinguishes the cipher from a random permutation even without using $A$: it is enough to try all the keys and see whether one of them reproduces the answers of the box. The assumption that the cipher cannot be told apart from a permutation, however, concerns adversaries working in a limited time, much less than $2^k$, and a $B$ that works $2^k$ steps does not contradict it. The “proof” therefore ties the success of $A$ to nothing that the assumption excludes.

**What is needed.** In a useful reduction the time of $B$ is that of $A$ plus a small amount of work, for example proportional to the number of $A$’s queries, as in Proposition 2, where $B$ merely plays the part of the encryptor. Only in this way does an efficient $A$ give an efficient $B$, and the assumption, which excludes efficient $B$ with large advantage, also excludes the $A$.

**The advantage.** The same holds for the advantage: a reduction that gave $B$ an advantage equal to that of $A$ divided by $2^k$ would say nothing, because that advantage is within reach of exhaustive search anyway. The inequality is useful when $c$, $\delta$ and the added time are small compared with the resources considered realistic.
```

## Problem: 64-bit blocks {#blocchi}

A cipher with 64-bit blocks encrypts a long connection in chaining mode. Let the reader say after how much data, in bytes, a coincidence between two ciphertext blocks becomes as likely as one half; how many coincidences are expected in the 785 gigabytes of the Sweet32 attack; and how much data would be needed for the same effect with 128-bit blocks.

```svolgimento
**The first coincidence.** By the birthday bound the probability reaches one half after about $1.18 \cdot 2^{32} \approx 5.1 \cdot 10^9$ blocks of 8 bytes, that is about 40 gigabytes.

**The 785 gigabytes.** They are about $9.8 \cdot 10^{10}$ blocks, and the expected number of coinciding pairs is $q^2 / 2^{65} \approx 260$. Every coincidence reveals the sum of two plaintext blocks, and the attack needs many because only some concern the cookie and a known block.

**With 128 bits.** The first coincidence becomes likely after about $2^{64}$ blocks of 16 bytes, that is $2^{68}$ bytes, 256 exbibytes: no connection and no key encrypts that much. The term of Proposition 2 stays negligible for every realistic use.
```
