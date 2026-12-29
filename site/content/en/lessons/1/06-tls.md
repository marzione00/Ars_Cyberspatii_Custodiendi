---
titolo: The TLS 1.3 protocol
obiettivo: Recognise in the handshake of TLS 1.3 the elements studied in this module, explain why every direction and every phase has a key of its own, and assess what is lost by sending data before the handshake is complete.
simbolo: scambio
fonti: A. Freier, P. Karlton, P. Kocher, RFC 6101, The Secure Sockets Layer (SSL) Protocol Version 3.0, 2011 | T. Dierks, C. Allen, RFC 2246, The TLS Protocol Version 1.0, 1999 | E. Rescorla, RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3, 2018 | M. Thomson, M. Nottingham, W. Tarreau, RFC 8470, Using Early Data in HTTP, 2018 | C. Cremers, M. Horvat, S. Scott, T. van der Merwe, Automated Analysis and Verification of TLS 1.3: 0-RTT, Resumption and Delayed Authentication, 2016 | K. Bhargavan, B. Blanchet, N. Kobeissi, Verified Models and Reference Implementations for the TLS 1.3 Standard Candidate, 2017 | N. Drucker, S. Gueron, Selfie: Reflections on TLS 1.3 with PSK, 2019 | R. Anderson, Security Engineering, 3rd ed., 2020, §5.7.5 | R. Housley, J. Hoyland, M. Sethi, C. A. Wood, RFC 9257, Guidance for External Pre-Shared Key (PSK) Usage in TLS, 2022 | E. Rescorla, RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3, 2026 | B. H. Bloom, Space/Time Trade-offs in Hash Coding with Allowable Errors, 1970
---
In a fugue, towards the end, the subject enters in one voice before the previous voice has finished it, and the entries overlap at shorter and shorter distances: this is the stretto. This lesson is the stretto of the module. The nonces of the second lesson, the trusted server of the third, the labels against the exchange of forms of the fourth, the exchange of Diffie and Hellman of the fifth and the name under the key all come back together, a few lines apart, in the protocol that protects the connections of the web.

The protocol was born at Netscape in 1995 under the name SSL. Its third version, of 1996, bears the signatures of Alan Freier, Phil Karlton and Paul Kocher, and in 1999 the IETF derived TLS 1.0 from it. Anderson counts more than a dozen serious attacks in the following twenty years, each followed by a correction applied with difficulty, because servers and browsers are not updated together. TLS 1.3, published in August 2018 as RFC 8446, was instead designed while several research groups analysed its drafts with automated tools. In July 2026 RFC 9846 replaced it with a minor update, which keeps the version number.

We shall recognize in the handshake of TLS 1.3 the elements met in the module, and examine two of its choices: distinct keys for each direction, and data sent before the handshake is complete.

## The handshake {#stretta}

In the commonest form the client has no certificate and the server has one:

$$C \to S : N_c, g^x$$

$$S \to C : N_s, g^y, \{S, \{H\}_{sk(S)}, F_S\}_{k_S}$$

$$C \to S : \{F_C, M\}_{k_C}$$

$H$ stands for the whole conversation up to that point: the server signs it in the CertificateVerify message, and $F_S$, the Finished message, authenticates it with a key derived from the common secret. The keys $k_S$ and $k_C$ derive from $g^{xy}$ and from the two random numbers. RFC 8446 refers to SIGMA for the design and analysis of this kind of exchange, and the reader of the previous lesson will recognize the structure of its second exercise: the signature covers the group elements, and authentication with the common key binds the name of the server to the key.

