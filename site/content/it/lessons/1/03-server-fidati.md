---
titolo: Server fidati e Kerberos
obiettivo: Seguire la distribuzione di una chiave da parte di un server, riconoscere il pericolo di una chiave vecchia, e distinguere ciò che ciascuno sa da ciò che entrambi sanno di sapere.
simbolo: scambio
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§4.7.2–4.7.4 | R. M. Needham, M. D. Schroeder, Using Encryption for Authentication in Large Networks of Computers, 1978 | D. E. Denning, G. M. Sacco, Timestamps in Key Distribution Protocols, 1981 | R. M. Needham, M. D. Schroeder, Authentication Revisited, 1987 | J. G. Steiner, C. Neuman, J. I. Schiller, Kerberos: An Authentication Service for Open Network Systems, 1988 | L. Gong, A Security Risk of Depending on Synchronized Clocks, 1992 | M. Bishop, Computer Security: Art and Science, 2003, §10.2 | J. Y. Halpern, Y. Moses, Knowledge and Common Knowledge in a Distributed Environment, 1990
---
I protocolli della lezione precedente suppongono che i due partecipanti condividano già una chiave. Proviamo a prendere sul serio questa supposizione. In una rete con $n$ utenti, se ogni coppia deve averne una propria, le chiavi sono

$$\frac{n(n-1)}{2}$$

cioè 499500 per mille utenti, e ciascuno deve custodirne 999 e aggiornarle a ogni nuovo arrivo. Il numero cresce come il quadrato degli utenti, e una rete che raddoppia quadruplica le proprie chiavi. Il protocollo a chiave segreta che Roger Needham e Michael Schroeder pubblicarono nel 1978, nello stesso articolo di quello a chiave pubblica, riduce il numero a mille: ogni utente condivide una sola chiave con un **server fidato** $S$, che su richiesta genera una **chiave di sessione** per due di loro. Da quel protocollo discende Kerberos, che secondo Anderson è oggi uno degli strumenti ordinari di autenticazione nelle reti.

L’idea è antica quanto le lettere di presentazione. Chi deve presentarsi a uno sconosciuto si fa dare da un amico comune una lettera sigillata, che porta con sé senza poterla leggere e che soltanto il destinatario apre. Seguiremo il protocollo del 1978, che realizza esattamente questa idea; l’obiezione che gli fu mossa tre anni dopo, che riguarda una lettera senza data; e la soluzione adottata da Kerberos. Alla fine incontreremo un limite che nessuna lettera può superare, e che ha la forma di una torre senza cima.

## Il protocollo del 1978 {#protocollo}

$$A \to S : A, B, N_a$$

$$S \to A : \{N_a, B, K_{ab}, \{K_{ab}, A\}_{k_{BS}}\}_{k_{AS}}$$

$$A \to B : \{K_{ab}, A\}_{k_{BS}}$$

$$B \to A : \{N_b\}_{K_{ab}}$$

$$A \to B : \{N_b - 1\}_{K_{ab}}$$

Il server risponde ad $A$ con un messaggio che contiene la chiave nuova e un secondo messaggio, chiuso per $B$, che $A$ può soltanto inoltrare: è il **biglietto**, la lettera di presentazione del nostro paragone. Si noti la struttura a scatole cinesi della (3): un messaggio per $A$ contiene un messaggio per $B$, e chi apre la scatola esterna trova una scatola che non sa aprire. Il nonce $N_a$ assicura ad $A$ che la risposta è recente. Gli ultimi due messaggi sono la domanda e la risposta con cui $B$ si accerta che $A$ sia presente; la sottrazione serve a rendere la (6) diversa dalla (5), e nel programma la sostituisce l’impronta $h(N_b)$.

Finché le chiavi restano segrete, la ricerca non trova attacchi contro il protocollo. Dorothy Denning e Giovanni Maria Sacco posero nel 1981 una domanda ulteriore, che riguarda le chiavi di sessione già usate. Queste vengono impiegate molto, conservate con poca cura e considerate prive di valore al termine della sessione, sicché è prudente ammettere che qualcuna finisca nelle mani dell’avversario. Nel programma l’istruzione `leaked` esprime questa ipotesi: l’avversario ha registrato per intero un’esecuzione passata e ne ha poi ottenuto la chiave, che è segnata con `#0`.

