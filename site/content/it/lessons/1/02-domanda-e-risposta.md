---
titolo: Domanda e risposta
obiettivo: Riconoscere una risposta recente da una registrata, comprendere l’attacco per riflessione e stabilire che cosa un’autenticazione corretta lascia ignoto.
simbolo: scambio
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§4.2–4.3 | Y. Desmedt, C. Goutier, S. Bengio, Special Uses and Abuses of the Fiat–Shamir Passport Protocol, 1988 | S. Brands, D. Chaum, Distance-Bounding Protocols, 1994 | A. Francillon, B. Danev, S. Čapkun, Relay Attacks on Passive Keyless Entry and Start Systems in Modern Cars, 2011 | S. Arora, B. Barak, Computational Complexity: A Modern Approach, 2009, §8.1
---
Comincio con un piccolo enigma. Un telecomando per automobili trasmette sempre lo stesso numero, e la vettura si apre quando lo riconosce. Il numero ha 16 bit, e un ladro dispone di un apparecchio che prova dieci codici al secondo. Quanto deve aspettare? Il lettore faccia la sua stima prima di leggere la risposta, e poi si chieda se l’attesa cambierebbe in un parcheggio con cento vetture.

Telecomandi di questo genere erano in uso fino alla metà degli anni Novanta, e Ross Anderson ne descrive le due debolezze. La prima è la brevità: con 16 bit vi sono $2^{16} = 65536$ codici, e chi ne prova dieci al secondo impiega in media

$$\frac{65537}{2} \cdot \frac{1}{10} \approx 3277 \; \text{s}$$

cioè 55 minuti, per aprire una vettura determinata; in un parcheggio con cento vetture, i cui codici siano diversi e scelti a caso, il primo sportello si apre in media dopo $65537/101 \approx 649$ tentativi, poco più di un minuto. I costruttori risposero portando il numero a 32 bit, e con ciò resero impraticabile la ricerca. La seconda debolezza rimase intatta, e appartiene a un altro livello: un ricevitore nascosto nelle vicinanze poteva registrare il segnale e ripeterlo in seguito, qualunque ne fosse la lunghezza. Allungare il numero rafforza la serratura e lascia la porta aperta a chi ha ascoltato.

Una parola d’ordine che non cambia dimostra soltanto che qualcuno, in qualche momento, l’ha trasmessa. In questa lezione vedremo come si ottenga una prova recente, quale errore la renda di nuovo falsificabile, facendo rispondere un partecipante alla propria domanda, e che cosa la prova non dica neppure quando è corretta.

## Un messaggio diverso ogni volta {#contatore}

Il primo rimedio consiste nel cifrare, con una chiave condivisa, un valore che cambia a ogni trasmissione:

$$A \to B : \{A, N_a\}_{k_{AB}}$$

L’avversario, che non possiede la chiave, è incapace di comporre la (2) e tuttavia può conservarne una copia. La lezione introduttiva dei Fondamenti mostra con un programma che la ripetizione riesce, e che $B$ può accorgersene solo ricordando i valori già ricevuti. Il ricordo ha un costo. Se $N_a$ è casuale la memoria cresce con il numero delle trasmissioni; se è un contatore basta l’ultimo valore, ma occorre ammettere un certo scarto, dal momento che il telecomando può essere premuto lontano dalla vettura, e lo scarto apre altre possibilità, che il problema in fondo alla pagina invita a calcolare.

## La domanda {#domanda}

Il secondo rimedio rovescia i ruoli: la scelta del valore nuovo spetta a chi ha bisogno di esserne certo. $B$ invia un nonce, e accetta soltanto una risposta che lo contiene:

$$B \to A : N_b$$

$$A \to B : \{A, N_b\}_{k_{AB}}$$

