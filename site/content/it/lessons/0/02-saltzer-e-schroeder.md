---
titolo: I principi di Saltzer e Schroeder
obiettivo: Riconoscere negli otto principi di Saltzer e Schroeder le idee di semplicità e di restrizione, esaminarne tre con un ragionamento, un programma e un calcolo, e usarli come gli autori li intendevano, cioè come avvertimenti.
simbolo: varco
fonti: J. H. Saltzer, M. D. Schroeder, The Protection of Information in Computer Systems, Proceedings of the IEEE 63 (9), 1975, §I.A.3 | M. Bishop, Computer Security: Art and Science, 2003, §§13.1–13.2 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §1.4 | R. E. Smith, A Contemporary Look at Saltzer and Schroeder’s 1975 Design Principles, 2012 | R. Anderson, Security Engineering, 3rd ed., 2020, §22.4.1.3 | A. Shamir, How to Share a Secret, 1979
---
Ecco un indovinello da portineria. Dobbiamo scrivere, per il custode di una biblioteca, l’elenco che decide chi può entrare. Possiamo elencare le persone ammesse, e respingere le altre; oppure elencare le persone escluse, e ammettere le altre. Supponiamo di dimenticare un nome. In quale dei due casi ce ne accorgeremo, e chi ce lo farà notare? Il lettore ci pensi un momento: la risposta contiene il primo degli otto principi di questa lezione, e un’idea che attraversa tutto il sito.

Nel settembre del 1975 Jerome Saltzer e Michael Schroeder, del MIT, pubblicarono sui *Proceedings of the IEEE* un lungo articolo introduttivo sulla protezione delle informazioni nei calcolatori. La prima parte raccoglie otto principi di progetto, che ampliano un elenco di cinque ricavato da Saltzer l’anno precedente dall’esperienza di Multics. Gli autori avvertono che i principi non rappresentano regole assolute e servono soprattutto come avvertimenti: un progetto che ne viola uno merita un esame più attento. Sono euristiche: da esse non si deriva un sistema sicuro, e con il loro aiuto ci si accorge di dove guardare. Secondo una rassegna di Richard Smith del 2012, i manuali che presentano un elenco di principi riportano di regola quello del 1975.

Presenteremo gli otto principi, ne esamineremo tre più da vicino, con un ragionamento, un programma e un calcolo, e vedremo perché possano entrare in conflitto fra loro.

## Otto principi {#principi}

| Principio | Che cosa chiede |
|---|---|
| Economia del meccanismo | un meccanismo piccolo e semplice, perché gli errori che aprono accessi indesiderati non si manifestano nell’uso normale e si trovano soltanto ispezionandolo |
| Impostazioni predefinite sicure | l’accesso si concede in base a un permesso esplicito, e in mancanza di questo è negato |
| Mediazione completa | ogni accesso a ogni oggetto viene controllato, anche durante l’avvio, il ripristino e la manutenzione |
| Progetto aperto | la protezione non dipende dall’ignoranza dell’avversario, e il segreto risiede nelle chiavi e nelle parole d’ordine |
| Separazione dei privilegi | un meccanismo che richiede due chiavi, affidate a persone diverse, è più robusto di uno che ne richiede una |
| Privilegio minimo | ogni programma e ogni utente opera con i soli privilegi che il compito richiede |
| Meccanismo comune minimo | i meccanismi condivisi da tutti gli utenti sono pochi, perché ciascuno è una possibile via per l’informazione |
| Accettabilità psicologica | l’interfaccia è facile da usare e corrisponde all’idea che l’utente si fa della protezione |

Gli autori aggiungono due principi che, a loro giudizio, si applicano soltanto in parte: il **fattore di lavoro**, che confronta il costo di aggirare un meccanismo con le risorse dell’avversario, e la **registrazione della compromissione**, che rinuncia a impedire una violazione e si limita a renderla visibile. Matt Bishop riconduce gli otto principi a due idee, la **semplicità** e la **restrizione**: la prima limita ciò che può andare storto, la seconda il potere di chi agisce.

## L’errore che si nota {#predefinite}