```esempio vista=deduction
// Il protocollo a chiave segreta di Needham e Schroeder, con una vecchia chiave di sessione compromessa.

// I due partecipanti onesti.
agent A, B;
// Il server, che condivide una chiave con ciascuno dei due.
server S;
// Il numero con cui A riconosce una risposta recente del server.
nonce Na by A;
// Il numero con cui B mette alla prova A.
nonce Nb by B;
// La chiave di sessione, nuova a ogni richiesta.
key Kab by S;

// A dichiara con chi vuole parlare.
A -> S : A, B, Na;
// Il server consegna la chiave ad A, insieme al biglietto per B.
S -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);
// A inoltra il biglietto, che non può aprire.
A -> B : {Kab, A}shared(B, S);
// B pone una domanda con la chiave trovata nel biglietto.
B -> A : {Nb}Kab;
// A risponde con l’impronta del numero ricevuto.
A -> B : {h(Nb)}Kab;

// L’avversario ha registrato un’esecuzione passata e ne conosce la chiave.
leaked Kab;
// Quando A conclude, B ha partecipato con lo stesso Nb.
A authenticates B on Nb;
// Quando B conclude, A ha partecipato con lo stesso Nb.
B authenticates A on Nb;
```
```uscita
A authenticates B on Nb | nessuno
B authenticates A on Nb | attacco 3
```

L’avversario invia a $B$ il biglietto di allora. $B$ lo apre, vi trova una chiave e il nome di $A$, e non ha alcun elemento per stabilire quando sia stato composto; la domanda che pone è cifrata con la chiave vecchia, e l’avversario è in grado di rispondere. Il server e $A$ non compaiono. La freschezza è garantita ad $A$, che ha generato $N_a$, e manca a $B$, il cui nonce entra nel protocollo soltanto dopo che la chiave è stata accettata. È la lettera di presentazione senza data: un amico comune ha davvero scritto quelle righe, ma può averle scritte dieci anni fa, per una persona che nel frattempo ha venduto la lettera al primo venuto.

Sul significato dell’episodio le opinioni divergono. L’interpretazione corrente parla di un errore del protocollo; Susan Pancho e Dieter Gollmann, ai quali Anderson si dichiara vicino, vi vedono un mutamento delle ipotesi, perché l’articolo del 1978 supponeva che i partecipanti si comportassero correttamente e che gli attacchi venissero dall’esterno. Le due letture concordano sul fatto, e la seconda lo descrive nei termini della prima lezione dei Fondamenti: la proprietà è rimasta la stessa, ed è cambiato ciò che si concede all’avversario.

## L’ora nel biglietto {#ora}

Il rimedio suggerito dal paragone è ovvio: datare la lettera. Denning e Sacco proposero di includere nel biglietto l’istante $T$ in cui è stato composto, che $B$ confronta con il proprio orologio. Il controllo sostituisce i due messaggi finali. Kerberos, realizzato al Massachusetts Institute of Technology e descritto nel 1988, adotta la stessa soluzione, e vi aggiunge un messaggio con il quale $A$ dimostra di conoscere la chiave:

$$S \to A : \{T, K_{ab}, B, \{T, K_{ab}, A\}_{k_{BS}}\}_{k_{AS}}$$

$$A \to B : \{T, K_{ab}, A\}_{k_{BS}}, \{A, T\}_{K_{ab}}$$

$$B \to A : \{T\}_{K_{ab}}$$

```figura nome=biglietto
Lo scambio di Kerberos. In ambra i messaggi che A può aprire o comporre, in ghiaccio il server e il biglietto, che soltanto S e B possono aprire.
```

Nella forma completa il biglietto porta anche una scadenza, e i server sono due: uno verifica l’identità dell’utente all’inizio della giornata, l’altro concede i biglietti per i singoli servizi. Il laboratorio rappresenta l’ora con un valore noto a tutti, uguale per tutte le sessioni in corso e diverso da quello dell’esecuzione passata.

