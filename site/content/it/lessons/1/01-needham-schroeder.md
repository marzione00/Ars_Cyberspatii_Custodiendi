---
titolo: Il protocollo di Needham e Schroeder
obiettivo: Stabilire che cosa un protocollo garantisce davanti a un avversario che controlla la rete, e riconoscere un attacco che lascia intatta la crittografia.
simbolo: scambio
fonti: R. M. Needham, M. D. Schroeder, Using Encryption for Authentication in Large Networks of Computers, 1978 | D. Dolev, A. C. Yao, On the Security of Public Key Protocols, 1983 | M. Burrows, M. Abadi, R. Needham, A Logic of Authentication, 1989 | G. Lowe, An Attack on the Needham–Schroeder Public-Key Authentication Protocol, 1995 | G. Lowe, Breaking and Fixing the Needham–Schroeder Public-Key Protocol Using FDR, 1996 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | N. Durgin, P. Lincoln, J. Mitchell, A. Scedrov, Undecidability of Bounded Security Protocols, 1999 | M. Rusinowitch, M. Turuani, Protocol Insecurity with Finite Number of Sessions Is NP-complete, 2001 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §2.5.4
---
## Dialogo: Canone con voce in prestito {#dialogo}

**Bob.** Alice, ho trovato il modo di sapere con certezza che sto parlando con te, anche attraverso un tubo che passa per la stanza di chiunque.

**Alice.** Il tubo passa per la stanza di Eve, se non sbaglio.

**Bob.** Di Eve o di chiunque altro, poco importa. Ognuno di noi ha una cassetta di buste: una busta per Bob la può chiudere chiunque, ma la può aprire soltanto Bob. Tu mi mandi un numero inventato sul momento, insieme al tuo nome, in una busta per Bob. Io ti restituisco il tuo numero e ci aggiungo un numero mio, in una busta per Alice. Tu mi restituisci il mio numero, in una busta per Bob. Chi altri potrebbe conoscere il mio numero, se non chi ha aperto la busta che avevo chiuso per te?

**Alice.** Tre buste, due numeri, e nessuna busta aperta da chi non doveva. Sembra un canone a due voci: tu riprendi la mia frase e la porti avanti, poi io riprendo la tua.

**Eve.** Posso unirmi? Un canone a due voci sopporta benissimo una terza voce, purché sappia aspettare il suo turno.

**Bob.** La terza voce di un canone ripete la melodia delle altre. Io invece ascolto un numero nuovo, che prima non conosceva nessuno; ripeterlo non serve a inventarlo.

**Eve.** Facciamo una prova. Alice, oggi scriveresti a me invece che a Bob? Sono una persona come le altre, con la mia cassetta di buste.

**Alice.** Volentieri. Ecco un numero e il nome di Alice, in una busta per Eve.

**Eve.** *(apre la busta e ne ricopia il contenuto)* Ecco un numero e il nome di Alice, in una busta per Bob.

**Bob.** Il nome di Alice. Allora rispondo ad Alice: il suo numero e il mio, in una busta per Alice.

**Eve.** *(passa ad Alice la busta senza aprirla, perché non potrebbe, e tace)*

**Alice.** Dentro c’è il mio numero, dunque questa è la risposta di Eve. Ecco il tuo numero, in una busta per Eve.

**Eve.** *(apre e ricopia)* Ecco il tuo numero, in una busta per Bob.

**Bob.** È proprio il mio numero. Dunque ho parlato con Alice.

**Alice.** Ma io non ti ho scritto una sola riga.

**Bob.** Eppure qualcuno ha aperto la busta che avevo chiuso per te.

**Alice.** L’ho aperta io. Credevo che venisse da Eve.

**Eve.** Durante il gioco non ho detto una sola parola mia. Rileggete le mie battute: ognuna è una battuta di Alice con il destinatario cambiato, oppure una busta passata di mano in silenzio. Perfino «ecco il tuo numero», detto da Alice a me e da me a Bob, ha cambiato padrone senza cambiare parole. In un canone la stessa frase, entrando un tempo dopo, risuona sopra un’altra armonia e cambia senso. La tua risposta, Bob, non diceva chi l’avesse chiusa, e Alice l’ha messa sopra l’armonia sbagliata.