```esempio vista=beliefs
// The handshake of TLS 1.3, reduced to the terms that matter: the server has a certificate, the client has none.

// The client and the server.
agent C, S;
// The server does not know the name of whoever connects.
anonymous C;
// Two fixed labels, which tell apart the keys of the two directions.
label fromC, fromS;
// The random number of the client.
nonce Nc by C;
// The exponent of the client.
nonce x by C;
// The random number of the server.
nonce Ns by S;
// The exponent of the server.
nonce y by S;
// The request of the client, for example a password.
nonce M by C;

// The number and the element of the client, in the clear.
C -> S : Nc, exp(x);
// The number and the element of the server, then, with the key of the server's messages, the name and the signature on all that precedes.
S -> C : Ns, exp(y), {S, {Nc, exp(x), Ns, exp(y)}sk(S)}h(fromS, exp(x, y), Nc, Ns);
// The request, with the key of the client's messages.
C -> S : {M}h(fromC, exp(x, y), Nc, Ns);

// The request remains between the client and the server it has chosen.
secret M between C, S;
// When the client concludes, the server has taken part with the same number.
C authenticates S on Nc;
```
```uscita
secret M between C, S | nessuno
C authenticates S on Nc | nessuno
```

The program omits the two confirmations, which here do not change the outcomes of the search; the first exercise brings them back. The declaration `anonymous C` expresses what the server does not know: anyone can present itself as the client, and a property such as `S authenticates C on M` is rejected. Remove it, and the search finds an attack in three messages in which the adversary presents itself under the name of $C$. The asymmetry is intended: the browser must know it is talking to the bank, and the bank agrees to talk to anyone until it is asked for something personal. When the server must know whom it is talking to, TLS 1.3 provides a certificate for the client too, or else the application asks for a password inside the encrypted channel.

```figura nome=stretta
The three messages of the handshake. In amber what travels in the clear, in ice what is closed with the key of the server’s messages, in teal what is closed with that of the client.
```

## A key for every use {#chiavi}

From the common secret RFC 8446 derives distinct keys with different labels: `c hs traffic` and `s hs traffic` for the handshake, `c ap traffic` and `s ap traffic` for the data, `c e traffic` for the data sent in advance. In the laboratory the instruction `label` declares fixed names, known to all, which perform the same function; the lesson on Woo and Lam showed that a label prevents one message from being taken for another.

Why so much care? Two parts closed with the same key and of the same form are unifiable, and a message of the server sent back to the server may pass for one of the client. The danger is real when authentication rests on a key shared beforehand, called a PSK: in 2019 Nir Drucker and Shay Gueron described the Selfie attack, in which a node that uses the same PSK both as client and as server is induced to talk to itself, believing it is talking to another. The name of the attack is a small lesson in self-reference. The node looks into a mirror and does not recognize itself, like Escher’s two hands drawing each other without knowing that they belong to the same sheet; the reflection of the second lesson returns here, inside the most studied protocol of the network. The earlier analyses had not considered this case. RFC 9257, of 2022, makes the assumption explicit and suggests, among the remedies, comparing the server name requested by the client with one’s own. The first exercise reproduces the mechanism in a single protocol.

## The signature on the whole conversation {#conversazione}

In TLS 1.2 the server’s signature covered the random numbers and the parameters of the exchange, and not the choice of the set of algorithms. The Logjam attack, cited in the previous lesson, made use of this to induce the server to use a group of 512 bits, which the client accepted. In TLS 1.3 the signature covers the whole conversation, choices included. There remains the case in which an adversary persuades the two parties to use TLS 1.2. For this reason a server that negotiates it while knowing TLS 1.3 writes a fixed sequence in the last eight bytes of its random number, which the client checks, and the signature of version 1.2, when the exchange is of Diffie and Hellman, covers that number as well. The reader will appreciate the cunning: a field that for the old version is merely a random number carries, for whoever knows the new version, a message. The same group of bytes has two meanings at two levels, and the message reaches only those who know that there is a message to look for.

## Data in advance {#anticipo}

Whoever connects again to a server can reuse a PSK received in the previous connection, and send data already in the first message, without waiting for an answer: this is the mode called 0-RTT. According to RFC 8446 these data do not enjoy forward secrecy, because they are encrypted with keys derived from the PSK alone, and there is no guarantee that they will not be replayed in another connection. The reader will recognize the fixed-code remote of the second lesson: whoever speaks first without hearing a challenge cannot prove that its words are fresh.

