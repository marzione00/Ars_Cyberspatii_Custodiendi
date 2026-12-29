---
titolo: Certificates
obiettivo: Follow how an authority decides to whom to issue a certificate, see how route hijacking deceives domain validation, prove how much corroboration from several perspectives reduces the probability of a false certificate, and assess revocation and the lifetime of certificates.
simbolo: lucchetto
fonti: R. Barnes, J. Hoffman-Andrews, D. McCarney, J. Kasten, RFC 8555, Automatic Certificate Management Environment (ACME), 2019 | H. Birge-Lee, Y. Sun, A. Edmundson, J. Rexford, P. Mittal, Bamboozling Certificate Authorities with BGP, USENIX Security Symposium, 2018 | H. Birge-Lee, L. Wang, D. McCarney, R. Shoemaker, J. Rexford, P. Mittal, Experiences Deploying Multi-Vantage-Point Domain Validation at Let’s Encrypt, USENIX Security Symposium, 2021 | CA/Browser Forum, Ballot SC-067v3, Require domain validation and CAA checks to be performed from multiple Network Perspectives, 2024 | CA/Browser Forum, Ballot SC-081v3, Introduce Schedule of Reducing Validity and Data Reuse Periods, 2025 | Let’s Encrypt, Ending OCSP Support in 2025, 2024
---
An office that issues certificates of residence follows an economical procedure: it sends a letter with a code to the declared address, and recognises as a resident whoever sends the code back. The procedure proves only that the applicant receives the mail of that address. It is enough for someone to persuade the local post office to deliver another person's mail to him, and the certificate goes to him. The office would discover the deception by sending the same code from several post offices far from one another, since it is hard to bribe the postmen of half the country. The certificate authorities of the web follow exactly this procedure, and the remedy they have adopted is that of the multiple sendings.

The lesson on trust in the Foundations asked which certificate authorities deserve trust. This one looks at their daily work: how an authority decides that whoever asks for a certificate for a name really controls that name, and what happens when the decision turns out wrong. The answer leads back to the network, because the check passes through the same routes and the same names as the lesson on routing.

## Domain validation {#convalida}

For the most common certificates the authority does not verify the identity of a person or a company: it verifies control of the domain. The ACME protocol, described in RFC 8555 of 2019 and used by Let’s Encrypt, automates the proof: the authority gives the applicant a random value, the applicant publishes it in a file of the site or in a DNS record, and the authority reads it. If the value is there, the applicant controls the domain, and receives the certificate.

The reading takes place across the Internet. In 2018 Henry Birge-Lee and his colleagues showed, in a controlled way, that an autonomous system that hijacks with BGP the traffic directed to the victim’s server receives the authority’s request in its place, answers with the right value and obtains the certificate. They obtained false certificates from all five main authorities of the time, Let’s Encrypt, GoDaddy, Comodo, Symantec and GlobalSign; their results were among the reasons why Let’s Encrypt began validating from several points of the network.

## Several perspectives {#prospettive}

A hijack with an announcement as specific as the legitimate one reaches only part of the Internet, the part closest to the adversary. If the authority reads the value from several **perspectives**, far from each other, some of them see the honest server and the deception is discovered. In 2021 Birge-Lee and his colleagues, describing its deployment at Let’s Encrypt, reported that validation from several points thwarts the vast majority of BGP attacks. The CA/Browser Forum made it a rule with ballot SC-067: from 15 September 2025 every authority must corroborate validation from at least two remote perspectives, at least 500 km apart, three from March 2026, four from June 2026 and five from 15 December 2026, and from 2026 in at least two regions of different registries. The quorum table allows one disagreement with two to five remote perspectives, two from six upwards.

Let us suppose that the hijack reaches each perspective with probability $h$, independently, and that the authority issues the certificate to the adversary if the primary perspective is hijacked and at most $f$ of the $n$ remote perspectives see the honest server.

**Proposition 1.** The probability that the adversary obtains the certificate is $h$ with a single perspective, and with remote corroboration
$$P = h \sum_{j=n-f}^{n} \mathrm{C}(n, j)\, h^j (1-h)^{n-j} \le \mathrm{C}(n, f)\, h^{\,n-f+1},$$
where $\mathrm{C}(n, j)$ is the number of ways of choosing $j$ elements among $n$.

