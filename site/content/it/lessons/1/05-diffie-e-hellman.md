---
titolo: Lo scambio di Diffie e Hellman
obiettivo: Costruire una chiave comune senza alcun segreto condiviso, descriverne la sicurezza nel modello simbolico e stabilire che cosa le firme devono contenere perché la chiave resti legata alle persone giuste.
simbolo: scambio
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, 1976 | W. Diffie, P. C. van Oorschot, M. J. Wiener, Authentication and Authenticated Key Exchanges, 1992 | B. Schneier, The Secret Story of Non-Secret Encryption, 1998 | R. Zuccherato, RFC 2785, Methods for Avoiding the Small-Subgroup Attacks on the Diffie-Hellman Key Agreement Method for S/MIME, 2000 | H. Krawczyk, SIGMA: the SIGn-and-MAc Approach to Authenticated Diffie-Hellman and Its Use in the IKE Protocols, 2003 | Y. Chevalier, R. Küsters, M. Rusinowitch, M. Turuani, Deciding the Security of Protocols with Diffie-Hellman Exponentiation and Products in Exponents, 2003 | P. Zimmermann, A. Johnston, J. Callas, RFC 6189, ZRTP, 2011 | D. Adrian et al., Imperfect Forward Secrecy: How Diffie-Hellman Fails in Practice, 2015 | R. Anderson, Security Engineering, 3rd ed., 2020, §5.7.2
---
Ecco un enigma che ha l’aria di una contraddizione. Due persone che non si sono mai incontrate, e che possono soltanto parlare ad alta voce in una piazza affollata, devono accordarsi su un segreto che nessuno degli ascoltatori conosca. Ogni parola che pronunciano è udita da tutti; eppure, alla fine, sanno qualcosa che gli altri non sanno. Il lettore si fermi un momento e cerchi di convincersi che è impossibile: la ragione per cui non lo è sta tutta nella differenza fra udire una cosa e saperne ricavare un’altra.

Nella terza lezione un server riduceva il numero delle chiavi, a condizione di conoscerle tutte. Nel novembre del 1976 Whitfield Diffie e Martin Hellman pubblicarono un procedimento con il quale due interlocutori privi di qualunque segreto comune ne costruiscono uno parlando in pubblico. Ralph Merkle era giunto per un’altra via a un risultato dello stesso genere, e l’uso dell’elevamento a potenza era stato suggerito, come gli autori riconoscono, da John Gill. Secondo documenti resi pubblici dal GCHQ britannico nel 1997, Malcolm Williamson aveva descritto un procedimento analogo nel 1974, rimasto segreto: un procedimento per costruire segreti in pubblico rimase così, per qualche anno, esso stesso un segreto.

Vedremo lo scambio, la ragione per cui chi ascolta non ne ricava la chiave, e ciò che occorre aggiungere quando l’avversario, oltre ad ascoltare, può anche parlare.

## Lo scambio {#scambio}

Sono pubblici un numero primo $p$ e un elemento $g$ le cui potenze danno, modulo $p$, tutti i numeri da 1 a $p - 1$. $A$ sceglie un esponente $x$, $B$ un esponente $y$, ed entrambi li tengono per sé:

$$A \to B : g^x \bmod p$$

$$B \to A : g^y \bmod p$$

$A$ calcola $(g^y)^x$, $B$ calcola $(g^x)^y$, e i due numeri coincidono con $g^{xy} \bmod p$, che diventa la chiave. Con $p = 101$, $g = 2$, $x = 13$ e $y = 58$ i messaggi sono 11 e 47, e la chiave è $47^{13} \bmod 101 = 11^{58} \bmod 101 = 85$. Il segreto comune è il vertice opposto di un quadrato: $A$ vi arriva aggiungendo il proprio esponente a ciò che ha ricevuto da $B$, $B$ aggiungendo il suo a ciò che ha ricevuto da $A$, e i due cammini si ricongiungono perché l’ordine degli esponenti non conta. Chi ascolta conosce i due vertici intermedi, e per raggiungere il quarto gli servirebbe uno dei due lati che nessuno ha pronunciato.