Torniamo all’indovinello. Saltzer e Schroeder attribuiscono a Edward Glaser, nel 1965, l’argomento a favore delle impostazioni predefinite sicure. Una politica stabilisce l’insieme $A$ delle coppie formate da un soggetto e da un oggetto per le quali l’accesso è ammesso. Chi la realizza può elencare le coppie di $A$ e negare le altre, oppure elencare le coppie escluse e ammettere le altre. Supponiamo che nell’elenco manchi per errore una coppia. Nel primo caso viene negato un accesso lecito, nel secondo viene concesso un accesso vietato.

Le due conseguenze differiscono per chi le osserva, e qui sta la risposta. L’accesso negato colpisce un utente legittimo, che ha interesse a segnalarlo, e l’errore viene corretto presto. L’accesso concesso si manifesta soltanto a chi tenta ciò che è vietato, di regola l’avversario, che non ha motivo di segnalarlo, e nell’uso normale resta invisibile. È l’asimmetria della lezione precedente applicata agli errori di chi progetta: l’assenza di segnalazioni dice qualcosa sugli errori del primo tipo e quasi nulla su quelli del secondo. Un sistema, in altre parole, riceve notizia dei propri difetti soltanto da chi ha interesse a dargliela.

La stessa scelta decide la sorte di un oggetto nuovo. Con l’elenco dei permessi esso resta inaccessibile finché qualcuno non concede un diritto; con l’elenco delle esclusioni è accessibile a tutti finché qualcuno non pensa a escluderli.

## Controllare ogni accesso {#mediazione}

La mediazione completa riguarda in particolare l’esito di un controllo conservato per usarlo in seguito. Per Saltzer e Schroeder ogni proposta di questo genere va esaminata con sospetto, e quando l’autorità cambia gli esiti conservati vanno aggiornati in modo sistematico. Bishop ne dà un esempio nei sistemi Unix. Un processo che apre un file riceve, se ha il permesso, un **descrittore**, e le letture successive presentano il descrittore senza altri controlli. Se il proprietario toglie il permesso dopo l’apertura, il processo continua a leggere. Il descrittore è una fotografia del permesso scattata all’apertura, e una fotografia non invecchia insieme al suo soggetto.

Il linguaggio dei permessi descrive la situazione con quattro diritti, e la ricerca trova la violazione.

```esempio
// Un processo apre un file, il proprietario gli toglie il permesso, e il processo continua a leggere.

// Il proprietario del file e il processo.
subject owner, proc;
// Il file.
object diary;
// Possedere, poter leggere, avere un descrittore aperto, avere letto dopo l’ultima revoca.
right owns, reads, holds, saw;

// Il proprietario possiede il file.
owner owns diary;
// All’inizio il processo può leggere il file.
proc reads diary;

// Il permesso si controlla all’apertura, e il descrittore ne conserva l’esito.
command open(p, f)
  if p reads f
  then p holds f;
// La lettura presenta il descrittore e non controlla altro.
command read(p, f)
  if p holds f
  then p saw f;
// Il proprietario toglie il permesso, e le letture precedenti non contano più.
command revoke(o, p, f)
  if o owns f
  then not p reads f and not p saw f;

// Nessuno legge il file senza il permesso.
never p saw f and not p reads f;
// Chi ha il permesso può leggere.
possible p saw f;
// Il permesso si può togliere a un processo che ha già aperto il file.
possible p holds f and not p reads f;
```
```uscita
never p saw f and not p reads f | violazione 3
possible p saw f | possibile 2
possible p holds f and not p reads f | possibile 2
```

Il processo apre il file, il proprietario revoca il permesso e il processo legge. La terza proprietà mostra che la revoca riesce: la matrice è aggiornata, e il descrittore la ignora. Controllare il permesso a ogni lettura ha un costo, e Stallings e Brown osservano che i sistemi di archivi lo pagano raramente; l’esercizio chiede di farlo. Lo stesso principio richiede un modo sicuro di stabilire da chi provenga ogni richiesta, problema che il modulo 2 affronterà.

## Restringere {#restrizione}