```esempio vista=beliefs
// Una domanda imprevedibile e una risposta che soltanto A può comporre.

// I due partecipanti onesti, che condividono una chiave.
agent A, B;
// La domanda, generata da B e usata una sola volta.
nonce Nb by B;

// B invia la domanda senza proteggerla.
B -> A : Nb;
// A la restituisce cifrata insieme al proprio nome.
A -> B : {A, Nb}shared(A, B);

// A ogni conclusione di B corrisponde una risposta distinta di A.
B authenticates A on Nb once;
// Ciascun partecipante può svolgere il protocollo due volte.
sessions 2;
```
```uscita
B authenticates A on Nb once | nessuno
```

L’esito si giustifica in tre passaggi, che conviene numerare perché uno di essi tornerà a darci fastidio. Primo: $B$ conclude soltanto se riceve $\{A, N_b\}_{k_{AB}}$. Secondo: la chiave appartiene ad $A$ e a $B$, e $B$ in questo protocollo non compone messaggi di tale forma, sicché il messaggio è opera di $A$. Terzo: il valore $N_b$ non esisteva prima che $B$ lo generasse, e quindi $A$ lo ha composto dopo la domanda. $B$ non deve ricordare nulla oltre alla sessione in corso, e la domanda può viaggiare in chiaro, perché conoscerla non aiuta a rispondere. Il procedimento si trova nei dispositivi di blocco dell’accensione, nelle carte telefoniche e nei generatori di codici delle banche.

Nel modello simbolico il nonce è nuovo per definizione, come un simbolo che il gioco garantisce di non avere mai scritto prima. Un valore reale ha $n$ bit, e la stessa garanzia diventa una probabilità.

**Proposizione.** Se $B$ sceglie la domanda uniformemente fra $2^n$ valori, indipendentemente da tutto ciò che è accaduto prima, un avversario che non sa comporre risposte e ne ha registrate $q$ riesce a farne accettare una con probabilità al più $q/2^n$.

*Dimostrazione.* Una risposta registrata contiene la domanda a cui rispondeva, e viene accettata soltanto se la nuova domanda coincide con quella. Le domande delle $q$ risposte registrate sono al più $q$ valori, fissati prima che $B$ scelga, e una domanda uniforme cade su uno di essi con probabilità al più $q/2^n$.
∎

Con $n = 64$ e un miliardo di risposte registrate la probabilità è circa $5{,}4 \cdot 10^{-11}$.

## La riflessione {#riflessione}

Il secondo dei tre passaggi contiene una condizione che è facile perdere di vista: $B$ non compone messaggi della forma che si aspetta. Supponiamo che anche $A$ voglia accertarsi dell’identità di $B$, e uniamo due scambi come il precedente, uno per verso:

$$A \to B : A, N_a$$

$$B \to A : N_b, \{N_a\}_{k_{AB}}$$

$$A \to B : \{N_b\}_{k_{AB}}$$

```esempio vista=beliefs
// Due domande incrociate, con risposte che non dicono chi le ha composte.

// I due partecipanti onesti, che condividono una chiave.
agent A, B;
// La domanda di A.
nonce Na by A;
// La domanda di B.
nonce Nb by B;

// A si presenta e pone la propria domanda.
A -> B : A, Na;
// B risponde, e pone la sua.
B -> A : Nb, {Na}shared(A, B);
// A risponde a sua volta.
A -> B : {Nb}shared(A, B);

// Quando B conclude, A ha partecipato con lo stesso Nb.
B authenticates A on Nb;
// Ciascun partecipante può svolgere il protocollo due volte.
sessions 2;
```
```uscita
B authenticates A on Nb | attacco 5
```

Nell’attacco $A$ è assente, e il lettore può divertirsi a cercarlo prima di leggere la spiegazione. L’avversario si presenta a $B$ come $A$, riceve la domanda $N_b$ e non sa rispondere; apre allora una seconda sessione, sempre con il nome di $A$, e pone a $B$ quella stessa domanda. $B$ compone la risposta, come il protocollo gli prescrive, e l’avversario la riporta nella prima sessione. L’attacco si dice **per riflessione**, poiché al partecipante viene restituito ciò che egli stesso ha prodotto. È una figura a cappio: $B$ interroga e risponde, e la sua stessa voce, rimandata indietro come da uno specchio, gli sembra quella di $A$. L’ipotesi del secondo passaggio è divenuta falsa quando i due scambi sono stati uniti, benché ciascuno dei due, da solo, fosse corretto; la proprietà apparteneva alla coppia di protocolli, e nessuno dei due la possedeva isolatamente.

