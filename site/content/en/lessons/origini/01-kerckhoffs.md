---
titolo: Kerckhoffs and the separation of method and key
obiettivo: Reconstruct the argument by which Kerckhoffs separated the method of encryption from the key, give it a quantitative form, and distinguish what the principle requires from what it does not guarantee.
simbolo: lucchetto
fonti: A. Kerckhoffs, La cryptographie militaire, Journal des sciences militaires 9, 1883, pp. 5–38, 161–191 | P. Guillot, Auguste Kerckhoffs et la cryptographie militaire, BibNum, 2013 | R. Anderson, Security Engineering, 3rd ed., 2020, §§13.2.5, 28.3.3 | D. Coppersmith, The Data Encryption Standard (DES) and its strength against attacks, 1994 | NIST, Advanced Encryption Standard (AES) Development, 1997–2001 | Electronic Frontier Foundation, Cracking DES, 1998 | C. Tomlinson (ed.), Rudimentary Treatise on the Construction of Locks, 1853
---
In January and February 1883 the *Journal des sciences militaires* published in two parts an article entitled “La cryptographie militaire”. Its author, Auguste Kerckhoffs, had been born in 1835 at Nuth, in the Netherlands, had become a French citizen in 1873 and taught German at the École des hautes études commerciales in Paris. Anderson regards it as the first exposition of cryptographic engineering, and its best-known rule lies at the origin of the open design of Saltzer and Schroeder: the security of a system must depend only on the key.

The lesson reconstructs the context and the six requirements of the article, gives the central argument a form that can be computed, shows that the key is a necessary and not a sufficient condition, and examines some systems that broke the rule.

## An army and a telegraph {#contesto}

Kerckhoffs was forty-seven, and according to Philippe Guillot little is known of how he came to cryptography; his relations with the military world remain obscure. In Guillot’s reconstruction, he wrote struck by two facts. The scholars of his time recommended for war systems that an experienced decipherer would break in less than an hour; and in 1870, during the siege of Paris, the lack of a secure secret correspondence between the army of the capital and the generals in the provinces had helped the besiegers. The telegraph, moreover, had changed the problem. Kerckhoffs distinguishes a system devised for a momentary exchange of letters among a few people from a method meant to govern for an unlimited time the correspondence among the commanders of an army. In the first case the secrecy of the method is plausible; in the second the method is in the hands of thousands of people, on battlefields, for years.

## Before Kerckhoffs {#prima}

The question whether knowledge of methods helps defenders more than attackers was older. Anderson recalls that in 1641 John Wilkins, cryptographer to Oliver Cromwell, had defended his choice of writing about ciphers by observing that, if all the inventions liable to abuse had to be concealed, no art could be taught. In 1853 a treatise on the construction of locks, edited by Charles Tomlinson, answered those who wanted to ban books on lock-picking: thieves, it says, knew those methods long before locksmiths discussed them, and only the customers were ignorant of them. Kerckhoffs carried the argument into cryptography and gave it an operational form, separating what can be made public from what must remain secret.

## Six requirements {#requisiti}

For the second case the article lists six requirements, summarised here.

| | Requirement |
|---|---|
| 1 | the system must be undecipherable in practice, if not mathematically |
| 2 | it must not require secrecy, and must be able to fall into the hands of the enemy without harm |
| 3 | the key must be communicable and memorable without written notes, and changeable at the will of the correspondents |
| 4 | the system must be applicable to telegraphic correspondence |
| 5 | it must be portable, and its use must not require several people |
| 6 | it must be easy to use, without mental strain or long series of rules |

The second is the one that bears Kerckhoffs’ name; in his words, the system must not require secrecy, and must be able to fall into the hands of the enemy without inconvenience. The others are just as current. The first distinguishes practical from mathematical security, which Shannon will define in 1949 and the next lesson will examine. The third describes the key as the part of the system that can be replaced cheaply. The fifth and the sixth anticipate by ninety years the psychological acceptability of Saltzer and Schroeder.

## The method and the key {#argomento}

