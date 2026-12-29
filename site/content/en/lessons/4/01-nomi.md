---
titolo: Names and routing
obiettivo: See on which assumptions of trust routing between autonomous systems and name resolution rest, follow the hijacking of YouTube and Kaminsky’s attack, prove how long on average the race of whoever poisons a DNS cache lasts, and assess RPKI, the random port and DNSSEC.
simbolo: rete
fonti: RIPE NCC, YouTube Hijacking: A RIPE NCC RIS case study, 2008 | CERT/CC, Vulnerability Note VU#800113, Multiple DNS implementations vulnerable to cache poisoning, 2008 | ISC, CVE-2008-1447: DNS Cache Poisoning Issue, 2008 | A. Hubert, R. van Mook, RFC 5452, Measures for Making DNS More Resilient against Forged Answers, 2009 | M. Lepinski, S. Kent, RFC 6480, An Infrastructure to Support Secure Internet Routing, 2012 | R. Arends, R. Austein, M. Larson, D. Massey, S. Rose, RFC 4033, DNS Security Introduction and Requirements, 2005 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.2.1, 21.2.2
---
Let us imagine a country in which road signs are put up by anyone, and nobody checks where they lead. Travellers follow a reasonable rule: between two signs they prefer the more precise, and “12 High Street” wins over “Town centre”. An unscrupulous resident, or merely a careless one, puts up at the motorway exit a sign with the exact address of the town hall and an arrow towards his own house, and from that moment whoever looks for the town hall ends up at his door. The country works as long as everyone puts up honest signs, and the rule of the more precise sign, meant to guide travellers better, becomes the tool of whoever diverts them. The Internet has a country of this kind at its centre.

The Internet is a federation of networks, each under a different administration, and two services hold it together: routing, which tells every network through which neighbour to go to reach an address, and name resolution, which translates a name into an address. Both were designed among participants who knew each other, and they ask everyone to believe what the neighbours announce. This lesson follows the consequences of that trust, which the protocol does not verify.

## Routing between autonomous systems {#bgp}

The networks that make up the Internet, providers, operators and large organizations, are called **autonomous systems**, and each controls blocks of addresses. They exchange routes with the BGP protocol: a system announces to its neighbours the blocks it can reach, the neighbours repeat it to theirs, and every router chooses the way for each address. Between two announcements covering the same address the one for the more specific block prevails, the rule of the longest prefix. Anderson observes that no mechanism of the protocol checks the validity of what is announced.

On 24 February 2008, at 18:47 Greenwich time, Pakistan Telecom began announcing the block 208.65.153.0/24, a part of YouTube’s addresses, carrying out a government order to block the site in the country. Its provider PCCW Global repeated the announcement to the rest of the Internet, and by the rule of the longest prefix routers all over the world began sending to Pakistan the traffic for YouTube. At 20:07 YouTube announced the same /24, at 20:18 two even more specific /25s; around 21:00 PCCW withdrew Pakistan Telecom’s announcements. Anderson also recalls that in 2010 China Telecom announced over one hundred thousand invalid routes, hijacking 15% of Internet addresses for eighteen minutes.

The main countermeasure is the **RPKI** infrastructure: the address registries sign certificates attesting which autonomous system may originate a block, and routers can discard announcements with an unauthorized origin. Anderson specifies its reach: RPKI catches configuration errors, which cause most outages, and not a capable adversary, who leaves the right system at the end of the path and inserts itself in the middle.

## Name resolution {#dns}

A recursive **resolver** receives questions about names from programs, queries the authoritative servers and keeps the answers in a cache for a set time. The answer is accepted if it arrives at the address and port from which the question left and if it repeats its **identifier**, a 16-bit number. Whoever does not see the traffic, but can send packets with a false sender, must therefore arrive before the authoritative server and guess the identifier; if it succeeds, the false answer stays in the cache and is served to everyone.

