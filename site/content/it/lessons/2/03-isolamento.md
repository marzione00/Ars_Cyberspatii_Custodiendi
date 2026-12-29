---
titolo: Processi, contenitori e macchine virtuali
obiettivo: Seguire i confini dell’isolamento dal processore al nucleo, dimostrare la condizione di Popek e Goldberg per costruire una macchina virtuale, capire perché l’x86 non la rispettava, e distinguere ciò che separa un contenitore da ciò che separa una macchina virtuale.
simbolo: livelli
fonti: G. J. Popek, R. P. Goldberg, Formal Requirements for Virtualizable Third Generation Architectures, Communications of the ACM 17 (7), 1974 | J. S. Robin, C. E. Irvine, Analysis of the Intel Pentium’s Ability to Support a Secure Virtual Machine Monitor, USENIX Security Symposium, 2000 | Docker, Docker Engine security | R. Anderson, Security Engineering, 3rd ed., 2020, §§6.2.11, 6.2.12, 6.3, 6.3.1 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §12.8
---
Nel Dialogo sopra i due massimi sistemi Galileo invita il lettore a chiudersi con qualche amico nella stanza sotto coperta di una grande nave, con mosche e farfalle, un vaso d’acqua con dei pesciolini e un secchiello che gocciola in un vaso posto più in basso. Finché la nave procede di moto uniforme, nessuna di queste osservazioni rivela se essa navighi o stia ferma. Il passo descrive con esattezza la proprietà che chiederemo a una macchina virtuale: un programma che vi gira non deve poter distinguere, con le proprie istruzioni, la cabina dalla terraferma. Galileo trovò la sua proprietà nelle leggi del moto; quella della macchina virtuale dipende dall’insieme delle istruzioni del processore, e vedremo che un solo esperimento rivelatore basta a romperla.

Il monitor di riferimento delle lezioni precedenti presuppone che un programma non possa scavalcarlo. A garantirlo è il processore. Anderson ricorda che i primi grandi calcolatori IBM avevano due stati, autorizzato e non autorizzato, e che soltanto il primo poteva cambiare i registri che delimitano la memoria di un programma. Multics introdusse gli anelli di protezione, livelli di privilegio annidati; l’Intel 80286 li portò nei personal computer, con le porte che permettono di passare in modo controllato a un livello più privilegiato. Un processo, nel senso dei sistemi operativi, è un programma chiuso nella propria memoria dal processore, che chiede tutto il resto al nucleo.

## La macchina virtuale {#virtuale}

L’IBM partizionava già negli anni Sessanta un solo calcolatore in più macchine virtuali, ciascuna con il proprio sistema operativo. Gerald Popek e Robert Goldberg diedero nel 1974 la forma rigorosa del problema. Un **monitor di macchine virtuali** deve garantire tre proprietà: l’*equivalenza*, perché un programma si comporti come sulla macchina vera; il *controllo delle risorse*, perché l’ospite non possa usare ciò che il monitor non gli ha assegnato; l’*efficienza*, perché la quasi totalità delle istruzioni giri direttamente sul processore. Un’istruzione è **privilegiata** se nel modo utente provoca una trappola, cioè passa il controllo al livello più privilegiato; è **sensibile** se cambia il modo o le risorse assegnate, oppure se il suo effetto dipende da essi.

**Proposizione (Popek e Goldberg).** In una macchina con un modo utente e un modo supervisore, se ogni istruzione sensibile è privilegiata si può costruire un monitor con le tre proprietà.

*Dimostrazione.* Il monitor tiene per l’ospite uno stato virtuale, cioè il modo che l’ospite crede di avere e la zona di memoria che crede di aver delimitato, e lo fa girare nel modo utente, dentro una zona reale ottenuta componendo quella dell’ospite con la propria. Ragioniamo per induzione sulle istruzioni eseguite, con l’invariante: la memoria dell’ospite contiene ciò che conterrebbe sulla macchina vera, partita dallo stesso stato e arrivata allo stato virtuale. Un’istruzione che non è sensibile non legge né cambia il modo e la zona, e i suoi indirizzi passano per la composizione: eseguita direttamente, ha lo stesso effetto. Un’istruzione sensibile è privilegiata, e nel modo utente provoca una trappola: il monitor ne calcola l’effetto sullo stato virtuale e riprende l’ospite. In entrambi i casi l’invariante si conserva, e questa è l’equivalenza. L’ospite non gira mai nel modo supervisore, sicché le risorse restano sotto il controllo del monitor. Le istruzioni che non sono sensibili, la quasi totalità, girano sul processore: è l’efficienza.

∎

