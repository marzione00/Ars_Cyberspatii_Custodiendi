---
titolo: Messaggi che non si possono aprire
obiettivo: Riconoscere il pericolo di trattare una parte che non si può leggere, stabilire quando due messaggi si possono scambiare e dimostrare la correttezza di un protocollo per un numero qualsiasi di sessioni.
simbolo: scambio
fonti: T. Y. C. Woo, S. S. Lam, Authentication for Distributed Systems, 1992 | T. Y. C. Woo, S. S. Lam, A Lesson on Authentication Protocol Design, 1994 | R. Anderson, R. Needham, Programming Satan’s Computer, 1995 | M. Abadi, R. Needham, Prudent Engineering Practice for Cryptographic Protocols, 1996 | J. Clark, J. Jacob, A Survey of Authentication Protocol Literature, 1997 | L. C. Paulson, The Inductive Approach to Verifying Cryptographic Protocols, 1998 | J. Heather, G. Lowe, S. Schneider, How to Prevent Type Flaw Attacks on Security Protocols, 2000 | J. A. Robinson, A Machine-Oriented Logic Based on the Resolution Principle, 1965
---
Nello scambio di Kerberos $A$ riceve un biglietto che non può aprire e lo consegna a $B$, che ne possiede la chiave. Thomas Woo e Simon Lam pubblicarono nel 1992 un protocollo nel quale la parte chiusa giunge a chi deve decidere, e che per conoscerne il contenuto dipende da un altro. Lo scopo è limitato: $B$, per esempio un calcolatore al quale si accede dalla rete, vuole accertare la presenza di $A$, con cui non condivide alcuna chiave. Ciascuno dei due ne condivide una con il server $S$, al quale $B$ trasmette la risposta di $A$ perché la traduca.

$$A \to B : A$$

$$B \to A : N_b$$

$$A \to B : \{N_b\}_{k_{AS}}$$

$$B \to S : \{A, \{N_b\}_{k_{AS}}\}_{k_{BS}}$$

$$S \to B : \{N_b\}_{k_{BS}}$$

Fra il 1994 e il 1995 furono proposte due correzioni successive, e la prima introdusse un difetto che l’originale non aveva. Ross Anderson e Roger Needham si servirono del caso in un saggio il cui titolo paragona la progettazione dei protocolli alla programmazione di un calcolatore affidato a Satana, che risponde in modo sbagliato nel momento peggiore. La lezione segue le due correzioni, ne ricava un criterio generale e dimostra la correttezza dell’ultima versione.

## Una risposta che non nomina nessuno {#nomi}

La (5) dice a $B$ che qualcuno ha chiuso $N_b$ con la propria chiave, e tace di chi si tratti. Martín Abadi ne ricavò un attacco, che Woo e Lam riconobbero nel 1994. L’avversario $E$ è anche un utente della rete, e condivide con il server la chiave $k_{ES}$. Chiede a $B$ di entrare due volte nello stesso momento, una con il nome di $A$ e una con il proprio, e riceve due numeri, $N_1$ per il presunto $A$ e $N_2$ per sé. Nella propria sessione risponde con $\{N_1\}_{k_{ES}}$. $B$, che non può leggerla, la trasmette al server come risposta di $E$; il server la apre con la chiave di $E$ e restituisce $\{N_1\}_{k_{BS}}$, dove $B$ trova il numero che aveva assegnato ad $A$. A collegare la domanda di $B$ e la risposta del server era soltanto la vicinanza nel tempo, che chi controlla la rete può alterare.

Abadi e Needham proposero di aggiungere alla risposta il nome che mancava:

$$S \to B : \{A, N_b\}_{k_{BS}}$$

```esempio vista=deduction
// Il protocollo di Woo e Lam con la prima correzione: la risposta del server contiene il nome di A.

// I due partecipanti onesti, che non condividono alcuna chiave.
agent A, B;
// Il server, che condivide una chiave con ciascuno dei due.
server S;
// Il numero con cui B mette alla prova chi si presenta.
nonce Nb by B;

// A dichiara il proprio nome.
A -> B : A;
// B gli invia il numero.
B -> A : Nb;
// A lo restituisce chiuso con la chiave che condivide con il server.
A -> B : {Nb}shared(A, S);
// B trasmette al server ciò che ha ricevuto, senza poterlo leggere.
B -> S : {A, {Nb}shared(A, S)}shared(B, S);
// Il server apre la risposta di A e ne comunica a B il contenuto e l’autore.
S -> B : {A, Nb}shared(B, S);

// Quando B conclude, A ha risposto a B con lo stesso numero.
B authenticates A on Nb;
```
```uscita
B authenticates A on Nb | attacco 5
```

