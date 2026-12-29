---
titolo: Lampson’s confinement
obiettivo: State the confinement problem, distinguish storage, legitimate and covert channels, measure the capacity of a noisy covert channel, and assess the thresholds and countermeasures adopted in multilevel systems.
simbolo: recinto
fonti: B. W. Lampson, A Note on the Confinement Problem, Communications of the ACM 16 (10), 1973 | S. B. Lipner, A Comment on the Confinement Problem, ACM SOSP, 1975 | J. K. Millen, Covert Channel Capacity, IEEE Symposium on Security and Privacy, 1987 | W.-M. Hu, Reducing Timing Channels with Fuzzy Time, IEEE Symposium on Security and Privacy, 1991 | Department of Defense, Trusted Computer System Evaluation Criteria, DoD 5200.28-STD, 1985, §8 | M. Bishop, Computer Security: Art and Science, 2003, §§17.1, 17.3 | R. Anderson, Security Engineering, 3rd ed., 2020, §§9.6.3, 19.4
---
Can one send a yes or a no to a friend without saying anything, without writing anything and without making any sign? Let the reader think about it for a moment before going on. One solution: agree in advance that we shall arrive at the meeting late to say yes and on time to say no. The message travels in a quantity, duration, that nobody had thought of as a means of communication, and no ban on speaking or writing stops it. This lesson deals with messages of this kind.

In 1973 Butler Lampson posed a problem different from those of access control. A customer entrusts its data to a service written by someone else, for example a program that computes taxes, and wants the service not to transmit them to its owner. The service must read the data to do its work, and the prohibition therefore concerns what the program communicates while it works. Lampson called it the **confinement problem**.

## The ways out {#vie}

Lampson listed the ways in which a service can let the data out, in order of increasing subtlety. It can keep them in memory until the owner’s next call; write them to a permanent file or to a temporary file that the owner reads before it is deleted; send them to a process of the owner. It can encode them in the bill, that is in the amount charged for the service. It can use the lock state of a file, open or closed, as a bit that another program reads. Finally, it can vary its load on the processor or the rate of page transfers, so that a concurrent process deduces the data from the performance of the system.

Lampson divided these ways into three kinds. **Storage channels** go through objects maintained by the system, such as files and their locks, and are closed with the ordinary techniques of access control, provided they are all found. **Legitimate channels** serve the work of the service, such as the bill. **Covert channels** were not designed to transmit information, such as the effect of the service on the load of the system.

## The rules {#regole}

To confine a program Lampson gave four rules. **Total isolation** forbids the confined program any call to other programs: it suffices, but it is impractical. **Transitivity** requires every untrusted program called by a confined program to be confined in turn. **Masking** requires that the caller be able to determine all the inputs of the program into legitimate and covert channels: for the bill, the vendor publishes the rules of computation and the customer checks the amount. **Enforcement** gives the supervisor the task of making those specifications respected, possibly by slowing the program down or generating spurious disk references. Lampson observed that the solution is simple in principle and may cost a great deal, and that whoever accepts a small leak can limit itself to reducing the capacity of the channel.

Steven Lipner added in 1975 that every process has an idea, however rough, of time, and can “write” it by holding or releasing the processor: time is a resource shared by all, and the channel that runs through it is closed only by isolating the processes. It is the meeting of the opening, brought inside a computer: two processes that cannot exchange anything can always arrive early or late. Bishop accordingly distinguishes **timing channels**, which use the order or duration of accesses to a resource, from storage channels, which use an attribute of it. In the KVM/370 system two virtual machines communicated through the processor quantum: the sender gave up the processor at once to send a zero and used it in full to send a one, and the receiver measured how soon it obtained it. The channel is **noisy** when the resource is shared with others too, whose accesses mix with the signal.

## Capacity {#capacita}

A channel that carries one bit per hour is almost always harmless, one that carries a million per second is dangerous. Following Jonathan Millen, Bishop measures the channel by the mutual information $I(A; B)$ between what the sender puts in and what the receiver observes, maximized over the distribution of the inputs: this is the **capacity**. Millen proved that if the sender’s inputs are independent of those of the other users and do not interfere with what the receiver sees, in the sense of the lesson on noninterference, the capacity is zero; the capacity can be zero even in the presence of interference, when uniform noise hides it.

In the simplest timing channel the sender delays the receiver by $D$ to send a one and does not delay it to send a zero, and the receiver measures the delay with a normal error of standard deviation $\sigma$ and decides with the threshold halfway, at $D/2$. By symmetry the receiver errs with the same probability whichever bit was sent,
$$p = \Phi\!\left(-\frac{D}{2\sigma}\right),$$
where $\Phi$ is the normal distribution function: the channel is **binary symmetric**.

**Proposition 1.** The capacity of the binary symmetric channel with error probability $p$ is $1 - H(p)$, where $H(p) = -p \log_2 p - (1-p) \log_2 (1-p)$, and it is reached with equally likely inputs.

