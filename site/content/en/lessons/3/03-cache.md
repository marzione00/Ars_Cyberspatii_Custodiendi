---
titolo: The cache
obiettivo: See how the state of the cache, shared between isolated processes, reveals the addresses read by a cipher, prove how many encryptions suffice for the attack on the first round of AES, and compare the methods of observation and their conditions.
simbolo: tabella
fonti: J. Kelsey, B. Schneier, D. Wagner, C. Hall, Side Channel Cryptanalysis of Product Ciphers, ESORICS, 1998 | D. J. Bernstein, Cache-timing attacks on AES, 2005 | D. A. Osvik, A. Shamir, E. Tromer, Cache Attacks and Countermeasures: the Case of AES, CT-RSA, 2006 | E. Tromer, D. A. Osvik, A. Shamir, Efficient Cache Attacks on AES, and Countermeasures, Journal of Cryptology 23 (1), 2010 | Y. Yarom, K. Falkner, FLUSH+RELOAD: a High Resolution, Low Noise, L3 Cache Side-Channel Attack, USENIX Security Symposium, 2014 | R. Anderson, Security Engineering, 3rd ed., 2020, §19.4.1
---
In a library the books requested recently stay on the counter, and the librarian hands them over at once; the others have to be fetched from the stacks, and the wait is a few minutes. The rules forbid asking which books another patron has read, and the librarian respects them. A curious person can, however, request a book in turn and look at the clock: if it arrives at once, someone asked for it shortly before. The curious person has broken no rule, and has merely measured a service meant to make everyone faster. In the processor that counter really exists.

A processor reads memory through the **cache**, a small and fast memory that keeps recently used data, divided into lines, usually of 64 bytes. A read that finds the line in the cache is much faster than one that must fetch it from main memory. The cache is shared: between the processes that take turns on a core and, at its outermost level, among all the cores of the processor. Memory protection prevents a process from reading the data of another; it does not prevent it from noticing which lines the other has used, because those lines have evicted its own or have made their reading faster.

In 1998 John Kelsey, Bruce Schneier, David Wagner and Chris Hall observed that ciphers with substitution tables are exposed to this channel: whoever guesses the result of the first round can predict whether a read of the table will miss the cache and compare the prediction with the timings. Anderson reports that, with the later improvements, a naive implementation of AES is broken by observing a few hundred encryptions.

## The tables of AES {#tabelle}

Fast software implementations of AES compute every round with four tables of 256 entries of 4 bytes. In the first round the index of the entry read is $p_i \oplus k_i$, with $p_i$ a byte of the plaintext and $k_i$ the corresponding byte of the key. A 64-byte line holds 16 entries, so the line read reveals the four high bits of $p_i \oplus k_i$; since $p_i$ is known, it reveals the four high bits of $k_i$, half of the key. Every table, however, is read 36 times in rounds one to nine, and the other 35 reads touch lines that depend on unknown values: they are the noise of the attack.

In 2005 Dag Arne Osvik, Adi Shamir and Eran Tromer described two ways of observing. In **Evict+Time** the adversary has a block encrypted, evicts a line of the table from the cache by accessing data of its own that fall in the same set, and measures the duration of a second encryption: if it has grown longer, the encryption needed that line. In **Prime+Probe** it fills the cache with an array of its own, has the encryption done, and measures the reading of its own data set by set: the slow sets are those touched by the encryption. The second method measures only operations of the adversary and is less noisy. With Prime+Probe they extracted the full OpenSSL key in about 300 encryptions on an Athlon 64, and the key of Linux disk encryption, dm-crypt, with 800 writes and 65 milliseconds of measurements. Daniel Bernstein, the same year and independently, extracted AES keys from the overall duration of the encryptions alone.

In 2014 Yuval Yarom and Katrina Falkner proposed **Flush+Reload**, which requires memory shared between adversary and victim, such as a common library or the identical pages that the system merges to save memory. The adversary evicts a line from all levels of the cache with the `clflush` instruction, lets the victim work and measures the time to read the line again: if it is short, the victim has read it. The method works across different cores and across virtual machines, and against GnuPG 1.4.13 it recovered on average 96.7% of the bits of the RSA key by observing a single signature or decryption.

## How many encryptions {#quante}

