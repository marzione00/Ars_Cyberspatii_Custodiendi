---
titolo: Hash functions
obiettivo: Tell apart the three kinds of resistance asked of a hash function, prove the birthday bound and measure it on a shortened SHA-256, follow the construction of Merkle and Damgård with its proof, and understand what it means for a function to have fallen.
simbolo: catena
fonti: P. Rogaway, T. Shrimpton, Cryptographic Hash-Function Basics, FSE, 2004 | M. Bellare, P. Rogaway, Random Oracles are Practical, ACM CCS, 1993 | R. Canetti, O. Goldreich, S. Halevi, The Random Oracle Methodology, Revisited, STOC, 1998 | R. C. Merkle, One Way Hash Functions and DES, CRYPTO, 1989 | I. B. Damgård, A Design Principle for Hash Functions, CRYPTO, 1989 | P. C. van Oorschot, M. J. Wiener, Parallel Collision Search with Cryptanalytic Applications, Journal of Cryptology 12 (1), 1999 | M. Stevens, Counter-Cryptanalysis, CRYPTO, 2013 | NIST FIPS 180-4, Secure Hash Standard, 2015 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3.1, 5.6.1
---
A question to warm up: how many people must be in a room for it to be likely that two of them share a birthday? Let the reader answer by instinct and keep the figure in mind. The correct answer, which will come shortly, surprises almost everybody, and the surprise contains the reason why a 256-bit digest offers only 128 bits of security against a certain kind of attack.

A **hash function** turns a message of any length into a string of fixed length, for example 256 bits. Anderson describes it as a random oracle: an elf shut in a box writes down every question, and answers a new question by throwing dice, an old one with the answer given then. Real functions are public algorithms, and the model says what one hopes nobody can do with them. They serve to store passwords, to sign a message by signing its digest, to check that a file has not changed, to commit to a value without revealing it.

The requirements are three, in increasing order of strength. Resistance to **preimages**: given a digest $y$, it is hard to find an $x$ with $h(x) = y$. Resistance to **second preimages**: given $x$, it is hard to find an $x' \neq x$ with the same digest. Resistance to **collisions**: it is hard to find any pair of different messages with the same digest. Phillip Rogaway and Thomas Shrimpton made the definitions and the relations among them precise in 2004. The second follows from the third by a one-line argument: whoever can find a second preimage chooses an $x$ at random, finds an $x'$ for it, and has a collision. The converse does not hold. The first does not follow from the third in general, and artificial examples are built of collision-resistant functions that let preimages be found; for functions that compress a lot, such as those in use, Rogaway and Shrimpton showed that collision resistance guarantees it up to a small loss.

Every use asks for a different combination. Whoever wants to commit to a value without revealing it, for example a prediction, publishes its digest together with a random number kept aside, and reveals both later: collision resistance prevents them from changing the prediction after publishing it, while the random number, together with resistance to preimages, prevents the others from guessing it ahead of time. A signature, instead, holds only if nobody can find two texts with the same digest, because whoever signs one signs the other too.

## The birthday {#compleanno}

Let us go back to the opening question. Anderson tells the problem from which the theorem takes its name. A teacher asks a class of thirty pupils how likely it is that two have their birthday on the same day; almost all think it unlikely, and the probability instead exceeds one half as soon as there are twenty-three pupils.

**Proposition 1.** Draw $q$ values, independent and uniform in a set of $N$ elements. The probability $P$ that two of them coincide satisfies
$$1 - e^{-q(q-1)/2N} \;\le\; P \;\le\; \frac{q(q-1)}{2N}.$$

*Proof.* The value in position $i + 1$ differs from the $i$ before it, if these are distinct, with probability $1 - i/N$. Hence
$$1 - P = \prod_{i=1}^{q-1} \left(1 - \frac{i}{N}\right) \le \prod_{i=1}^{q-1} e^{-i/N} = e^{-q(q-1)/2N},$$
because $1 - x \le e^{-x}$ for every $x$; the lower bound follows. For the upper one, the pairs of positions are $q(q-1)/2$, and each coincides with probability $1/N$: the probability that at least one coincides does not exceed the sum.

∎

The probability reaches one half when $q(q-1)/2N \approx \ln 2$, that is for $q \approx 1.18 \sqrt{N}$. With $N = 365$ one gets $22.5$, and Anderson’s twenty-three pupils. For a hash function of $n$ bits, modelled as a random function, $N = 2^n$, and a collision is found by computing about $2^{n/2}$ digests. A preimage takes much more: each attempt succeeds with probability $2^{-n}$, and $q$ attempts succeed with probability $1 - (1 - 2^{-n})^q$, which does not exceed $q / 2^n$. This is why a 256-bit digest offers 128 bits of security against collisions and 256 against preimages.