Elevare a potenza è rapido: con quadrati successivi bastano al più $2b$ moltiplicazioni per un esponente di $b$ bit. Il problema inverso, ricavare $x$ da $g^x$, è il **logaritmo discreto**. Gli autori stimavano che richiedesse circa $p^{1/2}$ operazioni; il crivello dei campi di numeri, scoperto in seguito, è più rapido, e secondo Anderson il primato pubblico è un primo di 795 bit, risolto nel 2019 con 3100 anni di lavoro di un processore. Lo stesso Anderson riferisce che per i documenti più riservati si richiedono oggi 3072 bit, oppure gruppi di punti su curve ellittiche. Un calcolatore quantistico risolverebbe il logaritmo in tempo polinomiale con l’algoritmo di Shor, esposto in Ars Computandi Quantica.

Diffie e Hellman dimostrarono una sola direzione: se i logaritmi sono facili, lo scambio si rompe. Non è dimostrato che per calcolare $g^{xy}$ da $g^x$ e $g^y$ occorra ricavare un esponente. La sicurezza poggia dunque su una congettura, e il lettore farà bene a tenerlo a mente ogni volta che, nel seguito, una garanzia sembrerà assoluta.

## Il modello simbolico {#modello}

Nel laboratorio `exp(x)` indica $g^x$ e `exp(x, y)` indica $g^{xy}$. Il gioco tipografico della prima lezione si arricchisce di un simbolo e di una regola, che concede all’avversario di elevare un elemento noto a un esponente noto:

$$\frac{T \vdash g^S \quad T \vdash e}{T \vdash g^{S \cdot e}}$$

Due elementi sono uguali quando hanno gli stessi esponenti, in qualunque ordine siano stati applicati. Nessuna regola toglie un esponente: è la forma simbolica della difficoltà del logaritmo. Il modello trasforma così una congettura numerica in una regola del gioco, e il lettore noti lo spostamento di livello: ciò che nei numeri è soltanto creduto difficile, nei simboli è semplicemente impossibile.

**Proposizione.** Sia $T^{\ast}$ l’insieme scomposto della prima lezione, dove una chiave della forma $g^S$ apre ciò che ha chiuso se si ottiene con la (3). Allora $T \vdash g^X$ se e solo se tutti gli esponenti di $X$ si ricavano da $T$, oppure $T^{\ast}$ contiene un elemento $g^S$ con $S \subseteq X$ e si ricavano da $T$ gli esponenti di $X$ che non sono in $S$.