```esempio vista=deduction
// The resumption of a connection, with a request sent together with the first message.

// The client and the server, which share a PSK from a previous connection.
agent C, S;
// The labels of the data in advance and of the server's messages.
label early, fromS;
// The random number of the client.
nonce Nc by C;
// The random number of the server.
nonce Ns by S;
// The request, for example a payment order.
nonce M by C;

// The name by which the client indicates the PSK, the number and the request, closed with a key derived from the PSK.
C -> S : C, Nc, {M}h(early, shared(C, S), Nc);
// The server answers and confirms the key.
S -> C : Ns, h(fromS, shared(C, S), Nc, Ns);

// To every request accepted by the server corresponds a distinct sending by the client.
S authenticates C on M once;
// Each party can run the protocol twice.
sessions 2;
```
```uscita
S authenticates C on M once | attacco 4
```

The adversary delivers the same first message twice, and the server, which contributed nothing fresh, accepts it twice. Section 8 of RFC 8446 proposes three defences: tickets usable only once, the recording of the first messages received within a time window, and the comparison of the declared age of the ticket with the server’s clock. The last two, together, are enough.

**Proposition.** Let the server remember the first messages accepted in the last $w$ seconds of its own clock, and accept the early data of a message only if it does not remember it and if the instant at which the ticket was issued, increased by the declared age, is at most $w/2$ away from the instant of arrival. Then every first message is accepted at most once.

*Proof.* The declared age is in the first message, which RFC 8446 has authenticated by a code computed with a key derived from the PSK, the binder: a copy therefore carries the same age $a$ as the original. Let $T$ be the instant of issue and $t_1 < t_2$ the instants at which two copies would be accepted. Both satisfy $|t_i - T - a| \le w/2$, hence $t_2 - t_1 \le w$, and at the instant $t_2$ the copy accepted at $t_1$ is still remembered: the second is rejected.
∎

The proof does not require synchronized clocks: a wrong client clock causes legitimate data to be rejected, and does not cause replays to be accepted. The error always falls on the side of prudence. The problem at the bottom of the page computes the cost of the defences.

## Meaning and limits of the result {#limiti}

Cas Cremers and his colleagues analysed draft number 10 with Tamarin for an unbounded number of sessions, and in October 2015 reported to the working group that, by allowing the client to authenticate after a resumption with a PSK, an adversary could pass for it. Karthikeyan Bhargavan, Bruno Blanchet and Nadim Kobeissi analysed symbolic models of the protocol with ProVerif and proved with CryptoVerif the computational security of draft 18. Selfie shows the limit of these results: a proof holds for the assumptions of the model, and the one about PSKs was not written in the standard. A theorem cannot protect against an assumption that nobody thought of stating.

The laboratory considers one session per participant, and with two the handshake exceeds the number of states it visits. Left out, as in the whole module, are the algorithms, the computing times, the flaws of implementations and the validity of certificates, which will be treated in later modules: so many levels below that of messages, out of which the next adversary may step.

## Question: What can be sent in advance {#idempotenza}

A site accepts requests in the early data. Which requests can be repeated without harm, which cannot, and what can the server do for those that cannot?

```risposta
A request can be repeated without harm when it is **idempotent**, that is, when its effect does not change if it is executed several times, such as reading a public page. A payment, an order, a vote or the deletion of a piece of data are not: RFC 8446 lists among the harms duplicated effects, such as purchases or transfers of money, and the reordering of requests, for example a deletion moved after a creation. Even a reading can reveal something if the adversary measures its times, because the repetition fills the intermediate memories of the server.

RFC 8446 forbids the use of data sent in advance without a profile of the application that says which messages are safe. For the web RFC 8470 allows the server to defer processing to the end of the handshake, or to answer with the code 425 (Too Early), which asks the client to repeat the request after the conclusion; an intermediary that forwards data sent in advance signals it to the server with the header `Early-Data`.
```

## Problem: Memory against repetitions {#memoria}