La condizione è sufficiente, e l’x86 mostra che cosa accade quando manca. John Robin e Cynthia Irvine contarono nel 2000 diciassette istruzioni del Pentium sensibili e non privilegiate. Una è `POPF`, che ripristina i bit di stato del processore: eseguita nel modo utente, lascia invariato senza alcuna trappola il bit che abilita le interruzioni. Un sistema ospite che la usa per sospendere le interruzioni crede di averlo fatto, e il monitor non lo sa. Altre istruzioni dell’elenco, come `SIDT`, consegnano nel modo utente il contenuto di un registro che il processore possiede in una sola copia, e l’ospite vi legge il valore che appartiene al monitor. È l’esperimento che Galileo dichiarava impossibile nella sua cabina: dall’interno, il passeggero scopre che la nave si muove. VMware aggirò il problema riscrivendo al volo le istruzioni dell’ospite, Xen nel 2003 modificando i sistemi ospiti; dal 2006 i processori Intel hanno un modo apposito per il monitor, sotto il livello del nucleo, e un sistema operativo può girare senza modifiche nel livello per il quale è stato scritto.

Stallings e Brown distinguono il monitor che gira direttamente sull’hardware da quello che gira come programma dentro un sistema operativo: il primo aggiunge meno strati fra l’ospite e la macchina. Anderson aggiunge che l’argomento a favore dei monitor, un codice più piccolo di un sistema operativo e più facile da esaminare, va verificato sui fatti.

## Il contenitore {#contenitore}

Anderson definisce il **contenitore** come un processo ospite isolato che condivide il nucleo con altri contenitori: il nucleo dà a ogni gruppo di processi la propria vista dei numeri di processo, delle comunicazioni e dei file, e filtra le chiamate di sistema. La documentazione di Docker aggiunge che i gruppi di controllo limitano il consumo di processore, memoria e disco, e non impediscono a un contenitore di raggiungere i dati di un altro. Fra due contenitori c’è dunque un solo nucleo, mentre fra due macchine virtuali c’è il monitor e ciascuna ha il proprio.

Anche il programma che avvia i contenitori va guardato come un vice. Il demone di Docker gira come amministratore, a meno di sceglierne il modo senza privilegi, e la documentazione avverte che soltanto persone fidate devono poterlo comandare, perché può montare in un contenitore qualsiasi cartella dell’ospite, compresa la radice.

```esempio
// Alice fa parte del gruppo docker e chiede al demone, che gira come amministratore, di montare una cartella dell’ospite in un contenitore.

// Alice, e il demone che avvia i contenitori.
subject alice, dockerd;
// Il file delle password cifrate dell’ospite, la cartella di Alice e il canale per parlare al demone.
object shadow, home, sock;
// Leggere, poter parlare al demone attraverso il canale, avere un file montato nel proprio contenitore.
right reads, talks, mounted;

// Alice legge la propria cartella.
alice reads home;
// Il demone, come amministratore, legge le password cifrate.
dockerd reads shadow;
// Legge anche la cartella di Alice.
dockerd reads home;
// Chi fa parte del gruppo docker può parlare al demone.
alice talks sock;

// Il demone monta nel contenitore ogni percorso dell’ospite che lui stesso può leggere.
command start(u, f)
  if u talks sock and dockerd reads f
  then u mounted f;
// Nel contenitore la persona è amministratore, e legge ciò che vi è montato.
command look(u, f)
  if u mounted f
  then u reads f;

// Alice non deve leggere le password cifrate.
never alice reads shadow;
// Deve poter lavorare nel contenitore sulla propria cartella.
possible alice mounted home;
```
```uscita
never alice reads shadow | violazione 2
possible alice mounted home | possibile 1
```

L’esercizio chiede di correggere il demone senza togliergli i diritti di amministratore. Docker offre anche gli spazi dei nomi degli utenti, che fanno corrispondere l’amministratore del contenitore a un utente comune dell’ospite; l’esercizio accetta anche questa soluzione. Il confine fra macchine virtuali, infine, non ferma tutto: gli attacchi all’esecuzione speculativa leggono la memoria attraverso la cache condivisa, e sono il tema del modulo sui canali laterali.

## Esercizio: Un demone meno potente {#demone}

Il lettore modifichi il programma perché Alice possa lavorare nel contenitore sulla propria cartella senza poter leggere le password cifrate. Il demone resta amministratore.

