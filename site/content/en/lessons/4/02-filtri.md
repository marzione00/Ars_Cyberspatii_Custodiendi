---
titolo: Filters and private networks
obiettivo: Distinguish the three kinds of filter and their weaknesses, read a set of rules with first-match semantics, understand how a virtual private network protects packets, and prove how many honest packets the anti-replay window rejects when the network reorders them.
simbolo: recinto
fonti: P. Ferguson, D. Senie, RFC 2827, Network Ingress Filtering: Defeating Denial of Service Attacks which employ IP Source Address Spoofing, 2000 | S. Kent, RFC 4301, Security Architecture for the Internet Protocol, 2005 | S. Kent, RFC 4303, IP Encapsulating Security Payload (ESP), 2005 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.4.1, 21.5.2.4
---
A doorkeeper receives two instructions written on a sheet, one below the other: “let in whoever has an invitation” and “do not let in sales representatives”. A sales representative turns up with an invitation in hand. Let the reader decide what the doorkeeper should do before going on. If he reads the sheet from the top and stops at the first instruction that describes the visitor, he lets him in; if he treats the ban as a higher rule, he turns him away. The two instructions are clear, and the ambiguity lies entirely in the way of reading them. A network filter is a doorkeeper reading a sheet of this kind, and the first thing to establish is the way it reads it.

The filter is born of an idea of economy: if the machines of an organization cannot all be protected, one protects the point through which traffic must pass. Anderson recalls that the name comes from the metal bulkhead separating the engine from the passenger compartment of a car, and that the debate between those who wanted to protect every machine and those who judged it impractical, opened in the mid-1990s, has never closed.

## Three kinds of filter {#specie}

Anderson distinguishes filters by the level at which they look. The **packet filter** examines addresses and ports of each packet, separately: it is fast, it is built into routers, and it serves to let through only the intended services or to block known addresses. It is fooled by tricks such as fragments, when a first fragment passes the check and a later one overwrites it, changing the address. The **circuit gateway** reassembles TCP sessions, and can encrypt traffic between two sites. The **application proxy** understands a service, such as mail or the web, and can remove from the content what the policy forbids; it becomes, however, a bottleneck, and the spread of HTTPS has taken away most of what it saw.

A packet filter is written as an ordered list of rules, each with a condition and a decision, and the packet receives the decision of the **first** rule that describes it. Order matters: a rule that allows a service is useless if a more general one forbidding it comes first, and vice versa. The last rule establishes what happens to everything else, and the prudent choice is **deny unless permitted**, which applies the principle of fail-safe defaults from the lesson on Saltzer and Schroeder: a forgotten service stays closed, instead of staying open.

Direction matters as much as order. **Ingress** filtering keeps hostile traffic out, **egress** filtering prevents packets with a false sender or confidential data from leaving the inside. RFC 2827 asks providers to accept from customers only packets with addresses of their block; Anderson observes that, since most providers do so, whoever organizes reflection attacks must rent servers in data centres instead of using compromised machines in homes.

Anderson finally describes two opposite architectures. In one a filter separates the Internet from a **demilitarized zone**, with the exposed servers, and the internal network stands behind a second filter. In the other the networks are more numerous and smaller, separated from each other: in a university, students and administration have no reason to be on the same network. The BeyondCorp model promoted by Google carries the idea to the limit, placing proxies in front of the applications so that the internal network need not be considered trusted.

## Virtual private networks {#reti}

A **virtual private network** connects distant sites or people across the Internet, encrypting and authenticating the traffic. The IPsec family of protocols defines a **security association**, the set of keys, algorithms and parameters with which a stream of packets is protected, and a protocol to negotiate it, IKE. Anderson notes that from Edward Snowden’s disclosures one may infer that the default settings of IKE, with 1024-bit Diffie and Hellman, are not secure: it is the case of Logjam from the lesson on the discrete logarithm.