## Una parte che accetta qualunque cosa {#parte_chiusa}

L’attacco trovato dalla ricerca è più breve del precedente, e né $A$ né $S$ vi prendono parte. John Clark e Jeremy Jacob lo descrissero nel 1997. Per $B$ la (3) è un oggetto di cui non può controllare nulla, e al suo posto accetta qualunque termine. $E$ vi mette $N_b$, che ha appena ricevuto in chiaro. $B$ gli antepone il nome di $A$, chiude tutto con la propria chiave e ottiene $\{A, N_b\}_{k_{BS}}$: è la (6), che $E$ gli riconsegna come se provenisse dal server.

```figura nome=sostituzione
L’attacco alla prima correzione. In ambra i messaggi composti da B, in rosso quelli inviati dall’avversario, in ghiaccio il server, che non riceve nulla.
```

Nel protocollo del 1992 questa via era chiusa: la (4) contiene due termini e la (5) uno solo, e nessuna scelta di $E$ le rende uguali. Aggiungendo un nome alla (5), la correzione ha dato ai due messaggi la stessa forma. Moltiplicare i nomi non basta: se ogni parte chiusa riportasse $A$, $B$ e $N_b$, il server riceverebbe $\{A, B, x\}_{k_{BS}}$, dove $x$ è la parte che $B$ non può aprire, risponderebbe con $\{A, B, N_b\}_{k_{BS}}$, e l’attacco riuscirebbe nello stesso modo.

Woo e Lam, riesaminando il proprio errore, avevano formulato una regola più esigente, il **principio di piena informazione**: ogni parte chiusa contiene tutto ciò che chi la compone ha appreso fino a quel momento. Quando scrive al server $B$ conosce anche $N_b$, e deve quindi aggiungerlo:

$$B \to S : \{A, B, N_b, \{A, B, N_b\}_{k_{AS}}\}_{k_{BS}}$$

$$S \to B : \{A, B, N_b\}_{k_{BS}}$$

La (7) ha quattro termini e la (8) tre, e contro questa versione la ricerca non trova attacchi.

## Quando due messaggi si possono scambiare {#unificazione}

Il ragionamento si può rendere meccanico scrivendo ogni parte chiusa come la compone chi la invia e come la aspetta chi la riceve, con una variabile nei punti che possono cambiare. Una variabile che sta per un nome o per un numero ammette soltanto valori del proprio genere, mentre $x$, che sta per una parte impossibile da aprire, ammette qualunque termine. Due parti chiuse con la stessa chiave si possono scambiare quando esiste una scelta dei valori che le rende uguali, cioè quando sono **unificabili**. Un procedimento che risponde sempre a questa domanda fu pubblicato da John Alan Robinson nel 1965, ed è uno dei fondamenti della dimostrazione automatica e della programmazione logica.

| Chiusa da $B$ per il server | Attesa da $B$ | Si possono scambiare? |
|---|---|---|
| $\{A, x\}$ | $\{N_b\}$ | no, il numero dei termini è diverso |
| $\{A, x\}$ | $\{A, N_b\}$ | sì, con $x = N_b$ |
| $\{A, B, x\}$ | $\{A, B, N_b\}$ | sì, con $x = N_b$ |
| $\{A, B, N_b, x\}$ | $\{A, B, N_b\}$ | no, il numero dei termini è diverso |
| $\{A, x\}$ | $\{N_b, A\}$ | no, un nome non è un numero |

Due parti unificabili non comportano sempre un attacco; se non lo sono, l’una non può mai prendere il posto dell’altra. Il criterio presuppone che un nome si distingua da un numero, e l’ipotesi si può garantire: James Heather, Gavin Lowe e Steve Schneider dimostrarono nel 2000 che, se i partecipanti onesti accompagnano ogni campo con un’etichetta che ne dichiara il genere, nessun attacco può fondarsi sullo scambio di un genere con un altro.

## A chi si rivolgeva A {#destinatario}