La correzione consiste nel rendere diverse le risposte dei due partecipanti, in modo che lo specchio restituisca un’immagine riconoscibile. Basta che ciascuno vi includa il proprio nome:

```esempio vista=beliefs
// Le stesse domande incrociate, con il nome di chi risponde.

// I due partecipanti onesti, che condividono una chiave.
agent A, B;
// La domanda di A.
nonce Na by A;
// La domanda di B.
nonce Nb by B;

// A si presenta e pone la propria domanda.
A -> B : A, Na;
// La risposta di B contiene il nome di B.
B -> A : Nb, {B, Na}shared(A, B);
// La risposta di A contiene il nome di A.
A -> B : {A, Nb}shared(A, B);

// Quando A conclude, B ha partecipato con lo stesso Na.
A authenticates B on Na;
// Quando B conclude, A ha partecipato con lo stesso Nb.
B authenticates A on Nb;
// Ciascun partecipante può svolgere il protocollo due volte.
sessions 2;
```
```uscita
A authenticates B on Na | nessuno
B authenticates A on Nb | nessuno
```

La regola coincide con quella che Abadi e Needham ricavarono dall’attacco di Lowe: ciò che serve a interpretare un messaggio va scritto nel messaggio.

## Ciò che la risposta non dice {#distanza}

Le vetture con apertura automatica interrogano la chiave senza che il proprietario prema alcun tasto, e si aprono quando ricevono la risposta corretta. Il protocollo è quello delle formule (3) e (4), la chiave si trova in casa, e tuttavia l’automobile può essere aperta da un estraneo. Come è possibile, se la crittografia regge?

```figura nome=ripetitore
Due apparecchi, in rosso, trasportano la domanda e la risposta fra l’automobile B e la chiave A, che sono lontane. In ambra i messaggi, che nessuno altera.
```

Nel senso della proprietà verificata sopra non è avvenuto alcun attacco: $A$ ha ricevuto la domanda di $B$ e vi ha risposto, e $B$ ne conclude, a ragione, che $A$ ha partecipato. Falsa è l’inferenza ulteriore, che la risposta provenga da vicino, e nessuna crittografia la può sostenere, perché la distanza non compare nel messaggio. Qui l’avversario esce dal sistema formale nel modo più semplice: la parola «vicino» non appartiene all’alfabeto dei simboli, e quindi nessuna derivazione può parlarne. Aurélien Francillon, Boris Danev e Srdjan Čapkun esaminarono nel 2011 dieci modelli di otto costruttori, e mostrarono che il trasporto dei segnali riusciva con la chiave lontana fino a cinquanta metri. L’idea era nota ai crittografi dal 1987, quando Yvo Desmedt, Claude Goutier e Samy Bengio la rivolsero contro un protocollo di identificazione.

Per riportare la distanza dentro il sistema occorre un simbolo che la misuri, e la fisica ne offre uno: il tempo. Se fra l’invio della domanda e l’arrivo della risposta trascorre un intervallo $t$, di cui $A$ impiega $t_A$ per calcolare, il segnale ha percorso due volte la distanza $d$ a una velocità non superiore a quella della luce, e dunque

$$d \leq \frac{c \, (t - t_A)}{2}$$

Una risposta giunta entro 20 millisecondi garantisce soltanto che $A$ si trovi entro circa 3000 chilometri; un errore di un microsecondo nella stima di $t_A$ vale 150 metri; per distinguere 10 centimetri occorre misurare due terzi di nanosecondo. Un cifrario è troppo lento e troppo irregolare per essere calcolato nel mezzo della misura. Stefan Brands e David Chaum proposero nel 1993 di separare le due fasi: i partecipanti preparano prima le risposte, poi si scambiano $n$ domande di un solo bit, ciascuna con una risposta immediata di cui si misura il tempo. Chi si trova a metà strada deve rispondere prima di conoscere il bit corretto, e indovina tutta la successione con probabilità

