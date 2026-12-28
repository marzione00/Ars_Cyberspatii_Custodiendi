---
titolo: Il protocollo di Needham e Schroeder
obiettivo: Stabilire che cosa un protocollo garantisce davanti a un avversario che controlla la rete, e riconoscere un attacco che lascia intatta la crittografia.
simbolo: scambio
fonti: R. M. Needham, M. D. Schroeder, Using Encryption for Authentication in Large Networks of Computers, 1978 | D. Dolev, A. C. Yao, On the Security of Public Key Protocols, 1983 | M. Burrows, M. Abadi, R. Needham, A Logic of Authentication, 1989 | G. Lowe, An Attack on the Needham–Schroeder Public-Key Authentication Protocol, 1995 | G. Lowe, Breaking and Fixing the Needham–Schroeder Public-Key Protocol Using FDR, 1996 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | N. Durgin, P. Lincoln, J. Mitchell, A. Scedrov, Undecidability of Bounded Security Protocols, 1999 | M. Rusinowitch, M. Turuani, Protocol Insecurity with Finite Number of Sessions Is NP-complete, 2001 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §2.5.4
---
Nel dicembre del 1978 Roger Needham e Michael Schroeder posero una questione che l’estensione delle reti rendeva pressante: come due interlocutori lontani, collegati da un mezzo che chiunque può ascoltare e alterare, possano accertare ciascuno l’identità dell’altro. Il loro articolo proponeva due famiglie di protocolli, una fondata sulle chiavi segrete, dalla quale deriva l’impianto di Kerberos, e una sulle chiavi pubbliche, la cui idea era stata pubblicata soltanto due anni prima. Il secondo protocollo fu studiato per diciassette anni, anche con la logica che Burrows, Abadi e lo stesso Needham avevano costruito a questo scopo, prima che Gavin Lowe mostrasse, nel 1995, come un partecipante disonesto possa farsi passare per un altro. L’attacco non viola alcun cifrario, e per questo il caso è diventato il punto di partenza dell’analisi dei protocolli.

## I protocolli e i nonce {#nonce}

Un **protocollo** è una successione di messaggi che ciascun partecipante compone e controlla secondo regole note a tutti. Si scrive $A \to B : m$ per indicare che $A$ invia a $B$ il messaggio $m$, e $\{m\}_{pk(B)}$ per il messaggio cifrato con la chiave pubblica di $B$, che si apre soltanto con la chiave privata corrispondente, $sk(B)$. Un **nonce** è un numero generato per l’occasione, imprevedibile e usato una volta sola: chi lo ritrova in una risposta sa che questa è stata composta dopo la propria domanda, e da qualcuno che ha potuto leggerla.

Trascurando i quattro messaggi con i quali i partecipanti ottengono da un server le chiavi pubbliche, il protocollo ne comprende tre:

$$A \to B : \{N_a, A\}_{pk(B)}$$

$$B \to A : \{N_a, N_b\}_{pk(A)}$$

$$A \to B : \{N_b\}_{pk(B)}$$

La (1) può essere letta soltanto da $B$, e quando $A$ ritrova $N_a$ nella (2) ne conclude che $B$ ha risposto. Per la stessa ragione $B$, ritrovando $N_b$ nella (3), ne conclude che dall’altra parte vi è $A$. Il programma seguente contiene il protocollo e le tre proprietà che questo ragionamento sembra garantire.

```esempio vista=beliefs
// Il protocollo a chiave pubblica di Needham e Schroeder, del 1978, con le proprietà da verificare.

// I due partecipanti onesti, ciascuno con la propria coppia di chiavi.
agent A, B;
// Il numero con cui A mette alla prova B.
nonce Na by A;
// Il numero con cui B mette alla prova A.
nonce Nb by B;

// A invia a B il proprio numero e il proprio nome.
A -> B : {Na, A}pk(B);
// B restituisce il numero di A e aggiunge il suo.
B -> A : {Na, Nb}pk(A);
// A restituisce il numero di B.
A -> B : {Nb}pk(B);

// Il numero di B deve rimanere fra i due partecipanti.
secret Nb between A, B;
// Quando A conclude, B ha partecipato con lo stesso Na.
A authenticates B on Na;
// Quando B conclude, A ha partecipato con lo stesso Nb.
B authenticates A on Nb;
```
```uscita
secret Nb between A, B | attacco 5
A authenticates B on Na | nessuno
B authenticates A on Nb | attacco 6
```