**Bob.** E se nella busta avessi scritto anche il mio nome?

**Alice.** L’avrei aperta e avrei pensato: questa non viene da Eve. E mi sarei fermata.

**Eve.** E io sarei rimasta senza battute, perché non ne ho mai avuta una che fosse soltanto mia.

## Tre buste e diciassette anni {#buste}

Il travestimento del dialogo è leggero. Le buste che chiunque può chiudere e soltanto il destinatario può aprire sono la cifratura a chiave pubblica; i numeri inventati per l’occasione sono i nonce; Eve è la rete. Il protocollo di Bob porta i nomi di Roger Needham e Michael Schroeder, che nel dicembre del 1978 posero una questione resa pressante dall’estensione delle reti: come due interlocutori lontani, collegati da un mezzo che chiunque può ascoltare e alterare, possano accertare ciascuno l’identità dell’altro. Il loro articolo proponeva due famiglie di protocolli, una fondata sulle chiavi segrete, dalla quale deriva l’impianto di Kerberos, e una sulle chiavi pubbliche, la cui idea era stata pubblicata soltanto due anni prima. Il secondo protocollo fu studiato per diciassette anni, anche con la logica che Burrows, Abadi e lo stesso Needham avevano costruito a questo scopo, prima che Gavin Lowe mostrasse, nel 1995, la mossa di Eve.

Vorrei che il lettore notasse un fatto che il dialogo lascia soltanto intravedere: in tutta la scena nessuna busta viene forzata. L’attacco non viola alcun cifrario, e per questo il caso è diventato il punto di partenza dell’analisi dei protocolli. La sicurezza di uno scambio si decide a un livello superiore a quello delle serrature, il livello in cui i messaggi acquistano un significato.

## I protocolli e i nonce {#nonce}

Diamo ai pezzi del gioco i loro nomi. Un **protocollo** è una successione di messaggi che ciascun partecipante compone e controlla secondo regole note a tutti. Scriviamo $A \to B : m$ per dire che $A$ invia a $B$ il messaggio $m$, e $\{m\}_{pk(B)}$ per il messaggio cifrato con la chiave pubblica di $B$, che si apre soltanto con la chiave privata corrispondente, $sk(B)$. Un **nonce** è un numero generato per l’occasione, imprevedibile e usato una volta sola: chi lo ritrova in una risposta sa che questa è stata composta dopo la propria domanda, e da qualcuno che ha potuto leggerla.

Trascurando i quattro messaggi con i quali i partecipanti ottengono da un server le chiavi pubbliche, il protocollo di Bob ne comprende tre:

$$A \to B : \{N_a, A\}_{pk(B)}$$

$$B \to A : \{N_a, N_b\}_{pk(A)}$$

$$A \to B : \{N_b\}_{pk(B)}$$

Questi tre righi si possono leggere a due livelli. Al livello dei simboli sono stringhe che passano di mano in mano. Al livello del significato la (1) può essere letta soltanto da $B$, e quando $A$ ritrova $N_a$ nella (2) ne conclude che $B$ ha risposto; per la stessa ragione $B$, ritrovando $N_b$ nella (3), ne conclude che dall’altra parte vi è $A$. Il passaggio dal primo livello al secondo è un’interpretazione, e il ragionamento vale quanto l’interpretazione su cui poggia. Il programma seguente contiene il protocollo e le tre proprietà che questo ragionamento sembra garantire.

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

La ricerca trova un attacco contro due delle tre proprietà, e il lettore sa già quale. Resta da capire come lo trovi una macchina che non sa nulla di buste e di canoni; per questo occorre precisare che cosa si conceda all’avversario.

## L’avversario {#avversario}

Il modello in uso risale a Danny Dolev e Andrew Yao, che lo esposero nel 1983, e somiglia molto a Eve. L’avversario, qui indicato con $E$, coincide con la rete: ascolta ogni messaggio, può trattenerlo, inviarlo a un altro destinatario, comporne di nuovi. È inoltre un utente come gli altri, con un nome e una coppia di chiavi, sicché un partecipante onesto può scegliere di parlare con lui; nel dialogo Alice scrive a Eve senza alcuna imprudenza. La crittografia è considerata perfetta, e di un messaggio cifrato l’avversario conosce il contenuto soltanto se possiede la chiave che lo apre.

