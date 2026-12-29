---
titolo: Identity and authentication of people
obiettivo: Tell identification apart from authentication, measure how well a password resists someone guessing it, and see why only a credential bound to the site's name resists someone who deceives the person.
simbolo: confronto
fonti: J. Bonneau, The Science of Guessing: Analyzing an Anonymized Corpus of 70 Million Passwords, IEEE Symposium on Security and Privacy, 2012 | NIST SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management, 2025 | W3C, Web Authentication: An API for Accessing Public Key Credentials, Level 1, 2019 | R. Anderson, Security Engineering, 3rd ed., 2020, §§3.4.4.6, 3.4.9 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§3.1, 3.2, 3.4
---
In the tale of Ali Baba the robbers' cave opens to whoever says “Open Sesame”. Ali Baba learns the formula while hiding in a tree, and from that moment the door treats him as one of the robbers: it recognises a word, and the word does not carry the name of whoever speaks it. His brother Cassim enters with the right formula, forgets it once inside and remains a prisoner. The tale stages the problem of this lesson. A proof made of symbols can be repeated by anyone who has heard it, and the system that checks it sees the symbols, never the person.

A system that controls access has to know who is asking it for something. The question has two parts. **Identification** is the claim of a name; **authentication** is the proof that the name belongs to whoever claims it. The proof rests on something the person knows, such as a password; on something they possess, such as a key or a phone; on something they are, such as a fingerprint. Stallings and Brown add something the person does, such as the rhythm with which they type.

In the language of the first lesson, authentication is secure against an adversary if the adversary cannot produce the proof. The lesson examines two adversaries: one who guesses and one who deceives.

## The adversary who guesses {#indovinare}

Passwords chosen by people are not equally likely. Let us order the possible passwords by decreasing probability, $p_1 \ge p_2 \ge \dots$, and suppose the adversary may make $k$ attempts on an account.

**Proposition.** The highest probability of success with $k$ attempts is $\lambda_k = p_1 + p_2 + \dots + p_k$, and it is achieved by trying the $k$ most likely passwords.

*Proof.* With $k$ distinct attempts the adversary succeeds with the sum of the probabilities of the passwords tried. If a set of $k$ passwords does not contain all of the $k$ most likely ones, it contains a password $j > k$ and leaves out some $i \le k$; replacing $j$ with $i$ does not decrease the sum, because $p_i \ge p_j$. Repeating the replacement leads to the first $k$.

∎

With a single attempt the probability is $p_1$, and $-\log_2 p_1$, called **min-entropy**, measures in bits the security against someone who tries only once. Joseph Bonneau computed these quantities on almost seventy million passwords of Yahoo! users, collected in 2011 in anonymised form: ten attempts guess about one account in a hundred, and the effective security is below 10 bits against someone making a few attempts online and close to 20 bits against someone guessing on their own computer.

Two defences follow. Against online guessing, the service limits attempts: the NIST guidelines, in the revision published in July 2025, require limiting failed attempts and set the cap at one hundred consecutive ones; they require at least 15 characters for a password used alone, 8 when it accompanies a second factor, and every new password is compared against a list of those already stolen or too common. Against someone who has stolen the password file and guesses on their own computer, the file must hold hashes that are slow to compute and different for every user, as the lessons “Secure code” of Ars Programmandi show. The problem compares the two situations.

Physical characteristics raise a different problem. Two readings of the same fingerprint never coincide, and the system accepts when the similarity exceeds a threshold. The task resembles that of someone who recognises a tune whistled by a person who cannot sing: no performance coincides with another, and the identity lies in a form that has to be extracted from the variations. Raising the threshold lowers the fraction of strangers accepted and increases the fraction of legitimate people rejected; Stallings and Brown call them the false match rate and the false nonmatch rate, and the choice of threshold is a trade-off between security and convenience. A fingerprint, moreover, cannot be changed once it has been copied: this is why it serves mainly to unlock a key kept on the device, rather than to travel over the network.

## The adversary who deceives {#ingannare}

A second factor makes a guessed or stolen password useless on its own. It does not withstand, however, a counterfeit site that presents itself as the bank, collects the password and the one-time code and forwards them at once to the real bank: the person hands the secrets to whoever they believe legitimate, and the code, which can be copied, is valid anywhere. The example describes the situation in the permissions language.