$$p = 2^{-n}$$

che per $n = 20$ è inferiore a uno su un milione.

## Il corrispettivo nella teoria della computazione {#computazione}

La (3) e la (4) sono un caso elementare di **prova interattiva**, nella quale un verificatore pone domande a chi sostiene di conoscere qualcosa. L’imprevedibilità delle domande è essenziale anche in quella teoria, e un esperimento mentale mostra perché. Se il verificatore è deterministico, chi deve convincerlo può calcolarne in anticipo tutte le domande e consegnare in una volta sola l’intera conversazione, che diventa un certificato: i problemi che si possono provare in questo modo sono esattamente quelli della classe **NP**, e l’interazione non aggiunge nulla. Il telecomando a codice fisso è un verificatore di questo tipo, e la registrazione è il suo certificato. Una conversazione che si può scrivere tutta prima di cominciarla è, a guardarla bene, un monologo.

La stessa teoria chiarisce il limite incontrato sopra. Una prova interattiva stabilisce che dall’altra parte vi è qualcuno in grado di rispondere, e il ragionamento resta valido se le domande vengono inoltrate a un terzo. L’attacco del 1987 riguardava infatti un protocollo che non rivela nulla del segreto a chi lo ascolta: anche la più forte delle garanzie sul segreto lascia ignoto il luogo in cui il segreto si trova.

## Significato e limiti del risultato {#limiti}

L’assenza di attacchi riportata sopra riguarda due sessioni per partecipante e una chiave che appartiene soltanto ad $A$ e a $B$. Il secondo punto è spesso disatteso: Anderson riferisce di un costruttore che adoperò una stessa chiave principale per milioni di vetture, sicché l’estrazione della chiave da un solo esemplare comprometteva tutti gli altri. Il laboratorio suppone inoltre che le domande siano imprevedibili, mentre un generatore difettoso riporta il protocollo al caso del codice fisso: le domande tornano a potersi scrivere in anticipo, e la conversazione ridiventa un monologo.

## Domanda: Il contatore dell’energia {#contatore_energia}

Un contatore domestico prepagato accetta codici cifrati, ciascuno corrispondente a una quantità di energia, e respinge un codice soltanto se è uguale all’ultimo ricevuto. Un cliente acquista due codici di piccolo importo. Che cosa può ottenere, quale proprietà è stata trascurata, e come si potrebbe rimediare senza una memoria illimitata?

```risposta
Il cliente inserisce i due codici alternandoli, e ogni volta il contatore trova un valore diverso dall’ultimo: l’energia ottenuta non ha limite. Il caso è reale, e Anderson lo riferisce a un modello diffuso in Sudafrica. I codici sono autentici, poiché li ha composti il fornitore; manca la corrispondenza fra ogni accettazione e un acquisto distinto, che nel laboratorio si scrive con `once`. Il contatore controlla chi ha scritto il codice e dimentica di contare quante volte lo ha già letto.

Ricordare tutti i codici ricevuti risolverebbe il problema con una memoria crescente. Se il fornitore include in ogni codice un numero che cresce a ogni acquisto, il contatore può conservare soltanto il più alto ricevuto e respingere quelli che non lo superano; in cambio, chi acquista due codici deve inserirli nell’ordine giusto. Una domanda del contatore, come nella (3), non è praticabile, perché l’apparecchio non comunica con il fornitore.
```

## Problema: Il numero minimo di codici {#finestra}

Un telecomando trasmette un contatore di 16 bit cifrato, che dopo 65535 riprende da 0. La serratura ricorda l’ultimo valore valido $v$. Se il valore ricevuto supera $v$ di un numero compreso fra 1 e 16 si apre subito; se lo supera di un numero compreso fra 17 e 32767 si apre soltanto quando riceve, subito dopo, anche il valore successivo. Anderson osserva che un ladro in possesso dei codici per 0, 1, 20000, 20001, 40000 e 40001 può aprire la serratura per sempre. Il lettore verifichi l’affermazione e determini il numero minimo di codici sufficiente.