Ciò che l’avversario sa fare si lascia descrivere come un piccolo sistema formale, un gioco tipografico in cui da certe stringhe se ne ricavano altre. Sia $T$ l’insieme dei termini che l’avversario conosce, e scriviamo $T \vdash m$ quando può ricavarne $m$. Le regole che **compongono** un termine sono

$$\frac{T \vdash m \quad T \vdash n}{T \vdash (m, n)} \qquad \frac{T \vdash m \quad T \vdash k}{T \vdash \{m\}_k}$$

mentre quelle che lo **scompongono** sono

$$\frac{T \vdash (m, n)}{T \vdash m} \qquad \frac{T \vdash (m, n)}{T \vdash n} \qquad \frac{T \vdash \{m\}_k \quad T \vdash k^{-1}}{T \vdash m}$$

dove $k^{-1}$ è la chiave che apre ciò che $k$ ha chiuso. Il gioco ha un aspetto inquietante: le regole della (4) producono termini sempre più grandi e si possono applicare in infiniti modi. Chi volesse sapere se un certo messaggio è ricavabile potrebbe generare termini per sempre senza incontrarlo, e senza mai poter dire che non lo incontrerà. Per fortuna la domanda ha una risposta calcolabile, e la ragione è istruttiva.

**Proposizione.** Sia $T^{\ast}$ l’insieme ottenuto da $T$ applicando le regole (5) finché aggiungono qualcosa, dove la chiave $k^{-1}$ può essere un elemento dell’insieme oppure essere composta con i suoi elementi. Allora $T \vdash m$ se e solo se $m$ si ottiene da $T^{\ast}$ con le sole regole (4).

*Dimostrazione.* L’insieme $T^{\ast}$ è finito, perché ogni elemento aggiunto è una parte di un elemento di $T$. Che la condizione sia sufficiente è evidente. Per la necessità procediamo per induzione sul numero delle regole applicate, supponendo che le premesse dell’ultima si ottengano da $T^{\ast}$ per composizione. Se l’ultima regola compone, la conclusione è immediata. Se invece apre $\{m\}_k$ con $k^{-1}$, si danno due casi: o $\{m\}_k$ è stato composto, e allora $m$ era già ottenibile, oppure appartiene a $T^{\ast}$, e in tal caso $m$ vi appartiene a sua volta, perché la costruzione dell’insieme ha già applicato la stessa regola. Il ragionamento è identico per le coppie. ∎

Il segreto della proposizione sta nel separare le due direzioni del gioco. Le regole che smontano rimpiccioliscono i termini e si esauriscono presto; quelle che montano li ingrandiscono, ma servono soltanto alla fine, per costruire il messaggio richiesto a partire dai pezzi. Per decidere se l’avversario può inviare un messaggio basta dunque scomporre una volta per tutte ciò che ha ascoltato, e poi tentare di comporre il messaggio partendo dalle sue parti. Il laboratorio procede in questo modo, e la vista **Deduzioni** mostra la derivazione di ogni messaggio inviato da $E$.

## L’attacco di Lowe {#attacco}

Rivediamo ora la scena del dialogo senza travestimenti. L’attacco ha inizio quando $A$ sceglie liberamente di parlare con $E$, come potrebbe fare con un qualsiasi servizio della rete. $E$ apre il messaggio ricevuto, che era destinato a lui, lo cifra di nuovo per $B$ e si presenta come $A$.

```figura nome=intermediario
L’attacco di Lowe in sei messaggi. In ambra i messaggi composti dai partecipanti onesti, in rosso quelli inviati dall’avversario; le targhe riportano ciò che ciascuno crede.
```

