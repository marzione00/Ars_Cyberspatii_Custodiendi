---
titolo: Le catene di fornitura
obiettivo: Riconoscere nella catena di fornitura del software il luogo in cui la fiducia si estende a componenti che nessuno controlla per intero, ripercorrere tre casi che ne mostrano tre punti deboli, la compilazione, il manutentore e la dipendenza, dimostrare come cresce il rischio con il numero dei componenti, e valutare le difese proposte.
simbolo: catena
fonti: SolarWinds Corporation, Form 8-K, 14 and 17 December 2020 and 11 January 2021 | FireEye, Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims With SUNBURST Backdoor, 2020 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., §8.1 | A. Freund, backdoor in upstream xz/liblzma leading to ssh server compromise, oss-security, 29 March 2024 | L. Collin, xz-utils backdoor, oss-security, 30 March 2024 | Apache Software Foundation, CVE-2021-44228, 2021 | Executive Order 14028, Improving the Nation’s Cybersecurity, 2021
---
Nel 1958 Leonard Read scrisse un breve saggio in cui una matita racconta la propria genealogia: il cedro del fusto, la grafite della mina, la gomma, la vernice, il metallo della ghiera, e nessuna persona al mondo capace di fabbricarla da sola. Read ne traeva una lode della cooperazione spontanea. Chi si occupa di sicurezza può leggere la stessa genealogia in un altro modo: se nessuno conosce tutte le parti, nessuno può garantire che nessuna sia stata manomessa. Un programma moderno è una matita di questo genere, con migliaia di fornitori.

La lezione su Thompson aveva mostrato che chi esegue un programma si fida anche di chi ha scritto il compilatore. Il software di oggi estende quella fiducia a migliaia di componenti: librerie scritte da altri, strumenti che le compilano, servizi che distribuiscono gli aggiornamenti, persone che li firmano. Nessuno conosce tutte le parti di un sistema così costruito, ed è il fondamento di quest’ultimo modulo: la sicurezza diventa un rapporto fra organizzazioni, e talvolta fra Stati, che dipendono l’una dall’altra senza potersi ispezionare. Stallings e Brown definiscono l’**attacco alla catena di fornitura** come quello che colpisce prima un’organizzazione che fornisce software o servizi a molte altre, e poi raggiunge queste attraverso ciò che hanno ricevuto. Tre casi recenti ne mostrano tre punti deboli.

## La compilazione {#compilazione}

Il 12 dicembre 2020 un dirigente di FireEye avvertì l’amministratore delegato di SolarWinds che il suo prodotto Orion, usato per sorvegliare le reti, era stato manomesso. Secondo la comunicazione che SolarWinds depositò due giorni dopo presso la Securities and Exchange Commission, il codice ostile era presente negli aggiornamenti distribuiti fra marzo e giugno 2020, era stato introdotto compromettendo il sistema di compilazione e non compariva nell’archivio dei sorgenti. Un mese dopo l’azienda descrisse lo strumento che, dal 20 febbraio 2020, inseriva il codice, chiamato SUNBURST, nelle versioni compilate senza destare il sospetto degli sviluppatori. FireEye osservò che gli aggiornamenti contaminati erano firmati digitalmente da SolarWinds. Fino a 18 000 clienti scaricarono le versioni colpite; SolarWinds stimò in seguito che quelli effettivamente violati fossero meno di cento, scelti fra i molti che il canale avrebbe permesso di raggiungere. Stallings e Brown riferiscono l’attribuzione al gruppo detto Cozy Bear, ritenuto legato al governo russo, che la nega.

## Il manutentore {#manutentore}

Il 29 marzo 2024 Andres Freund, uno sviluppatore che usava installazioni della versione instabile di Debian, scrisse alla lista oss-security che gli accessi con ssh erano diventati lenti e consumavano troppo calcolo, e che la causa era una porta nascosta nella libreria di compressione liblzma, parte di xz. Il codice ostile stava negli archivi delle versioni 5.6.0 e 5.6.1, preparati e firmati da un collaboratore che si presentava come Jia Tan, e non nell’archivio dei sorgenti; le due versioni non erano ancora entrate nelle distribuzioni stabili. Il manutentore storico del progetto, Lasse Collin, precisò il giorno seguente che quegli archivi erano stati creati e firmati da Jia Tan. Il collaboratore aveva lavorato al progetto per circa due anni, guadagnando prima il diritto di scrivervi e poi quello di pubblicarne le versioni: la fiducia era stata costruita con pazienza, e poi spesa in una volta.

## La dipendenza {#dipendenza}

