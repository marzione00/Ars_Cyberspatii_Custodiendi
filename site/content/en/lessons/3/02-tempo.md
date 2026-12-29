---
titolo: Computation time
obiettivo: Understand how the duration of a computation reveals the secret it works on, prove how much it costs to recover a secret from a comparison that stops at the first error, and assess the role of network noise in remote attacks.
simbolo: emissione
fonti: P. C. Kocher, Timing Attacks on Implementations of Diffie-Hellman, RSA, DSS, and Other Systems, CRYPTO, 1996 | D. Brumley, D. Boneh, Remote Timing Attacks are Practical, USENIX Security Symposium, 2003 | N. Lawson, Security advisory: timing attack in HMAC verification, Keyczar Discuss, 2009 | S. A. Crosby, D. S. Wallach, R. H. Riedi, Opportunities and Limits of Remote Timing Attacks, ACM Transactions on Information and System Security 12 (3), 2009 | T. Van Goethem, C. Pöpper, W. Joosen, M. Vanhoef, Timeless Timing Attacks: Exploiting Concurrency to Leak Secrets over Remote Connections, USENIX Security Symposium, 2020 | M. Bishop, Computer Security: Art and Science, 2003, §17.1 | R. Anderson, Security Engineering, 3rd ed., 2020, §§19.4.1, 19.4.2
---
A combination lock with four wheels of ten digits admits ten thousand combinations. Suppose the lock is faulty, and that every wheel gives a small click when it stops on the right digit. Let the reader compute how many attempts are now enough. At most ten per wheel, forty in all: the fault turns a product into a sum, and the number of attempts grows in proportion to the wheels instead of exponentially. The lock answers a finer question than the one it was built for, and says how far the combination is right. This lesson shows that a correct program can behave like that lock, with a click of a few nanoseconds.

The previous lesson dealt with a sender that chooses to communicate. In 1996 Paul Kocher showed that the sender can be an honest program carrying out a computation on a secret: the time taken depends on the data, and whoever measures it learns something about the secret. The program has no instruction that transmits, and its description as a function from inputs to outputs is correct; what that description leaves out is the duration. These are two levels of description of the same object: at the level of functions the program is beyond reproach, at the level of executions each of its branches has a duration of its own, and the adversary looks at the second.

## The exponent {#esponente}

Modular exponentiation, which RSA and Diffie and Hellman use with a secret exponent, is usually computed by scanning the exponent one bit at a time: at every step one squares, and if the bit is one one also performs a multiplication. Bishop reports the procedure as an example of a timing channel: every bit equal to one costs one more multiplication. Kocher also observed that the duration of every multiplication depends on the operands, and proposed guessing the exponent one bit at a time. Whoever knows the first bits can simulate the part of the computation that concerns them; if the guess on the next bit is right, subtracting the simulated duration from the measured one decreases the variance of the residual times, and if it is wrong it increases it. Anderson describes the idea as a signal-processing technique, refined in the following years.

Attacks of this kind were thought to concern slow, isolated devices, such as smart cards. In 2003 David Brumley and Dan Boneh extracted the 1024-bit RSA private key from a server using OpenSSL 0.9.7, with about a million queries in about two hours, between two buildings of their campus separated by three routers. OpenSSL offered a countermeasure, blinding, which masks the value to be decrypted with a random number, and the module of the Apache web server did not enable it.

## A comparison that stops early {#confronto}

The simplest case is the comparison between a received string and a secret one, carried out character by character and interrupted at the first difference. In 2009 Nate Lawson reported that the Keyczar library verified HMAC authentication codes exactly in this way, with Python string equality and with the Java method `Arrays.equals`: an adversary could build the correct tag of a chosen message without knowing the key, and Lawson verified that on the same machine the time difference was measurable. Anderson reports the same pattern with power consumption in place of time: the password of a microcontroller is recovered one byte at a time, by observing when the power trace changes.

The attack tries all the values of the first character and measures the answers: the right value passes the first check and the answer arrives slightly later. With the first character fixed, one moves on to the second. Every measurement, however, contains noise, and the difference $\delta$ may be small compared with its standard deviation $\sigma$; for this reason every candidate is measured $k$ times and the means are compared.

**Proposition 1.** Let $A$ be the number of possible values of a character, and let the measurements be independent, with normal noise of standard deviation $\sigma$. If the adversary measures every candidate $k$ times and chooses the one with the highest mean, it guesses a character with probability
$$p_k = \int_{-\infty}^{+\infty} \varphi(x)\, \Phi\!\left(x + \frac{\delta \sqrt{k}}{\sigma}\right)^{A-1} dx,$$
where $\varphi$ and $\Phi$ are the normal density and distribution function, and it recovers a secret of $n$ characters with probability $p_k^{\,n}$, using $n A k$ measurements.