A server accepts a thousand connections a second with early data, and every ticket or message is remembered by a hash of 32 bytes. Let the reader compute the memory needed for tickets usable only once, if each stays valid for the maximum of seven days allowed by RFC 8446, and for recording the first messages in a window of ten seconds.

In place of the list of hashes use a Bloom filter: $m$ bits, initially zero, and $k$ functions that associate $k$ positions with every message, which are set to 1. A message is considered already seen if its $k$ positions are all 1. Show that a repeated message is always recognized, estimate the probability that a new one is taken for a repetition, and compute it for $m = 2^{17}$, that is 16 KiB, and $k = 9$. Why does RFC 8446 allow the error?

```svolgimento
A ticket must be remembered as long as it is valid, that is for $604800$ seconds. Up to $1000 \cdot 604800 \approx 6.05 \cdot 10^8$ are in circulation, which take $6.05 \cdot 10^8 \cdot 32 \approx 1.94 \cdot 10^{10}$ bytes, about 19 GB. With a window of ten seconds $n = 10^4$ hashes are enough, that is $3.2 \cdot 10^5$ bytes.

A bit set to 1 never goes back to 0 within the window: the $k$ positions of a message already recorded are therefore 1, and the repetition is always recognized. The filter is a memory with a curious and harmless defect: it may remember what it has never seen, and it never forgets what it has seen.

Suppose the positions independent and uniform. After $n$ messages a bit is zero with probability

$$\left(1 - \frac{1}{m}\right)^{kn} \approx e^{-kn/m}$$

and a new message is taken for a repetition when its $k$ positions are all 1, with probability

$$p \approx \left(1 - e^{-kn/m}\right)^k$$

Independence is an approximation, acceptable when $m$ is large. With $n = 10^4$, $m = 131072$ and $k = 9$ one has $kn/m \approx 0.687$, $1 - e^{-0.687} \approx 0.497$, and $p \approx 0.497^9 \approx 0.0018$. The value of $k$ that minimizes the probability is $(m/n) \ln 2 \approx 9.1$.

An error of this kind lets no repetition through: the server rejects the data in advance and completes the normal handshake, and the client sends them again after one more round trip. RFC 8446 prescribes this for memories with false positives: reject the data in advance without interrupting the connection. It therefore costs about two connections in a thousand, against a memory twenty times smaller than the list of hashes.
```

## Exercise: A key for each direction {#versi}

The client and the server share a PSK and confirm the key with a hash that contains the PSK, the common element and the two random numbers. The search finds an attack in three messages in which the client takes no part. Let the reader change the protocol, without adding messages, so that the two properties hold.