```esempio vista=beliefs
// Lo scambio centrale di Kerberos, con una vecchia chiave di sessione compromessa.

// I due partecipanti onesti.
agent A, B;
// Il server che concede i biglietti.
server S;
// L’ora corrente, nota a tutti, avversario compreso.
time T;
// La chiave di sessione, nuova a ogni richiesta.
key Kab by S;

// A chiede un biglietto per B.
A -> S : A, B;
// Il server consegna la chiave e il biglietto, entrambi con l’ora.
S -> A : {T, Kab, B, {T, Kab, A}shared(B, S)}shared(A, S);
// A inoltra il biglietto e dimostra di conoscere la chiave.
A -> B : {T, Kab, A}shared(B, S), {A, T}Kab;
// B dimostra di avere aperto il biglietto.
B -> A : {T}Kab;

// L’avversario ha registrato un’esecuzione passata e ne conosce la chiave.
leaked Kab;
// La chiave nuova rimane fra i due partecipanti.
secret Kab between A, B;
// Quando A conclude, B possiede la stessa chiave.
A authenticates B on Kab;
// Quando B conclude, A possiede la stessa chiave.
B authenticates A on Kab;
// Ogni accettazione di B corrisponde a una richiesta distinta di A.
B authenticates A on Kab once;
// Ciascun partecipante può svolgere il protocollo due volte.
sessions 2;
```
```uscita
secret Kab between A, B | nessuno
A authenticates B on Kab | nessuno
B authenticates A on Kab | nessuno
B authenticates A on Kab once | attacco 6
```

La chiave vecchia è diventata inutile, poiché il biglietto che la contiene reca un’ora passata. L’ultima proprietà resta falsa, e il lettore provi a indovinare perché prima di proseguire. Entro lo stesso istante l’avversario può consegnare due volte il messaggio di $A$, e $B$ lo accetta due volte: una data distingue ieri da oggi, e non distingue la prima copia di oggi dalla seconda. Poiché nella realtà l’istante è un intervallo di alcuni minuti, le realizzazioni di Kerberos conservano l’elenco dei messaggi ricevuti da poco e respingono i duplicati. La memoria che il nonce avrebbe reso superflua ritorna, limitata dalla durata dell’intervallo, che il problema in fondo alla pagina calcola.

## Ciò che ciascuno sa dell’altro {#conoscenza}

Al termine del protocollo del 1978 $B$ ha ricevuto la (6) e sa che $A$ possiede la chiave. $A$, che l’ha inviata, sa dalla (5) che $B$ la possiede, e ignora se la (6) sia arrivata: ignora dunque se $B$ sappia. Un messaggio di conferma trasferirebbe l’incertezza a $B$, e una conferma della conferma la riporterebbe ad $A$. Il lettore avrà già il sospetto che la scala non finisca. Il sospetto è fondato, e si può trasformare in un teorema.

**Proposizione.** Supponiamo che ogni messaggio possa andare perduto. Non esiste un protocollo nel quale $A$ e $B$ decidano se usare la chiave in modo che, in ogni esecuzione, la usino entrambi o nessuno dei due, che nessuno la usi se non arriva alcun messaggio, e che in qualche esecuzione la usino entrambi.

*Dimostrazione.* Se il protocollo esistesse, scegliamo, fra le esecuzioni in cui entrambi usano la chiave, una con il minimo numero $m$ di messaggi arrivati, dove $m \geq 1$ per la seconda condizione. Consideriamo l’esecuzione uguale alla precedente fino all’invio dell’ultimo messaggio arrivato, nella quale questo e tutti i successivi vanno perduti. Il mittente ha ricevuto in entrambe gli stessi messaggi, non può distinguerle e usa la chiave; per la prima condizione la usa anche l’altro. In questa esecuzione sono però arrivati $m - 1$ messaggi, contro la scelta di $m$. ∎

La dimostrazione è una discesa: da ogni esecuzione buona se ne ricava una più corta, e una successione di numeri naturali non può scendere per sempre. Joseph Halpern e Yoram Moses hanno mostrato nel 1990 che l’ostacolo è la **conoscenza comune**: perché due parti agiscano in accordo occorre che ciascuna sappia, sappia che l’altra sa, sappia che l’altra sa che essa sa, e così senza fine, e una rete che può perdere messaggi non produce mai questo stato. Ogni messaggio aggiunge un piano alla torre, e la torre non ha cima, come la regressione con cui la Tartaruga di Lewis Carroll costringe Achille ad aggiungere una premessa dopo l’altra. Un protocollo di autenticazione raggiunge soltanto un livello finito. Le proprietà del laboratorio rispettano il limite, perché ognuna riguarda uno solo dei partecipanti: quando $B$ conclude, $A$ ha fatto la propria parte.