*Proof.* The mean of $k$ measurements has normal noise with standard deviation $\sigma/\sqrt{k}$. Let us measure everything in this unit: the mean of the right candidate is $s + X$, with $s = \delta\sqrt{k}/\sigma$, those of the $A - 1$ wrong ones are $Y_1, \dots, Y_{A-1}$, and $X, Y_1, \dots$ are independent standard normals. The adversary guesses if all the $Y_j$ are smaller than $s + X$. With $X = x$ fixed, each one is with probability $\Phi(x + s)$, all together with probability $\Phi(x+s)^{A-1}$, and integrating over the density of $X$ gives $p_k$. A wrong character makes the durations of all the following candidates equal, and the attack succeeds only if every character is right: the positions use independent measurements, and the probability is $p_k^{\,n}$. The measurements are $k$ for each of the $A$ candidates of each of the $n$ positions.

∎

The cost grows as $nAk$, linearly in the length, whereas exhaustive search requires $A^n$ attempts. The probability depends on $\delta$, $\sigma$ and $k$ only through $\delta\sqrt{k}/\sigma$: halving the difference, or doubling the noise, forces one to quadruple the measurements.

```esperimento nome=confronto
The probability of recovering the whole secret as the measurements per candidate grow. The time difference is expressed in standard deviations of the noise of one measurement.
```

## Network noise {#rete}

At a distance, the main noise is the variation of transmission times. In 2009 Scott Crosby, Dan Wallach and Rudolf Riedi designed statistical filters that make it possible to distinguish differences of 15–100 microseconds across the Internet and of about 100 nanoseconds on a local network. In 2020 Tom Van Goethem and his colleagues almost entirely removed network noise by sending two requests in the same packet and observing only the order of the answers: with this method a difference of 100 nanoseconds can be detected across the Internet, an improvement of about a hundred times over ordinary measurements.

Proposition 1 explains why noise is not enough as a defence: it increases the number of measurements, in the proportion $(\sigma/\delta)^2$, and leaves the difference intact. The same holds for a random delay added by the server. The effective countermeasure makes the duration independent of the secret, and it is the theme of the last lesson of the module; first one must see the channels that run through the shared state of the processor.

## Question: The random delay {#ritardo}

To protect the verification of a tag, the operator of a service adds to every answer a random delay uniform between zero and ten milliseconds, much larger than the difference between a right character and a wrong one. Let the reader explain why the protection does not close the channel and what changes for the adversary.

```risposta
**The signal remains.** The random delay is independent of the comparison: it adds to the duration of the check and leaves unchanged the mean difference $\delta$ between the right candidate and the others. Averaging many measurements, the contribution of the delay shrinks like any other noise.

**What changes.** The added noise increases the standard deviation $\sigma$ of the measurements: a delay uniform over ten milliseconds has a standard deviation of about 2.9 milliseconds. By Proposition 1 the probability depends on $\delta\sqrt{k}/\sigma$, and the number of measurements needed grows as $\sigma^2$: the attack becomes more expensive, by a factor that can be computed, and it remains possible.

**The right defence.** One must remove the signal, with a comparison that always examines all the characters and takes the same time wherever the first difference is.
```

## Problem: The twenty-byte tag {#etichetta}

A service verifies 20-byte HMAC-SHA-1 tags with a comparison that stops at the first error, and in every measurement the difference due to a right byte is one tenth of the standard deviation of the noise. Let the reader compute how many measurements per candidate are needed for every byte to be right with probability $0.99$, how many measurements are needed in all and with what probability the whole tag is obtained; then say what changes if the noise doubles, and compare with exhaustive search.

```svolgimento
**Measurements per candidate.** With $A = 256$ the probability of Proposition 1 reaches $0.99$ when $\delta\sqrt{k}/\sigma \approx 5.36$; with $\delta/\sigma = 0.1$ one therefore needs $k \approx 2900$ measurements per candidate.

**In all.** The measurements are $n A k = 20 \cdot 256 \cdot 2900 \approx 1.5 \cdot 10^7$, fifteen million queries, and the whole tag is right with probability $0.99^{20} \approx 0.82$.

**With double noise.** The number of measurements grows as $\sigma^2$: one needs about $11\,500$ measurements per candidate and $5.9 \cdot 10^7$ queries.

**The comparison.** Exhaustive search requires on average $2^{159} \approx 7 \cdot 10^{47}$ attempts: the comparison that stops early turns a cost exponential in the length into a linear one.
```