The experiment looks for collisions and preimages on the first bits of SHA-256, the function of the FIPS 180-4 standard, computed in the browser on the number of the trial and on a counter. Shortening the digest to about twenty bits makes the search short enough to repeat it hundreds of times.

```esperimento nome=compleanno
The frequency with which the search succeeds within a given number of digests, compared with Proposition 1 for collisions and with the probability of hitting a given target for preimages. The collision curve rises when the digests computed approach the square root of the possible ones, the preimage curve when they approach their number.
```

The measurements of one chart come from the same trials, each continued up to the first coincidence, and this is why the points rise without ever falling. The search of the experiment keeps all the digests already computed. Paul van Oorschot and Michael Wiener showed how to do without them: the function is iterated on itself and one looks for the point where the sequence closes on itself, as in Pollard’s rho method, and several machines cooperate by noting only the digests of a particular form. Memory becomes negligible and the work stays about $2^{n/2}$.

## The construction of Merkle and Damgård {#merkle}

The most used functions, from MD5 to SHA-2, arise from a compression function $f$, which receives a state of $n$ bits and a block of the message and returns a new state of $n$ bits. The message is completed with a bit $1$, with zeros and with its length, up to a whole number of blocks $M_1, \dots, M_\ell$; then one starts from a fixed value $H_0$ and computes
$$H_i = f(H_{i-1}, M_i), \qquad h(M) = H_\ell.$$
The construction has the shape of a recursion: the digest of a message is obtained from the digest of its initial part, treated in turn in the same way, down to the fixed value from which everything starts. Ralph Merkle and Ivan Damgård proved independently, in 1989, that the construction preserves collision resistance, and the proof, as befits a recursion, climbs back along the chain one link at a time.

**Proposition 2.** If the length of the message enters the last block, every collision of $h$ gives a collision of $f$.

*Proof.* Let $M \neq M'$ with $h(M) = h(M')$, and let $H_i$ and $H'_j$ be the states of the two chains, of $\ell$ and $\ell'$ blocks. If the lengths differ, the last blocks differ, and $f(H_{\ell-1}, M_\ell) = f(H'_{\ell'-1}, M'_{\ell'})$ is a collision of $f$ with different arguments. If the lengths are equal one goes back from the end: at the last step the final states coincide; if the arguments $(H_{i-1}, M_i)$ and $(H'_{i-1}, M'_i)$ differ the collision is found, otherwise $H_{i-1} = H'_{i-1}$ and one repeats one step earlier. Since $M \neq M'$, sooner or later two different blocks are met, and there the arguments differ.

∎

The length in the last block is not a detail. Without it, a block $B$ with $f(H_0, B) = H_0$, that is, a fixed point of the compression starting from the initial value, would give the same digest to the messages $B$, $BB$, $BBB$ and so on, and the proof would stop at the case of different lengths, which is exactly the one the length settles.

The proposition moves the problem onto the compression function, which Anderson shows built from a block cipher: the block of the message acts as the key and the previous state is added to the result, so that the function cannot be inverted. The construction, however, has a flaw that the proposition does not see. The final digest is the state of the chain: the function shows the world the exact point at which its computation stopped, and whoever knows it can resume it from there: knowing $h(M)$ and the length of $M$, one computes the digest of $M$ followed by the padding and by a text of one’s choice, without knowing $M$. The lesson on message authentication shows where this becomes an attack. SHA-3, chosen through a NIST competition and standardised in 2015, has a different structure and does not suffer from it.

## The random oracle as an assumption {#oracolo}

Proposition 1 treats the digest as a random function, and so do many proofs of practical schemes. In 1993 Mihir Bellare and Phillip Rogaway proposed to make this a method: one proves the security of a scheme assuming that everybody, the adversary included, can only query a random oracle, and then replaces the oracle with a concrete function such as SHA-256. The method has given efficient schemes, some of which are in use in signatures and in public-key encryption. In 1998 Ran Canetti, Oded Goldreich and Shai Halevi showed that the replacement is not guaranteed: they built schemes secure in the oracle model and insecure with any concrete function. The examples are artificial, built with a trick of self-reference akin to Cohen’s: the scheme examines the description of the function that replaces the oracle and misbehaves precisely when it recognizes it, and no scheme in use has fallen this way; they say, however, that a proof in the oracle model concerns a world that does not exist, and that trust in the replacement is one more assumption. The lesson on proofs by reduction returns to the distinction.