Let us consider the attack on the first round with Flush+Reload. The table occupies $L$ lines; at every encryption, with a known and random plaintext, the victim reads the line that depends on the key and $m$ other lines, uniform and independent. The adversary sees the set of lines read and, for each of the $L$ possible values of the high bits of the key, counts in how many encryptions the line predicted by that value was read; it chooses the value with the highest count.

**Proposition 1.** Let $q = 1 - (1 - 1/L)^m$. After $N$ encryptions the adversary finds the high bits of the key with probability at least
$$1 - (L-1)\, q^N.$$

*Proof.* The line predicted by the right value is read in every encryption, and its count is $N$. For a wrong value $c$ the predicted line differs from the one read for the key, because the two are obtained from the same plaintext with different values; it is therefore read only if one of the $m$ random reads touches it, which happens with probability $q$. Plaintexts and reads change at every encryption, and the value $c$ reaches the count $N$ with probability $q^N$. By the union bound, the probability that at least one of the $L - 1$ wrong values reaches $N$ is at most $(L-1)\,q^N$; if none reaches it, the right value is the only one with the maximum count.

∎

For an error at most $\varepsilon$ it therefore suffices to have $N \ge \ln\!\left((L-1)/\varepsilon\right) / \ln(1/q)$ encryptions: the number grows with the logarithm of the required precision, and the disturbing reads act through $q$. The experiment simulates the attack and compares the frequency of successes with the exact probability, computed by inclusion and exclusion.

```esperimento nome=cache
The probability of finding the high bits of a key byte as the encryptions observed grow. With smaller lines the table occupies more lines, and every line reveals more bits.
```

Smaller lines help the adversary twice: every line holds fewer entries and reveals more bits, and the disturbing reads spread over more lines, so that $q$ decreases. The defence that Osvik, Shamir and Tromer judge most solid avoids tables indexed by the secret, with implementations that use only logical operations or with accesses that do not depend on the data; the last lesson of the module returns to it.

## Question: Shared pages {#pagine}

A provider of virtual machines merges identical memory pages of different customers, including those of cryptographic libraries. Let the reader explain why this choice makes Flush+Reload possible between customers, what the adversary observes and which remedy removes this condition.

```risposta
**The condition.** Flush+Reload requires adversary and victim to read the same physical line: the adversary evicts it with `clflush` and then measures its re-reading. By merging identical pages, the system makes the AES table or the exponentiation code of the victim’s library the same physical bytes that the adversary can read in its own copy, read only.

**What it observes.** Protection prevents modifying the page, and does not prevent measuring whether a line has been loaded: a fast re-read indicates that the victim has used that entry of the table, or that part of the code, in the interval. Yarom and Falkner derive from it the victim’s accesses across different cores and across virtual machines.

**The remedy.** Disabling the merging of pages between different customers removes the shared memory and hence Flush+Reload; what remains are the methods that work on the sets of the cache, such as Prime+Probe, against which one needs an implementation with accesses independent of the secret.
```

## Problem: The lines of the table {#righe}

With tables in 64-byte lines and 35 disturbing reads per encryption, let the reader use Proposition 1 to establish how many encryptions suffice for the high bits of one key byte to be right with probability at least $0.99$, and how many for those of all sixteen bytes. Then let the reader repeat the computation for 32-byte lines, and say how many key bits one obtains in that case.

```svolgimento
**64-byte lines.** The table occupies $L = 16$ lines and $q = 1 - (15/16)^{35} \approx 0.896$. For one byte one needs $15\,q^N \le 0.01$, that is $N \ge \ln 1500 / \ln(1/q) \approx 66.3$: 67 encryptions suffice. For all sixteen bytes, observed in the same encryptions, the union bound extends to $16 \cdot 15 = 240$ wrong values and requires $N \ge \ln 24\,000 / \ln(1/q)$, that is 92 encryptions. The exact computation of the experiment shows that for one byte 60 already suffice: the bound is cautious.

**32-byte lines.** The lines become $L = 32$, each with 8 entries, and $q = 1 - (31/32)^{35} \approx 0.671$. For one byte 21 encryptions suffice, for all of them 28. Every line reveals five bits instead of four, and the first round delivers 80 bits of the key instead of 64.
```