Il privilegio minimo ha per Saltzer e Schroeder due vantaggi: limita i danni di un incidente o di un errore, e riduce le interazioni fra i programmi privilegiati, sicché quando un privilegio viene usato male i programmi da esaminare sono pochi. La regola militare del bisogno di sapere ne è un caso. Applicarlo richiede diritti abbastanza fini. Bishop osserva che in Unix l’utente root sfugge a ogni controllo, e che chi esegue le copie di sicurezza con i suoi poteri può quindi anche cancellare i file: chi deve soltanto fotocopiare l’archivio riceve, insieme alla fotocopiatrice, il fiammifero. Anderson riferisce che sui telefoni Android una parte non piccola degli sviluppatori chiede più permessi di quanti ne servano, per ignoranza o per confusione.

La separazione dei privilegi, che gli autori attribuiscono a Roger Needham, nel 1973, fa dipendere un accesso da due condizioni, come le due chiavi di una cassetta di sicurezza o i due ufficiali che devono concordare il lancio di un’arma nucleare. Le chiavi si possono affidare a persone diverse, e allora nessun singolo errore, inganno o tradimento basta più. È la divisione dei compiti della lezione su Clark e Wilson, e il problema in fondo alla pagina ne misura il guadagno e il costo. Stallings e Brown registrano per lo stesso nome un secondo significato: dividere un programma in parti, ciascuna con i soli privilegi del proprio compito.

## Meccanismi piccoli e non condivisi {#semplice}

L’economia del meccanismo nasce da un’osservazione dei due autori: un errore che concede un accesso indebito non disturba chi usa il sistema in modo normale, e si trova soltanto esaminando il meccanismo riga per riga, cosa possibile se il meccanismo è piccolo. Bishop mostra che il pericolo maggiore sta nelle interfacce fra le parti, e il suo esempio merita di essere raccontato con calma, perché contiene un simbolo con due significati. Il programma di posta sendmail leggeva la propria configurazione da un file compilato a partire da un testo, e si fidava dei controlli del compilatore. Se questo accettava come utente predefinito un nome, come `daemon`, mentre sendmail si aspettava un numero, la conversione del nome falliva e restituiva 0, che in Unix è il numero dell’amministratore: la posta veniva consegnata con i suoi poteri. Lo stesso zero significava «conversione fallita» al livello della funzione che lo produceva e «amministratore» al livello del sistema che lo riceveva. Ciascuna parte era corretta secondo le proprie ipotesi, e l’errore stava nella differenza fra esse.

Il meccanismo comune minimo riguarda ciò che più utenti condividono. Fra una funzione inserita nel nucleo del sistema, comune a tutti, e una procedura di libreria, che ciascuno usa come propria, Saltzer e Schroeder raccomandano la seconda: chi non è soddisfatto della sua verifica può sostituirla o farne a meno, mentre un meccanismo comune deve soddisfare ogni utente. Un meccanismo condiviso è inoltre una possibile via fra gli utenti, anche quando nessuno l’ha prevista. La memoria cache del processore, comune ai programmi che girano sulla stessa macchina, è il canale degli attacchi che il modulo 3 esaminerà.

## Ciò che resta segreto {#aperto}

Il progetto aperto corrisponde per i calcolatori alla regola che Auguste Kerckhoffs pose nel 1883 per i cifrari militari, e che la parte Origini esaminerà: il sistema deve poter cadere nelle mani del nemico senza danno. Bishop ne ricorda una violazione. Il sistema CSS, che proteggeva dalla copia i film su DVD, teneva segreto il proprio algoritmo; nel 1999 un gruppo norvegese lo ricostruì da un programma di riproduzione che conteneva una chiave in chiaro, e da allora ogni disco poté essere decifrato. Un algoritmo segreto è un segreto che viaggia dentro ogni copia del programma, e quindi un segreto distribuito in milioni di esemplari.

Il fattore di lavoro trasforma un segreto in un costo. L’esempio dei due autori è una parola d’ordine di quattro lettere: le combinazioni sono $26^4 = 456\,976$, troppe per chi deve digitarle a un terminale e poche per un programma che ne prova un milione al secondo, al quale basta meno di mezzo secondo. La lezione sul rischio riprenderà il confronto fra il costo dell’attacco e il valore di ciò che si protegge. La registrazione della compromissione corrisponde invece al registro, al quale si può soltanto aggiungere, richiesto da Clark e Wilson.