## The functions that have fallen {#cedute}

The birthday bound is a ceiling: a function has fallen when collisions are found with less work. Anderson goes through the series. MD4 fell in 1998 at the hands of Hans Dobbertin, MD5 in 2004 at the hands of Xiaoyun Wang and her colleagues, and today its collisions are found easily even between messages with a prescribed format, such as certificates. The following year Wang, with Yiqun Lisa Yin and Hongbo Yu, reduced the work for SHA-1 to $2^{69}$ steps, against the $2^{80}$ of the birthday; in February 2017 researchers from Amsterdam and Google published a collision, and in 2020 Gaëtan Leurent and Thomas Peyrin made chosen-prefix collisions possible, which allow a certificate to be forged for a cost of a few tens of thousands of dollars.

A **chosen-prefix** collision is the one a forger needs: given two arbitrary beginnings, one harmless and one hostile, one appends to each blocks computed on purpose so that the two digests coincide. Marc Stevens and his colleagues built one for MD5 in 2007, and in 2008 they used it to obtain from a certification authority a false authority certificate; Microsoft excluded MD5 signatures for the authorities of its root certificate programme from 15 January 2009. In 2012 the spy program Flame spread as a Windows update signed with a certificate that appeared to be Microsoft’s: a licensing service of the company still signed with MD5, and the authors of Flame obtained from it the signature of a harmless certificate that collided with the hostile one. Stevens recognised in the certificates a variant of the attack not known before, with a technique he called counter-cryptanalysis.

Anderson warns that the gravity of a collision depends on the use. For court forensics, which keep the digests of seized files, a collision would signal an attempt at tampering and lead to a more careful examination; in certificate signatures, where the authority signs a text prepared by others, a collision is enough to deceive whoever trusts the authority.

## Question: Recognition among twenty thousand people {#biometria}

Anderson considers a biometric system that confuses two people chosen at random with probability one in a million, and a university of twenty thousand people. How many pairs of people are there, and how many confusions are expected? Let the reader say also how many people suffice for the first confusion to become likely, and why the system can serve to verify a claimed identity, while it is not enough to recognise one person among all.

```risposta
**The pairs.** The pairs of people are $20\,000 \cdot 19\,999 / 2 \approx 2 \cdot 10^8$. With a probability of $10^{-6}$ per pair, the expected number of confused pairs is about $200$.

**The first confusion.** It is the birthday problem with $N = 10^6$: the probability of a confusion reaches one half for $q \approx 1.18 \sqrt{10^6} \approx 1200$ people, in agreement with Anderson, who speaks of somewhat over a thousand enrolled.

**Verifying and recognising.** To verify a claimed identity the system compares the person with a single stored template, and errs with probability $10^{-6}$. To recognise one person among all it compares the person with twenty thousand templates, and the occasions for error grow with their number; across the whole population, the pairs grow with the square, and this is what makes confusions unavoidable. The same distinction separates second preimages, where the adversary must hit a given target, from collisions, where any pair is enough.
```

## Problem: The miners and SHA-256 {#minatori}

Bitcoin miners compute SHA-256 digests, and according to Anderson they solve a 68-bit puzzle in ten minutes, that is, they find a message whose digest begins with 68 zeros. Let the reader say how many digests the puzzle requires on average, how long that power would need for a collision of SHA-256 and for a preimage found by brute force, and how long for a SHA-1 collision with the $2^{60}$ computations that Anderson attributes to the best attack.

```svolgimento
**The puzzle.** Every digest begins with 68 zeros with probability $2^{-68}$, and the expected number of attempts is $2^{68}$: it is a partial preimage.

**SHA-256.** A brute-force collision takes about $2^{128}$ digests, that is $2^{60}$ intervals of ten minutes, about $2.2 \cdot 10^{13}$ years. A preimage takes $2^{256}$ digests, $2^{188}$ intervals: a number of years with more than fifty digits.

**SHA-1.** With $2^{60}$ computations, the same power takes ten minutes divided by $2^{8}$, a little over two seconds. The comparison must be taken with caution, because the computations of the attack are not complete SHA-256 digests; it remains that the distance between the two functions lies in the exponent, and a faster computer does not reduce it.
```