The argument of the second requirement can be written in quantitative form. A method used by $N$ devices is a secret shared by $N$ keepers.

**Proposition.** If each device is captured in a year with probability $p$, independently of the others and of the previous years, the method stays secret for $t$ years with probability $(1 - p)^{N t} \le e^{-N p t}$, and the expected number of years until the first capture, counting the year in which it happens, lies between $1/(Np)$ and $1/(Np) + 1$.

*Proof.* The method stays secret if none of the $Nt$ possible captures happens, and by independence the probability is the product $(1 - p)^{Nt}$; the inequality follows from $1 - p \le e^{-p}$. Each year the method is discovered with probability $q = 1 - (1 - p)^N$, and the year of the first capture has a geometric distribution, with mean $1/q$. Bernoulli’s inequality gives $q \le Np$; from $1 - p \le e^{-p}$ and from $1 - e^{-x} \ge x/(1 + x)$, a consequence of $e^x \ge 1 + x$, follows $q \ge Np/(1 + Np)$. Hence $1/(Np) \le 1/q \le 1/(Np) + 1$.
∎

The probability decreases with the number of devices, and the expected duration of the secret is inversely proportional to it. A key changed every day and different for every network is instead shared by a few, and its capture exposes one day of one network. The method, once known, can be replaced only by rebuilding or reprogramming all the devices and instructing all the operators; the key is replaced tomorrow morning. Kerckhoffs’ rule therefore asks for the secret to be placed in the part of the system that can be changed quickly, and for the rest to be designed on the assumption that the enemy knows it. In bits: if the method is one of $M$ possible, chosen in secret, its secrecy adds $\log_2 M$ bits to the key as long as it lasts; it is, however, a part of the key that cannot be changed, and the first capture cancels it for all the devices at once. The problem at the bottom of the page applies this form to concrete figures.

The same choice makes it possible to assess the method. A method assumed known to the adversary can be published and submitted to anybody who wants to attack it, and its resistance becomes an observable fact; a secret method is examined only by those who designed it.

## A key is not enough {#spazio}

If everything except the key is known to the adversary, they can try the keys one by one, and the number of keys must make the trial impracticable. On 15 July 1998 a machine built by the Electronic Frontier Foundation for less than $250\,000$ dollars found a key of DES, which admits $2^{56}$ of them, after 56 hours. It tried about 88 billion keys a second, and would have exhausted the space in

$$\frac{2^{56}}{8.8 \cdot 10^{10}} \approx 8.2 \cdot 10^5 \text{ s} \approx 227 \text{ hours}$$

A large space, however, is necessary and not sufficient. Monoalphabetic substitution, which maps every letter to another letter, admits $26! \approx 4.0 \cdot 10^{26} \approx 2^{88}$ keys, more than DES, and is broken by hand by counting the frequency of the letters, with a method already described in the ninth century by al-Kindi. The reason is that substitution preserves the frequencies and merely exchanges them: in a long enough text the most frequent letter of the ciphertext very probably corresponds to the most frequent of the language, and every letter identified narrows down the others. The attacker rebuilds the permutation one piece at a time, and each piece checks itself, without ever going through the $26!$ possibilities. The number of keys measures only the cost of the most naive attack. The first requirement concerns precisely this: a known method must resist, besides the trial of all keys, the attacks that exploit its structure.

## Secret methods {#segreti}

The most instructive violation of recent decades is that of the contactless card Mifare Classic, sold by NXP. Anderson reports that it used a proprietary cipher, Crypto-1, with a key limited to 48 bits by the export restrictions of the 1990s. Karsten Nohl and colleagues partially reconstructed it in 2007 from the circuit of the chip; the following year Flavio Garcia and other researchers at Nijmegen completed the analysis and showed how to alter the tickets of Dutch public transport. NXP asked a court to prevent publication, without success. The card was installed in tens of thousands of buildings, and its users faced the cost that Kerckhoffs had foreseen: to move to a secure lock they had to replace all the locks and all the cards at once, or else stay with the later products of NXP itself.