Abadi e Needham osservarono che, con il nome nella (6), la chiusura della (4) non serve più, e la tolsero:

$$B \to S : A, B, \{N_b\}_{k_{AS}}$$

Ora $B$ non chiude nulla, e l’attacco precedente non ha più luogo. Ne rimane un altro.

```esempio vista=beliefs
// La versione semplificata da Abadi e Needham: B inoltra la risposta di A senza chiuderla.

// I due partecipanti onesti.
agent A, B;
// Il server.
server S;
// Il numero con cui B mette alla prova chi si presenta.
nonce Nb by B;

// A dichiara il proprio nome.
A -> B : A;
// B gli invia il numero.
B -> A : Nb;
// A lo restituisce chiuso con la chiave che condivide con il server.
A -> B : {Nb}shared(A, S);
// B inoltra la risposta in chiaro, con i due nomi.
B -> S : A, B, {Nb}shared(A, S);
// Il server dichiara a B chi ha risposto al numero.
S -> B : {A, Nb}shared(B, S);

// Quando B conclude, A ha risposto a B con lo stesso numero.
B authenticates A on Nb;
```
```uscita
B authenticates A on Nb | attacco 8
```

Questa volta $A$ partecipa. Ha scelto di collegarsi a $E$, il quale nello stesso momento si presenta a $B$ con il suo nome e gli rivolge la domanda di $B$ come se fosse propria. $A$ risponde in buona fede, e la risposta percorre la strada prevista fino al server. L’attacco fu descritto da Anderson e Needham nel 1995, e ripete la struttura di quello di Lowe.

La versione semplificata conserva una garanzia più debole, che Lawrence Paulson ha dimostrato con l’assistente Isabelle: quando $B$ conclude, $A$ ha davvero chiuso quel numero. $B$ sa dunque che $A$ è presente, e ignora a chi $A$ si rivolgesse. Per concedere un accesso occorre la proprietà più forte, e la si ottiene facendo entrare il nome del destinatario in ciò che $A$ chiude:

$$A \to B : \{B, N_b\}_{k_{AS}}$$

$$B \to S : A, \{B, N_b\}_{k_{AS}}$$

$$S \to B : \{N_b, A\}_{k_{BS}}$$

```esempio vista=beliefs
// L’ultima versione, di Anderson e Needham: A nomina colui al quale risponde.

// I due partecipanti onesti.
agent A, B;
// Il server.
server S;
// Il numero con cui B mette alla prova chi si presenta.
nonce Nb by B;

// A dichiara il proprio nome.
A -> B : A;
// B gli invia il numero.
B -> A : Nb;
// A lo restituisce chiuso, insieme al nome di B.
A -> B : {B, Nb}shared(A, S);
// B inoltra la risposta in chiaro.
B -> S : A, {B, Nb}shared(A, S);
// Il server risponde a colui che A ha nominato, e scrive prima il numero e poi il nome.
S -> B : {Nb, A}shared(B, S);

// Quando B conclude, A ha risposto a B con lo stesso numero.
B authenticates A on Nb;
```
```uscita
B authenticates A on Nb | nessuno
```

## Una dimostrazione per ogni numero di sessioni {#dimostrazione}

L’esito riguarda una sessione per ciascun partecipante, e con due gli stati superano il massimo che il laboratorio visita. Una dimostrazione li tratta tutti insieme. Si suppone, come nel laboratorio, che la crittografia sia perfetta, che nomi e numeri non si confondano e che $S$ segua le regole. Si ammette inoltre che ogni utente apra quante sessioni vuole, con chiunque, ora presentandosi e ora verificando chi si presenta.

**Proposizione.** Siano $A$ e $B$ onesti e distinti. Se $B$ conclude con il numero $N_b$ credendo di parlare con $A$, allora $A$ ha risposto a quel numero in una sessione che aveva aperto con $B$. A conclusioni distinte di $B$ corrispondono risposte distinte di $A$.

*Dimostrazione.* Nessun messaggio contiene $k_{AS}$ o $k_{BS}$ fra i propri termini, e l’avversario non può quindi ricavarle. Per la proposizione della prima lezione, $E$ può inviare una parte chiusa con una di queste chiavi soltanto se era contenuta in un messaggio già ascoltato; chi l’ha inviata per primo l’ha dunque composta, e possedeva la chiave.