```inizio
// Two identical confirmations of the key, one for each direction.

// The client and the server, which share a PSK.
agent C, S;
// The random number of the client.
nonce Nc by C;
// The exponent of the client.
nonce x by C;
// The random number of the server.
nonce Ns by S;
// The exponent of the server.
nonce y by S;

// The name by which the client indicates the PSK, the number and the element.
C -> S : C, Nc, exp(x);
// The server answers and confirms the key.
S -> C : Ns, exp(y), h(shared(C, S), exp(x, y), Nc, Ns);
// The client confirms the key in the same way.
C -> S : h(shared(C, S), exp(x, y), Nc, Ns);

// When the server concludes, the client has taken part with the same number.
S authenticates C on Nc;
// When the client concludes, the server has taken part with the same number.
C authenticates S on Ns;
```
```soluzione
// Two distinct confirmations, each with the label of its own direction.

// The client and the server, which share a PSK.
agent C, S;
// The labels that tell apart the two directions.
label fromC, fromS;
// The random number of the client.
nonce Nc by C;
// The exponent of the client.
nonce x by C;
// The random number of the server.
nonce Ns by S;
// The exponent of the server.
nonce y by S;

// The name by which the client indicates the PSK, the number and the element.
C -> S : C, Nc, exp(x);
// The confirmation of the server carries the label of the server's messages.
S -> C : Ns, exp(y), h(fromS, shared(C, S), exp(x, y), Nc, Ns);
// That of the client carries the label of the client's messages.
C -> S : h(fromC, shared(C, S), exp(x, y), Nc, Ns);

// When the server concludes, the client has taken part with the same number.
S authenticates C on Nc;
// When the client concludes, the server has taken part with the same number.
C authenticates S on Ns;
```
```sbagliata
agent C, S;
nonce Nc by C;
nonce x by C;
nonce Ns by S;
nonce y by S;
C -> S : C, Nc, exp(x);
S -> C : Ns, exp(y), h(C, shared(C, S), exp(x, y), Nc, Ns);
C -> S : h(C, shared(C, S), exp(x, y), Nc, Ns);
S authenticates C on Nc;
C authenticates S on Ns;
```
```sbagliata
agent C, S;
label fromS;
nonce Nc by C;
nonce x by C;
nonce Ns by S;
nonce y by S;
C -> S : C, Nc, exp(x);
S -> C : Ns, exp(y), h(fromS, shared(C, S), exp(x, y), Nc, Ns);
C -> S : h(fromS, shared(C, S), exp(x, y), Nc, Ns);
S authenticates C on Nc;
C authenticates S on Ns;
```
```suggerimento
It pays to follow the attack: the last message the server receives is one that the server itself composed.
```
```suggerimento
The table in the lesson on Woo and Lam says when two parts can be exchanged. It is enough that the two confirmations are not unifiable.
```
```regola messaggi=3
The protocol must keep three messages.
```

## Exercise: A recorded request {#ripetizione}

The adversary has recorded an earlier connection in which the client sent a request in the early data, and delivers it again to the server. Let the reader change the protocol so that the server does not accept a request already sent, without changing the properties.

```inizio
// A request sent in the data in advance, and an adversary that has recorded a past connection.

// The client and the server, which share a PSK.
agent C, S;
// The labels of the data in advance and of the messages of the two directions.
label early, fromC, fromS;
// The random number of the client.
nonce Nc by C;
// The random number of the server.
nonce Ns by S;
// The request of the client.
nonce M by C;

// The name of the PSK, the number and the request, closed with a key derived from the PSK.
C -> S : C, Nc, {M}h(early, shared(C, S), Nc);
// The server answers and confirms the key.
S -> C : Ns, h(fromS, shared(C, S), Nc, Ns);

// The adversary has recorded a past connection, in which the number of the client travelled in the clear.
leaked Nc;
// The request remains between the two.
secret M between C, S;
// When the server concludes, the client has sent the same request in this connection.
S authenticates C on M;
```
```soluzione
// The request leaves after the answer of the server, closed with a key that also depends on its number.

// The client and the server, which share a PSK.
agent C, S;
// The labels of the messages of the two directions.
label fromC, fromS;
// The random number of the client.
nonce Nc by C;
// The random number of the server.
nonce Ns by S;
// The request of the client.
nonce M by C;

// The name of the PSK and the number.
C -> S : C, Nc;
// The server answers with its own number and confirms the key.
S -> C : Ns, h(fromS, shared(C, S), Nc, Ns);
// The request, with a key that no past recording contains.
C -> S : {M}h(fromC, shared(C, S), Nc, Ns);

// The adversary has recorded a past connection, in which the number of the client travelled in the clear.
leaked Nc;
// The request remains between the two.
secret M between C, S;
// When the server concludes, the client has sent the same request in this connection.
S authenticates C on M;
```
```sbagliata
agent C, S;
label early, fromS;
nonce Nc by C;
nonce Ns by S;
nonce M by C;
C -> S : C, Nc;
S -> C : Ns;
C -> S : Ns, {M}h(early, shared(C, S), Nc);
leaked Nc;
secret M between C, S;
S authenticates C on M;
```
```suggerimento
The lesson on challenge and response helps here: a request is recent only if it contains something the server has just chosen.
```
```suggerimento
There are two solutions. The request can leave after the server’s answer, or the server can wait for a confirmation from the client before acting, as RFC 8470 allows.
```
