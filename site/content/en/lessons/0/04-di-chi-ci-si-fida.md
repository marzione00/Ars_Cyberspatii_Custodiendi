---
titolo: Whom one trusts
obiettivo: Recognise the components that are trusted without being checkable, in the compiler and in the certification authorities, and three ways of reducing this trust: checking it by another route, restricting it, making it visible.
simbolo: catena
fonti: K. Thompson, Reflections on Trusting Trust, 1984 | P. A. Karger, R. R. Schell, Multics Security Evaluation: Vulnerability Analysis, 1974 | D. A. Wheeler, Countering Trusting Trust through Diverse Double-Compiling, 2005 | D. A. Wheeler, Fully Countering Trusting Trust through Diverse Double-Compiling, 2009 | A. Freund, backdoor in upstream xz/liblzma leading to ssh server compromise, 2024 | M. Lins, R. Mayrhofer, M. Roland, D. Hofer, M. Schwaighofer, On the Critical Path to Implant Backdoors, arXiv:2404.08987, 2024 | Fox-IT, DigiNotar Certificate Authority breach: Operation Black Tulip, 2011 | P. Hallam-Baker, R. Stradling, RFC 6844, 2013 | B. Laurie, A. Langley, E. Kasper, RFC 6962, 2013 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.7.5, 9.3.4, 21.3.1, 21.6
---
The first lesson called trusted a component whose failure can violate the policy, and observed that reducing the assumptions means reducing the number of such components. Some, however, cannot be removed, because every check uses others: reading a program requires a compiler, recognising a site requires somebody who vouches for its key. The lesson examines two chains of this kind, the one that runs from the source to the program that executes and the one that runs from a name to a public key, and three ways of shortening them: checking by another route, restricting what a trusted party can do, making visible what it has done.

## The compiler {#thompson}

In 1984 Ken Thompson published the lecture with which he had received the Turing award, entitled “Reflections on Trusting Trust”. In it he describes in three stages a program he calls the cutest he ever wrote. The first stage is a program that prints its own source. The second concerns the C compiler, written in C: to teach it a new escape sequence, the one for the vertical tab, one writes its numeric value, 11, once, compiles, and from then on the source can define the sequence by means of itself. The information has passed from the source to the binary, and no longer appears in the source.

The third stage joins the first two. An altered compiler recognises when it is compiling the program `login`, and inserts into it a password that opens every account; it also recognises when it is compiling itself, and inserts both alterations again. Once every sign of the deception has been removed from the source, the installed compiler goes on passing it to every new version of itself. Thompson’s conclusion is that one cannot trust code that one has not wholly created oneself, and Anderson adds that the same holds for the build tools and for the hardware. According to Anderson the idea had already appeared in the evaluation of Multics carried out for the US Air Force by Paul Karger and Roger Schell, in 1974.

## Compiling twice {#ddc}

David Wheeler proposed in 2005 a way of checking a compiler without trusting it, and in 2009 gave a formal proof of it. Let $s$ be the source of a compiler A, and let $c$ be the distributed binary, which is declared to have been obtained by compiling $s$. Write $\varphi_s$ for the function that $s$ describes: given a source, the binary that a compiler faithfully built from $s$ produces. A second compiler T, written by others, is available. One compiles $s$ with T, obtaining a binary $X$, and then compiles $s$ with $X$, obtaining $Y$.

**Proposition.** If T translates $s$ faithfully and $\varphi_s$ is deterministic, then $Y = \varphi_s(s)$; hence, if $Y$ coincides with $c$ bit for bit, $c$ is exactly the binary that $s$ prescribes for itself.

*Proof.* Since T translates $s$ faithfully, the binary $X$ computes $\varphi_s$, even though its bits may differ from those of $c$. Then $Y = X(s) = \varphi_s(s)$. If $Y = c$, then also $c = \varphi_s(s)$. ∎

A Thompson deception present in $c$ and absent from $s$ makes $c$ different from $\varphi_s(s)$, and the comparison reveals it. To escape, T would have to produce an $X$ that behaves like $\varphi_s$ everywhere except on $s$, where it reproduces the deception of A: it would have to have been altered in coordination with A. Trust in the compiler does not disappear; it moves to the assumption that two compilers of different origin have not been altered in the same way, which is weaker than the assumption that both are honest. The method requires compilation to be deterministic, so that dates, paths and the order of files do not enter the result. The proposition, moreover, says only that $c$ corresponds to $s$: if the deception is in the source, the comparison confirms it.

