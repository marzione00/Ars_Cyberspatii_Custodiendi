---
titolo: Speculative execution
obiettivo: Understand how a processor that executes instructions ahead of time leaves in the cache the trace of reads never authorized, follow Spectre and Meltdown, prove how many attempts suffice to read a byte, and assess the defences adopted by systems and browsers.
simbolo: flusso
fonti: P. Kocher, J. Horn, A. Fogh, D. Genkin, D. Gruss, W. Haas, M. Hamburg, M. Lipp, S. Mangard, T. Prescher, M. Schwarz, Y. Yarom, Spectre Attacks: Exploiting Speculative Execution, IEEE Symposium on Security and Privacy, 2019 | M. Lipp, M. Schwarz, D. Gruss, T. Prescher, W. Haas, A. Fogh, J. Horn, S. Mangard, P. Kocher, D. Genkin, Y. Yarom, M. Hamburg, Meltdown: Reading Kernel Memory from User Space, USENIX Security Symposium, 2018 | W. Hoeffding, Probability Inequalities for Sums of Bounded Random Variables, Journal of the American Statistical Association 58, 1963 | Mozilla Foundation Security Advisory 2018-01, Speculative execution side-channel attack (Spectre), 2018 | R. Anderson, Security Engineering, 3rd ed., 2020, §19.4.5
---
Whoever reads a gamebook, one of those books in which at the end of each paragraph one chooses which page to go on to, knows a small fraud. Faced with a choice, one keeps a finger on the page, reads ahead where one of the paths leads and, if the path ends badly, goes back as if nothing had happened. According to the rules of the game that reading never took place. The book nevertheless keeps a trace of it: the page that was read is easier to find again, because the spine has bent at that point. Modern processors practise the same fraud to save time, and this lesson shows what remains of the page that was read.

A modern processor does not wait. When an instruction must wait for data from memory, it goes on with the following ones; when it meets a conditional jump whose outcome it does not yet know, it guesses the direction and continues along it. If the guess turns out wrong, it discards the results and restores the registers: the state described by the manual, the one that programs see, remains exactly that of an execution in order. The lines brought into the cache by the discarded instructions, however, stay where they are. We meet again two levels of description: that of the architecture, which the manual defines, and that of the microarchitecture, on which the manual is silent. Speculation is invisible at the first and leaves marks at the second.

Anderson reconstructs the prehistory of the idea: in 2005 Colin Percival observed the cache misses produced by AES in another thread of execution on the same core, and two years later Onur Acıiçmez, Çetin Kaya Koç and Jean-Pierre Seifert extracted a key from the state of the branch predictor. At the beginning of 2018 Meltdown and Spectre were made public, discovered independently by several groups, among them that of Jann Horn at Google Project Zero, who had communicated them in advance to the manufacturers.

## Spectre {#spectre}

Paul Kocher and his colleagues illustrate the first variant of Spectre with one line of code written by a careful programmer, `if (x < array1_size) y = array2[array1[x] * 512];`. The check prevents reading beyond the end of `array1`. The adversary calls the function several times with valid values of `x`, and the predictor learns that the check succeeds. Then it calls it with a value out of bounds, while `array1_size` is not in the cache: waiting for the comparison, the processor goes on, reads a secret byte at the address `array1 + x` and brings into the cache the line of `array2` that corresponds to that byte. When the comparison arrives the execution is cancelled, and the line remains. With Flush+Reload on the 256 possible lines the adversary discovers which one is hot, and hence the byte. The authors showed that the same pattern works in JavaScript, reading from inside a page the memory of the browser process.

## Meltdown {#meltdown}

Meltdown, described by Moritz Lipp and his colleagues, exploits a race between the reading of memory and the check of privileges. In the affected processors a user process that reads a kernel address receives an error, but only after the following instructions have already used the datum transiently and left its trace in the cache. Since the kernel mapped the whole physical memory into its own address space, on Linux and on OS X any process could read all of it, at up to 503 kilobytes per second. The immediate countermeasure was KAISER, born for another weakness, which separates the page tables of the kernel from those of processes. Anderson recalls that Intel and Arm announced the redesign of their processors, and that in the meantime software fixes could cost 15% of performance with some workloads.

## How many attempts {#tentativi}

The output channel is that of the previous lesson, with one more source of noise: the speculation does not always open, and some lines turn out hot because of the activity of other programs. In a simple model every attempt opens the speculation with probability $s$, and each of the 256 lines, the right one included, turns out hot by noise with probability $f$. The adversary repeats $R$ attempts and chooses the value whose line was found hot most often.

