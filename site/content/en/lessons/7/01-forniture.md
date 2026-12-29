---
titolo: Supply chains
obiettivo: Recognize in the software supply chain the place where trust extends to components that nobody controls entirely, retrace three cases that show three of its weak points, the build, the maintainer and the dependency, prove how the risk grows with the number of components, and assess the defences proposed.
simbolo: catena
fonti: SolarWinds Corporation, Form 8-K, 14 and 17 December 2020 and 11 January 2021 | FireEye, Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims With SUNBURST Backdoor, 2020 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., §8.1 | A. Freund, backdoor in upstream xz/liblzma leading to ssh server compromise, oss-security, 29 March 2024 | L. Collin, xz-utils backdoor, oss-security, 30 March 2024 | Apache Software Foundation, CVE-2021-44228, 2021 | Executive Order 14028, Improving the Nation’s Cybersecurity, 2021
---
In 1958 Leonard Read wrote a short essay in which a pencil tells its own genealogy: the cedar of the barrel, the graphite of the lead, the eraser, the lacquer, the metal of the ferrule, and not a single person in the world able to make it alone. Read drew from it a praise of spontaneous cooperation. Whoever works on security can read the same genealogy in another way: if nobody knows all the parts, nobody can guarantee that none has been tampered with. A modern program is a pencil of this kind, with thousands of suppliers.

The lesson on Thompson had shown that whoever runs a program also trusts whoever wrote the compiler. Today’s software extends that trust to thousands of components: libraries written by others, tools that compile them, services that distribute the updates, people who sign them. Nobody knows all the parts of a system built in this way, and this is the foundation of this last module: security becomes a relationship between organizations, and sometimes between States, which depend on one another without being able to inspect one another. Stallings and Brown define the **supply-chain attack** as one that first strikes an organization that provides software or services to many others, and then reaches these through what they have received. Three recent cases show three of its weak points.

## The build {#compilazione}

On 12 December 2020 an executive of FireEye warned the chief executive of SolarWinds that his product Orion, used to monitor networks, had been tampered with. According to the report that SolarWinds filed two days later with the Securities and Exchange Commission, the hostile code was present in the updates distributed between March and June 2020, had been introduced by compromising the build system and did not appear in the source repository. A month later the company described the tool that, from 20 February 2020, inserted the code, called SUNBURST, into the compiled versions without arousing the suspicion of the developers. FireEye observed that the contaminated updates were digitally signed by SolarWinds. Up to 18,000 customers downloaded the affected versions; SolarWinds later estimated that those actually breached were fewer than a hundred, chosen among the many that the channel would have allowed to reach. Stallings and Brown report the attribution to the group called Cozy Bear, believed to be linked to the Russian government, which denies it.

## The maintainer {#manutentore}

On 29 March 2024 Andres Freund, a developer who used installations of the unstable version of Debian, wrote to the oss-security list that ssh logins had become slow and consumed too much computation, and that the cause was a hidden door in the compression library liblzma, part of xz. The hostile code was in the archives of versions 5.6.0 and 5.6.1, prepared and signed by a contributor who presented himself as Jia Tan, and not in the source repository; the two versions had not yet entered the stable distributions. The historical maintainer of the project, Lasse Collin, specified the following day that those archives had been created and signed by Jia Tan. The contributor had worked on the project for about two years, gaining first the right to write to it and then that of publishing its versions: trust had been built with patience, and then spent all at once.

## The dependency {#dipendenza}

On 24 November 2021 Chen Zhaojun, of the security team of Alibaba Cloud, reported to the Apache foundation a flaw of Log4j, a library for the logs of Java programs: a text written into the log could make the program load and run code from a remote server. The flaw had existed since 2013, concerned the versions from 2.0-beta9 to 2.14.1, and when it was made public, on 9 December, it received the maximum severity score, 10. The first difficulty of the defenders was knowing where it was: Log4j was embedded, often indirectly, in programs whose operators did not know they used it. Executive Order 14028, signed in May of that year, already provided that the rules for the suppliers of the United States administration include a **software bill of materials** for every product, the list of what it contains.

## The number of components {#numero}

A system that depends on $n$ components, each of which is compromised in a year with probability $p$, independently of the others, is compromised through at least one of them with probability $P = 1 - (1 - p)^n$.

**Proposition 1.** One has $1 - e^{-np} \le P \le np$: as long as $np$ is small the risk grows in proportion to the number of components, and when $np$ exceeds unity compromise becomes probable.

*Proof.* For every $x$ one has $1 - x \le e^{-x}$, hence $(1 - p)^n \le e^{-np}$ and $P \ge 1 - e^{-np}$. Bernoulli’s inequality gives $(1 - p)^n \ge 1 - np$, hence $P \le np$: it is the probability that at least one of the events happens, bounded by the sum of their probabilities.

∎

The defences answer the three weak points. **Reproducible builds**, in which equal sources produce files identical bit for bit, allow anyone to rebuild and compare, and could have shown the difference between the sources of Orion and what was being distributed. A signature guarantees who produced a file, not what it contains: in the case of SolarWinds and in that of xz the hostile files were signed by whoever had the right to sign them. The bill of materials answers the question of Log4j. No defence removes the dependence on people, and the case of xz recalls that even a very widespread component can depend on the trust granted to a single person.

## Question: The supplier’s signature {#firma}

The customers of SolarWinds verified the digital signature of every update before installing it. Let the reader explain what the verification protected them from, why it did not protect them from SUNBURST, and which check could have done so.

```risposta
**What the signature protects.** The verification guarantees that the file comes from whoever owns the signing key and that it has not been altered after the signature: it protects from tampering along the way, for example on a distribution server or on the network.

**Why it was not enough.** SUNBURST was inserted during the build, before the signature, in the very system of SolarWinds: the hostile file was legitimately signed, and the signature faithfully attested an origin that was already compromised.

**The missing check.** One needed to compare what was distributed with the sources, for example with a reproducible build carried out by an independent third party: since SUNBURST did not appear in the sources, the two compiled files would have turned out different.
```

## Problem: A thousand dependencies {#dipendenze}

An application depends, directly or indirectly, on $1000$ components, each of which is compromised in a year with probability $10^{-4}$, independently of the others. Let the reader compute the probability that the application is compromised through at least one component and compare it with the bounds of Proposition 1. What happens with $10\,000$ components?

```svolgimento
**A thousand components.** $P = 1 - (1 - 10^{-4})^{1000} \approx 0.0952$; the bounds give $1 - e^{-0.1} \approx 0.0952$ and $np = 0.1$: almost one in ten, and the two bounds almost coincide.

**Ten thousand components.** $P = 1 - (1 - 10^{-4})^{10\,000} \approx 0.632$, very close to $1 - e^{-1}$; the upper bound $np = 1$ no longer says anything. Multiplying the components by ten multiplied the risk by about six and a half: proportional growth holds only as long as the risk is small.
```