## Significato e limiti {#limiti}

I principi non sono teoremi, e alcuni si contraddicono. La mediazione completa chiede di ripetere i controlli, l’economia del meccanismo di contenerli; il privilegio minimo chiede di concedere i diritti uno alla volta, l’accettabilità psicologica di non interrompere troppo spesso chi lavora, come mostra la domanda in fondo alla pagina. Regole che si contraddicono funzionano come forze che tirano in direzioni diverse, e il progetto è il punto di equilibrio che chi progetta sceglie. Per questo gli autori li presentarono come avvertimenti.

Anche la loro fortuna è stata disuguale. Secondo Smith il privilegio minimo, le impostazioni predefinite sicure e la separazione dei privilegi sono entrati nella pratica comune; l’economia del meccanismo ha trovato poco spazio in un mercato che chiede funzioni nuove, e la mediazione completa è stata erosa dalla distribuzione dei sistemi in rete. La maggior parte dei principi passò nei criteri di valutazione del Dipartimento della Difesa statunitense, pubblicati nel 1985 e noti come Libro arancione. Il modulo 2 ritroverà due di essi nel monitor di riferimento, che deve intervenire a ogni accesso ed essere abbastanza piccolo da poter essere verificato.

## Esercizio: Un permesso revocato {#revoca}

Il lettore modifichi il programma della mediazione in modo che nessuno legga il file senza permesso e che chi ha il permesso possa leggere. Il descrittore appartiene al processo, e il proprietario del file non lo può chiudere: la revoca deve lasciarlo aperto.

```inizio
// Un processo apre un file, il proprietario gli toglie il permesso, e il processo continua a leggere.
subject owner, proc;
object diary;
right owns, reads, holds, saw;

owner owns diary;
proc reads diary;

command open(p, f)
  if p reads f
  then p holds f;
command read(p, f)
  if p holds f
  then p saw f;
command revoke(o, p, f)
  if o owns f
  then not p reads f and not p saw f;

never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```soluzione
// Ogni lettura controlla il permesso attuale, oltre al descrittore.

// Il proprietario, il processo, il file e i diritti di prima.
subject owner, proc;
object diary;
right owns, reads, holds, saw;

// Il proprietario possiede il file.
owner owns diary;
// All’inizio il processo può leggere il file.
proc reads diary;

// L’apertura controlla il permesso e consegna il descrittore.
command open(p, f)
  if p reads f
  then p holds f;
// La lettura chiede il descrittore e, di nuovo, il permesso.
command read(p, f)
  if p holds f and p reads f
  then p saw f;
// La revoca toglie il permesso e lascia aperto il descrittore.
command revoke(o, p, f)
  if o owns f
  then not p reads f and not p saw f;

// Le tre proprietà sono rispettate.
never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```sbagliata
subject owner, proc;
object diary;
right owns, reads, holds, saw;
owner owns diary;
proc reads diary;
command open(p, f) if p reads f then p holds f;
command read(p, f) if p holds f then p saw f;
command revoke(o, p, f) if o owns f then not p reads f and not p holds f and not p saw f;
never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```sbagliata
subject owner, proc;
object diary;
right owns, reads, holds, saw;
owner owns diary;
proc reads diary;
command open(p, f) if p reads f then p holds f;
command read(p, f) if p holds f then p saw f;
command revoke(o, p, f) if o owns f and not p holds f then not p reads f and not p saw f;
never p saw f and not p reads f;
possible p saw f;
possible p holds f and not p reads f;
```
```suggerimento
Il descrittore conserva l’esito di un controllo eseguito all’apertura. Conviene cercare il comando che dovrebbe ripeterlo.
```
```suggerimento
Chiudere il descrittore o rifiutare la revoca di un file aperto rende irraggiungibile la terza proprietà. Resta da cambiare la condizione della lettura.
```

## Domanda: Tutti i permessi all’installazione {#consenso}

Nelle prime versioni di Android un’applicazione dichiarava i diritti di cui aveva bisogno, e l’utente, per usarla, doveva approvarli tutti al momento dell’installazione. Quali principi lo schema rispettava in apparenza, quale violava, e quale limite ha il rimedio adottato in seguito?

```risposta
In apparenza rispettava le impostazioni predefinite sicure e il privilegio minimo: nessun accesso senza un permesso esplicito, e ogni permesso deciso dall’utente. Violava l’accettabilità psicologica. La decisione arrivava quando l’utente voleva soltanto installare, era tutta o niente e riguardava diritti che non sapeva valutare. Anderson riferisce che nel 2012 soltanto il 17 per cento degli utenti prestava attenzione durante l’installazione, e il 3 per cento sapeva rispondere a domande elementari su ciò che accadeva. Un permesso approvato per abitudine non limita nulla, e il privilegio minimo restava sulla carta.

