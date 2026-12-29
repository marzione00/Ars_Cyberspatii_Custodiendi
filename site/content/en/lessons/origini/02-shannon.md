---
titolo: Shannon and secrecy
obiettivo: Follow the model by which Shannon turned Kerckhoffs’ assumption into a mathematical theory, prove how much ciphertext is needed for the key to be determined, and understand why the ciphers in common use rely on the cost of computation.
simbolo: flusso
fonti: C. E. Shannon, A Mathematical Theory of Cryptography, 1945 | C. E. Shannon, Communication Theory of Secrecy Systems, Bell System Technical Journal 28 (4), 1949, pp. 656–715 | C. E. Shannon, Prediction and Entropy of Printed English, 1951 | W. Diffie, Preface to Claude Shannon’s A Mathematical Theory of Cryptography, 2015 | F. W. Kasiski, Die Geheimschriften und die Dechiffrir-Kunst, 1863 | J. Kelsey, Compression and Information Leakage of Plaintext, 2002 | Y. Gluck, N. Harris, A. Prado, BREACH: Reviving the CRIME Attack, 2013
---
Let the reader try to read this sentence, from which all the vowels have been removed: “th scrt f mssg dpnds n th ky”. Almost certainly the reader succeeds, and learns that the secret of a message depends on the key. The experiment says something worth keeping in mind for the whole lesson: a language says many things twice, and a good share of its letters can be guessed from the others. This redundancy is what makes it possible to read a smudged page or to hear a voice amid noise. We shall see that it is also what makes it possible to break a cipher: meaning, which the cipher would like to hide, is precisely the trace that betrays it.

On 1 September 1945 Claude Shannon, a researcher at the Bell Telephone Laboratories, signed a confidential report entitled “A Mathematical Theory of Cryptography”. A revised version appeared in 1949 in the *Bell System Technical Journal* with the title “Communication Theory of Secrecy Systems”; a note in the article dates the report to 1946, while the original document bears the date 1945. Whitfield Diffie, who in 2015 introduced an edition of the report, observed that the order of publication deceives. The report of 1945, about twice as long as the article, contains the whole article of 1949 and a good part of the 1948 paper on information theory; in a note Shannon announces that he intends to develop those results in a memorandum on the transmission of information. Information theory was thus born largely in the service of cryptography, and precedes it only in appearance: the daughter was published before the mother.

The perfect cipher and the theorem by which its key must be at least as long as the message are set out in module 0 of Ars Computandi Quantica, in the lesson “Information and secrecy”. Here we shall examine the part of the article that concerns ciphers with a key shorter than the message, that is, almost all those in use: how much ciphertext suffices to determine the key, why the answer is always “little”, and what then protects a message.

## The model {#modello}

For Shannon a secrecy system is a set of transformations from messages to cryptograms, one for each key. Messages and keys have probabilities known a priori, and the key is chosen independently of the message. To make the problem tractable, he writes, it will be assumed that the enemy knows the system being used. Kerckhoffs’ second requirement thus becomes the starting assumption of a theory: the adversary knows the set of transformations and the probabilities, and ignores only which key and which message were chosen.

In this model the adversary’s knowledge is measured by entropy. Denote by $K$ the key, by $M^n$ the first $n$ symbols of the message and by $C^n$ those of the cryptogram, written in the same alphabet of $L$ symbols. The **equivocation** of the key, $H(K \mid C^n)$, is the average uncertainty that remains about the key after $n$ enciphered symbols have been observed. A language has an entropy $r$ per symbol, which measures the information carried on average by each letter, and a **redundancy** $D = \log_2 L - r$, which measures how much less than the possible maximum each letter carries: it is, in bits, the measure of the vowels that the reader managed to put back in their places. Before any observation the equivocation is $H(K)$. In the perfect cipher observation does not reduce the uncertainty about the message at all; in other ciphers the equivocation of the key decreases as the cryptogram grows longer, and the question is how fast.

## The limit of the equivocation {#limite}

**Proposition.** If the cryptogram has the same length as the message, then $H(K \mid C^n) \ge H(K) - nD$.

*Proof.* Message and key determine the cryptogram, and key and cryptogram determine the message. Computing the entropy of the triple in two ways one therefore has

$$H(K) + H(M^n) = H(K, M^n, C^n) = H(C^n) + H(K \mid C^n)$$

where the first equality also uses the independence of key and message. The cryptogram has $n$ symbols from an alphabet of $L$, so that $H(C^n) \le n \log_2 L$. For a stationary source the entropy per symbol of a block decreases towards $r$, so that $H(M^n) \ge n r$. Substituting,

$$H(K \mid C^n) \ge H(K) + nr - n \log_2 L = H(K) - nD$$

∎