La ricerca trova un attacco contro due delle tre proprietà. Per comprenderne l’origine occorre precisare che cosa si conceda all’avversario.

## L’avversario {#avversario}

Il modello in uso risale a Danny Dolev e Andrew Yao, che lo esposero nel 1983. L’avversario, qui indicato con $E$, coincide con la rete: ascolta ogni messaggio, può trattenerlo, inviarlo a un altro destinatario, comporne di nuovi. È inoltre un utente come gli altri, con un nome e una coppia di chiavi, sicché un partecipante onesto può scegliere di parlare con lui. La crittografia è considerata perfetta, e di un messaggio cifrato l’avversario conosce il contenuto soltanto se possiede la chiave che lo apre.

Sia $T$ l’insieme dei termini che l’avversario conosce, e si scriva $T \vdash m$ quando può ricavarne $m$. Le regole che **compongono** un termine sono

$$\frac{T \vdash m \quad T \vdash n}{T \vdash (m, n)} \qquad \frac{T \vdash m \quad T \vdash k}{T \vdash \{m\}_k}$$

mentre quelle che lo **scompongono** sono

$$\frac{T \vdash (m, n)}{T \vdash m} \qquad \frac{T \vdash (m, n)}{T \vdash n} \qquad \frac{T \vdash \{m\}_k \quad T \vdash k^{-1}}{T \vdash m}$$

dove $k^{-1}$ è la chiave che apre ciò che $k$ ha chiuso. Le regole si possono applicare in infiniti modi, poiché quelle della (4) producono termini sempre più grandi; la domanda se un dato messaggio sia ricavabile ha tuttavia una risposta calcolabile.

**Proposizione.** Sia $T^{\ast}$ l’insieme ottenuto da $T$ applicando le regole (5) finché aggiungono qualcosa, dove la chiave $k^{-1}$ può essere un elemento dell’insieme oppure essere composta con i suoi elementi. Allora $T \vdash m$ se e solo se $m$ si ottiene da $T^{\ast}$ con le sole regole (4).

*Dimostrazione.* L’insieme $T^{\ast}$ è finito, perché ogni elemento aggiunto è una parte di un elemento di $T$. Che la condizione sia sufficiente è evidente. Per la necessità si procede per induzione sul numero delle regole applicate, supponendo che le premesse dell’ultima si ottengano da $T^{\ast}$ per composizione. Se l’ultima regola compone, la conclusione è immediata. Se invece apre $\{m\}_k$ con $k^{-1}$, si danno due casi: o $\{m\}_k$ è stato composto, e allora $m$ era già ottenibile, oppure appartiene a $T^{\ast}$, e in tal caso $m$ vi appartiene a sua volta, perché la costruzione dell’insieme ha già applicato la stessa regola. Il ragionamento è identico per le coppie. ∎

Per decidere se l’avversario può inviare un messaggio basta dunque scomporre una volta per tutte ciò che ha ascoltato, e poi tentare di comporre il messaggio partendo dalle sue parti. Il laboratorio procede in questo modo, e la vista **Deduzioni** mostra la derivazione di ogni messaggio inviato da $E$.

## L’attacco di Lowe {#attacco}

L’attacco ha inizio quando $A$ sceglie liberamente di parlare con $E$, come potrebbe fare con un qualsiasi servizio della rete. $E$ apre il messaggio ricevuto, che era destinato a lui, lo cifra di nuovo per $B$ e si presenta come $A$.

```figura nome=intermediario
L’attacco di Lowe in sei messaggi. In ambra i messaggi composti dai partecipanti onesti, in rosso quelli inviati dall’avversario; le targhe riportano ciò che ciascuno crede.
```