```inizio
// Il demone, amministratore, monta per chi fa parte del gruppo ogni percorso che lui stesso può leggere.
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;

alice reads home;
dockerd reads shadow;
dockerd reads home;
alice talks sock;

command start(u, f)
  if u talks sock and dockerd reads f
  then u mounted f;
command look(u, f)
  if u mounted f
  then u reads f;

never alice reads shadow;
possible alice mounted home;
```
```soluzione
// Il demone monta soltanto ciò che chi lo chiede potrebbe leggere da sé.

// Alice, e il demone che avvia i contenitori.
subject alice, dockerd;
// Il file delle password cifrate dell’ospite, la cartella di Alice e il canale per parlare al demone.
object shadow, home, sock;
// Leggere, poter parlare al demone attraverso il canale, avere un file montato nel proprio contenitore.
right reads, talks, mounted;

// Alice legge la propria cartella.
alice reads home;
// Il demone, come amministratore, legge le password cifrate.
dockerd reads shadow;
// Legge anche la cartella di Alice.
dockerd reads home;
// Chi fa parte del gruppo docker può parlare al demone.
alice talks sock;

// Il demone monta un percorso soltanto se chi lo chiede può leggerlo.
command start(u, f)
  if u talks sock and u reads f
  then u mounted f;
// Nel contenitore la persona è amministratore, e legge ciò che vi è montato.
command look(u, f)
  if u mounted f
  then u reads f;

// Alice non deve leggere le password cifrate.
never alice reads shadow;
// Deve poter lavorare nel contenitore sulla propria cartella.
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads shadow;
dockerd reads home;
alice talks sock;
command start(u, f) if u talks sock and dockerd reads f and f is not shadow then u mounted f;
command look(u, f) if u mounted f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads shadow;
dockerd reads home;
command start(u, f) if u talks sock and dockerd reads f then u mounted f;
command look(u, f) if u mounted f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads home;
alice talks sock;
command start(u, f) if u talks sock and dockerd reads f then u mounted f;
command look(u, f) if u mounted f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```sbagliata
subject alice, dockerd;
object shadow, home, sock;
right reads, talks, mounted;
alice reads home;
dockerd reads shadow;
dockerd reads home;
alice talks sock;
command start(u, f) if u talks sock and dockerd reads f then u mounted f;
command look(u, f) if u mounted f and dockerd reads f then u reads f;
never alice reads shadow;
possible alice mounted home;
```
```suggerimento
Il comando `start` usa i diritti del demone per decidere che cosa montare. Di chi dovrebbero essere i diritti che contano?
```
```suggerimento
Basta che `start` richieda `u reads f` al posto di `dockerd reads f`: è la soluzione della lezione precedente. In alternativa, `look` può lasciar leggere soltanto ciò che la persona legge già sull’ospite.
```
```regola vieta="\bis\b"
La soluzione non deve confrontare i nomi dei file.
```

## Domanda: Un errore nel nucleo {#nucleo}

Un servizio può far girare i programmi dei clienti in contenitori oppure in macchine virtuali. Si scopre un errore nel nucleo di Linux che permette a un processo di diventare amministratore. Il lettore dica che cosa ottiene chi lo sfrutta nei due casi, e perché la risposta non dipende dalla configurazione dei contenitori.

```risposta
**Nei contenitori.** Tutti i contenitori della macchina condividono il nucleo dell’ospite. Chi sfrutta l’errore diventa amministratore di quel nucleo, e quindi dell’ospite e di tutti gli altri contenitori: gli spazi dei nomi e i filtri sono strutture del nucleo stesso, e cadono con lui.

**Nelle macchine virtuali.** Ogni ospite ha il proprio nucleo. Chi sfrutta l’errore diventa amministratore della propria macchina virtuale, cioè di ciò che già controllava come cliente. Per uscirne serve un secondo errore, nel monitor, che ha un codice più piccolo e un’interfaccia più stretta.

**Perché la configurazione non basta.** La configurazione dei contenitori riduce le chiamate di sistema disponibili e quindi le occasioni di raggiungere l’errore, e può renderlo irraggiungibile se cade in una chiamata filtrata. Non cambia il fatto che il confine è il nucleo: se l’errore è raggiungibile, il confine è attraversato. Per questo molti servizi fanno girare i contenitori di clienti diversi in macchine virtuali diverse.
```

## Problema: Il prezzo delle trappole {#trappole}

Un ospite esegue istruzioni che costano in media un ciclo; una frazione $p$ di esse provoca una trappola che il monitor risolve in $c$ cicli. Il lettore calcoli il rallentamento per $p = 10^{-4}$ e per $p = 10^{-3}$, con $c = 2000$, e dica poi quanto deve costare al più una trappola perché, con $p = 10^{-4}$, il rallentamento non superi il 5%.

```svolgimento
**Il costo medio.** Un’istruzione costa in media $(1 - p) + p\,c = 1 + p\,(c - 1)$ cicli, contro uno sulla macchina vera.

**I due casi.** Con $p = 10^{-4}$ si ha $1 + 10^{-4} \cdot 1999 \approx 1{,}20$: l’ospite è più lento del 20% circa. Con $p = 10^{-3}$ si ha $1 + 1{,}999 \approx 3{,}0$: tre volte più lento. È la ragione della proprietà di efficienza: le istruzioni che passano per il monitor devono essere rare.

**Il limite.** Si richiede $p\,(c - 1) \le 0{,}05$, cioè $c \le 1 + 0{,}05 / 10^{-4} = 501$ cicli. Le estensioni dei processori servono anche a questo: rendono più rare le trappole, perché il sistema ospite gira nel proprio livello e le chiamate di sistema non passano per il monitor.
```