## The source and the package {#xz}

On 29 March 2024 Andres Freund announced that he had found a backdoor in versions 5.6.0 and 5.6.1 of the compression library xz. He had noticed it from slight symptoms on the unstable version of Debian: logins with ssh used too much processor time, and a command that used to take about a hundredth of a second took half a second. OpenSSH does not use that library, but several distributions modify it to communicate with systemd, which does, and so bring it inside the ssh server.

The hostile code lay partly in the public repository, hidden in two compressed test files that no test used, and partly only in the archives distributed as official releases: a line added to a file of the build system, absent from the repository, started the extraction during compilation. Whoever read the repository did not see the deception, and whoever compiled the archive executed it. It is Thompson’s situation with one step fewer: the source that was read and the source that was compiled were already different before reaching the compiler. According to a reconstruction published two weeks later, the author of the changes, who signed as Jia Tan, had been contributing to the project since 2021; in April 2022 another user had pressed the maintainer, Lasse Collin, to release more often, and by the end of that year Jia Tan was merging his own changes alone. The deception exploited the trust earned through two years of useful work.

## Certification authorities {#autorita}

A browser that connects to a site receives a public key and a certificate, that is, the signature of an authority binding that key to that name. Anderson recalls that browsers contain hundreds of root authority keys, and each of them can sign a certificate for any name. Trust in the correspondence between name and key is therefore the union of the trusts in all the authorities, and a user is exposed to the weakest. If there were 150 authorities and each, independently, had in a year a probability of $0.005$ of issuing a false certificate, the probability that at least one does so would be

$$1 - (1 - 0.005)^{150} \approx 0.53$$

In the summer of 2011 somebody broke into the systems of the Dutch authority DigiNotar. According to the interim report of the firm Fox-IT, of 5 September, the first false certificate for `*.google.com` was issued on 10 July; on 19 July DigiNotar found 128 certificates issued without its knowledge and revoked them, without noticing the one for Google, which was revoked only on 29 August, the day the attack became public. About 300 000 distinct addresses had connected to Google receiving that certificate, and more than 99 per cent of them were in Iran. Anderson reports that Mozilla and Google removed DigiNotar’s keys from their browsers, followed by Microsoft and Apple; the company failed, and the online services of the Dutch administration, which used its certificates, were unavailable for many days.

## Restricting trust {#restringere}

The previous calculation suggests reducing, for each name, the set of admitted authorities. On 29 August 2011 Google stated that Chrome users had been protected, because the browser had recognised the false certificate: for Google’s sites Chrome accepted only a small set of authorities, and DigiNotar was not among them. Fixing in the program the authorities or keys admitted for a name works for whoever writes the program, and is costly for everybody else, because an unforeseen change of key makes the site unreachable.

The CAA record of the DNS, described in RFC 6844 of 2013, allows the owner of a domain to state which authorities may issue certificates for it, and since 8 September 2017 the CA/Browser Forum has required every authority to check it before issuing a certificate. It is least privilege applied to the authorities: for that name the union of trusts shrinks to those listed. The record, however, protects only against an authority that follows the rules, and a compromised authority, like DigiNotar, does not consult it.

## Making visible what is signed {#trasparenza}

After the attacks on Comodo and DigiNotar, Ben Laurie, Adam Langley and Emilia Kasper described in 2013, in RFC 6962, **certificate transparency**. Every certificate issued is added to public logs, to which one can only append, and the owner of a name can check whether somebody has obtained a certificate for it. Each log is a Merkle tree: the leaves contain the certificates, every node the hash of its two children, and the root summarises the whole log. To prove that a certificate is in it, it suffices to provide the hashes of the sibling nodes along the path to the root, which are few even for huge logs, as the problem at the bottom of the page shows.

Anderson relates that Google launched the first log in 2013, that it found certificates issued by Symantec for domains whose owners knew nothing of them, some of Google’s among them, and that since 2018 Chrome has required logging from every authority. The mechanism does not prevent a false certificate: it makes it visible, and it is the compromise recording that Saltzer and Schroeder placed beside their eight principles.

## Meaning and limits {#limiti}

