---
titolo: Sessions and forged requests
obiettivo: Describe the session as a bearer token and the protections of the cookie that carries it, build the forged request and its defences, prove how much the length of a compressed response reveals of the token that should protect it, and why random padding slows the attack while the masked secret closes it.
simbolo: varco
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §6.2.10.2 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., Table 11.1 | OWASP, Session Management Cheat Sheet | Chromium, SameSite Updates, 2020 | J. Kelsey, Compression and Information Leakage of Plaintext, FSE, 2002 | Y. Gluck, N. Harris, A. Prado, BREACH: Reviving the CRIME Attack, Black Hat USA, 2013 | CERT/CC, Vulnerability Note VU#987798, BREACH, 2013
---
The HTTP protocol remembers nothing from one request to the next. So that a user who has authenticated stays so in the following requests, the server hands over a **session** identifier, which the browser keeps in a cookie and returns with every request to that site. Whoever presents the identifier is, for the server, the user: the session is a bearer token, and its security lies entirely in the conditions in which the token is born, travels and dies.

## The session {#sessione}

The token must above all be unpredictable. The OWASP guide on session management asks for at least 64 bits of entropy and gives the measure of it: with ten thousand attempts per second and one hundred thousand valid sessions at the same moment, an attacker would take on average about 585 years to find one. It must travel only under TLS, and the Secure attribute of the cookie orders the browser to do so; it must not be readable by the scripts of the page, and the HttpOnly attribute withdraws it from `document.cookie`, so that a program injected into the page cannot copy it. Finally it must change when the privileges change, and first of all at login. Otherwise **session fixation** becomes possible: the attacker obtains an identifier from the server, makes the victim’s browser adopt it, waits for the victim to authenticate and finds himself in an authenticated session, because the server has kept the token he knew. Regenerating the identifier at login, destroying the old one, closes this way.

## The forged request {#falsificata}

The browser adds the cookies of a site to every request directed to that site, whatever page caused it. Anderson gives the essential example: a hostile page contains a link, or a form, towards the address with which the bank executes transfers, with the amount and the beneficiary already written; if the user activates it while having a session open with the bank, the request leaves with the valid cookie and the server has no way to distinguish it from a wanted one. This is the **cross-site request forgery**, and the same-origin policy does not prevent it, because it forbids reading the answers and leaves the sending of requests free. In the 2022 list of the twenty-five most dangerous software errors, reported by Stallings and Brown, it holds the ninth place.

There are three defences. The first is a **secret token** in the forms, bound to the session: Anderson describes it as an invisible authentication code computed on the session cookie, and the server refuses every request that does not carry it. The hostile page cannot know it, and here the two boundaries of the previous lesson work together: the cookie, which follows the wide boundary, travels by itself, while the token, written in the document, is guarded by the narrow boundary of the origin. The second is the check of the Origin and Referer headers, which say from which page the request comes. The third is the **SameSite** attribute of the cookie: with the value Strict the browser does not send it with requests caused by other sites, with Lax it sends it only in top-level navigations with safe methods, such as following a link. Chrome began to treat cookies without the attribute as Lax with version 80, in February 2020; it suspended the rollout in April, during the pandemic, and resumed it in July with version 84. OWASP considers the attribute a defence in depth, which the token is still needed to complete.

## The length of the responses {#lunghezza}

The token against forged requests is a secret that the server repeats in every page, and in 2013 it became a target in its turn. Compression reduces a response by replacing repetitions with references to what has already appeared; the encryption of TLS hides the content of the compressed response and lets its length be seen. John Kelsey had described in general in 2002 how the length of a compressed text reveals the text; Thai Duong and Juliano Rizzo drew from it a concrete attack, CRIME, presented at ekoparty in 2012 against the compression of TLS, which was disabled. In August 2013, at the Black Hat conference, Yoel Gluck, Neal Harris and Angelo Prado presented **BREACH**, which strikes the compression of HTTP responses, still in use. The ingredients are three: compression at the HTTP level, a response that reflects a datum chosen by the user, a secret in the same response. The attacker needs to see the victim’s encrypted traffic and to induce the victim’s browser to send requests, for example with an invisible frame in a page he controls: it is the same capacity as the forged request. If the response reflects `canary=` followed by a character chosen by the attacker, and the secret begins with that character, the repetition grows longer and the compressed response shorter. Against Outlook Web Access the authors recovered the whole token in about 95% of the attempts, often in less than thirty seconds.

The mechanism can be reduced to a model. The next character of the secret is one of $m = 16$ hexadecimal characters; the response that reflects the right character is one byte shorter than those that reflect a wrong character; the server adds to every response a uniform padding from $0$ to $r$ bytes, drawn each time. The attacker sends $n$ requests for each character and chooses the one with the minimum total length, drawing lots among ties. Let $D_n$ be the distribution of the sum of $n$ paddings and, for every value $t$, let $a_t = D_n(t - n)$ and $b_t = \Pr(S > t - n)$, with $S$ distributed as $D_n$.