Il passaggio decisivo è il quarto, e merita di essere guardato al rallentatore. $E$ non può aprire la risposta di $B$, cifrata per $A$, e la inoltra ad $A$ senza modificarla; $A$ vi ritrova il proprio nonce, ritiene che provenga da $E$ e restituisce $N_b$ cifrato per $E$, il quale può ora leggerlo e completare la sessione con $B$. L’avversario si è servito di $A$ come di uno strumento per aprire un messaggio che non poteva aprire da solo. Ritroveremo spesso questa figura nel sito: un sistema che esegue fedelmente le proprie regole e, così facendo, lavora per chi le usa contro di lui.

Al termine $B$ è convinto di avere parlato con $A$, che non gli ha mai scritto. La vista **Convinzioni** confronta, a ogni messaggio, l’interlocutore che ciascuno crede di avere con quello effettivo. Se $B$ fosse una banca, e considerasse la conoscenza dei due nonce una prova dell’identità, l’avversario potrebbe disporre delle somme di $A$: l’esempio è dello stesso Lowe.

La garanzia offerta ad $A$ resta invece valida, e la ricerca non trova attacchi contro la seconda proprietà. Chi si fida della simmetria resta sorpreso. I tre messaggi sembrano disposti come le due mani che, nella litografia di Escher, si disegnano a vicenda; eppure i due partecipanti ricevono dal medesimo scambio assicurazioni di forza diversa. La domanda in fondo alla pagina chiede al lettore di trovare il punto in cui la simmetria si rompe.

## La correzione {#correzione}

Nel dialogo Bob trova da solo la riparazione, ed è quella che propose Lowe. La risposta di $B$ non dice da chi provenga, e $A$ la attribuisce a chi si aspetta; basta aggiungervi il nome del mittente:

$$B \to A : \{N_a, N_b, B\}_{pk(A)}$$

Quando $E$ inoltra la (6), $A$ vi legge il nome di $B$ dove si aspetta quello di $E$, e interrompe la sessione prima di restituire $N_b$. Eve, come aveva previsto, resta senza battute.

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

Abadi e Needham ne ricavarono in seguito una regola di progetto: quando l’identità di un partecipante è necessaria a interpretare un messaggio, il messaggio deve nominarla. La prima versione del protocollo lasciava il nome al contesto, cioè a una supposizione del destinatario, e l’attacco consiste nel far corrispondere lo stesso messaggio a due contesti diversi, come la frase che nel canone del dialogo cambia senso secondo la voce che la intona. L’analogia vale fin qui e non oltre: in musica il cambiamento di senso è voluto, ed è anzi il piacere del canone, mentre in un protocollo è un errore. Un messaggio che nomina il proprio autore porta con sé il proprio contesto, e smette di potersi trapiantare altrove.

L’assenza di attacchi riportata sopra riguarda una sessione per ciascun partecipante, e il lettore farà bene a chiedersi se un attacco più lungo, con molte sessioni intrecciate, non possa sfuggire alla ricerca. Nel 1996 Lowe dimostrò che per questo protocollo il caso piccolo è sufficiente, perché da un attacco con un numero qualsiasi di sessioni se ne potrebbe ricavare uno nel sistema ridotto che aveva esaminato in modo automatico.

## Il corrispettivo nella teoria della computazione {#computazione}

La ricerca visita gli stati che il protocollo può raggiungere, ciascuno formato dal punto a cui sono giunti i partecipanti e da ciò che l’avversario conosce. Quanto costa visitarli? La risposta dipende dalle ipotesi, e attraversa due dei confini più noti della teoria della computazione. Se il numero delle sessioni è fissato, stabilire l’esistenza di un attacco è un problema **NP-completo**, come dimostrarono Rusinowitch e Turuani nel 2001: un attacco, una volta trovato, è un testimone breve, che si verifica con facilità, mentre la sua ricerca può richiedere un tempo esponenziale.