**Proposition 1.** After $R$ attempts the adversary gets the byte wrong with probability at most
$$255\, e^{-R\, s^2 (1-f)^2 / 2}.$$

*Proof.* Let us fix a wrong value $v$, and let $D = \sum_{i=1}^{R} (X_i - Y_i)$, where $X_i$ is one if in attempt $i$ the right line is hot and $Y_i$ if that of $v$ is. The terms are independent and lie between $-1$ and $1$, with mean $\left(s + (1-s)f\right) - f = s(1-f) = \mu$. The adversary can err in favour of $v$ only if $D \le 0$, that is if the sum falls $R\mu$ below its own mean. By Hoeffding’s inequality, with terms in an interval of width 2, this happens with probability at most $\exp\left(-2(R\mu)^2 / (4R)\right) = e^{-R\mu^2/2}$. Summing over the 255 wrong values gives the bound.

∎

The number of attempts needed grows as $1/\mu^2$: halving the probability that the speculation succeeds quadruples the cost, and leaves it finite. With a **fence** after the check, an instruction that prevents the processor from going on before the outcome, one has $s = 0$ and the right line behaves like all the others: the adversary chooses at random.

```esperimento nome=speculazione
The probability of reading a secret byte as the attempts grow. With the fence after the check the speculation does not open, and the curve stays at one choice in 256.
```

The bound is cautious: the exact computation of the experiment shows that, with 40% of successful speculations and 10% of lines hot by noise, 38 attempts suffice for a probability of 0.99, against the 157 that the proposition guarantees.

## The defences {#difese}

Fences close the bounds variant where they are inserted, and they cost because they stop the processor even when the guess would have been right; they must be inserted at the points where an index controlled from outside precedes a read. For browsers the problem was more urgent, because they execute anyone’s code. On 4 January 2018 Mozilla reduced the resolution of `performance.now()` from 5 to 20 microseconds and disabled `SharedArrayBuffer`, which makes it possible to build a precise clock; Edge and Chrome disabled the same feature. Mozilla itself presented these measures as a partial and temporary protection: a less precise clock increases the noise, and the lesson on computation time showed that noise is paid for with more measurements.

Anderson observes that the tools with which manufacturers verify processor designs check that the logic gives the right result, and not how long it takes. It is the same blind spot as in the lesson on computation time, carried inside the hardware: a formally correct execution can depend, in its duration, on data it should never have touched.

## Question: The less precise clock {#cronometro}

After the publication of Spectre, browsers reduced the precision of the clocks available to pages. Let the reader explain why this measure does not close the channel, why it was also necessary to disable `SharedArrayBuffer`, and which defences act on the cause.

```risposta
**Why it is not enough.** A less precise clock makes it harder to tell a hot line from a cold one in a single measurement: it increases the probability of error of every reading, that is the noise. By Proposition 1 noise reduces the mean gap between the right line and the others without cancelling it, and the adversary compensates by repeating the attempts, in a number proportional to $1/\mu^2$.

**The other clocks.** A clock can be built even without the dedicated function: a second thread of execution that increments a counter in shared memory, such as the one offered by `SharedArrayBuffer`, measures time with a very fine resolution. Reducing the precision of `performance.now()` while leaving this possibility would have removed nothing.

**The defences on the cause.** Fences after the checks act on the cause, preventing speculation where it would serve the adversary, and so does the separation of sites into distinct processes, which removes from the address space of a page the data of the other sites; in new processors, the changes to the hardware.
```

## Problem: Half the speculations {#meta}

With 40% of successful speculations and 10% of lines hot by noise, let the reader use Proposition 1 to establish how many attempts guarantee reading a byte with probability at least $0.99$. Then let the reader repeat the computation if a change to the processor halves the successful speculations, and compare the two bounds with the exact values, 38 and 125 attempts.

```svolgimento
**The first case.** The mean gap is $\mu = 0.4 \cdot 0.9 = 0.36$. One needs $255\,e^{-R\mu^2/2} \le 0.01$, that is $R \ge 2 \ln 25\,500 / \mu^2 \approx 2 \cdot 10.15 / 0.1296 \approx 156.6$: 157 attempts suffice.

**With half the speculations.** Now $\mu = 0.18$ and the bound becomes $R \ge 2 \ln 25\,500 / 0.0324 \approx 626.3$, that is 627 attempts: four times as many, as the dependence on $1/\mu^2$ predicts.

**The comparison.** The exact values, 38 and 125, lie well below the bounds and grow by a factor of 3.3 instead of 4: Hoeffding’s inequality does not know the shape of the distributions and is cautious. In both cases a few hundred attempts at most suffice for the adversary.
```