$B$ conclude quando riceve $\{N_b, A\}_{k_{BS}}$, che è stata composta da $B$ o da $S$. Secondo la (10) le parti chiuse da $B$ cominciano con un nome, mentre $N_b$ è un numero: l’ha composta $S$. Secondo la (11) e la (12) $S$ aveva allora aperto $\{B, N_b\}_{k_{AS}}$, che è stata composta da $A$ o da $S$. Le parti chiuse da $S$ terminano con un nome, e questa termina con un numero: l’ha composta $A$, che secondo la (10) vi scrive il nome di colui con cui ha aperto la sessione e il numero che ne ha ricevuto. Infine $B$ genera un numero nuovo per ogni sessione, e ogni risposta di $A$ ne contiene uno solo, sicché due conclusioni non possono derivare dalla stessa risposta. ∎

La dimostrazione si serve dell’ordine dei termini nella (12). Se il server scrivesse prima il nome e poi il numero, la sua risposta avrebbe la stessa forma di ciò che $B$ chiude quando è lui a presentarsi ad $A$, e il secondo capoverso non reggerebbe. Il laboratorio non se ne accorge, perché nel programma ciascuno sostiene una parte sola; il primo esercizio mostra l’attacco che ne risulta. Un’etichetta esplicita costa pochi byte, e dichiara nel messaggio la condizione che l’ordine lascia sottintesa.

## Significato e limiti del risultato {#limiti}

La proposizione suppone onesto il server, che può far credere a $B$ qualunque cosa. La garanzia vale inoltre per il momento in cui arriva la (12): i messaggi che seguono non sono protetti da alcuna chiave, e chi controlla la rete può attendere la conclusione e sostituirsi ad $A$. Anderson e Needham ne ricavano che per alcuni usi la correzione completa può essere superflua. Per estendere la garanzia al resto della conversazione occorre che lo scambio produca anche una chiave.

## Domanda: L’offerta copiata {#offerta}

In una gara ogni concorrente chiude la propria offerta con la chiave pubblica di $B$, che la bandisce, poi firma la parte chiusa e la invia: $A \to B : \{\{offerta\}_{pk(B)}\}_{sk(A)}$. L’avversario $E$ partecipa alla gara e non può leggere l’offerta di $A$, ma vorrebbe presentarne una uguale. Si dica come può riuscirvi, quale proprietà viene a mancare, e come vada modificato il messaggio.

```risposta
La firma di $A$ si apre con $pk(A)$, che tutti possiedono. $E$ ne estrae $\{offerta\}_{pk(B)}$, che non può leggere, vi appone la propria firma e la invia a $B$, il quale riceve due offerte uguali, entrambe firmate in modo regolare. L’offerta di $A$ è rimasta segreta per $E$, e ciascuna firma proviene da chi dichiara di averla apposta: le proprietà di segretezza e di autenticazione sono salve. Manca la certezza che chi firma conosca ciò che ha firmato.

Abadi e Needham ne fanno il quinto dei loro principi, e lo illustrano con una raccomandazione internazionale, la X.509, che presentava lo stesso difetto. Il rimedio consiste nel firmare prima e chiudere poi: $\{\{offerta, B\}_{sk(A)}\}_{pk(B)}$. Per togliere la firma $E$ dovrebbe aprire la parte chiusa, e non può. Il nome di $B$ impedisce a sua volta che $B$ presenti altrove, come rivolta ad altri, l’offerta firmata da $A$.
```

## Problema: Una codifica senza ambiguità {#codifica}

I termini di un messaggio si trasmettono come una successione di byte. Si dimostri che, scrivendo i campi uno di seguito all’altro, una successione di $n$ byte corrisponde a $2^{n-1}$ modi diversi di dividerla in campi non vuoti. Si dimostri che, scrivendo prima di ogni campo la sua lunghezza in due byte, la divisione è unica.

Nel protocollo di Otway e Rees $A$ invia $\{N_a, M, A, B\}_{k_{AS}}$, dove $M$ è un numero trasmesso anche in chiaro, e aspetta di ricevere $\{N_a, K\}_{k_{AS}}$. Clark e Jacob considerano il caso in cui $M$ occupa 4 byte, un nome 2 e la chiave $K$ 8. Si descriva l’attacco e si dica se la seconda scrittura lo impedisce. Si risponda alla stessa domanda per l’attacco del primo programma, con un numero $N_b$ di 16 byte e un cifrario che trasforma un blocco di 16 byte in un altro di 16.