An authentic packet can be recorded by whoever observes the network and sent again. For this reason every ESP packet carries an authenticated **sequence number**, and the receiver keeps a **window** of the last numbers accepted: it rejects duplicates and numbers older than the left edge. RFC 4303 requires a window of at least 32 packets and indicates 64 as the default, and it specifies that the window is updated only after integrity verification, so that a false packet cannot move it. The window, however, has a cost: an honest packet that the network delays beyond the edge is rejected as if it were a replay.

**Proposition 1.** Let one packet be sent per interval, and let each undergo an independent exponential delay with mean $d$ intervals. In a long stream, with a window of $W$ packets, an honest packet is rejected with probability
$$1 - \int_0^\infty \frac{1}{d}\, e^{-x/d} \prod_{W \le k < x} e^{-(x-k)/d}\, dx.$$

*Proof.* The receiver rejects packet $i$ if, when it arrives, one with number at least $i + W$ has already arrived: without duplicates, this is the only reason for rejection. Let $x$ be the delay of packet $i$. Packet $i + k$ leaves $k$ intervals later and arrives before $i$ if its delay is less than $x - k$, which is possible only for $k < x$ and happens with probability $1 - e^{-(x-k)/d}$. The delays are independent: the probability that no packet with $k \ge W$ arrives first, given $x$, is the product of the terms $e^{-(x-k)/d}$ for $W \le k < x$, and it is one if $x \le W$. Integrating over the density of $x$ gives the probability of acceptance, and its complement is that of rejection.

∎

```esperimento nome=finestra
The fraction of honest packets rejected by the anti-replay window, as the mean delay with which the network reorders them grows.
```

The curve depends almost only on the ratio between the window and the mean delay: doubling the window is equivalent to halving the disorder. Defence against replays and tolerance of disorder trade against each other, and the choice of 64 as default fixes one point of the exchange.

## Question: The rule at the bottom {#regola}

A filter has, in this order, the rules “allow TCP to port 443 of the web server”, “deny everything from 198.51.100.0/24”, “allow everything”. An administrator wanted to block the network 198.51.100.0/24 entirely. Let the reader explain what happens to the packets of that network directed to port 443, what the last rule entails, and how he would rewrite the list.

```risposta
**Port 443.** With first-match semantics, a packet from 198.51.100.7 directed to port 443 of the server already satisfies the first rule and is allowed; the prohibition of the second never reaches it. The administrator wrote the block after the exception, which therefore precedes it.

**The last rule.** “Allow everything” lets through every packet that the first two rules do not describe: every service open on any internal machine is reachable from the whole rest of the Internet, against the principle of fail-safe defaults.

**How to rewrite it.** First the prohibition for 198.51.100.0/24, then the permission to port 443 of the web server, finally “deny everything”: the services to expose are added one by one, above the last rule.
```

## Problem: Doubling the window {#raddoppiare}

With the model of Proposition 1, the values computed by the experiment are: with a mean delay of 16 intervals the window of 32 rejects 10.3% of honest packets and that of 64 1.4%; with 8 intervals, respectively 1.28% and 0.024%; a loss of 1% is reached with a mean delay of 7.55 intervals for the window of 32 and of 14.8 for that of 64. What do these numbers show about the choice of the default value, and how much memory does a window of 64 cost?

```svolgimento
**The ratio.** The delay producing 1% of losses doubles, from 7.55 to 14.8, when the window doubles: the loss depends almost only on the ratio between window and delay, as the values at 16 and 32 intervals confirm.

**The default value.** At fixed delay, doubling the window reduces losses much more than by half: by about seven times at 16 intervals, by more than fifty times at 8. The gain is large where the network reorders little relative to the window, and it justifies the preference of RFC 4303 for 64.

**Memory.** The window is kept as the highest number accepted and a 64-bit mask, one bit per packet: eight bytes of mask per security association. The cost that matters is another, because a wider window accepts older packets, and leaves whoever can hold back traffic a greater margin to deliver an authentic packet late, still only once.
```