Nel 2015 Android 6 passò a chiedere l’approvazione al primo uso di una risorsa, quando la richiesta ha un senso per chi la riceve. Il rimedio ha un limite opposto: richieste troppo frequenti producono la stessa abitudine. Fra i due principi non esiste un punto che li soddisfi entrambi del tutto, e chi progetta deve scegliere dove fermarsi.
```

## Problema: Due chiavi su tre {#soglia}

Un’operazione delicata richiede chiavi affidate a persone diverse. Ciascuna persona, indipendentemente dalle altre, è disposta ad abusare della propria chiave con probabilità $p$ ed è disponibile quando serve con probabilità $q$. Si confrontino tre schemi: una chiave sola, due chiavi entrambe necessarie, due chiavi qualsiasi fra tre. Per ciascuno il lettore calcoli, con $p = 0{,}05$ e $q = 0{,}9$, la probabilità che l’operazione possa essere compiuta abusivamente e quella che possa essere compiuta quando serve. Dimostri poi che il terzo schema migliora entrambe rispetto al primo ogni volta che $p < 1/2$ e $q > 1/2$, e dica quale ipotesi rende possibile il risultato.

```svolgimento
**Le probabilità.** Con una chiave le due probabilità sono $p$ e $q$. Con due chiavi necessarie occorrono entrambe le persone, e le probabilità sono $p^2$ e $q^2$. Con due chiavi su tre basta che almeno due persone su tre si trovino nella condizione richiesta; per una probabilità $x$ si ha

$$f(x) = 3x^2(1 - x) + x^3 = 3x^2 - 2x^3$$

| Schema | Abuso | Disponibilità |
|---|---|---|
| una chiave | $0{,}05$ | $0{,}9$ |
| due chiavi su due | $0{,}0025$ | $0{,}81$ |
| due chiavi su tre | $0{,}00725$ | $0{,}972$ |

La seconda riga divide per venti la probabilità di abuso e fa perdere un’occasione su dieci di quelle in cui l’operazione si poteva compiere. La terza la divide per quasi sette e aumenta la disponibilità.

**Il confronto.** Si ha

$$f(x) - x = x\,(1 - x)\,(2x - 1)$$

e per $0 < x < 1$ i primi due fattori sono positivi. Quindi $f(x) < x$ quando $x < 1/2$ e $f(x) > x$ quando $x > 1/2$. Con $x = p < 1/2$ l’abuso diventa meno probabile, con $x = q > 1/2$ la disponibilità cresce. La stessa funzione allontana dunque i valori piccoli verso zero e quelli grandi verso uno, come una lente che rende più nette le immagini sfocate. John von Neumann la usò nel 1956 per costruire circuiti affidabili da componenti inaffidabili, con un organo che prende la maggioranza di tre ingressi.

**L’ipotesi.** Il calcolo moltiplica le probabilità, e cioè suppone che le tre persone siano indipendenti. Un avversario che può corromperle o costringerle tutte insieme, oppure un unico evento che le rende tutte irraggiungibili, come un guasto nell’edificio in cui lavorano, annulla il vantaggio: è l’ipotesi di cui parla la prima lezione, e va dichiarata. Adi Shamir mostrò nel 1979 come dividere una chiave in $n$ parti, delle quali $k$ qualsiasi bastano a ricostruirla e $k - 1$ non rivelano nulla.
```
