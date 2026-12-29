---
titolo: Ciphers and indistinguishability
obiettivo: Define the security of a cipher by means of a game between the one who encrypts and an adversary with limited resources, measure the adversary’s advantage as a function of the work it does, and prove why no deterministic scheme passes the game.
simbolo: confronto
fonti: S. Goldwasser, S. Micali, Probabilistic Encryption, Journal of Computer and System Sciences 28 (2), 1984 | M. Bellare, A. Desai, E. Jokipii, P. Rogaway, A Concrete Security Treatment of Symmetric Encryption, FOCS, 1997 | NIST SP 800-38D, Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC, 2007 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3, 5.5.1, 5.5.3
---
I shall begin with a board game that the reader can play with a friend. The first player writes two different sentences, of the same length, on two slips of paper and hands them to the second; the second encrypts one of them, chosen by tossing a coin, and gives back only the encrypted slip. The first must say which of the two sentences is hidden in it. If the first player guesses right more often than one time in two, the cipher has lost. The game asks very little of the adversary: nobody asks it to read the message, or even to guess one of its letters, but only to tell apart two sentences it chose itself. Precisely this modesty makes it severe, because a cipher that passes it lets nothing through, not even the shadow of a difference.

The lesson on Shannon showed that perfect secrecy requires a key at least as long as the set of messages. The ciphers in daily use have keys of 128 or 256 bits and encrypt gigabytes: against an adversary with unlimited resources they would be insecure, because it could try every key. Modern cryptography changes the adversary. It imagines one with limited time and memory, and asks that the probability of success stay small for every adversary of that size. To give this request a precise meaning two things are needed: a way of saying what winning means, which is just the game of the slips, and a way of counting how much work it costs.

## The game {#gioco}

Shafi Goldwasser and Silvio Micali proposed in 1982, and published in 1984, a definition that does not depend on what the adversary wants to know. A cipher has **semantic security** if everything an efficient adversary can compute about a message by looking at the ciphertext, it could also compute without looking at it. The definition is hard to check directly, because it quantifies over everything one might want to know; the two authors connected it to a second one, easier to handle, which today is written as a game. For this work they received the 2012 Turing Award.

The **indistinguishability** game goes as follows. The one who encrypts chooses a key $k$ at random. The adversary can ask for the encryption of messages of its choice, then chooses two messages $m_0$ and $m_1$ of the same length and hands them over. The one who encrypts tosses a coin $b$ and returns the encryption of $m_b$. The adversary can ask for more encryptions, and finally answers with a bit $b'$. It wins if $b' = b$. Answering at random it wins half the time, and so one measures by how much it does better:

$$\mathrm{Adv}(A) = 2 \, \Pr[b' = b] - 1.$$

The advantage is $0$ for whoever guesses and $1$ for whoever always recognises the message. The requirement of two messages of the same length is a concession: Anderson notes that the ciphers in use do not hide the length, and without that condition none would pass the game. The possibility of having messages of one’s choice encrypted gives the definition its name, security against chosen-plaintext attacks. Anderson connects it to the “lunchtime” attack: someone uses another person’s device for a while, when its owner is away, and tries the operations the device allows.

## No deterministic scheme {#deterministico}

**Proposition 1.** If encryption is deterministic, that is, if the same message with the same key always gives the same ciphertext, there is an adversary that with a single query has advantage $1$.

*Proof.* The adversary chooses two different messages $m_0$ and $m_1$, asks for the encryption $c_0$ of $m_0$, receives the challenge $c$ and answers $b' = 0$ if $c = c_0$, otherwise $b' = 1$. If $b = 0$ the challenge is the encryption of $m_0$, which by hypothesis coincides with $c_0$. If $b = 1$ the challenge is the encryption of $m_1$, which differs from $c_0$ because a cipher must be decryptable and two different messages cannot have the same ciphertext. The adversary always wins, and the advantage is $1$.

∎

The proposition looks like an artefact of the game, and it is instead the most common mistake in the use of block ciphers. The mode called **electronic code book** encrypts every block of the message separately with the same key, and equal blocks give equal ciphertext blocks. Anderson shows a picture of a penguin encrypted this way, which remains recognizable. The reader of the lesson on Kerckhoffs will see the reason at once: the cipher has turned every block into another without touching the arrangement of the blocks, and the shape of the drawing has passed intact to the other side. It is the isomorphism of monoalphabetic substitution, moved from the level of letters to that of sixteen-byte blocks. Anderson also recalls a corporate mail system of the last century: the key came from an eight-character password, the block of zeros appeared more often than the others, and it was enough to encrypt it with every password of a dictionary to read the messages of whoever had chosen one of them.

The remedy is to bring in chance, and so to break the isomorphism. In **counter mode** with a random value a fresh $r$ is chosen for every message and the pair
$$c = (r, \; E_k(r) \oplus m)$$
is sent, where $E_k$ is the block cipher. The same message encrypted twice gives two different texts, and the query of Proposition 1 no longer helps the adversary. The value $r$ is not secret, but it must not repeat: the question at the bottom of the page shows what happens when it does.

The same principle is at the origin of the work of Goldwasser and Micali, who called it **probabilistic encryption**. Their example was public-key encryption. In textbook RSA, $c = m^e \bmod N$, the message stays hidden but a piece of information about it passes intact into the ciphertext: the Jacobi symbol, which tells whether a number can be a square modulo $N$, satisfies
$$\left(\frac{c}{N}\right) = \left(\frac{m}{N}\right)^{e} = \left(\frac{m}{N}\right),$$
because the symbol is multiplicative, equals $\pm 1$ for the numbers coprime with $N$, and $e$ is odd. Whoever knows only $c$ and the public key computes the symbol in polynomial time, and so knows something about the message: the cipher hides the content and lets through a shadow of its form, enough to win the game of the slips. The scheme Goldwasser and Micali proposed encrypts one bit at a time: the public key contains $N = pq$ and a number $y$ that is not a square modulo $N$, while having Jacobi symbol $1$; the bit $0$ becomes $x^2 \bmod N$ and the bit $1$ becomes $y x^2 \bmod N$, with $x$ chosen at random every time. Whoever knows $p$ tells the squares from the other numbers, and decrypts; whoever does not must solve the quadratic residuosity problem, which is believed hard enough. The scheme is slow, because every bit becomes a number as long as $N$, and it has remained an example; the definition and the idea of the random value have remained in practice.

## How much the adversary works {#lavoro}

Against counter mode an adversary can always try keys. Anderson calls **concrete security** the model that counts this work: a system is $(t, \varepsilon)$-secure if every adversary working for a time $t$ succeeds with probability at most $\varepsilon$. In 1997 Mihir Bellare, Anand Desai, Eron Jokipii and Phillip Rogaway gave this form to the definitions of the game, and computed the highest advantage against the modes of operation as a function of the adversary’s resources. They also considered several versions of the game, among them one in which the adversary presents many pairs of messages and receives each time the encryption of the first or of the second, always in the same position, and showed that the versions imply one another, with a loss in the advantage that at most grows in proportion to the number of queries: the choice among them is a matter of convenience in the proofs.

**Proposition 2.** Keys have $n$ bits. The adversary asks for the encryption of $m_0$, tries $t$ distinct keys on the answer received and, if one of them reproduces it, decrypts the challenge with that key; otherwise it guesses. If no wrong key reproduces the answer, its advantage is
$$\mathrm{Adv} = \frac{t}{2^n}.$$

*Proof.* The key is uniform among the $2^n$, and the probability that it is among the $t$ tried is $t / 2^n$. In that case the adversary finds it, because only the right key reproduces the answer, decrypts the challenge and wins. Otherwise it answers at random and wins with probability $1/2$. Hence
$$\Pr[b' = b] = \frac{t}{2^n} + \left(1 - \frac{t}{2^n}\right)\frac{1}{2} = \frac{1}{2} + \frac{t}{2^{n+1}},$$
and the advantage, $2 \Pr[b' = b] - 1$, equals $t / 2^n$.

∎

The ratio between advantage and work stays $2^{-n}$ however the adversary spreads its attempts, and this is why a cipher is said to offer $n$ **bits of security** if no attack does better than exhaustive search. The experiment plays the game with a cipher in miniature, with 32-bit blocks and keys of up to 12 bits, so that the browser can try every key. The hypothesis of the proposition almost always holds: a wrong key reproduces the answer with probability close to $2^{-32}$.

```esperimento nome=chiave
The advantage of the adversary who tries keys, measured over many games and compared with Proposition 2. With deterministic encryption Proposition 1 wins, whatever the number of keys tried.
```

The measurements oscillate around the curve of the theory, and the interval drawn around each point is two standard errors. With real keys the numbers change scale. Anderson observes that the network of bitcoin miners, the most powerful adversary in existence when he was writing, solves a 68-bit puzzle in about ten minutes: an 80-bit key would take it about a month, and a 128-bit one $2^{48}$ times as long.

## Asymptotic and concrete {#asintotico}

Goldwasser and Micali stated the definition in asymptotic terms. The length of the key is a **security parameter** $n$; adversaries are probabilistic algorithms running in time polynomial in $n$; the scheme is secure if the advantage of each of them is **negligible**, that is, it becomes smaller than the inverse of every polynomial as $n$ grows. Proposition 2 respects the definition: for polynomial $t$, $t / 2^n$ is negligible. The concrete formulation says something more, namely which value of $n$ is enough for a given $t$, and it serves whoever has to choose a key or a usage limit. The second is the one of standards: the NIST recommendation on GCM mode, which uses counter mode, limits to $2^{32}$ the encryptions with the same key when the initial values are chosen at random, so that the probability that one of them repeats stays at most $2^{-32}$.

## Meaning and limits {#limiti}

The game concerns confidentiality and nothing else. Anderson describes the attack on an additive cipher such as counter mode: whoever knows the position of the amount in an encrypted payment order can change it without knowing the key, because changing a bit of the ciphertext changes the same bit of the message. The scheme remains indistinguishable and the message has been forged; message authentication is the subject of the third lesson. There are stronger definitions, in which the adversary can also have texts of its choice decrypted, except the challenge, and the lesson on proofs by reduction will show how one proves that a scheme satisfies them from an assumption on the block cipher.

## Question: A value that repeats {#ripetizione}

In counter mode the value $r$ has $\ell$ bits and is chosen at random for every message. What does an adversary obtain if the challenge uses the same $r$ as an encryption it has asked for, and which advantage, at most, does the strategy of asking for $q$ encryptions of $m_0$ and hoping for a coincidence guarantee? Let the reader derive from this the NIST limit.

```risposta
**The same value.** If the challenge is $(r, E_k(r) \oplus m_b)$ and the adversary has already received $(r, E_k(r) \oplus m_0)$, the bitwise difference of the two second terms equals $m_b \oplus m_0$: it is zero if $b = 0$ and nonzero if $b = 1$. The adversary recognises the message without knowing the key, as in the attack on ciphertexts with the same keystream that Anderson recalls for the Venona case.

**The strategy of queries.** The adversary asks for $q$ encryptions of $m_0$ and obtains $q$ random values. The value of the challenge coincides with one of them with probability at most $q / 2^{\ell}$; in that case it wins, otherwise it guesses. The advantage of this strategy is therefore at most $q / 2^{\ell}$, and it comes close to $1$ when $q$ approaches $2^{\ell}$.

**The limit.** Among many encryptions with random values, the probability that any two values coincide grows as the square of the number of encryptions, as the lesson on hash functions shows. With 96-bit values and $2^{32}$ encryptions it stays of the order of $2^{-32}$, and this is the limit that NIST imposes before changing the key.
```

## Problem: The keys of 1977 and those of today {#chiavi}

Let us take Anderson’s numbers at face value: $2^{68}$ attempts in ten minutes. Let the reader compute how long that computing power needs to try every 56-bit key, the length of the 1977 DES, and which advantage it obtains in a year against a 128-bit key, and then say how many keys it would have to try to reach an advantage of $2^{-20}$ against 128-bit AES, and how long it would need.

```svolgimento
**DES.** The 56-bit keys are $2^{56} = 2^{68} / 2^{12}$, and they are tried in ten minutes divided by $4096$, that is about $0.15$ seconds.

**A year against 128 bits.** A year contains about $52\,600$ intervals of ten minutes, a little less than $2^{15.7}$, hence about $2^{83.7}$ attempts. By Proposition 2 the advantage is $2^{83.7} / 2^{128} = 2^{-44.3}$, about $4.6 \cdot 10^{-14}$.

**An advantage of $2^{-20}$.** It needs $t = 2^{-20} \cdot 2^{128} = 2^{108}$ attempts, that is $2^{40}$ times those of ten minutes: about $1.1 \cdot 10^{13}$ minutes, more than twenty million years. The difference between 56 and 128 bits is not a factor of $2.3$: it is a factor of $2^{72}$ in the work.
```