Il passaggio decisivo è il quarto. $E$ non può aprire la risposta di $B$, cifrata per $A$, e la inoltra ad $A$ senza modificarla; $A$ vi ritrova il proprio nonce, ritiene che provenga da $E$ e restituisce $N_b$ cifrato per $E$, il quale può ora leggerlo e completare la sessione con $B$. L’avversario si è servito di $A$ come di uno strumento per aprire un messaggio che non poteva aprire da solo.

Al termine $B$ è convinto di avere parlato con $A$, che non gli ha mai scritto. La vista **Convinzioni** confronta, a ogni messaggio, l’interlocutore che ciascuno crede di avere con quello effettivo. Se $B$ fosse una banca, e considerasse la conoscenza dei due nonce una prova dell’identità, l’avversario potrebbe disporre delle somme di $A$: l’esempio è dello stesso Lowe.

La garanzia offerta ad $A$ resta invece valida, e la ricerca non trova attacchi contro la seconda proprietà. I due partecipanti ricevono dal medesimo scambio assicurazioni di forza diversa, benché i messaggi sembrino disposti in modo simmetrico.

## La correzione {#correzione}

La risposta di $B$ non dice da chi provenga, e $A$ la attribuisce a chi si aspetta. Lowe propose di aggiungervi il nome del mittente:

$$B \to A : \{N_a, N_b, B\}_{pk(A)}$$

Quando $E$ inoltra la (6), $A$ vi legge il nome di $B$ dove si aspetta quello di $E$, e interrompe la sessione prima di restituire $N_b$.

```esempio vista=beliefs
// Il protocollo di Needham e Schroeder con la correzione proposta da Lowe.

// I due partecipanti onesti.
agent A, B;
// Il numero generato da A.
nonce Na by A;
// Il numero generato da B.
nonce Nb by B;

// Il primo messaggio rimane quello del 1978.
A -> B : {Na, A}pk(B);
// La risposta contiene ora il nome di chi l’ha composta.
B -> A : {Na, Nb, B}pk(A);
// Anche il terzo messaggio rimane invariato.
A -> B : {Nb}pk(B);

// Il numero di B deve rimanere fra i due partecipanti.
secret Nb between A, B;
// La garanzia di A riguarda la partecipazione di B.
A authenticates B on Na;
// La garanzia di B riguarda la partecipazione di A.
B authenticates A on Nb;
```
```uscita
secret Nb between A, B | nessuno
A authenticates B on Na | nessuno
B authenticates A on Nb | nessuno
```

Abadi e Needham ne ricavarono in seguito una regola di progetto: quando l’identità di un partecipante è necessaria a interpretare un messaggio, il messaggio deve nominarla. La prima versione del protocollo la lasciava al contesto, cioè a una supposizione del destinatario, e l’attacco consiste nel far corrispondere lo stesso messaggio a due contesti diversi.

L’assenza di attacchi riportata sopra riguarda una sessione per ciascun partecipante. Nel 1996 Lowe dimostrò che per questo protocollo il caso piccolo è sufficiente, perché da un attacco con un numero qualsiasi di sessioni se ne potrebbe ricavare uno nel sistema ridotto che aveva esaminato in modo automatico.

## Il corrispettivo nella teoria della computazione {#computazione}

La ricerca visita gli stati che il protocollo può raggiungere, ciascuno formato dal punto a cui sono giunti i partecipanti e da ciò che l’avversario conosce. Il costo dipende dalle ipotesi. Se il numero delle sessioni è fissato, stabilire l’esistenza di un attacco è un problema **NP-completo**, come dimostrarono Rusinowitch e Turuani nel 2001: un attacco, una volta trovato, è un testimone breve, che si verifica con facilità, mentre la sua ricerca può richiedere un tempo esponenziale.

Se il numero delle sessioni non è limitato il problema diventa **indecidibile**, anche quando la dimensione dei messaggi lo è: Durgin, Lincoln, Mitchell e Scedrov lo dimostrarono nel 1999. Enumerando le esecuzioni secondo la lunghezza si trova prima o poi ogni attacco esistente, sicché l’insicurezza si può semidecidere, come la fermata di una macchina di Turing; nessun procedimento generale può invece riconoscere tutti i protocolli sicuri. Gli strumenti che trattano un numero illimitato di sessioni, fra i quali ProVerif e Tamarin, rinunciano per questa ragione alla garanzia di terminare, e in alcuni casi segnalano come possibile un attacco che non esiste.