```svolgimento
Fra $n$ byte consecutivi vi sono $n - 1$ posizioni, e in ciascuna può esservi oppure no un confine fra due campi. Le scelte sono indipendenti e danno $2^{n-1}$ divisioni.

Con le lunghezze, i primi due byte dicono quanti dei seguenti formano il primo campo, e quindi dove comincia il secondo. Per induzione sul numero dei campi l’intera divisione è determinata. Ogni campo può contenere fino a $2^{16} - 1 = 65535$ byte.

Senza lunghezze, $M$, $A$ e $B$ occupano insieme $4 + 2 + 2 = 8$ byte, quanti ne occupa la chiave. $E$ restituisce ad $A$ la parte che $A$ stesso ha chiuso, e $A$ vi trova $N_a$ seguito da 8 byte che prende per $K$, benché siano passati in chiaro. Con le lunghezze $A$ legge dopo $N_a$ un campo di 4 byte dove ne aspetta uno di 8, e respinge il messaggio. Il laboratorio suppone una scrittura di questo genere quando considera diverse due successioni con un numero diverso di termini.

Contro il primo programma le lunghezze non bastano. $\{N_b\}_{k_{AS}}$ occupa 16 byte come $N_b$, e $B$ riceve in entrambi i casi un campo della lunghezza attesa; lo chiude dopo il nome di $A$, e ottiene gli stessi byte della risposta del server. Occorre un’etichetta che distingua un numero da una parte chiusa. Se $E$ invia $N_b$ con la propria etichetta $B$ lo respinge; se vi scrive quella di una parte chiusa, l’etichetta rimane in ciò che $B$ chiude, e il risultato è diverso dalla risposta che $B$ aspetta.
```

## Esercizio: Le due parti di B {#due_parti}

Nel programma $B$ sostiene due parti nello stesso tempo: si presenta ad $A$, rispondendo al suo numero, e verifica chi si presenta a lui. È omessa, per brevità, la richiesta con cui $A$ farebbe controllare dal server la risposta di $B$. La ricerca trova un attacco al quale $A$ non prende parte. Si modifichi il protocollo in modo che la proprietà valga, senza aggiungere messaggi.

```inizio
// B si presenta ad A e, nello stesso tempo, verifica chi si presenta a lui.

// I due partecipanti onesti.
agent A, B;
// Il server.
server S;
// Il numero con cui A mette alla prova B.
nonce Na by A;
// Il numero con cui B mette alla prova A.
nonce Nb by B;

// B si presenta ad A.
B -> A : B;
// A si presenta a B.
A -> B : A;
// B invia il proprio numero.
B -> A : Nb;
// A invia il proprio.
A -> B : Na;
// B risponde al numero di A, che nomina.
B -> A : {A, Na}shared(B, S);
// A risponde al numero di B, che nomina.
A -> B : {B, Nb}shared(A, S);
// B inoltra la risposta di A al server.
B -> S : A, {B, Nb}shared(A, S);
// Il server dichiara a B chi ha risposto.
S -> B : {A, Nb}shared(B, S);

// Quando B conclude, A ha risposto a B con lo stesso numero.
B authenticates A on Nb;
```
```soluzione
// La risposta del server non si confonde con quella che B invia ad A.

// I due partecipanti onesti.
agent A, B;
// Il server.
server S;
// Il numero con cui A mette alla prova B.
nonce Na by A;
// Il numero con cui B mette alla prova A.
nonce Nb by B;

// B si presenta ad A.
B -> A : B;
// A si presenta a B.
A -> B : A;
// B invia il proprio numero.
B -> A : Nb;
// A invia il proprio.
A -> B : Na;
// B scrive prima il nome e poi il numero.
B -> A : {A, Na}shared(B, S);
// A risponde al numero di B, che nomina.
A -> B : {B, Nb}shared(A, S);
// B inoltra la risposta di A al server.
B -> S : A, {B, Nb}shared(A, S);
// Il server scrive prima il numero e poi il nome.
S -> B : {Nb, A}shared(B, S);

// Quando B conclude, A ha risposto a B con lo stesso numero.
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
B -> A : B;
A -> B : A;
B -> A : Nb;
A -> B : Na;
B -> A : {Na, A}shared(B, S);
A -> B : {Nb, B}shared(A, S);
B -> S : A, {Nb, B}shared(A, S);
S -> B : {Nb, A}shared(B, S);
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
B -> A : B;
A -> B : A;
B -> A : Nb;
A -> B : Na;
B -> A : {A, B, Na}shared(B, S);
A -> B : {A, B, Nb}shared(A, S);
B -> S : A, {A, B, Nb}shared(A, S);
S -> B : {A, B, Nb}shared(B, S);
B authenticates A on Nb;
```
```suggerimento
Si segua l’attacco e si cerchi chi ha composto la parte che $B$ riceve per ultima.
```
```suggerimento
La tabella della lezione dice quando due parti chiuse con la stessa chiave si possono scambiare. Qui sono quella che $B$ invia ad $A$ e quella che riceve dal server.
```
```regola messaggi=8
Il protocollo deve conservare otto messaggi.
```