**Proposition 1.** The attacker chooses the right character with probability
$$P = \sum_t D_n(t) \sum_{k=0}^{m-1} \mathrm{C}(m-1, k)\, \frac{a_t^k\, b_t^{m-1-k}}{k+1},$$
which equals $1$ without padding and tends to $1$ as $n$ grows, for every $r$. If the server masks the secret with a new random block at every response, the probability is $1/m$ for every $n$.

*Proof.* The total of the right character is the sum $S_0$ of its paddings; that of every wrong character is $n + S_i$, with the $S_i$ independent and distributed as $S_0$. Given $S_0 = t$, each of the $m - 1$ wrong totals equals $t$ with probability $a_t$ and exceeds $t$ with probability $b_t$. If $k$ of them equal $t$ and the others exceed it, the right character is among the $k + 1$ minima and is chosen with probability $1/(k+1)$; if even one is smaller, it is lost. Summing over $k$ with the binomial coefficients, and then over the values $t$, gives $P$. Without padding $S_0 = 0$ and every wrong total equals $n$, so $P = 1$. As $n$ grows, by the law of large numbers, the mean of the paddings of every character approaches $r/2$, and the right character, shorter on average by one byte, ends up below all the others with probability tending to $1$. With the masked secret, the part of the response with which the reflected character can coincide is random and new at every response, and coincides with each character with the same probability $1/m$, whatever the secret: the $m$ totals have the same distribution and do not depend on the secret, and by symmetry the chosen character is the right one with probability $1/m$.

∎

```esperimento nome=compressione
The frequency with which the attacker guesses a character of the secret, as the requests for each possible character grow. With the masked secret the curve stays at one sixteenth.
```

## The padding and the mask {#difese}

Random padding is the first defence that the authors propose, and they also indicate its limit: the attacker repeats the requests and averages the lengths, and the standard error decreases as the inverse of the square root of the number of requests, so that the attack slows down without becoming impossible. Proposition 1 gives its price. A padding from $0$ to $r$ bytes has variance $((r+1)^2 - 1)/12$, and the number of requests needed for a given accuracy grows, to a good approximation, in proportion to this variance: doubling the padding multiplies the cost of the attack by four and leaves it possible. The defence that closes the channel is the **mask**, which the authors attribute to Tom Berson: at every response the server generates a random block $P$ and writes, in place of the secret $S$, the concatenation of $P$ and of $P \oplus S$, from which it recovers $S$ when it receives it back. The secret doubles in length and becomes incompressible, and the character reflected by the attacker no longer finds anything stable to coincide with. The other defences indicated are separating the secrets from the user’s data, disabling compression, limiting and monitoring the frequency of requests. It is Lampson’s channel again: padding adds noise and is paid for with a slowdown, the mask removes the dependence on the secret and closes it.

## Question: Two attributes {#attributi}

An application marks its session cookie with the Secure and HttpOnly attributes and concludes that it is protected from forged requests. Explain what each attribute protects and whether the conclusion is right.

```risposta
**Secure.** The browser sends the cookie only over encrypted connections: the identifier does not pass in clear, and whoever observes the network cannot copy it.

**HttpOnly.** The scripts of the page cannot read the cookie: a program injected into the page cannot copy it and send it elsewhere.

**The conclusion.** It is wrong. Both attributes protect the cookie from reading, and the forged request has no need to read it: the browser adds it by itself to the request that the hostile page causes. A token bound to the session in the forms, the check of the Origin header or the SameSite attribute are needed, and the OWASP guide recommends not relying on SameSite alone.
```

## Problem: The price of padding {#prezzo}

The secret is 32 hexadecimal characters long and the server adds to every response a padding from 0 to 7 bytes. With Proposition 1, compute the probability of guessing a character with one request for each possible character and with twenty; the minimum number of requests per possible character that gives at least $0.99$, the total number of requests for the whole secret and the probability of recovering all of it. Compare with a server without padding and with one that goes up to 15 bytes.

```svolgimento
**One and twenty requests.** With one request the probability is about $0.188$, just below $3/16$; with twenty it is about $0.579$.

**At least 0.99.** The probability exceeds $0.99$ for the first time with $104$ requests per possible character, where it is about $0.9904$. For the whole secret $32 \cdot 16 \cdot 104 = 53248$ requests are needed, and the probability of guessing all the characters is about $0.9904^{32} \approx 0.73$.

**The comparisons.** Without padding one request per possible character suffices, $32 \cdot 16 = 512$ in all, of the same order as the roughly one thousand that the CERT note estimates for a token of 32 hexadecimal characters. With a padding up to 15 bytes $419$ requests per possible character are needed, about four times more, as the ratio of the variances $255/63 \approx 4.05$ predicts: padding multiplies the cost, and the attack remains possible.
```