```esempio
// A person logs in to the bank with a password and a one-time code; a counterfeit site gets them handed over.

// The person, the bank and the counterfeit site.
subject user, bank, fake;
// The password, the code, the security key and the banking session.
object pw, code, key, session;
// Knowing a secret, trusting a site, holding a key, having signed for a site, opening the session.
right knows, trusts, holds, asserted, opens;

// The person knows the password.
user knows pw;
// They receive the one-time code.
user knows code;
// They hold a security key.
user holds key;
// They trust the bank.
user trusts bank;

// The counterfeit site manages to pass itself off as the bank.
command lure(u)
  then u trusts fake;
// The person types the password into the site they trust.
command typepw(u, s)
  if u knows pw and u trusts s
  then s knows pw;
// They do the same with the code.
command typecode(u, s)
  if u knows code and u trusts s
  then s knows code;
// The key signs for the site the person is visiting, and the signature carries that site's name.
command sign(u, s)
  if u holds key and u trusts s
  then u asserted s;
// The signature is delivered to the site it was made for.
command send(u, s)
  if u asserted s and u trusts s
  then s asserted s;
// The bank opens the session for whoever presents the password and the code.
command login(p)
  if p knows pw and p knows code
  then p opens session;

// The counterfeit site must not open the session.
never fake opens session;
// The person must be able to open it.
possible user opens session;
// The person can be deceived into typing the password into the counterfeit site.
possible fake knows pw;
```
```uscita
never fake opens session | violazione 4
possible user opens session | possibile 1
possible fake knows pw | possibile 2
```

The search finds the violation in four commands: the site passes itself off as the bank, the person types the password and the code into it, the site opens the session. The defence that works changes the nature of the proof. With the credentials defined by the W3C in 2019, **Web Authentication**, a key kept by the person's device signs a challenge from the bank together with the name of the site the person is visiting, and the browser inserts that name by itself. The bank's key cannot be used for another site, and even if a counterfeit site forwarded the challenge, the signature would carry its own name and the bank would reject it. The person can still be deceived, yet what they hand to the wrong site is of no use elsewhere. Before Ali Baba's cave a formula of this kind would change at every opening, since it signs an ever new challenge, and it would contain the name of the door. Whoever overheard it could not repeat it, and whoever obtained it to present it at another door would hold a statement that speaks of the wrong door.

Anderson goes over the advice banks gave their customers for recognising a counterfeit site: check the language of the message, look for the padlock, see where a link leads. The deceivers got around every rule shortly after it had been taught, and the rules, ever more complicated, confused the very people they were meant to protect. His conclusion is that the system must be designed so that the secure use is also the natural one. A signature bound to the site's name meets this requirement, because it asks the person to recognise nothing.

## Exercise: A signature that carries the name {#firma}

Let the reader modify the program so that the counterfeit site cannot open the session, the person can open it, and it remains possible to deceive the person into typing the password. The bank does not know who is presenting the credentials to it.