## Esercizio: Per chi è la chiave {#per_chi}

Abadi e Needham mostrarono che il protocollo di Otway e Rees, con il quale un server distribuisce una chiave, si può alleggerire inviando le richieste in chiaro. Nel programma la semplificazione è eccessiva: $A$ riceve per mezzo di $B$ una parte che $B$ non ha potuto leggere, e la ricerca trova un attacco in quattro messaggi. Si corregga il protocollo lasciando le richieste in chiaro.

```inizio
// Un server distribuisce una chiave a richiesta, con un solo passaggio per ciascun partecipante.

// I due partecipanti onesti.
agent A, B;
// Il server che genera la chiave.
server S;
// Il numero con cui A riconosce una risposta recente.
nonce Na by A;
// Il numero con cui B riconosce una risposta recente.
nonce Nb by B;
// La chiave da distribuire.
key K by S;

// A dichiara con chi vuole parlare.
A -> B : A, B, Na;
// B aggiunge il proprio numero e si rivolge al server.
B -> S : A, B, Na, Nb;
// Il server chiude la chiave per ciascuno dei due, con il suo numero.
S -> B : {Na, K}shared(A, S), {Nb, K}shared(B, S);
// B consegna ad A la parte che non può aprire.
B -> A : {Na, K}shared(A, S);

// La chiave rimane fra i due partecipanti.
secret K between A, B;
```
```soluzione
// Il server scrive accanto alla chiave i nomi di coloro ai quali è destinata.

// I due partecipanti onesti.
agent A, B;
// Il server che genera la chiave.
server S;
// Il numero con cui A riconosce una risposta recente.
nonce Na by A;
// Il numero con cui B riconosce una risposta recente.
nonce Nb by B;
// La chiave da distribuire.
key K by S;

// A dichiara con chi vuole parlare.
A -> B : A, B, Na;
// B aggiunge il proprio numero e si rivolge al server.
B -> S : A, B, Na, Nb;
// Ogni copia della chiave porta i nomi di entrambi.
S -> B : {Na, A, B, K}shared(A, S), {Nb, A, B, K}shared(B, S);
// B consegna ad A la parte che non può aprire.
B -> A : {Na, A, B, K}shared(A, S);

// La chiave rimane fra i due partecipanti.
secret K between A, B;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key K by S;
A -> B : A, B, Na;
B -> S : A, B, Na, Nb;
S -> B : {Na, A, K}shared(A, S), {Nb, B, K}shared(B, S);
B -> A : {Na, A, K}shared(A, S);
secret K between A, B;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key K by S;
A -> B : A, B, Na;
B -> S : A, B, Na, Nb;
S -> B : {Na, B, K}shared(A, S), {Nb, K}shared(B, S);
B -> A : {Na, B, K}shared(A, S);
secret K between A, B;
```
```suggerimento
Nell’attacco $E$ chiede al server una chiave per sé e per $A$. Si guardi che cosa, nella parte chiusa per $A$, permetterebbe di accorgersene.
```
```suggerimento
Le richieste in chiaro si possono alterare, le risposte del server no. Ciò che il server ha creduto di fare deve quindi trovarsi nelle risposte.
```
```regola messaggi=4
Il protocollo deve conservare quattro messaggi.
```
```regola vieta="(A\s*->\s*B|A\s*->\s*S|B\s*->\s*S)\s*:[^;]*\{"
Le richieste devono rimanere in chiaro.
```