```svolgimento
Dopo il codice 1, il codice 20000 supera l’ultimo valore di 19999 e il 20001, che lo segue, apre la serratura. Da 20001 a 40000 lo scarto è ancora 19999. Da 40001 a 0 lo scarto è $65536 - 40001 = 25535$, anch’esso inferiore a 32767, e il codice 1 apre di nuovo. Il ciclo si può ripetere senza fine: il contatore, che doveva soltanto crescere, gira in tondo come le scale di Escher, salendo a ogni passo e tornando al punto di partenza.

**Quattro codici bastano.** Prendiamo 0, 1, 32768 e 32769. Da 1 a 32768 lo scarto è 32767, il massimo ammesso; da 32769 a 0 è $65536 - 32769 = 32767$.

**Tre non bastano.** Con un numero finito di codici i valori dell’ultimo codice valido finiscono per ripetersi, e fra una ripetizione e la successiva il contatore deve avere compiuto almeno un giro, cioè 65536 passi. Un avanzamento è al massimo di 16 passi, oppure richiede due codici consecutivi $x$ e $x + 1$, e allora è al massimo di $32767 + 1 = 32768$. Fra tre codici, se nessuno è consecutivo di un altro, un giro ha al più $3 \cdot 16 = 48$ passi. Se la coppia consecutiva è una sola, vi si può arrivare soltanto dal terzo codice, perché da $x + 1$ a $x$ lo scarto sarebbe 65535; il giro ha al più $32768 + 16 = 32784$ passi. Se i codici sono $x$, $x + 1$ e $x + 2$, ogni ritorno a una coppia richiederebbe uno scarto di almeno 65534. In nessun caso si raggiungono 65536 passi. ∎
```

## Esercizio: Una risposta che chiunque può comporre {#pubblica}

Nel programma $A$ risponde alla domanda di $B$ cifrandola con la chiave pubblica di $B$. La ricerca trova un attacco in due messaggi, nel quale $A$ non compare. Il lettore modifichi la risposta in modo che la proprietà valga, conservando i due messaggi.

```inizio
// Una domanda alla quale A risponde con la chiave pubblica di B.

// I due partecipanti onesti.
agent A, B;
// La domanda, generata da B.
nonce Nb by B;

// B invia la domanda.
B -> A : Nb;
// A la restituisce cifrata per B, insieme al proprio nome.
A -> B : {A, Nb}pk(B);

// Quando B conclude, A ha risposto alla sua domanda.
B authenticates A on Nb;
```
```soluzione
// Una domanda alla quale A risponde con la propria firma.

// I due partecipanti onesti.
agent A, B;
// La domanda, generata da B.
nonce Nb by B;

// B invia la domanda.
B -> A : Nb;
// La firma può essere composta soltanto da A, e dice per chi è stata apposta.
A -> B : {B, Nb}sk(A);

// Quando B conclude, A ha risposto alla sua domanda.
B authenticates A on Nb;
```
```sbagliata
agent A, B;
nonce Nb by B;
B -> A : Nb;
A -> B : {A, Nb}sk(A);
B authenticates A on Nb;
```
```sbagliata
agent A, B;
nonce Nb by B;
B -> A : Nb;
A -> B : A, Nb;
B authenticates A on Nb;
```
```suggerimento
La chiave pubblica di $B$ è nota a tutti, e quindi chiunque può comporre la risposta. Occorre una chiave che l’avversario non possieda.
```
```suggerimento
Con la firma di $A$ sulla sola domanda rimane un attacco in quattro messaggi: $E$ pone ad $A$ la domanda ricevuta da $B$, e $A$ firma credendo di rispondere a lui.
```
```regola messaggi=2
Il protocollo deve conservare due messaggi.
```
