---
titolo: From Wiener to Gibson, the word cyberspace
obiettivo: Follow the word cyberspace from Wiener’s cybernetics to Gibson’s fiction and to the doctrines of states, and prove the theorem by which every universal language contains programs that know and copy their own text.
simbolo: finestre
fonti: N. Wiener, Cybernetics: or Control and Communication in the Animal and the Machine, 1948 | N. Wiener, The Human Use of Human Beings: Cybernetics and Society, 1950 | S. C. Kleene, On Notation for Ordinal Numbers, Journal of Symbolic Logic 3 (4), 1938, pp. 150–155 | F. Cohen, Computer Viruses: Theory and Experiments, Computers & Security 6 (1), 1987, pp. 22–35 | L. M. Adleman, An Abstract Theory of Computer Viruses, CRYPTO 1988, pp. 354–374 | W. Gibson, Burning Chrome, Omni, July 1982 | W. Gibson, Neuromancer, 1984 | J.-Y. Marion, Viruses in Turing’s Garden, ERCIM News 91, 2012 | J. P. Barlow, A Declaration of the Independence of Cyberspace, 1996 | U.S. Deputy Secretary of Defense, The Definition of Cyberspace, memorandum, 12 May 2008 | NATO, Warsaw Summit Communiqué, 2016 | Decreto-legge 14 giugno 2021, n. 82
---
The name of this site contains a Latin word built on a recent one: *cyberspatium*, cyberspace. The word has three moments. In 1948 Norbert Wiener called cybernetics the study of control and communication in animals and machines. In 1982 William Gibson invented cyberspace for a short story. Between 2008 and 2021 some states and a military alliance defined it in official documents. A word born in a short story has ended up in treaties, and along the way it has changed level several times: from the name of a discipline to a literary image, from image to territory, from territory to military domain.

Between the first and the second moment runs another line, that of automata that reproduce themselves, which became programs able to copy themselves. We shall follow the word and prove the theorem that explains why the space it names contains programs of this kind.

## The steersman {#wiener}

Wiener drew the title of his 1948 book, *Cybernetics*, from the Greek *kybernetes*, the steersman, and the chapter “Correcting after the error” of Ars Cybernetica tells how he recognised in it Maxwell’s governor and feedback. The subject was the government of a system by means of the information it receives about itself, in the machine as in the organism. Two years later, in *The Human Use of Human Beings*, Wiener examined its consequences for society, from the automation of work to the control of communications. Since then the prefix *cyber* recalls government by means of information.

In September of the same year, at Pasadena, John von Neumann asked whether a machine could build one equal to itself. His answer, which the chapter “The game of life” of Ars Cybernetica sets out on cellular automata, uses the same description twice: once as instructions to execute, once as text to copy. The theory of computation has a theorem that contains the same idea, and makes it available in every programming language.

## Programs that know their own text {#ricorsione}

Let us write $p(x)$ for the result of the program with text $p$ run on input $x$. We assume only that the language is universal, that is, that a program can run another program whose text it receives, and that a program can write the text of another program.

**Proposition (Kleene, 1938).** For every program $t$ with two inputs there is a program $e$ such that, for every input $x$, $e(x) = t(e, x)$.

*Proof.* For every text $u$ let $D(u)$ be the text of the program that, given $x$, runs $u$ on input $u$, obtains a text $v$ and runs $v$ on input $x$. For every text $p$ let $T(p)$ be the text of the program that, given $x$, runs $t$ on inputs $p$ and $x$. Both are obtained by composing text, and let $g$ be the text of the program that, given $u$, returns $T(D(u))$. Set $e = D(g)$. Run on $x$, the program $e$ runs $g$ on input $g$ and obtains $T(D(g)) = T(e)$; then it runs $T(e)$ on $x$, that is, $t$ on inputs $e$ and $x$.

∎

In the proof the text $g$ is run as a program and at the same time passed as data to itself: it is von Neumann’s tape, read twice. The theorem says that a program can always behave as if it knew its own text, whatever it wants to do with it. The reader of the lesson on trust will recognize in it the sentence that copies itself, and whoever knows logic will recognize the sentence with which Gödel made arithmetic speak about itself: the diagonal lemma and Kleene’s theorem are two forms of the same idea, a description used once as an object and once as the name of the object.

Choices of $t$ give three known cases. With $t(p, x) = p$ one obtains a program that prints itself; in Python one of the best known is the line `s='s=%r;print(s%%s)';print(s%s)`, in which the string `s` serves once as template and once as data: the placeholder `%r` inserts into it the representation of the string itself between quotes, and `%%` becomes a single percent sign, so that printing reproduces the line character by character. With $t(p, x)$ equal to “write $p$ at the end of the program $x$” one obtains a program that copies itself into another, that is, the core of a virus. With a $t$ that queries a detector on the text $p$ and does the opposite of its answer one obtains the program with which Fred Cohen proved, in 1984, that no detector recognises all viruses, as the chapter “Self and nonself” of Ars Cybernetica sets out: the proposition guarantees that that program exists. In 1988 Leonard Adleman, who had suggested the name virus to Cohen, built an abstract definition of viruses on Kleene’s theory. Thompson’s compiler, in the lesson on trust, is a fourth case: it recognises itself and reproduces itself.

The theorem has a corollary that weighs on defence. For every $t$ the programs $e$ with the property of the proposition are infinitely many: it suffices to repeat the construction with variants of $D$ that add instructions without effect to the text, and each produces a different $e$. Jean-Yves Marion has observed that effective constructions of viruses whose descendants are all different follow. A detector that looks for a fixed stretch of text, the signature, therefore chases an endless family of texts with the same behaviour.

