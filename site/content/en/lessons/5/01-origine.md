---
titolo: The same origin
obiettivo: Define the origin and the policy that uses it as a boundary, recognize the exceptions of embedding and of cookies, prove how much a page can know about the history of whoever visits it by measuring the cache, and why the cache divided by site closes the channel.
simbolo: finestre
fonti: A. Barth, RFC 6454, The Web Origin Concept, 2011 | A. Barth, RFC 6265, HTTP State Management Mechanism, 2011 | WHATWG, Fetch Standard, HTTP cache partitions | E. W. Felten, M. A. Schneider, Timing Attacks on Web Privacy, ACM CCS, 2000 | E. Kitamura, Gaining security and privacy by partitioning the cache, Chrome for Developers, 2020
---
What makes two web pages part of the same site? Let the reader try to answer before reading on. The same name? Then `posta.uni.example` and `studenti.uni.example` would be the same site, although they are run by different people with different degrees of trust. The same owner? The browser has no way of knowing it. The answer the browser adopts is a syntactic definition, which looks at the form of the address and ignores who runs it. Like every rule of a formal system it holds exactly for what it says, and errors arise where people attribute to it a wider meaning.

A browser runs at the same time the code of sites that do not know each other and do not trust each other: the bank’s page in one tab, a newspaper with dozens of advertisers in another. The rule that separates them is the **same-origin policy**, and its boundary is a definition: the **origin** of a resource is the triple formed by the scheme, the host name and the port, as RFC 6454 fixes. `https://banca.example` and `https://banca.example:8443` are different origins, as are `http://banca.example` and `https://banca.example`.

## What the boundary separates {#confine}

The policy allows a page to read and modify only what belongs to its origin: the document, the answers to the requests it sends, local storage. It does not, however, prevent it from **embedding** resources of other origins, such as images, style sheets and programs, nor from sending requests elsewhere; it prevents it from reading their content. This asymmetry makes possible the web as we know it, made of pages composed from many sources, and leaves two ways open. A hostile page can make requests start towards another site, with the user’s credentials, without seeing the answer: this is the forged request of the next lesson. It can also observe the side effects of what it embeds, such as the loading time or the dimensions, which the policy does not protect. When a server wants other origins to read its answers, it declares so with the headers of the CORS mechanism, defined in the Fetch standard.

**Cookies** follow a different, older boundary. RFC 6265 declares it in its paragraphs on security: cookies do not isolate by port, nor by scheme, and not always by path; a subdomain can set a cookie for the parent domain and overwrite that of a sibling subdomain. A service on any port of the same host reads the cookies of the others, and the difference between the two boundaries is a recurring source of errors.

## The time of the cache {#cache}

In 2000 Edward Felten and Michael Schneider showed that the policy does not protect the browsing history. The browser keeps in the **cache** the resources downloaded recently, and loading one from the cache is faster than downloading it from the network. A hostile page that embeds an image of another site and measures its loading time can therefore establish whether the user has visited that site recently; the authors observed that the anonymous browsing services of the time did not prevent the attack, and in many cases made it worse.

Let us suppose that the page measures $k$ resources of the target site, that a resource in the cache is on average faster by $\delta$ standard deviations, and that the user has visited the site with probability one half.

**Proposition 1.** With independent normal measurements, the rule that answers “visited” when the mean of the times is below the midpoint guesses with probability $\Phi(\delta\sqrt{k}/2)$, and no rule does better. If the cache is divided by site, no rule guesses with probability different from one half.

*Proof.* The mean of $k$ measurements is normal with standard deviation $1/\sqrt{k}$, centred at $0$ if the resources are in the cache and at $\delta$ otherwise. The rule errs when the mean falls on the wrong side of the midpoint $\delta/2$, which happens in both cases with probability $\Phi(-\delta\sqrt{k}/2)$. With two equally likely hypotheses the best rule chooses the one with the greater likelihood; since the two normals have the same variance, the likelihood ratio decreases with the mean, and the choice reduces to comparing the mean with the point where the two densities meet, that is $\delta/2$. With the divided cache, the resources loaded by the target site are kept under the key of that site, and the hostile page never finds them: the times it measures have the same distribution in both cases, they are independent of the visit, and any rule guesses with probability one half.

∎

```esperimento nome=storia
The frequency with which the page guesses whether the site was visited, as the resources it measures grow. With the cache divided by site the curve stays at one half.
```

The defence is the **division of the cache**: every resource is kept under a key that includes, besides its address, the site of the page that loaded it. Safari adopted it in 2013, Chrome with version 86, released on 6 October 2020, with a key formed by the top-level site and that of the frame, and Firefox has extended it to many other parts of the network state, from connections to DNS. The price is efficiency: a common library downloaded for one site must be downloaded again for another. It is Lampson’s channel in the browser, and it is closed in the same way, by removing the shared resource.

## Question: Two ports {#porte}

A university hosts on `https://uni.example` its mail service and, on port 8080 of the same host, a personal page written by a student. Let the reader explain whether the same-origin policy protects the mail from the code of the personal page, and what happens to the mail’s cookies.

```risposta
**The origin.** The two resources have the same scheme and the same host but different ports, 443 and 8080: by RFC 6454 they are different origins, and the code of the personal page cannot read the documents or the answers of the mail service.

**Cookies.** Cookies do not isolate by port: RFC 6265 declares it expressly. A session cookie set by the mail for `uni.example` is also sent with requests directed to port 8080, and the program answering on that port receives it and can use it to enter the mail in the user’s name.

**What to do.** Services of different trust must be put on different hosts, and session cookies must be marked secure and limited to the host that set them; the same-origin policy alone is not enough, because cookies follow a wider boundary.
```

## Problem: The number of resources {#risorse}

A resource in the cache is faster on average by half a standard deviation. Let the reader compute with Proposition 1 the probability that the page guesses the visit by measuring one resource, four and sixteen, and how many resources are needed to guess with probability $0.99$. What changes with the divided cache?

```svolgimento
**One, four, sixteen resources.** With $\delta = 0.5$ the probability is $\Phi(0.25\sqrt{k})$: $\Phi(0.25) \approx 0.599$ with one resource, $\Phi(0.5) \approx 0.691$ with four, $\Phi(1) \approx 0.841$ with sixteen.

**Probability 0.99.** One needs $0.25\sqrt{k} \ge 2.326$, that is $k \ge 86.6$: 87 resources suffice, which a site with many images offers without difficulty.

**With the divided cache.** The probability is one half for any number of resources: measuring more does not help, because the times no longer contain the information.
```