## Significato e limiti del risultato {#limiti}

Il risultato riguarda il protocollo, considerato indipendentemente dai cifrari e dai programmi che lo realizzano. Un attacco trovato nel modello si trasferisce alla realtà, poiché fa uso soltanto di operazioni che l’avversario può compiere. Il viceversa richiede cautela: il laboratorio suppone che nessuno possa confondere un nonce con un nome, che un messaggio alterato venga riconosciuto, che le chiavi private restino segrete e che il tempo impiegato da un partecipante non riveli nulla. Ciascuna di queste ipotesi può essere falsa in una realizzazione, e a ciascuna corrisponde una classe di attacchi che le parti successive del sito esamineranno.

## Domanda: La garanzia di A {#garanzia}

Nel protocollo originale la seconda proprietà resiste alla ricerca. Si spieghi perché l’attacco di Lowe non ha un corrispettivo contro $A$.

```risposta
Quando $A$ sceglie di parlare con $B$, invia $N_a$ cifrato con la chiave pubblica di $B$, e soltanto $B$ può leggerlo. Il nonce ritorna ad $A$ nella (2), cifrato con la chiave pubblica di $A$, dove di nuovo l’avversario non può leggerlo. Perché $A$ concluda occorre dunque che qualcuno abbia aperto la (1), e questi può essere soltanto $B$, che nel messaggio trova anche il nome di $A$ e risponde ad $A$.

La differenza dipende dal contenuto dei messaggi: la (1) contiene il nome del mittente, la (2) ne è priva. $B$ riceve un nonce accompagnato da un nome, al quale indirizza la risposta, mentre $A$ non ha modo di sapere chi abbia generato $N_b$, e lo attribuisce all’interlocutore che ha scelto. La correzione di Lowe rende uguali le due situazioni.
```

## Esercizio: Una firma per un solo destinatario {#destinatario}

Con la chiave privata si può firmare: chiunque è in grado di aprire $\{m\}_{sk(A)}$ con la chiave pubblica di $A$, e soltanto $A$ può averlo composto. Nel programma $A$ invia a $B$ un numero firmato, e $B$ vorrebbe concluderne che $A$ si è rivolto a lui. La ricerca trova però un attacco in due messaggi, che conviene seguire prima di proseguire.

Si modifichi il messaggio in modo che la proprietà valga, senza aggiungerne altri.

```inizio
// Un numero firmato, che B attribuisce ad A.

// I due partecipanti onesti.
agent A, B;
// Il numero generato da A.
nonce Na by A;

// A invia a B il numero con la propria firma.
A -> B : {Na}sk(A);

// Quando B conclude, A si è rivolto a B con lo stesso numero.
B authenticates A on Na;
```
```soluzione
// Un numero firmato, insieme al nome di chi lo deve ricevere.

// I due partecipanti onesti.
agent A, B;
// Il numero generato da A.
nonce Na by A;

// La firma comprende il nome di B, e non vale per un altro destinatario.
A -> B : {Na, B}sk(A);

// Quando B conclude, A si è rivolto a B con lo stesso numero.
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce Na by A;
A -> B : {Na, A}sk(A);
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce Na by A;
A -> B : {{Na}sk(A)}pk(B);
B authenticates A on Na;
```
```suggerimento
Si apra la vista **Convinzioni** durante l’attacco: $A$ firma il numero per $E$, e la stessa firma viene consegnata a $B$.
```
```suggerimento
Cifrare la firma con la chiave pubblica di $B$ non è sufficiente, perché $E$ può aprire il messaggio destinato a lui e cifrarne di nuovo il contenuto. Occorre che la firma stessa dica per chi è stata apposta.
```
```regola messaggi=1
Il protocollo deve conservare un solo messaggio.
```