## Significato e limiti del risultato {#limiti}

Il guadagno sul numero delle chiavi ha due contropartite. La prima è la posizione di $S$, che conosce tutte le chiavi di sessione, può leggere ogni conversazione e, se si arresta, impedisce che ne comincino di nuove. È una componente fidata nel senso preciso della parola, e l’assenza di attacchi vale finché si comporta bene; l’amico comune che scrive le lettere di presentazione potrebbe anche leggerle tutte. La seconda è l’orologio: con il nonce ciascuno si affidava a un numero generato da sé, con l’ora si affida a una misura che un altro può alterare, e chi riporta indietro l’orologio di $B$ rende di nuovo validi i biglietti di allora. È pericoloso anche un orologio in anticipo, come osservò Li Gong nel 1992: un messaggio datato nel futuro può essere trattenuto e consegnato quando il destinatario lo giudicherà recente, e rimettere l’orologio all’ora giusta non annulla i messaggi già inviati. La sincronizzazione va dunque protetta a sua volta, e il problema della fiducia, spostato dalla chiave all’orologio, ricomincia un livello più in basso.

Restano fuori dal modello le parole d’ordine degli utenti, dalle quali Kerberos ricava la chiave fra $A$ e il primo server. Se la parola è debole, un messaggio cifrato con quella chiave permette all’avversario di provare le parole più comuni per conto proprio, senza che la rete se ne accorga.

## Domanda: Che cosa vede il server {#server}

Un’organizzazione adotta il protocollo di Kerberos e teme che il server $S$, pur rispondendo correttamente a ogni richiesta, conservi una copia delle chiavi. Quale delle proprietà verificate nel secondo programma ne risente, e quale modifica dell’impianto toglierebbe a $S$ questa possibilità?

```risposta
Un server che risponde correttamente e conserva le chiavi lascia intatta l’autenticazione, perché i messaggi fra $A$ e $B$ sono ancora composti da loro. Viene meno la segretezza di $K_{ab}$ rispetto a $S$, e con essa quella di tutto ciò che i due si scrivono. Il programma non la dichiara: `secret Kab between A, B` riguarda l’avversario $E$, e il server è supposto onesto.

Per escludere $S$ occorre che la chiave nasca dai soli $A$ e $B$. È quanto ottiene lo scambio di Diffie e Hellman, nel quale ciascuno contribuisce con un numero che non trasmette, e al terzo si chiede soltanto di garantire a chi appartenga una chiave pubblica. La fiducia si riduce senza scomparire: un terzo disonesto può ancora attestare il falso, e in questo modo mettersi in mezzo, ma deve agire durante lo scambio e lascia una traccia.
```

## Problema: La finestra di validità {#finestra_ora}

Ogni orologio della rete si scosta dall’ora vera al più di $\delta$, e un messaggio impiega al più un tempo $D$ per arrivare. $A$ scrive in un messaggio l’ora $T$ del proprio orologio, e $B$ lo accetta se la differenza fra il proprio orologio e $T$ è compresa in un certo intervallo. Il lettore determini il più piccolo intervallo con il quale $B$ non respinge mai un messaggio legittimo; mostri per quanto tempo una copia viene ancora accettata; calcoli quanti messaggi $B$ deve ricordare se ne riceve 50 al secondo, con $\delta = 2$ minuti e $D = 1$ minuto.

```svolgimento
Sia $t_0$ l’istante vero dell’invio e $t_1$ quello dell’arrivo, con $0 \leq t_1 - t_0 \leq D$. L’ora scritta da $A$ è compresa fra $t_0 - \delta$ e $t_0 + \delta$, quella letta da $B$ fra $t_1 - \delta$ e $t_1 + \delta$. La differenza $d$ soddisfa perciò

$$-2\delta \leq d \leq D + 2\delta$$

e gli estremi si raggiungono entrambi, sicché l’intervallo non si può restringere. Con i valori dati è compreso fra $-4$ e $5$ minuti, e 5 minuti è anche lo scarto che Kerberos ammette quando non viene configurato altrimenti.

Una copia consegnata all’istante $t_2$ viene accettata soltanto se l’orologio di $B$ supera $T$ al più di $D + 2\delta$. Poiché quell’orologio segna almeno $t_2 - \delta$, e $T$ è al più $t_0 + \delta$, si ha

$$t_2 - t_0 \leq D + 4\delta$$

cioè 9 minuti.

$B$ può dimenticare un messaggio quando il proprio orologio supera $T + D + 2\delta$. Il messaggio può essergli giunto quando l’orologio segnava $T - 2\delta$, e il ricordo dura quindi al più $D + 4\delta = 540$ secondi. Con 50 messaggi al secondo occorre spazio per $50 \cdot 540 = 27000$ di essi.
```