```inizio
// The bank asks for the password and a one-time code, and the counterfeit site obtains both.
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;

user knows pw;
user knows code;
user holds key;
user trusts bank;

command lure(u)
  then u trusts fake;
command typepw(u, s)
  if u knows pw and u trusts s
  then s knows pw;
command typecode(u, s)
  if u knows code and u trusts s
  then s knows code;
command sign(u, s)
  if u holds key and u trusts s
  then u asserted s;
command send(u, s)
  if u asserted s and u trusts s
  then s asserted s;
command login(p)
  if p knows pw and p knows code
  then p opens session;

never fake opens session;
possible user opens session;
possible fake knows pw;
```
```soluzione
// Besides the password, the bank asks for a signature made for its own name.

// The person, the bank and the counterfeit site.
subject user, bank, fake;
// The password, the code, the security key and the banking session.
object pw, code, key, session;
// Knowing a secret, trusting a site, holding a key, having signed for a site, opening the session.
right knows, trusts, holds, asserted, opens;

// The person knows the password.
user knows pw;
// They receive the one-time code.
user knows code;
// They hold a security key.
user holds key;
// They trust the bank.
user trusts bank;

// The counterfeit site manages to pass itself off as the bank.
command lure(u)
  then u trusts fake;
// The person types the password into the site they trust.
command typepw(u, s)
  if u knows pw and u trusts s
  then s knows pw;
// They do the same with the code.
command typecode(u, s)
  if u knows code and u trusts s
  then s knows code;
// The key signs for the site the person is visiting, and the signature carries that site's name.
command sign(u, s)
  if u holds key and u trusts s
  then u asserted s;
// The signature is delivered to the site it was made for.
command send(u, s)
  if u asserted s and u trusts s
  then s asserted s;
// The bank opens the session for whoever presents the password and a signature made for the bank.
command login(p)
  if p knows pw and p asserted bank
  then p opens session;

// The counterfeit site must not open the session.
never fake opens session;
// The person must be able to open it.
possible user opens session;
// The person can be deceived into typing the password into the counterfeit site.
possible fake knows pw;
```
```sbagliata
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;
user knows pw;
user knows code;
user holds key;
user trusts bank;
command lure(u) then u trusts fake;
command typepw(u, s) if u knows pw and u trusts s then s knows pw;
command typecode(u, s) if u knows code and u trusts s then s knows code;
command sign(u, s) if u holds key and u trusts s then u asserted s;
command send(u, s) if u asserted s and u trusts s then s asserted s;
command login(p) if p knows pw and p asserted p then p opens session;
never fake opens session;
possible user opens session;
possible fake knows pw;
```
```sbagliata
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;
user knows pw;
user knows code;
user holds key;
user trusts bank;
command lure(u) then u trusts fake;
command typepw(u, s) if u knows pw and u trusts s then s knows pw;
command typecode(u, s) if u knows code and u trusts s then s knows code;
command sign(u, s) if u holds key and u trusts s then u asserted s;
command send(u, s) if u asserted s and u trusts s then s asserted s;
command login(p) if p knows pw and p knows code and p asserted fake then p opens session;
never fake opens session;
possible user opens session;
possible fake knows pw;
```
```sbagliata
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;
user knows pw;
user knows code;
user holds key;
user trusts bank;
command lure(u) if u holds key then u holds key;
command typepw(u, s) if u knows pw and u trusts s then s knows pw;
command typecode(u, s) if u knows code and u trusts s then s knows code;
command sign(u, s) if u holds key and u trusts s then u asserted s;
command send(u, s) if u asserted s and u trusts s then s asserted s;
command login(p) if p knows pw and p knows code then p opens session;
never fake opens session;
possible user opens session;
possible fake knows pw;
```
```suggerimento
The one-time code is a secret the person can type into any site. Let the reader look, among the declared rights, for a proof that cannot be copied.
```
```suggerimento
The signature of `sign` carries the name of the site it was made for, and `send` delivers it only to that site. It is enough for the bank to ask for it in the `login` command.
```
```regola vieta="\bis\b"
The bank does not know who is presenting the credentials to it.
```

## Question: Changing the password every ninety days {#scadenza}

For years many organisations required passwords to be changed at regular intervals. The 2025 NIST guidelines ask for a change only when there is reason to believe the password has been stolen. Let the reader explain the choice with the proposition and with the way people behave, and say which defence remains necessary.

```risposta
**What expiry does.** A periodic expiry protects only against someone who already has the password and uses it after a delay: after the change, the old one no longer works. Against someone who guesses it does nothing, because the probability of guessing the new password depends on its distribution, not on its age.

**How people behave.** Forced to change often, people choose the new password by transforming the old one in predictable ways, such as adding a digit or changing the last character. The distribution then concentrates on the most common variants, and by the proposition the highest probabilities $p_i$, and with them $\lambda_k$, increase. Someone who knows an old password guesses the new one in a few attempts.

**What remains necessary.** One needs to know when a password has been stolen: comparison with lists of stolen passwords, monitoring of anomalous logins, and immediate replacement after a theft. With a second factor bound to the site, as in the exercise, stealing the password alone is not enough, and its age matters even less.
```

## Problem: Online and on one's own computer {#rete}

A service has $10^6$ accounts. Suppose, as in Bonneau's data, that ten attempts guess one account in a hundred. Let the reader compute how many accounts are compromised by someone who tries ten passwords on each account, and then compare a password of 15 random lowercase letters with one of 8: what is $\lambda_{100}$ for each, and how long does it take to exhaust them on one's own computer at $10^{10}$ guesses per second, with a fast hash, and at $10^4$, with a slow one?

```svolgimento
**Online.** With $\lambda_{10} = 0.01$ the expected number of compromised accounts is $10^6 \cdot 0.01 = 10\,000$, without exceeding the limit of one hundred attempts on any account: the limit protects the single account, not the population.

**Random passwords.** There are $26^{15} \approx 1.68 \cdot 10^{21}$ passwords of 15 letters and $26^8 \approx 2.09 \cdot 10^{11}$ of 8. With one hundred attempts $\lambda_{100}$ is about $6 \cdot 10^{-20}$ and $4.8 \cdot 10^{-10}$: online, both hold.

**On one's own computer.** At $10^{10}$ guesses per second, the 8-letter passwords are exhausted in about 21 seconds, the 15-letter ones in about $1.7 \cdot 10^{11}$ seconds, more than five thousand years. At $10^4$ guesses per second the former take about 240 days. Against someone holding the file, length and a slow hash matter; against online guessing the limit on attempts is enough, provided the password is not among the most common.
```