Il 24 novembre 2021 Chen Zhaojun, del gruppo di sicurezza di Alibaba Cloud, segnalò alla fondazione Apache un difetto di Log4j, una libreria per i registri dei programmi Java: un testo scritto nel registro poteva far caricare ed eseguire codice da un server remoto. Il difetto esisteva dal 2013, riguardava le versioni da 2.0-beta9 a 2.14.1, e quando fu reso pubblico, il 9 dicembre, ricevette il punteggio massimo di gravità, 10. La prima difficoltà dei difensori fu sapere dove si trovasse: Log4j era incorporata, spesso indirettamente, in programmi i cui gestori non sapevano di usarla. L’ordine esecutivo 14028, firmato nel maggio di quell’anno, prevedeva già che le regole per i fornitori dell’amministrazione statunitense comprendessero una **distinta dei componenti** di ogni prodotto, l’elenco di ciò che contiene.

## Il numero dei componenti {#numero}

Un sistema che dipende da $n$ componenti, ciascuno dei quali è compromesso in un anno con probabilità $p$, indipendentemente dagli altri, è compromesso attraverso almeno uno di essi con probabilità $P = 1 - (1 - p)^n$.

**Proposizione 1.** Vale $1 - e^{-np} \le P \le np$: finché $np$ è piccolo il rischio cresce in proporzione al numero dei componenti, e quando $np$ supera l’unità la compromissione diventa probabile.

*Dimostrazione.* Per ogni $x$ vale $1 - x \le e^{-x}$, dunque $(1 - p)^n \le e^{-np}$ e $P \ge 1 - e^{-np}$. La disuguaglianza di Bernoulli dà $(1 - p)^n \ge 1 - np$, dunque $P \le np$: è la probabilità che almeno uno degli eventi accada, limitata dalla somma delle loro probabilità.

∎

Le difese rispondono ai tre punti deboli. Le **compilazioni riproducibili**, in cui sorgenti uguali producono file identici bit per bit, permettono a chiunque di ricompilare e confrontare, e avrebbero potuto mostrare la differenza fra i sorgenti di Orion e ciò che veniva distribuito. La firma garantisce chi ha prodotto un file, non che cosa contiene: nel caso di SolarWinds e in quello di xz i file ostili erano firmati da chi aveva il diritto di firmarli. La distinta dei componenti risponde alla domanda di Log4j. Nessuna difesa elimina la dipendenza dalle persone, e il caso di xz ricorda che anche un componente diffusissimo può dipendere dalla fiducia accordata a una sola persona.

## Domanda: La firma del fornitore {#firma}

I clienti di SolarWinds verificavano la firma digitale di ogni aggiornamento prima di installarlo. Il lettore spieghi da che cosa li proteggeva la verifica, perché non li protesse da SUNBURST, e quale controllo avrebbe potuto farlo.

```risposta
**Che cosa protegge la firma.** La verifica garantisce che il file viene da chi possiede la chiave di firma e che non è stato alterato dopo la firma: protegge dalla manomissione lungo il percorso, per esempio su un server di distribuzione o in rete.

**Perché non bastò.** SUNBURST fu inserito durante la compilazione, prima della firma, nel sistema stesso di SolarWinds: il file ostile era firmato legittimamente, e la firma attestava fedelmente un’origine che era già compromessa.

**Il controllo mancante.** Serviva confrontare ciò che veniva distribuito con i sorgenti, per esempio con una compilazione riproducibile eseguita da un terzo indipendente: poiché SUNBURST non compariva nei sorgenti, i due file compilati sarebbero risultati diversi.
```

## Problema: Mille dipendenze {#dipendenze}

Un’applicazione dipende, direttamente o indirettamente, da $1000$ componenti, ciascuno dei quali è compromesso in un anno con probabilità $10^{-4}$, indipendentemente dagli altri. Il lettore calcoli la probabilità che l’applicazione sia compromessa attraverso almeno un componente e la confronti con i limiti della Proposizione 1. Che cosa accade con $10\,000$ componenti?

```svolgimento
**Mille componenti.** $P = 1 - (1 - 10^{-4})^{1000} \approx 0{,}0952$; i limiti danno $1 - e^{-0{,}1} \approx 0{,}0952$ e $np = 0{,}1$: quasi uno su dieci, e i due limiti quasi coincidono.

**Diecimila componenti.** $P = 1 - (1 - 10^{-4})^{10\,000} \approx 0{,}632$, molto vicino a $1 - e^{-1}$; il limite superiore $np = 1$ non dice più nulla. Moltiplicare per dieci i componenti ha moltiplicato il rischio per circa sei e mezzo: la crescita proporzionale vale soltanto finché il rischio è piccolo.
```