Se il numero delle sessioni non è limitato il problema diventa **indecidibile**, anche quando la dimensione dei messaggi lo è: Durgin, Lincoln, Mitchell e Scedrov lo dimostrarono nel 1999. Enumerando le esecuzioni secondo la lunghezza si trova prima o poi ogni attacco esistente, sicché l’insicurezza si può semidecidere, come la fermata di una macchina di Turing; nessun procedimento generale può invece riconoscere tutti i protocolli sicuri. Un attacco somiglia a una dimostrazione in un sistema formale: si controlla riga per riga, e chi elenca con pazienza tutte le derivazioni prima o poi lo incontra. La sicurezza somiglia invece all’assenza di una dimostrazione, che nessun elenco, per quanto lungo, è in grado di certificare. Per questo il risultato di Lowe del 1996 ha un sapore particolare: per escludere gli attacchi con molte sessioni egli dovette ragionare sul sistema dall’esterno, come chi dimostra che una stringa non è un teorema scoprendo una proprietà che tutte le regole conservano, invece di generare derivazioni.

Gli strumenti che trattano un numero illimitato di sessioni, fra i quali ProVerif e Tamarin, rinunciano per questa ragione alla garanzia di terminare, e in alcuni casi segnalano come possibile un attacco che non esiste.

## Significato e limiti del risultato {#limiti}

Il risultato riguarda il protocollo, considerato indipendentemente dai cifrari e dai programmi che lo realizzano: vale, per usare la parola di questa lezione, al livello dei messaggi. Un attacco trovato nel modello si trasferisce alla realtà, poiché fa uso soltanto di operazioni che l’avversario può compiere. Il viceversa richiede cautela, perché il modello è un sistema formale e la realtà non è obbligata a rispettarne le regole. Il laboratorio suppone che nessuno possa confondere un nonce con un nome, che un messaggio alterato venga riconosciuto, che le chiavi private restino segrete e che il tempo impiegato da un partecipante non riveli nulla. Ciascuna di queste ipotesi può essere falsa in una realizzazione, e ciascuna falsità è una porta per uscire dal sistema: a ognuna corrisponde una classe di attacchi che le parti successive del sito esamineranno.

## Domanda: La garanzia di A {#garanzia}

Nel protocollo originale la seconda proprietà resiste alla ricerca. Spieghi il lettore perché l’attacco di Lowe non ha un corrispettivo contro $A$, e dove si rompe la simmetria fra i due partecipanti.

```risposta
Seguiamo il nonce di $A$. Quando $A$ sceglie di parlare con $B$, invia $N_a$ cifrato con la chiave pubblica di $B$, e soltanto $B$ può leggerlo. Il nonce ritorna ad $A$ nella (2), cifrato con la chiave pubblica di $A$, dove di nuovo l’avversario non può leggerlo. Perché $A$ concluda occorre dunque che qualcuno abbia aperto la (1), e questi può essere soltanto $B$, che nel messaggio trova anche il nome di $A$ e risponde ad $A$.

La simmetria si rompe nel contenuto dei messaggi: la (1) contiene il nome del mittente, la (2) ne è priva. $B$ riceve un nonce accompagnato da un nome, al quale indirizza la risposta, mentre $A$ non ha modo di sapere chi abbia generato $N_b$, e lo attribuisce all’interlocutore che ha scelto. La correzione di Lowe rende uguali le due situazioni.
```

## Esercizio: Una firma per un solo destinatario {#destinatario}

Con la chiave privata si può firmare: chiunque è in grado di aprire $\{m\}_{sk(A)}$ con la chiave pubblica di $A$, e soltanto $A$ può averlo composto. Nel programma $A$ invia a $B$ un numero firmato, e $B$ vorrebbe concluderne che $A$ si è rivolto a lui. La ricerca trova però un attacco in due messaggi, che consiglio di seguire prima di proseguire: è il canone del dialogo ridotto a una sola battuta.

Il lettore modifichi il messaggio in modo che la proprietà valga, senza aggiungerne altri.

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
Conviene aprire la vista **Convinzioni** durante l’attacco: $A$ firma il numero per $E$, e la stessa firma viene consegnata a $B$.
```
```suggerimento
Cifrare la firma con la chiave pubblica di $B$ non basta, perché $E$ può aprire il messaggio destinato a lui e cifrarne di nuovo il contenuto, come Eve ricopiava le buste nel dialogo. Occorre che la firma stessa dica per chi è stata apposta.
```
```regola messaggi=1
Il protocollo deve conservare un solo messaggio.
```