*Dimostrazione.* La condizione è sufficiente: partendo da $g$ o da $g^S$ si applica la (3) una volta per ogni esponente mancante. Per la necessità procediamo per induzione sulla derivazione. Se l’ultima regola è la (3), allora $g^X = (g^{X'})^e$ con $e$ ricavabile, e per ipotesi $g^{X'}$ si ottiene da $g$ o da un $g^S$ con $S \subseteq X'$; aggiungendo $e$ la condizione vale per $X$. Altrimenti $g^X$ è stato ottenuto scomponendo, e appartiene a $T^{\ast}$. ∎

```figura nome=esponenti
Gli elementi ottenuti da g con tre esponenti, sui vertici di un cubo. In ambra ciò che calcolano i partecipanti onesti, in rosso ciò che calcola l’avversario, in ghiaccio la chiave comune.
```

La figura è il quadrato di prima, cresciuto di una dimensione: si sale lungo gli spigoli aggiungendo esponenti, e nessuno spigolo si percorre in discesa. Chevalier, Küsters, Rusinowitch e Turuani hanno dimostrato nel 2003 che, con un numero limitato di sessioni, la ricerca di un attacco resta un problema NP-completo anche ammettendo prodotti negli esponenti. Il laboratorio usa un modello più semplice: ignora gli inversi degli esponenti e il prodotto di due elementi, e al posto di un elemento che un partecipante non può controllare l’avversario invia uno di quelli che ha ascoltato oppure $g^{N_e}$.

## L’avversario nel mezzo {#intermediario}

L’enigma della piazza aveva un presupposto tacito: che gli ascoltatori si limitassero ad ascoltare. Togliamolo.

```esempio vista=deduction
// Lo scambio di Diffie e Hellman, senza alcuna autenticazione.

// I due partecipanti onesti, che non hanno chiavi in comune.
agent A, B;
// L’esponente di A, che non lascia mai A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Un valore che A invia con la chiave appena costruita.
nonce Na by A;

// A invia g elevato al proprio esponente.
A -> B : exp(x);
// B fa lo stesso.
B -> A : exp(y);
// A usa come chiave g elevato a entrambi gli esponenti.
A -> B : {Na}exp(x, y);

// Il valore rimane fra i due partecipanti.
secret Na between A, B;
```
```uscita
secret Na between A, B | attacco 3
```

$E$ risponde ad $A$ con il proprio elemento, e $A$ calcola $g^{x N_e}$, che $E$ ottiene da $g^x$ con il proprio esponente. Con $B$ può fare lo stesso, e poi trasmettere fra i due ciò che legge. Lo scambio ha prodotto due segreti perfetti, uno fra $A$ ed $E$ e uno fra $E$ e $B$, e nessuno fra le persone che volevano parlarsi. Anderson ricorda il rimedio del telefono STU-2, nel quale gli interlocutori leggevano a voce otto cifre di un’impronta della chiave, che in presenza di $E$ sarebbero state diverse; la domanda in fondo alla pagina ne esamina i limiti.

## Le firme {#firme}

Per impedire la sostituzione ciascuno firma i due elementi. La forma più semplice, che Hugo Krawczyk chiama BADH, è la seguente:

$$B \to A : g^y, \{g^x, g^y\}_{sk(B)}$$

$$A \to B : \{g^y, g^x\}_{sk(A)}$$

```esempio vista=beliefs
// Lo scambio con le firme dei due elementi, e un valore che B invia con la chiave.

// I due partecipanti onesti, ciascuno con la propria coppia di chiavi.
agent A, B;
// L’esponente di A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Il valore che B invia alla fine.
nonce Nb by B;

// A invia il proprio elemento.
A -> B : exp(x);
// B risponde con il proprio, e firma entrambi.
B -> A : exp(y), {exp(x), exp(y)}sk(B);
// A firma i due elementi in ordine inverso.
A -> B : {exp(y), exp(x)}sk(A);
// B invia un valore con la chiave comune.
B -> A : {Nb}exp(x, y);

// Il valore rimane fra i due partecipanti.
secret Nb between A, B;
// Quando A conclude, B ha partecipato con lo stesso valore.
A authenticates B on Nb;
```
```uscita
secret Nb between A, B | nessuno
A authenticates B on Nb | attacco 8
```

La chiave resta segreta, e tuttavia è legata alla persona sbagliata. $E$ sostituisce la firma di $A$ con la propria, che può comporre perché conosce entrambi gli elementi: $A$ crede di condividere la chiave con $B$, e $B$ con $E$. Diffie, van Oorschot e Wiener descrissero l’attacco nel 1992. Krawczyk ne illustra il danno con un cliente $A$ che deposita denaro elettronico presso la banca $B$: la banca lo accredita a $E$, che non ha mai conosciuto la chiave. Si osservi la stranezza: l’avversario guadagna senza sapere nulla. Non ha rubato un segreto; ha cambiato il nome scritto sopra un segreto che resta inaccessibile anche a lui.

Nella variante del protocollo ISO esaminata da Krawczyk ciascuno firma anche il nome dell’altro:

$$B \to A : g^y, \{g^x, g^y, A\}_{sk(B)}$$

$$A \to B : \{g^y, g^x, B\}_{sk(A)}$$

```esempio vista=beliefs
// Lo scambio con le firme che nominano l’interlocutore.

// I due partecipanti onesti.
agent A, B;
// L’esponente di A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Il valore che B invia alla fine.
nonce Nb by B;

// A invia il proprio elemento.
A -> B : exp(x);
// B firma i due elementi e il nome di A.
B -> A : exp(y), {exp(x), exp(y), A}sk(B);
// A firma i due elementi e il nome di B.
A -> B : {exp(y), exp(x), B}sk(A);
// B invia un valore con la chiave comune.
B -> A : {Nb}exp(x, y);

// Il valore rimane fra i due partecipanti.
secret Nb between A, B;
// Quando A conclude, B ha partecipato con lo stesso valore.
A authenticates B on Nb;
```
```uscita
secret Nb between A, B | nessuno
A authenticates B on Nb | nessuno
```

Krawczyk osserva che in questa forma ciascuno deve conoscere il nome dell’altro prima di firmare, sicché entrambi i nomi si rivelano a chi interviene, e che la firma sul nome altrui prova a un terzo che la conversazione è avvenuta. Il secondo esercizio conduce alla soluzione che egli propose, sulla quale si fondano le modalità con firma di IKE, lo scambio di chiavi delle reti private IPsec.

## Significato e limiti del risultato {#limiti}

Gli esponenti si scelgono di nuovo a ogni sessione, e le chiavi private servono soltanto a firmare: chi le sottrae in seguito non ricava le chiavi delle conversazioni passate, come mostra il problema. È la **segretezza in avanti**, che secondo Anderson TLS 1.3 ha reso obbligatoria imponendo uno scambio di Diffie e Hellman all’inizio di ogni sessione.

Il modello simbolico tace su ciò che dipende dai numeri, e qui la realtà esce di nuovo dal sistema formale. Un elemento di ordine piccolo, come $p - 1$, rende la chiave prevedibile o rivela parte di un esponente; quando lo scambio avviene nel sottogruppo di ordine primo $q$, la RFC 2785 prescrive di controllare che il valore ricevuto sia compreso fra 2 e $p - 1$ e che, elevato a $q$, dia 1. Adrian e altri hanno mostrato nel 2015 che molti server usavano gli stessi pochi primi: con una settimana di calcolo preliminare su un primo di 512 bit, ciascun logaritmo richiedeva circa un minuto, e per un primo di 1024 bit il calcolo preliminare è alla portata di uno Stato. Nel modello simbolico ogni elemento è un simbolo nuovo; nei numeri, molti server avevano scelto lo stesso campo da gioco.

## Domanda: Le cifre lette a voce {#impronta}

Due interlocutori leggono a voce le prime otto cifre decimali di un’impronta della chiave. Come potrebbe un avversario nel mezzo far coincidere le cifre ai due capi, quanti tentativi gli occorrono in media, e come può un protocollo impedirglielo?

```risposta
Con $A$ l’avversario ottiene la chiave $g^{x e_1}$, che è fissata appena riceve $g^x$. Con $B$ può scegliere $e_2$ dopo avere ricevuto $g^y$, e provare esponenti finché le otto cifre dell’impronta di $g^{y e_2}$ coincidono con quelle dell’altra. Ogni tentativo riesce con probabilità $10^{-8}$, e il numero medio dei tentativi è $10^8$. Se un elevamento a potenza richiede un millesimo di secondo, sono $10^5$ secondi, circa 28 ore di un processore, e molto meno con più processori.

Occorre togliere all’avversario la possibilità di scegliere dopo avere visto. ZRTP, descritto nella RFC 6189, fa inviare a chi comincia un’impronta del proprio elemento prima di conoscere quello dell’altro, e soltanto dopo l’elemento stesso. L’avversario deve impegnarsi a sua volta prima di vedere gli elementi onesti, e ha un solo tentativo: con un’impronta di 16 bit, secondo la RFC, una probabilità su 65536.
```

## Problema: Il passato al sicuro {#passato}

L’avversario ha registrato l’esecuzione del terzo programma, e in seguito ottiene le chiavi private di $A$ e di $B$. Il lettore dimostri con la proposizione della lezione che non ricava $N_b$, e mostri che nel protocollo di Needham e Schroeder corretto da Lowe, nella prima lezione, la chiave privata di uno solo dei due basta a ricavare entrambi i numeri.

```svolgimento
L’avversario ha ascoltato $g^x$, $g^y$, le due firme e $\{N_b\}_{g^{xy}}$. Le firme si aprono con le chiavi pubbliche, e le chiavi private non aggiungono nulla, perché nessun messaggio è cifrato con una chiave pubblica. L’insieme scomposto contiene quindi $g^x$, $g^y$, i nomi e il contenuto delle firme; gli esponenti $x$ e $y$ vi compaiono soltanto come esponenti, dai quali nessuna regola li estrae.

Per aprire l’ultimo messaggio occorre $g^{xy}$. Per la proposizione, servirebbero $x$ e $y$, oppure un elemento noto $g^S$ con $S \subseteq \{x, y\}$ e gli esponenti mancanti ricavabili. Con $S = \{x\}$ manca $y$, con $S = \{y\}$ manca $x$, e $g^{xy}$ non appartiene all’insieme scomposto. $N_b$ resta dunque segreto.

Nel protocollo di Lowe i messaggi sono $\{N_a, A\}_{pk(B)}$, $\{N_a, N_b, B\}_{pk(A)}$ e $\{N_b\}_{pk(B)}$. Con $sk(B)$ l’avversario apre il primo e il terzo, e ottiene $N_a$ e $N_b$; con $sk(A)$ apre il secondo, che li contiene entrambi. La differenza sta nel modo in cui nasce il segreto: là viaggia cifrato con chiavi che durano, qui non viaggia mai.
```

## Esercizio: Un esponente sottratto {#esponente}

Nel programma ciascuno firma soltanto il proprio elemento. L’avversario ha registrato un’esecuzione passata e ne ha ottenuto l’esponente di $A$, come nella terza lezione accadeva per una chiave di sessione. Il lettore modifichi il protocollo, senza aggiungere messaggi, in modo che le due proprietà valgano.

```inizio
// Ciascuno firma il proprio elemento, e l’esponente di una sessione passata è noto all’avversario.

// I due partecipanti onesti.
agent A, B;
// L’esponente di A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Il valore che A invia con la chiave.
nonce Na by A;

// A invia il proprio elemento, firmato.
A -> B : exp(x), {exp(x)}sk(A);
// B fa lo stesso.
B -> A : exp(y), {exp(y)}sk(B);
// A invia un valore con la chiave comune.
A -> B : {Na}exp(x, y);

// L’avversario ha registrato un’esecuzione passata e ne conosce l’esponente di A.
leaked x;
// Il valore rimane fra i due partecipanti.
secret Na between A, B;
// Quando B conclude, A ha partecipato con lo stesso valore.
B authenticates A on Na;
```
```soluzione
// Ciascuno firma i due elementi e il nome dell’altro.

// I due partecipanti onesti.
agent A, B;
// L’esponente di A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Il valore che A invia con la chiave.
nonce Na by A;

// A invia il proprio elemento.
A -> B : exp(x);
// B firma i due elementi e il nome di A.
B -> A : exp(y), {exp(x), exp(y), A}sk(B);
// A firma ciò che è appena arrivato e il nome di B, e invia il valore.
A -> B : {exp(y), exp(x), B}sk(A), {Na}exp(x, y);

// L’avversario ha registrato un’esecuzione passata e ne conosce l’esponente di A.
leaked x;
// Il valore rimane fra i due partecipanti.
secret Na between A, B;
// Quando B conclude, A ha partecipato con lo stesso valore.
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x);
B -> A : exp(y), {exp(x), exp(y)}sk(B);
A -> B : {exp(y), exp(x)}sk(A), {Na}exp(x, y);
leaked x;
secret Na between A, B;
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x), {exp(x), B}sk(A);
B -> A : exp(y), {exp(y), A}sk(B);
A -> B : {Na}exp(x, y);
leaked x;
secret Na between A, B;
B authenticates A on Na;
```
```suggerimento
Nell’attacco $E$ ripete il primo messaggio di allora: la firma di $A$ non contiene nulla che $B$ riconosca come nuovo.
```
```suggerimento
Una firma che comprende l’elemento appena ricevuto dall’altro non vale in un’altra sessione. Resta poi da evitare l’attacco del secondo programma.
```
```regola messaggi=3
Il protocollo deve conservare tre messaggi.
```

## Esercizio: Il nome sotto la chiave {#nome}

Nel programma le firme non contengono nomi, e ciascuno vi aggiunge l’impronta della chiave comune, che soltanto chi la conosce può comporre. La ricerca trova ancora un attacco. Il lettore corregga il protocollo senza scrivere nomi nelle firme.

```inizio
// Le firme dei due elementi, accompagnate dall’impronta della chiave comune.

// I due partecipanti onesti.
agent A, B;
// L’esponente di A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Il valore che A invia con la chiave.
nonce Na by A;

// A invia il proprio elemento.
A -> B : exp(x);
// B firma i due elementi e dimostra di conoscere la chiave.
B -> A : exp(y), {exp(x), exp(y)}sk(B), h(exp(x, y));
// A fa lo stesso, e invia il valore.
A -> B : {exp(y), exp(x)}sk(A), h(exp(x, y)), {Na}exp(x, y);

// Il valore rimane fra i due partecipanti.
secret Na between A, B;
// Quando B conclude, A ha partecipato con lo stesso valore.
B authenticates A on Na;
```
```soluzione
// Ciascuno lega il proprio nome alla chiave comune.

// I due partecipanti onesti.
agent A, B;
// L’esponente di A.
nonce x by A;
// L’esponente di B.
nonce y by B;
// Il valore che A invia con la chiave.
nonce Na by A;

// A invia il proprio elemento.
A -> B : exp(x);
// B firma i due elementi, e nell’impronta della chiave scrive il proprio nome.
B -> A : exp(y), {exp(x), exp(y)}sk(B), h(B, exp(x, y));
// A fa lo stesso con il proprio nome, e invia il valore.
A -> B : {exp(y), exp(x)}sk(A), h(A, exp(x, y)), {Na}exp(x, y);

// Il valore rimane fra i due partecipanti.
secret Na between A, B;
// Quando B conclude, A ha partecipato con lo stesso valore.
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x);
B -> A : exp(y), {exp(x), exp(y)}sk(B), B, h(exp(x, y));
A -> B : {exp(y), exp(x)}sk(A), A, h(exp(x, y)), {Na}exp(x, y);
secret Na between A, B;
B authenticates A on Na;
```
```sbagliata
agent A, B;
nonce x by A;
nonce y by B;
nonce Na by A;
A -> B : exp(x);
B -> A : exp(y), {exp(x), exp(y)}sk(B), h(exp(x, y));
A -> B : {exp(y), exp(x)}sk(A), h(A, exp(x, y)), {Na}exp(x, y);
secret Na between A, B;
B authenticates A on Na;
```
```suggerimento
Nell’attacco $A$ crede di parlare con $E$. Conviene cercare, in ciò che $B$ invia, qualcosa che potrebbe smentirlo.
```
```suggerimento
Un nome scritto in chiaro si può sostituire. Un’impronta che contiene un nome e la chiave può comporla soltanto chi conosce la chiave.
```
```regola messaggi=3
Il protocollo deve conservare tre messaggi.
```
```regola vieta="\{[^{}]*\b[AB]\b[^{}]*\}sk"
Le firme non devono contenere nomi.
```
