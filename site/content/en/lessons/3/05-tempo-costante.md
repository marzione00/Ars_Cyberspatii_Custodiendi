---
titolo: Constant time
obiettivo: Know the rules of code whose duration does not depend on secrets, prove that RSA blinding makes exponentiation independent of the ciphertext, measure with Welch’s test whether an implementation reveals a difference, and recognize the limits that hardware imposes on these defences.
simbolo: livelli
fonti: P. C. Kocher, Timing Attacks on Implementations of Diffie-Hellman, RSA, DSS, and Other Systems, CRYPTO, 1996 | P. L. Montgomery, Speeding the Pollard and Elliptic Curve Methods of Factorization, Mathematics of Computation 48 (177), 1987 | M. Joye, S.-M. Yen, The Montgomery Powering Ladder, CHES, 2002 | E. Käsper, P. Schwabe, Faster and Timing-Attack Resistant AES-GCM, CHES, 2009 | G. Goodwill, B. Jun, J. Jaffe, P. Rohatgi, A Testing Methodology for Side-Channel Resistance Validation, NIST Non-Invasive Attack Testing Workshop, 2011 | O. Reparaz, J. Balasch, I. Verbauwhede, Dude, is my code constant time?, DATE, 2017 | Y. Wang, R. Paccagnella, E. T. He, H. Shacham, C. W. Fletcher, D. Kohlbrenner, Hertzbleed: Turning Power Side-Channel Attacks Into Remote Timing Attacks on x86, USENIX Security Symposium, 2022 | Python Software Foundation, hmac: Keyed-Hashing for Message Authentication, Python documentation
---
An experienced poker player learns to bet always with the same gesture and the same duration, whatever card is in his hand. One thing alone is asked of the player: that the gesture, slow or quick, should not depend on the hand. The discipline has something of metre about it. A sonnet has fourteen lines whatever it tells, and its form says nothing about the content; the rules of this lesson impose on code a metre of the same kind, in which the shape of the execution stays the same for every secret.

The lessons of this module have shown three ways by which a secret reaches the adversary: the duration of a computation, the cache lines the computation touches, the instructions the processor executes ahead of time. The defence they share has an imprecise name, **constant time**: the duration may vary, provided it does not depend on secrets. Three rules follow for whoever writes the code. No conditional jump depends on a secret; no memory address read or written depends on a secret; no instruction whose duration varies with its operands receives a secret.

## The comparison without early exits {#confronto}

The comparison of the second lesson is corrected by always examining all the characters and accumulating the differences: one computes the OR of all the XORs between corresponding characters, and the strings are equal if the result is zero. The number of operations depends only on the length. Python offers since version 3.3 the function `hmac.compare_digest`, and its documentation specifies that, with strings of different length, a timing attack could reveal the length and the types, not the values. The length of a tag is usually public, and the remark indicates precisely what the defence lets through.

## Blinding {#accecamento}

For exponentiation Kocher himself proposed in 1996 a defence that does not change the algorithm: **blinding**. To decrypt $c$ with the private key $d$, the program chooses a random number $r$, raises $c \cdot r^e$ to the power instead of $c$, and obtains $c^d \cdot r$, from which it derives $c^d$ by multiplying by the inverse of $r$.

**Proposition 1.** Let $N$ be an RSA modulus and let $e$ be coprime to $\varphi(N)$. For every $c$ invertible modulo $N$, if $r$ is chosen uniformly among the invertible elements, the number $c \cdot r^e \bmod N$ is uniform among the invertible elements.

*Proof.* Since $e$ is coprime to $\varphi(N)$, the function $r \mapsto r^e$ is a permutation of the invertible elements modulo $N$, whose inverse is $r \mapsto r^d$. Multiplication by $c$ is also a permutation, with inverse multiplication by $c^{-1}$. The composition of two permutations is a permutation, and a permutation turns the uniform distribution into the uniform distribution.

∎

The input of the exponentiation therefore has the same distribution whatever ciphertext the adversary chooses, and the duration of that step, which depends only on the input and on the key, carries no information about the ciphertext. What remains is the final multiplication by the inverse of $r$, a single operation, and the key: blinding takes away from the adversary the possibility of choosing the inputs, which the attack of Kocher and that of Brumley and Boneh require.

## Without tables and without jumps {#senza}

Algorithms can also be rewritten. The **Montgomery ladder**, described by Peter Montgomery in 1987 and studied as an exponentiation method by Marc Joye and Sung-Ming Yen, performs for every bit of the exponent one multiplication and one squaring, whatever the bit, and only swaps the roles of the two registers. The curve Curve25519, cited in the lesson on the discrete logarithm, was designed by Bernstein so that the computation would contain no jumps and no memory indices depending on secrets. For AES, which Osvik, Shamir and Tromer advised implementing without tables indexed by the secret, Emilia Käsper and Peter Schwabe published in 2009 an implementation that encrypts eight blocks together with logical operations only: 7.59 cycles per byte on a Core 2, up to 25% faster than the previous ones, and resistant to cache attacks.