## Esercizio: Freschezza senza orologio {#senza_ora}

Nel programma $B$ invia il proprio nonce prima di ogni altro messaggio, e tuttavia una vecchia chiave basta ancora a ingannarlo. Il lettore modifichi il protocollo in modo che $B$ riconosca un biglietto recente, senza ricorrere all’ora e senza aggiungere messaggi.

```inizio
// Un biglietto che B non sa datare, sebbene abbia posto la propria domanda all’inizio.

// I due partecipanti onesti.
agent A, B;
// Il server che genera la chiave.
server S;
// Il numero con cui A riconosce una risposta recente.
nonce Na by A;
// Il numero generato da B prima di ogni altro messaggio.
nonce Nb by B;
// La chiave di sessione.
key Kab by S;

// B comunica il proprio numero.
B -> A : Nb;
// A chiede una chiave per parlare con B.
A -> S : A, B, Na;
// Il server consegna la chiave e il biglietto.
S -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);
// A inoltra il biglietto e risponde a B.
A -> B : {Kab, A}shared(B, S), {Nb}Kab;

// L’avversario ha registrato un’esecuzione passata e ne conosce la chiave.
leaked Kab;
// La chiave accettata da B rimane segreta.
secret Kab between A, B;
// Quando B conclude, A ha risposto al suo numero.
B authenticates A on Nb;
```
```soluzione
// Un biglietto che contiene il numero di B, e che B riconosce come recente.

// I due partecipanti onesti.
agent A, B;
// Il server che genera la chiave.
server S;
// Il numero con cui A riconosce una risposta recente.
nonce Na by A;
// Il numero generato da B prima di ogni altro messaggio.
nonce Nb by B;
// La chiave di sessione.
key Kab by S;

// B comunica il proprio numero.
B -> A : Nb;
// A lo trasmette al server insieme alla richiesta.
A -> S : A, B, Na, Nb;
// Il server lo chiude nel biglietto.
S -> A : {Na, B, Kab, {Kab, A, Nb}shared(B, S)}shared(A, S);
// B ritrova nel biglietto il numero che ha generato.
A -> B : {Kab, A, Nb}shared(B, S), {Nb}Kab;

// L’avversario ha registrato un’esecuzione passata e ne conosce la chiave.
leaked Kab;
// La chiave accettata da B rimane segreta.
secret Kab between A, B;
// Quando B conclude, A ha risposto al suo numero.
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key Kab by S;
B -> A : Nb;
A -> S : A, B, Na, Nb;
S -> A : {Na, B, Nb, Kab, {Kab, A}shared(B, S)}shared(A, S);
A -> B : {Kab, A}shared(B, S), {Nb}Kab;
leaked Kab;
secret Kab between A, B;
B authenticates A on Nb;
```
```sbagliata
agent A, B;
server S;
nonce Na by A;
nonce Nb by B;
key Kab by S;
B -> A : Nb;
A -> S : A, B, Na;
S -> A : {Na, B, Kab, {Kab, A}shared(B, S)}shared(A, S);
A -> B : {Kab, A}shared(B, S), {A, B, Nb}Kab;
leaked Kab;
secret Kab between A, B;
B authenticates A on Nb;
```
```suggerimento
$B$ può fidarsi soltanto di ciò che il server ha chiuso per lui. Occorre che in quella parte vi sia qualcosa di recente per $B$.
```
```suggerimento
Il server conosce il numero di $B$ soltanto se $A$ glielo trasmette. Needham e Schroeder corressero il protocollo in questo modo nel 1987.
```
```regola messaggi=4
Il protocollo deve conservare quattro messaggi.
```
```regola vieta="\btime\b"
La soluzione non deve usare l’ora.
```