*Proof.* The number of hijacked remote perspectives is binomial with parameters $n$ and $h$, independent of the primary; the adversary wins if the primary is hijacked, with probability $h$, and if the hijacked remote ones are at least $n - f$, and the formula is the product of the two probabilities. For the bound, the event “at least $n - f$ remote ones hijacked” is contained in the union of the events “all the perspectives of a fixed set of $n - f$ remote ones are hijacked”, which are $\mathrm{C}(n, n-f) = \mathrm{C}(n, f)$ and each have probability $h^{n-f}$.

∎

```esperimento nome=prospettive
The probability that the adversary obtains the certificate as the part of the Internet reached by the hijack grows, with one perspective or with remote corroboration.
```

The assumption of independence is the weak part of the model: two perspectives in the same network usually see the same route. The minimum distance and the different regions required by the ballot serve precisely to make them less correlated.

## After issuance {#dopo}

A certificate issued by mistake, or whose key has been stolen, remains valid until expiry, unless it is **revoked**. Authorities publish revocations in lists, the CRLs, or answer specific questions with the OCSP protocol. The latter reveals to the authority which sites each user visits, and Let’s Encrypt abandoned it for this reason: since 7 May 2025 its certificates no longer contain the OCSP address, and on 6 August 2025 the service was switched off, leaving only the lists.

The other way reduces the time in which a wrong certificate can do harm. With ballot SC-081 of April 2025 the Forum set a maximum lifetime of 200 days for certificates issued from 15 March 2026, of 100 from 15 March 2027 and of 47 from 15 March 2029; the period in which a domain validation can be reused falls to 200, 100 and finally 10 days. A certificate that expires soon is revoked less often, and a validation that can be reused for less time sooner prevents whoever has lost control of a domain from still obtaining certificates for it.

## Question: The disagreement allowed {#disaccordo}

The quorum table allows one remote perspective out of five not to corroborate the validation. Let the reader explain why the rule allows a disagreement, what it concedes to the adversary according to Proposition 1, and why with six perspectives and two disagreements allowed the probability can be higher than with five and one.

```risposta
**Why allow it.** A perspective can fail for harmless reasons: a fault, a delay, a network that filters the authority’s traffic. Demanding the agreement of all would make validation fragile, and an honest site would not receive its certificate because of a problem on a single route. The disagreement allowed buys availability.

**What it concedes.** With $f = 1$ the adversary must hijack the primary and at least $n - 1$ remote ones instead of all: by Proposition 1 the probability goes from $h^{n+1}$ to $h^{n+1} + n h^n (1-h)$, that is it grows by a factor of about $n(1-h)/h$ when $h$ is small.

**Six against five.** With six perspectives and two disagreements the adversary must hijack four remote ones, with five and one it must hijack four: the threshold is the same, but with six perspectives there are more ways of choosing them. With $h = 0.3$ the probability rises from about $0.0092$ to about $0.021$.
```

## Problem: A partial hijack {#parziale}

An adversary hijacks a route that reaches 30% of the perspectives, independently. Let the reader compute the probability that it obtains a certificate from an authority with a single perspective, with two remote perspectives and one disagreement allowed, and with five and one disagreement, and compare the last value with the bound of Proposition 1, and finally the probability with five perspectives if the hijack reaches half of the network.

```svolgimento
**One perspective.** The probability is $h = 0.3$.

**Two remote, one disagreement.** At least one hijacked remote is needed: $0.3 \cdot (1 - 0.7^2) = 0.3 \cdot 0.51 = 0.153$, half of the previous case.

**Five remote, one disagreement.** At least four hijacked remote ones are needed: $0.3 \cdot (0.3^5 + 5 \cdot 0.3^4 \cdot 0.7) = 0.3 \cdot 0.0308 \approx 0.0092$. The bound $\mathrm{C}(5, 1) \cdot 0.3^5 \approx 0.0122$ is cautious, but of the same order.

**Half of the network.** With $h = 0.5$ the probability is $0.5 \cdot (0.5^5 + 5 \cdot 0.5^5) = 0.5 \cdot 6/32 \approx 0.094$: remote corroboration protects well against local hijacks, much less against those that reach a large part of the Internet.
```