*Proof.* One has $I(A; B) = H(B) - H(B \mid A)$. Whatever bit is sent, the output coincides with it with probability $1 - p$ and differs from it with probability $p$, so $H(B \mid A = a) = H(p)$ for every $a$ and $H(B \mid A) = H(p)$. The output is one bit, and $H(B) \le 1$, with equality when the two values are equally likely. Hence $I(A; B) \le 1 - H(p)$. With equally likely inputs the output is one with probability $\frac{1}{2}(1 - p) + \frac{1}{2}p = \frac{1}{2}$, and the bound is reached.

∎

The case $p = 1/2$ gives zero capacity, and it is the computation Bishop carries out for a bit added to uniform noise. The experiment sends random bits through the channel and measures the fraction of errors.

```esperimento nome=canale
The information that the timing channel carries for each measurement, as the sender’s delay grows relative to the noise. With three measurements per bit the receiver decides by majority.
```

Repeating every bit three times reduces the errors, from $p$ to $3p^2 - 2p^3$, and divides by three the number of bits sent per measurement: the curve shows that at intermediate delays repetition carries less information than the single measurement. This is Lampson’s observation on the load of the system: noise does not close the channel, and a suitable code makes it reliable, at a lower speed.

## How much is too much {#soglie}

The evaluation criteria of the United States Department of Defense, published in 1985, consider high a capacity above one hundred bits per second, the approximate speed of the terminals of the time, and acceptable in most environments a capacity below one bit per second; for channels faster than one bit every ten seconds they recommend at least auditing their use. Anderson recalls that one bit per second may suffice to protect a large satellite photograph and not a cryptographic key, and that this is one of the reasons for performing cryptography in separate devices.

Countermeasures follow the two routes indicated by Bishop. The first makes the use of resources uniform: in KVM it suffices to assign every virtual machine a fixed quantum that it cannot give up early, at the cost of leaving the processor idle. The second adds noise: in the security kernel of the VAX, Wei-Ming Hu in 1991 made time “fuzzy”, with clock interrupts at random intervals, a clock rounded to a tenth of a second and random delays in the notification of input and output operations. Noise reduces $D/\sigma$ and hence the capacity, without cancelling it.

In the following lessons the sender no longer cooperates: it is a program that carries out a computation on a secret and leaves, without meaning to, a trace in the time or in the state of the processor. The channel has the same nature, and one measures it with the same tools.

## Question: The amount charged {#bolletta}

A confined service charges for every use an amount that it chooses freely between 1 and 1024 cents. Let the reader explain how much information it can transmit to its owner at every use, why limiting the format of the bill is not enough, and how the masking rule closes the channel.

```risposta
**How much gets through.** With 1024 possible amounts, chosen freely, the service transmits up to $\log_2 1024 = 10$ bits per use: the bill is a legitimate channel, foreseen for the work of the service, and the owner reads it anyway.

**Why the format is not enough.** Reducing the admitted amounts reduces the capacity, which with $k$ amounts remains $\log_2 k$ bits per use; Lampson observes that restrictions of this kind bring the channel down to a few bits, or a few tens, but not to zero, as long as the amount depends on a choice of the service.

**Masking.** The rule asks that the caller be able to determine all the inputs of the program into the channel: the vendor publishes the rules of computation, the customer derives the amount from what it asked and checks that it coincides. The amount becomes a function of the public data of the request and no longer carries anything the customer does not already know.
```

## Problem: The ten-millisecond quantum {#quanto}

Two virtual machines share a processor with a quantum of 10 milliseconds, and the sender sends one bit per quantum with the channel of this lesson, with $D/\sigma = 2$. Let the reader compute the capacity in bits per second, what remains if the added noise brings $D/\sigma$ to $0.5$, and the value of $D/\sigma$ below which the channel falls to one bit per second, and finally compare with triple repetition at $D/\sigma = 2$.

```svolgimento
**The initial channel.** With one hundred measurements per second and $p = \Phi(-1) \approx 0.159$, Proposition 1 gives $1 - H(0.159) \approx 0.369$ bits per measurement, about 37 bits per second: below the threshold of one hundred bits, but well above that of one bit per second.

**With the noise.** With $D/\sigma = 0.5$ the error rises to $\Phi(-0.25) \approx 0.401$, the capacity per measurement falls to about $0.028$ bits and the channel still carries about $2.8$ bits per second.

**The threshold.** One bit per second corresponds to $0.01$ bits per measurement, that is to $H(p) \ge 0.99$, which requires $p \ge 0.441$ and hence $D/\sigma \le 0.296$: the noise must exceed by more than three times the delay that the sender can impose.

**Repetition.** At $D/\sigma = 2$ three measurements per bit bring the error to $3p^2 - 2p^3 \approx 0.068$ and the capacity to about $0.214$ bits per measurement, 21 bits per second: the channel is more reliable and slower.
```
