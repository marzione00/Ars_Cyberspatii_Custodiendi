---
titolo: Denial of service
obiettivo: Understand how an attack exhausts a resource that honest users need, prove with Erlang’s formula how many honest clients a SYN flood refuses and why SYN cookies neutralize it, and measure the weight of reflection and amplification.
simbolo: varco
fonti: CERT/CC, Advisory CA-1996-21, TCP SYN Flooding and IP Spoofing Attacks, 1996 | W. Eddy, RFC 4987, TCP SYN Flooding Attacks and Common Mitigations, 2007 | A. K. Erlang, Solution of some Problems in the Theory of Probabilities of Significance in Automatic Telephone Exchanges, Elektroteknikeren 13, 1917 | C. Rossow, Amplification Hell: Revisiting Network Protocols for DDoS Abuse, NDSS, 2014 | CISA, Alert TA14-017A, UDP-Based Amplification Attacks, 2014, revised 2018 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.2.2–21.2.5
---
A restaurant with twenty tables takes bookings by telephone and holds every booked table for half an hour. A prankster calls twenty times with invented names and never turns up: for half an hour the restaurant is full and empty at once, and whoever really arrives finds all the tables taken by nobody. The prankster has spent twenty phone calls, the restaurant has lost half an hour of takings. The disproportion between the cost of the one and the damage of the other is the heart of attacks on availability, and its mathematical form was found in telephone exchanges more than a century ago.

Availability, the third of the properties of the first lesson, is attacked without reading or changing anything: it is enough to consume what others need. Anderson draws from it a design rule that runs through the whole lesson: in a protocol that anyone can start, the hostile user must not be able to force the honest one to work for him.

## The SYN flood {#syn}

A TCP connection begins with three messages: the client sends a SYN with a number of its own, the server answers with a SYN-ACK that confirms the number and proposes another, the client confirms in turn. Between the second and the third message the server keeps the state of the **half-open** connection in a queue of limited places, until the confirmation or the expiry of a timeout. Whoever sends many SYNs, with false senders, and never confirms, fills the queue; honest clients find all the places taken. Anderson recalls that in 1996 an attack of this kind kept Panix, a New York provider, out of service for several days, and CERT published a dedicated advisory in September.

Computing how many clients are refused is a problem of telephone exchanges, solved by Agner Krarup Erlang in 1917. Let us suppose that forged SYNs arrive at random, on average $A$ per timeout, and that each occupies a place for one timeout; the queue has $B$ places, and SYNs that find it full are lost.

**Proposition 1.** With Poisson arrivals and exponential durations of mean one, the probability that an honest client finds the queue full is
$$E(B, A) = \frac{A^B / B!}{\sum_{k=0}^{B} A^k / k!}.$$

*Proof.* The number $k$ of places taken is a continuous-time Markov chain: it goes from $k$ to $k+1$ with intensity $A$, for $k < B$, and from $k$ to $k-1$ with intensity $k$, because each of the $k$ places is freed with intensity one. For a birth and death chain the stationary distribution satisfies the balance between neighbouring states, $\pi_k A = \pi_{k+1}(k+1)$, whence $\pi_k = \pi_0 A^k / k!$; normalizing gives $\pi_B = E(B, A)$. Honest clients also arrive according to a Poisson process, independent of the state, and for this reason they see the queue in its stationary distribution: the probability that they find it full is $\pi_B$.

∎

The formula also holds when every place stays taken exactly for the timeout, as in the real server and in the experiment: the blocking probability depends on the durations only through their mean, a property proved by Boris Sevastyanov in 1957.

```esperimento nome=inondazione
The fraction of honest clients refused as the load of the attack grows, measured in forged SYNs per place and per timeout. With SYN cookies the server keeps nothing, and nobody is refused.
```

The remedy was the **SYN cookie**, proposed by Daniel Bernstein in 1996 and described in RFC 4987: instead of keeping the state, the server encodes it in the number it sends, with a cryptographic function of a secret key, and reconstructs it from the client’s confirmation. A confirmation that does not arrive costs nothing. It is Anderson’s rule applied to the letter: the server no longer works for whoever does not complete the connection.

## Reflection and amplification {#riflessione}

Whoever forges the sender can also have others answer in its place. In **reflection** the adversary sends requests with the victim’s address as sender to many servers, which answer the victim; in **amplification** the answers are much larger than the requests. The TCP handshake lends itself too: Anderson notes that, for robustness, systems answer a SYN with up to five replies, and whoever forges the sender draws from it a small amplification effect towards the victim. Christian Rossow measured in 2014 the amplification factor as the ratio between the bytes of the answer and those of the request: the advisory TA14-017A reports from 28 to 54 for DNS and 556.9 for NTP, and in February 2018 memcached was added to it, with factors up to 51,000. The structural remedy is the ingress filtering of the previous lesson: Anderson observes that, since home providers discard packets with a false sender, amplification attacks start from servers rented in data centres, and that against the services selling them the most effective countermeasure has been police action.

Brute force remains. Since 2016 the networks of compromised devices most used are made of cameras and other connected objects, with known default passwords and often impossible to update: the Mirai network, which appeared that year, has had over a thousand variants, and in October 2016 one of its attacks on Dyn’s DNS service made Twitter unreachable on the east coast of the United States for five hours.

## Question: The work of the honest {#lavoro}

Let the reader explain why the queue of half-open connections violates Anderson’s rule, why increasing the number of places does not solve the problem according to Proposition 1, and in what way SYN cookies respect it.

```risposta
**The violation.** The server spends memory for every SYN received, before knowing whether the client exists and will complete the connection: a packet of a few bytes, with any sender, forces the server to reserve a place for a whole timeout. The work falls on the honest party and the adversary’s cost remains minimal.

**More places.** Erlang’s formula depends on the ratio between load and places: by doubling the places the adversary doubles the rate of SYNs and obtains the same blocking. When the load exceeds the places, blocking tends to $1 - B/A$, and the adversary controls it by choosing $A$; the additional places only raise the price, in packets per second.

**SYN cookies.** The server encodes the state in its own initial number and keeps nothing until the client confirms with a number that only whoever received the SYN-ACK can know. The cost of a forged SYN is reduced to one answer, and the queue does not fill up.
```

## Problem: Erlang’s formula {#posti}

A server keeps half-open connections in 1024 places, each for a timeout of 30 seconds. Let the reader compute, with Erlang’s formula, the fraction of honest clients refused when forged SYNs are on average 1024 per timeout; how many SYNs per second suffice to refuse 1% of them and how many to refuse half.

```svolgimento
**Load equal to the places.** With $A = B = 1024$ the formula gives $E(1024, 1024) \approx 0.0245$: about one client in forty is refused, although on average the forged SYNs are barely enough to take all the places.

**1%.** Blocking reaches $0.01$ for $A \approx 995$, that is for about $995/30 \approx 33$ forged SYNs per second.

**Half.** Blocking reaches $0.5$ for $A \approx 2046$, that is for about $68$ SYNs per second, little more than twice the places per timeout, as the approximation $1 - B/A$ predicts. A few dozen packets per second, which a single home connection can send, suffice to deny service to half of the clients; with SYN cookies the same traffic refuses none of them.
```