The case of DES shows an intermediate form. The algorithm was published in full, and adopted as a standard in 1977; the criteria by which some of its parts, the substitution tables, had been chosen remained secret. In 1994 Don Coppersmith, who had taken part in the design, revealed that the IBM team already knew in 1974 the differential cryptanalysis that Eli Biham and Adi Shamir described publicly only at the end of the 1980s, and had chosen the tables to resist it. The method was public, and security did not depend on the secrecy of the criteria; for twenty years, however, nobody could exclude that the tables hid a deliberate weakness, as many suspected.

The successor of DES was chosen by applying the principle to the design as well. NIST announced on 2 January 1997 an open competition for a public, royalty-free algorithm; in August 1998 it presented fifteen candidates, which the cryptographic community attacked for two years; on 2 October 2000 it selected Rijndael, published as AES on 26 November 2001.

## Meaning and limits {#limiti}

The principle does not forbid keeping a method secret. A military service that does so adds work for the adversary, and makes no mistake if it has assessed the method as if it were known. What the principle excludes is that security should depend on the secret, that is, that the assessment should assume it. Anderson concludes that an open design is neither necessary nor sufficient, and yet often helpful, because what counts is how much work by capable people has gone into checking it and whether they tell everything they find.

Taken broadly, the principle says that every secret is a point at which the system can give way, and that it is better to have few of them, small, kept by few people and easy to replace. The Foundations lesson on trust showed some applications of it. Shannon will restate it by assuming that the enemy knows the system, and will make the key the only unknown of a mathematical theory of secrecy.

## Question: The tables of DES {#tabelle}

The algorithm of DES was public, while the criteria for choosing the substitution tables remained secret until 1994. Say whether this choice violated Kerckhoffs’ principle, what it protected and what cost it had.

```risposta
It did not violate it. The principle asks that security should not depend on the secrecy of the method, and the method was wholly known: anybody could encrypt, decrypt and look for attacks. The criteria were the reasons for some choices, and knowing them would not have helped to decrypt a message.

The secret protected a different piece of knowledge: the existence of differential cryptanalysis, which IBM and, according to Coppersmith, the US security agency wanted to keep to themselves. Publishing the criteria would have taught everybody a method of attack valid against other ciphers.

The cost was trust. For twenty years users of DES could not tell tables chosen to resist an attack from tables chosen to favour one, and suspicion followed the standard until Coppersmith published the criteria. The AES competition avoided the problem by making public the candidates and the analyses that attacked them.
```

## Problem: Captured devices {#catture}

An army has $N = 10\,000$ cipher devices, each of which, independently, is captured with probability $p = 10^{-4}$ a year. The devices form 100 networks, each with its own key changing every day. Compute the probability that no device is captured in a year and the expected time until the first capture. Then compare the fraction of a year’s traffic exposed by a capture in two cases: if security depends on the secrecy of the method, and replacing all the devices takes six months; if it depends only on the keys. Finally say which requirement the difference corresponds to.

```svolgimento
**The first capture.** The probability that no device is captured in a year is

$$(1 - 10^{-4})^{10^4} \approx e^{-1} \approx 0.368$$

and therefore at least one capture occurs in a year with probability $0.632$. Approximating the captures by a Poisson process, the devices together suffer on average $Np = 1$ a year, and the expected time until the first is one year. In the yearly model of the proposition, which counts the year in which the capture happens, the mean is $1/0.632 \approx 1.58$ years, between the bounds $1$ and $2$.

**The traffic exposed.** If security depends on the method, the capture reveals it for all the networks, and the adversary reads all the traffic until the replacement: at least six months of the 100 networks, that is half the traffic of the year, besides what was recorded before the capture. If it depends only on the keys, the capture exposes at most the current day of the network to which the device belonged, that is

$$\frac{1}{365 \cdot 100} \approx 2.7 \cdot 10^{-5}$$

of the traffic of the year, about $18\,000$ times less.

**The requirement.** The difference comes from the third requirement: the key is changed at the will of the correspondents, and its value is used up in a day. The second requirement asks that the captured device, which contains the method, should carry nothing else with it.
```