It follows that the language cannot prevent reproduction without giving up universality. Cohen drew the conclusion as early as 1984: only a system that limits sharing, the transitivity of information flows or the generality of interpretation can hope to stop a virus. These are the levers of permissions and flows, studied in the Models, and that of trust, studied in the lesson on the Morris worm.

## Gibson’s word {#gibson}

In the story “Burning Chrome”, published in the magazine *Omni* in July 1982, the word appears as the trade name of a terminal, while the network through which the protagonists move is mostly called the matrix. In the novel *Neuromancer*, of 1984, Gibson made it the space in which his characters move through the data of the networks, described as a “consensual hallucination” experienced every day by billions of people. Years later, in the documentary *No Maps for These Territories* of 2000, he said that when he invented it the word had seemed to him merely effective: suggestive, and without a precise meaning even for him.

The word succeeded because it named something that was being born. According to the counts gathered by Mark Lottor, in October 1984 the Internet had 1024 machines, and in October 1988, when the Morris worm crossed it, about 56 000: Gibson’s space had multiplied by more than fifty in four years, and it was already inhabited by programs able to move on their own.

## From fiction to doctrine {#dottrina}

On 8 February 1996, from Davos, John Perry Barlow published online a declaration of the independence of cyberspace, written against the United States telecommunications law signed that day: he told governments that they had no sovereignty in the place where the users of the network gathered.

States gave the opposite answer. On 12 May 2008 a memorandum of the United States Deputy Secretary of Defense Gordon England defined cyberspace as a global domain made of the interdependent network of information technology infrastructures: the Internet, telecommunications networks, computers, the processors embedded in machines. In May 2010 the United States set up a military command for cyberspace, and in October of the same year the Deputy Secretary of Defense William Lynn announced that the Department considered it a domain of warfare like land, sea, air and space; he added that, unlike the others, that domain belongs mostly to private parties, who operate most of the infrastructure. On 8 July 2016, at the Warsaw summit, NATO recognised cyberspace as a domain of operations, alongside air, land and sea. In Italy the decree-law of 14 June 2021, no. 82, established the national cybersecurity agency; the text uses *cybersicurezza*, while other parliamentary documents write *cibersicurezza*, a sign that even the Italian form of the word is still uncertain.

## Meaning and limits {#limiti}

In forty years the word has passed from a suggestive sound to a legal definition, and the definitions have contradicted Barlow: what they name are cables, computers and processors, which have owners and stand in territories subject to laws. Lynn’s observation adds a third actor to the two of the dispute. If the domain belongs mostly to private parties, its defence depends on decisions taken by those who are neither a state nor a single user: the companies that build and operate networks, programs and services. The module on conflict will return to this condition, which has no equivalent in the other military domains. The first lesson of this site asked one to declare a system, an adversary and a property before speaking of security. Cyberspace is none of the three: it is the environment in which they must be declared, and a lesson that said “cyberspace is secure” would say nothing.

The proposition indicates instead a property that every universal environment possesses. Programs that know their own text, and hence those that copy themselves, are a consequence of the generality of computation, and no correction of the language removes them. Defence must act on what a program can reach, that is, on permissions, flows and trust. The module on detection will show with Rice’s theorem that recognising the behaviour of a program from its text is also, in general, impossible.

## Question: A language without viruses {#linguaggio}

Could one design a programming language in which no program can copy itself? Let the reader say which hypotheses of the proposition would have to be removed, what would be lost, and which alternatives Cohen indicated.

```risposta
**The hypotheses.** The proof uses two capabilities: running a program whose text one receives, and writing the text of a program. To prevent the construction one must remove one of the two, or remove the possibility of writing the result in a place from which it will be run.

**What is lost.** Without the first the language is not universal: it cannot contain an interpreter of itself, and many ordinary tasks, from compilers to programs that receive instructions from the network, become impossible. Without the second one cannot write compilers, installers or updates. It is the “generality of interpretation” that Cohen indicated as the third lever, and systems in common use do not give it up.

**The alternatives.** Cohen indicated limiting sharing and the transitivity of flows. A program that copies itself needs to write into another program or to reach another machine: if permissions prevent it, reproduction remains possible in the abstract but has nowhere to happen. The measures of real systems follow this path: memory writable or executable but not both, signed programs, system folders not writable by users, machines that do not trust one another.
```

## Problem: An impossible detector {#rilevatore}

Suppose there exists a program $R$ that always terminates and that, given the text of a program $p$, answers “yes” if $p$, run on an empty input, prints its own text, and “no” otherwise. Let the reader prove, using the proposition, that $R$ cannot exist, and say what the proof has in common with Cohen’s.

```svolgimento
**The construction.** Let $t(p, x)$ be the program that runs $R$ on $p$: if the answer is “yes” it prints the character 0, otherwise it prints $p$. By the proposition there is $e$ with $e(x) = t(e, x)$ for every $x$, in particular for the empty input.

**The contradiction.** If $R(e)$ answers “yes”, then $e$ prints 0, which is not its text, because the text of $e$, built as in the proof, is longer than one character: so $e$ does not print itself, and $R$ was wrong. If $R(e)$ answers “no”, then $e$ prints $e$, that is, its own text, and $R$ was wrong again. In both cases the answer of $R$ on $e$ is false, hence $R$ does not exist.

**The link with Cohen.** The scheme is the same: a program that knows its own text queries the detector about itself and contradicts its answer. Cohen applied it to the property “spreads”, here the property is “prints itself”. Applied to properties that depend only on behaviour, and that some programs have and others do not, the same scheme gives Rice’s theorem, which the module on detection will set out.
```