The inequality reads like a balance sheet: each enciphered symbol gives back to the adversary at most $D$ bits of information about the key, exactly the redundancy that the language left in it. As long as $n D < H(K)$ the key cannot be determined with certainty from the cryptogram alone. Shannon then considered a cipher without structure, in which the transformation associated with each key is chosen at random among all possible ones, and showed that for it the limit is reached on average: after $n$ symbols the expected number of keys different from the true one but compatible with the cryptogram is about $2^{H(K) - nD}$, and falls below 1 when

$$n \approx U = \frac{H(K)}{D}$$

Shannon called $U$ the **unicity distance**: beyond that length, as a rule, only one key yields a meaningful text from the cryptogram.

The rule holds on average, and a small example shows what this means. In Caesar’s cipher, which shifts every letter by a fixed number of positions, there are 26 keys, and $H(K) = \log_2 26 \approx 4.7$ bits: with the redundancy of English the unicity distance is little more than one letter. And yet the five-letter cryptogram FKHHU deciphers to CHEER by shifting back 3 and to JOLLY by shifting forward 4, two English words. Words that differ by a constant shift are rare, and a text of a few words excludes them; the average hides these cases, while the proposition, which holds for every cipher, gives only a lower bound on the uncertainty.

Shannon called **ideal** the systems in which the equivocation of the key does not tend to zero however long the cryptogram. The proposition indicates a way of obtaining them: with zero redundancy, that is with a perfectly compressed message, the equivocation remains $H(K)$ for every $n$. In a world without redundancy every key would decipher the cryptogram into a meaningful text, as in Borges’s library, where every possible book exists and none, for that very reason, says anything. The image stops here, because no real compressor reaches that limit.

## Substitution and modern ciphers {#unicita}

For monoalphabetic substitution, with a key chosen at random, $H(K) = \log_2 26! \approx 88.4$ bits, that is $26.6$ decimal digits. Shannon estimated the redundancy of English at about $0.7$ decimal digits per letter and wrote that $\log_{10} 26!$ is about 20, deriving a unicity distance of about 30 letters. The correct value, $26.6$, also pointed out by Diffie, gives with the same redundancy 38 letters. A redundancy of $0.7$ decimal digits, equal to $2.3$ bits, corresponds to an entropy of about $2.4$ bits per letter, close to the $2.3$ bits Shannon estimated by considering only the links between letters at most eight positions apart. Considering links up to a hundred letters, Shannon estimated in 1951 the entropy of English at about one bit per letter; with $D \approx 3.7$ bits one obtains $U \approx 24$ letters. The 1949 article itself reports that by experiment the distance lies between 20 and 30 letters, around 27. Let the reader notice the disproportion: $26!$ keys, a number of twenty-seven digits, and a sentence of two lines is enough to pick one out.

The calculation extends to modern ciphers. An English text written with one byte per character carries about one bit of information per character, and therefore has a redundancy of about 7 bits per character.

| Cipher | $H(K)$ in bits | $D$ in bits per symbol | $U$ |
|---|---|---|---|
| monoalphabetic substitution | $88.4$ | $3.7$ | about 24 letters |
| DES on text in bytes | $56$ | $7$ | about 8 characters |
| AES with a 128-bit key | $128$ | $7$ | about 18 characters |
| AES with a 256-bit key | $256$ | $7$ | about 37 characters |

For the Vigenère cipher, which adds to the message a repeated key word of $d$ letters, Shannon computed a unicity distance of about $2d$ letters; with the redundancy of long links it comes down to about $1.3\,d$. A key word of ten letters is therefore determined by some twenty enciphered letters, or even fewer. The cipher was nonetheless considered secure for centuries, and the general method for breaking it, published by Friedrich Kasiski in 1863, requires much longer texts, in which the same fragments recur. The unicity distance says when the key is determined, and nothing about how much work is needed to find it: it says that the answer exists, and is silent on how to reach it.

Every cipher in common use is therefore determined, in principle, by a few dozen enciphered characters. What protects a message enciphered with AES is the cost of finding that one key. Shannon foresaw this, and distinguished from theoretical secrecy a practical secrecy, measured by the **work characteristic**: the average work required to break a cryptogram with the best known method. It is the distinction Kerckhoffs had made in his first requirement, when he asked for a system undecipherable in practice, if not mathematically; Shannon made it precise, and showed that for short keys only practical security is available.

## Diffusion and confusion {#confusione}

The most radical remedy against statistical analysis is to reduce the redundancy before enciphering: the statistics of the message, Shannon writes, cannot be eliminated except by compression, and otherwise can only be dispersed. Besides this Shannon indicated two methods. **Diffusion** disperses the statistical structure of the message into combinations of many distant symbols, so that every enciphered symbol depends on much of the message. **Confusion** makes complicated the relation between the simple statistics of the cryptogram and the key. Monoalphabetic substitution, in the previous lesson, was an isomorphism that preserved the form of the message; diffusion and confusion serve to destroy precisely that isomorphism, until no form of the plaintext survives as a recognizable form of the cryptogram.