## Checking {#verificare}

The source code is not enough to establish constant time, because the compiler can reintroduce a jump and the processor can take for an instruction times that depend on the operands. Oscar Reparaz, Josep Balasch and Ingrid Verbauwhede proposed in 2017 an empirical check, **dudect**: one measures the duration with a fixed input and with random inputs, interleaved, and compares the two series with Welch’s statistic,
$$t = \frac{\bar x_1 - \bar x_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}.$$
If the means coincide, $t$ stays close to zero for any number of measurements; if they differ by $\delta$, with standard deviation $\sigma$ and $n$ measurements per class, $t$ is approximately normal with mean $\delta\sqrt{n/2}/\sigma$ and grows as the square root of the measurements. The methodology of Gilbert Goodwill and his colleagues considers a difference revealed when $|t|$ exceeds 4.5; dudect judges a difference certain beyond 10. With code truly independent of secrets the probability of exceeding 4.5 by chance is $2\Phi(-4.5) \approx 7 \cdot 10^{-6}$.

```esperimento nome=verifica
The probability that Welch’s test exceeds the threshold as the measurements per class grow. With zero difference the code is independent of secrets, and the curve stays at zero.
```

The test has an asymmetry worth remembering: a high value of $|t|$ proves a dependence, a low value says only that with those measurements, those inputs and that machine none has been seen.

## The model of the machine {#modello}

Constant time is a property relative to a model of the processor, in which the chosen instructions have a duration independent of their operands. In 2022 Yingchen Wang, Riccardo Paccagnella and their colleagues showed with **Hertzbleed** that on the x86 processors of Intel and AMD the frequency, regulated to contain power and temperature, depends under certain conditions on power consumption and hence on the data; a difference in frequency becomes a difference in duration, observable even remotely. With a chosen-ciphertext attack they extracted the full key from an implementation of SIKE written in constant time. The authors’ conclusion is that constant-time programming, the main defence since 1996, is compromised in its premises.

The module closes where it opened, with Lampson: a program communicates through everything its environment allows to be observed, and every abstraction that describes it leaves something out. The security of an implementation is therefore stated with respect to a declared model of the machine, and it falls when the real machine departs from it.

## Question: The compiler {#compilatore}

A programmer writes the comparison with the OR of the XORs, but a later version of the compiler, noticing that the final result is only compared with zero, ends the loop at the first difference. Let the reader explain why the transformation is legitimate for the language and harmful for security, and how one can notice it.

```risposta
**Legitimate for the language.** The rules of the language fix only the result of the program, not its duration: if the result is already different from zero after a difference, the final value is decided, and leaving the loop does not change what the program returns. For the compiler it is a correct optimization.

**Harmful for security.** The property the programmer wanted, the duration independent of the secret, is not part of the meaning of the program, and no rule obliges the compiler to preserve it: the transformation restores the channel of the second lesson.

**How to notice it.** One can examine the code produced, looking for jumps that depend on the data compared, and one can measure, with a test such as dudect that compares a fixed input with random inputs: a value of $|t|$ that grows with the measurements reveals the dependence. The check must be repeated at every change of compiler, of options and of processor.
```

## Problem: A difference of one hundredth {#centesimo}

A function has, between fixed input and random inputs, a difference in duration equal to one hundredth of the standard deviation of the measurements. Let the reader compute how many measurements per class are needed for the mean of $t$ to reach 4.5, how many for the test to exceed 4.5 with probability 0.95, and how many with the threshold 10, and finally the probability of a false alarm with the threshold 4.5 for a function independent of secrets.

```svolgimento
**The mean of $t$.** The mean is $\delta\sqrt{n/2}/\sigma = 0.01\sqrt{n/2}$, and it reaches 4.5 for $n = 2 \cdot 450^2 = 405\,000$ measurements per class.

**Probability 0.95.** With $t$ approximately normal with variance one, the mean must exceed the threshold by $1.645$: one needs $0.01\sqrt{n/2} = 6.145$, that is $n \approx 755\,000$ measurements per class. With the threshold 10 the mean must reach $11.645$ and about $2.7$ million measurements per class are needed.

**The false alarm.** For a function independent of secrets $t$ is approximately standard normal, and exceeds 4.5 in absolute value with probability $2\Phi(-4.5) \approx 6.8 \cdot 10^{-6}$: about once every 150 000 tests.
```