None of the three remedies eliminates trust. Double compiling requires a second independent compiler and honest hardware. Restricting the authorities admitted for a name leaves the trust in those listed. Transparency requires somebody to read the logs, and the logs to show the same root to everybody. Multiplying the trusted parties helps only when more than one of them is needed to act, as in separation of privilege; when one suffices, as with root authorities, every party added is one more risk. In each case trust moves towards parties that are more numerous, more independent or more observed, and the question of the first lesson, which assumptions are being made, remains the one to ask.

## Question: A national certificate {#nazionale}

In 2019 Kazakhstan asked its citizens to install in their browsers a root certificate of the police. Anderson reports that the browser makers reacted quickly, blocking that certificate even for those who had installed it by hand. Say what changed for a citizen who installed it, which principle of Saltzer and Schroeder the structure of root authorities neglects, and who decides, in practice, which authorities a user trusts.

```risposta
Installing the key added to the union of trusts a party able to sign certificates for any name. Whoever controlled the network could then present the citizen with a false certificate for any site, and read or alter the communications without the browser signalling anything: it is the DigiNotar attack, carried out with a declared authority instead of a compromised one.

The structure neglects least privilege. A national authority would need at most to sign the names of its own country, and certificates provide a constraint on names that would allow this; a root without constraints can instead sign everything.

The decision, finally, lies with the browser makers and their programmes for admitting authorities: they add the roots, they can remove them, and in this case they rejected even the one that the user had installed. The block protected the citizens from interception, and showed that a few firms decide on behalf of everybody which keys to trust. Anderson observes that this raises questions of sovereignty.
```

## Problem: The proofs of a log {#registro}

In RFC 6962 the hash of a leaf is $H(\mathrm{0x00} \,\Vert\, d)$, where $d$ is the certificate, and the hash of a node is $H(\mathrm{0x01} \,\Vert\, a \,\Vert\, b)$, where $a$ and $b$ are those of the children; a log of $n > 1$ entries is split into a first block of $k$ entries, with $k$ the largest power of 2 smaller than $n$, and the block of the remaining ones. Prove that the tree has depth $\lceil \log_2 n \rceil$, and hence that the proof that a certificate belongs to the log contains at most $\lceil \log_2 n \rceil$ hashes. Compute the size of the proof for a log of $10^{10}$ certificates, with 32-byte hashes. Prove finally that a log able to present a valid proof for a certificate it does not contain has found a collision of $H$.

```svolgimento
**The depth.** By induction on $n$. For $n = 1$ the tree is a leaf, of depth $0 = \lceil \log_2 1 \rceil$. Let $2^{m-1} < n \le 2^m$, with $m \ge 1$. The largest power of 2 smaller than $n$ is $k = 2^{m-1}$, and the two blocks have $2^{m-1}$ and $n - 2^{m-1} \le 2^{m-1}$ entries. By the inductive hypothesis each has depth at most $m - 1$, and the first exactly $m - 1$; the tree therefore has depth $m = \lceil \log_2 n \rceil$. The proof contains one hash for every level crossed, and hence at most $m$ hashes.

**The size.** One has $2^{33} \approx 8.6 \cdot 10^9 < 10^{10} \le 2^{34} \approx 1.7 \cdot 10^{10}$, so the proof contains at most 34 hashes, that is $34 \cdot 32 = 1088$ bytes. Downloading the whole log, with certificates of about a kilobyte, would require some ten terabytes.

**The collision.** The path from the leaf to the root depends only on the position of the certificate and on $n$. Let $\ell \le m$ be its length, let $h_0, h_1, \dots, h_\ell$ be the hashes that the verifier computes from the false certificate $d$ and the hashes provided, and $t_0, t_1, \dots, t_\ell$ those of the corresponding nodes of the true tree, in whose position there is a certificate $d' \ne d$. The proof is accepted if $h_\ell = t_\ell$, the published root. Let $j$ be the first index with $h_j = t_j$. If $j = 0$, one has $H(\mathrm{0x00} \,\Vert\, d) = H(\mathrm{0x00} \,\Vert\, d')$ with $d \ne d'$, a collision. If $j > 0$, then $h_{j-1} \ne t_{j-1}$, and $h_j$ and $t_j$ are hashes of two nodes whose inputs contain, in the same position, $h_{j-1}$ and $t_{j-1}$: the inputs differ and the hashes are equal, again a collision. The prefixes $\mathrm{0x00}$ and $\mathrm{0x01}$ prevent an internal node from passing for a leaf, that is, presenting as a certificate the concatenation of two hashes.
```