To obtain them Shannon proposed composing simple transformations: good mixing transformations, he writes, are often obtained by repeating the product of two simple operations that do not commute. The most fitting image is that of dough, rolled out and folded over until every grain has travelled far from where it started. DES and AES have this form. Each repeats many times a round that alternates a substitution on small blocks, which produces confusion, and a permutation or a linear combination over the whole block or half of it, which produces diffusion, interleaved with the addition of parts of the key.

## Meaning and limits {#limiti}

The unicity distance is an average computed for a cipher chosen at random, and a real cipher may depart from it in either direction; it says, moreover, that the key is determined, and nothing about the cost of finding it. If the adversary knows part of the message, redundancy is no longer needed: for a random block cipher with a 128-bit key and 128-bit blocks, a single known pair of plaintext and ciphertext blocks leaves on average about one false compatible key, and two pairs practically none. The value of the unicity distance lies in the negative conclusion: with a key shorter than the message, absolute secrecy is impossible after a few dozen symbols, and all practical security rests on an assumption about computation. Shannon had no theory with which to measure that computation. The complexity theory of the seventies and the public-key cryptography of Diffie and Hellman, of 1976, supplied it, together with assumptions that to this day lack a proof.

From Kerckhoffs to Shannon the principle does not change, and becomes measurable. The key is the only unknown, and its length, compared with the redundancy of the message, says for how long the unknown remains one.

## Question: Compressing before enciphering {#comprimere}

Shannon recommended reducing the redundancy of the message before enciphering it. In 2012 Juliano Rizzo and Thai Duong presented CRIME, an attack on HTTPS connections that compressed requests before encrypting them: by inducing the victim’s browser to send requests containing guesses chosen by the attacker next to a secret cookie, they recovered the cookie by observing the length of the encrypted requests. What does compression change in the unicity distance, which assumption of Shannon’s model does CRIME violate, and what conclusion follows?

```risposta
Compression reduces the redundancy $D$ and therefore increases $U = H(K)/D$: in principle more ciphertext is needed for the key to be determined. Against the statistical analysis of the cryptogram it is an advantage, as Shannon had foreseen.

CRIME does not look for the key and does not exploit the statistics of the cryptogram. It exploits its length, which in Shannon’s model is fixed: the cryptogram has as many symbols as the message. After compression the length depends on the content. If the attacker’s guess coincides with a part of the cookie, the compressor replaces the repetition with a reference and the request becomes a few bytes shorter; by repeating the guesses one character at a time, the attacker rebuilds the cookie. The assumption violated is that the only observable thing is the cryptogram as a sequence of symbols of known length, and that the adversary cannot insert chosen text next to the secret. Compression, which took the repetitions out of the message, turned every repetition into a signal visible from outside.

The conclusion is that a result holds within its model. John Kelsey had described attacks of this kind as early as 2002; after CRIME compression at the TLS level was disabled where it was still used, and TLS 1.3 no longer provides for it. A year later, the BREACH attack showed that the compression of HTTP responses, which happens outside TLS, opens the same path.
```

## Problem: The unicity distance of substitution {#distanza}

Consider monoalphabetic substitution on the 26-letter alphabet, with a key chosen at random, applied to English texts with an entropy of one bit per letter. Let the reader compute the redundancy $D$ and the unicity distance; estimate, with the random-cipher model, the expected number of keys different from the true one and compatible with 15 enciphered letters, and say what the proposition guarantees for those 15 letters; and finally repeat the calculation of the distance with the redundancy used by Shannon, $0.7$ decimal digits per letter, with the value of $\log_{10} 26!$ he reports and with the correct one.

```svolgimento
**The redundancy and the distance.** One has $\log_2 26 \approx 4.70$ bits, and therefore $D \approx 4.70 - 1 = 3.70$ bits per letter. With $H(K) = \log_2 26! \approx 88.38$ bits,

$$U = \frac{88.38}{3.70} \approx 23.9$$

and the key is as a rule determined by about 24 letters.

**Fifteen letters.** The expected number of keys different from the true one is

$$2^{88.38 - 15 \cdot 3.70} \approx 2^{32.9} \approx 7.9 \cdot 10^9$$

By the proposition, the equivocation of the key is at least $88.38 - 55.51 \approx 32.9$ bits, whatever the cipher: whoever observes only those 15 letters remains uncertain among a number of keys of the order of $2^{32.9}$. The random model and the lower bound give the same exponent here.

**Shannon’s figures.** With $D = 0.7$ decimal digits and $\log_{10} 26! \approx 20$, as Shannon writes, one obtains $20 / 0.7 \approx 28.6$, that is the “about 30 letters” of the paper. The correct value is $\log_{10} 26! \approx 26.61$, which gives $26.61 / 0.7 \approx 38$ letters. The redundancy of $0.7$ decimal digits, that is $2.33$ bits, comes from statistics that do not go beyond eight letters, and underestimates that of English; the experiment reported by Shannon, around 27 letters, is closer to the estimate with long links.
```