The CERT advisory of 8 July 2008 sums up the problem: with a random 16-bit identifier, 32,768 attempts are needed on average. The practical limit was that every race concerned a name already in the cache, and a lost race forced one to wait for its expiry. Dan Kaminsky observed that the adversary can have the resolver ask ever new names, such as `a1.example.com`, `a2.example.com`, and so on, each with a new race, and put in the false answer the indication of the authoritative server for the whole domain: races become unlimited, and the first one won delivers the domain.

**Proposition 1.** If in every race the adversary sends $k$ answers with distinct values among $S$ possible, and the races are independent, the probability of poisoning the cache within $R$ races is $1 - (1 - k/S)^R$, and the expected number of races until the first one won is $S/k$.

*Proof.* The value chosen by the resolver is uniform among the $S$ possible and independent of the adversary’s answers, which cover $k$ distinct ones: the race is won with probability $p = k/S$. The races are independent, and the probability of losing all $R$ of them is $(1-p)^R$; the number of the first race won follows a geometric law with parameter $p$, whose mean is $1/p = S/k$.

∎

```esperimento nome=avvelenamento
The probability of poisoning the resolver’s cache as the races grow. With the random port the adversary must also guess the port from which the question left.
```

The first defence, distributed by almost all vendors together with the advisory, was the **random port**: the question leaves from a port chosen at random, and the false answer must guess that too. RFC 5452 recommends it as a measure to make false answers less likely; if the available ports are about $2^{15}$, the space $S$ rises from $2^{16}$ to $2^{31}$, and the curve of the experiment moves fifteen positions to the right. CERT and ISC warned, however, that these measures do not entirely prevent poisoning, because they only increase its cost, and they indicated DNSSEC as the only complete solution: answers signed by the domain, which the resolver verifies, are valid whatever the way by which they arrive. Anderson notes that its deployment remains uneven, partly because some large companies fear that cryptography makes more fragile a service that must always answer.

## Question: The more specific prefix {#prefisso}

A company that owns the block 203.0.113.0/24 receives the alert that another autonomous system announces 203.0.113.0/25 and 203.0.113.128/25. Let the reader explain why traffic follows the foreign announcement, what the company can do at once, and what would have stopped the announcement with RPKI.

```risposta
**Why traffic follows it.** The two /25s together cover the whole /24 and are more specific: by the rule of the longest prefix every router that receives them prefers them to the company’s announcement, whatever the length of the path. It is what happened to YouTube in 2008 with a /24 against a /22.

**What it can do at once.** It can announce the two /25s itself, as YouTube did in 2008, so that with equal specificity routers choose between the two announcements by the path; it must then ask the providers of the other system to withdraw the announcements.

**RPKI.** A certificate that authorizes only its own autonomous system to originate the /24, with a maximum length of 24, makes the two /25s of foreign origin invalid, and routers that verify the origin discard them. It would not stop an adversary who forges the path leaving the company’s system at the end.
```

## Problem: Kaminsky’s races {#gare}

An adversary sends 100 false answers in every race. Let the reader compute the probability of poisoning a resolver within 512 races when only the 16-bit identifier counts, the number of races and of packets needed for a probability of one half, and the same numbers with the random port, that is with $2^{31}$ combinations.

```svolgimento
**Only the identifier.** The probability of winning a race is $p = 100/65\,536 \approx 0.00153$, and by Proposition 1 the probability within 512 races is $1 - (1-p)^{512} \approx 0.54$.

**One half.** One needs $(1-p)^R \le 1/2$, that is $R \ge \ln 2 / (-\ln(1-p)) \approx 454$ races, and hence about $45\,400$ false packets, which with ever new names can be sent one after the other.

**With the random port.** Now $p = 100/2^{31} \approx 4.7 \cdot 10^{-8}$, and for one half about $1.49 \cdot 10^7$ races and $1.49 \cdot 10^9$ packets are needed: an increase of $2^{15}$ times, which makes the attack conspicuous and expensive without making it impossible.
```
