---
titolo: La non interferenza
obiettivo: Definire la riservatezza attraverso ciò che un osservatore può notare, ricavarne un controllo che per i sistemi finiti dà sempre risposta, e dimostrare che nessuna condizione sulle singole esecuzioni la può sostituire.
simbolo: confronto
fonti: J. A. Goguen, J. Meseguer, Security Policies and Security Models, 1982 | J. A. Goguen, J. Meseguer, Unwinding and Inference Control, 1984 | D. McCullough, Non-Interference and the Composability of Security Properties, 1988 | J. McDermott, S. Jajodia, Orange Locking: Channel-Free Database Concurrency Control via Locking, 1992 | J. Rushby, Noninterference, Transitivity, and Channel-Control Security Policies, 1992 | M. R. Clarkson, F. B. Schneider, Hyperproperties, 2010 | G. Barthe, P. R. D’Argenio, T. Rezk, Secure Information Flow by Self-Composition, 2011 | S. Eggert, R. van der Meyden, H. Schnoor, T. Wilke, The Complexity of Intransitive Noninterference, 2011 | M. Bishop, Computer Security: Art and Science, 2003, §§8.1–8.2
---
Che cosa vuol dire che una persona non ha appreso nulla da un’altra? La risposta di questa lezione è controfattuale. Bruno non apprende nulla da Anna se il mondo, visto da lui, sarebbe esattamente lo stesso in un universo in cui Anna non avesse mai fatto nulla; e la sicurezza diventa un confronto fra il mondo che c’è e quello che ci sarebbe stato.

I modelli esaminati finora controllano gli accessi: stabiliscono chi può leggere e chi può scrivere, e ne deducono dove un’informazione possa arrivare. La seconda lezione ha segnalato un caso che sfugge a questo controllo, nel quale un messaggio di errore rivela l’esistenza di un documento segreto. L’informazione passa, e fra gli accessi registrati non compare nulla.

Nel 1982 Joseph Goguen e José Meseguer proposero di cominciare dall’altro capo, cioè da quello che una persona riceve dal sistema, e di chiedere che non cambi qualunque cosa facciano coloro dai quali essa non deve apprendere nulla. La lezione espone la definizione; ne ricava un controllo da eseguire un comando alla volta; dimostra infine ciò che nella seconda lezione era stato annunciato, che cioè questa proprietà si riconosce soltanto confrontando fra loro più esecuzioni.

## Un documento conteso {#conteso}

Anna lavora al livello segreto, Bruno a quello riservato, e un documento riservato serve a entrambi: Anna lo legge, Bruno lo aggiorna. Le due operazioni rispettano le proprietà di Bell e LaPadula, perché Anna legge più in basso e Bruno scrive al proprio livello. Affinché il testo non cambi durante la lettura, il sistema blocca il documento quando Anna lo apre e lo libera quando lo chiude. Una richiesta di scrittura riceve la risposta `fatto` se il documento è libero, `occupato` se è aperto.

L’avversario è un programma avviato da Anna, un cavallo di Troia che conosce un segreto e lo vuole consegnare a Bruno. Per trasmettere la cifra 1 apre il documento, per trasmettere 0 lo lascia chiuso; Bruno tenta una scrittura a intervalli convenuti, e nelle risposte legge il segreto una cifra alla volta. Ogni accesso è lecito, e nessun contenuto è sceso di livello. Un mezzo che trasporta informazione senza essere stato previsto a questo scopo si chiama **canale nascosto**.

```figura nome=confronto
La stessa successione di comandi in due esecuzioni, a sinistra per intero e a destra senza i comandi di Anna. L’involucro trasparente indica il blocco, le parole davanti a Bruno la risposta che ha ricevuto. In rosso la risposta che nell’altra esecuzione è diversa. Negli ultimi due momenti il lettore cede il passo.
```

## La definizione {#definizione}

Un sistema è descritto da una **macchina**, con un insieme di stati, uno stato iniziale e un insieme di comandi, ciascuno dei quali appartiene a una persona. Il comando $a$ porta dallo stato $q$ a uno stato determinato, che si indica con $q \cdot a$. Un comando di Bruno riceve inoltre una **risposta**, che dipende dal comando e dallo stato in cui viene dato. Si suppone che ogni stato si raggiunga da quello iniziale, dato che gli altri si possono togliere.

Data una successione $w$ di comandi, $v(w)$ indica le risposte che Bruno ne riceve, nell’ordine, e $p(w)$ la successione che resta togliendo i comandi di Anna.

**Definizione.** Anna **non interferisce** con Bruno se per ogni successione $w$

$$v(w) = v(p(w))$$

Bruno riceve cioè le risposte che avrebbe ricevuto se Anna non avesse fatto nulla. Tutte le successioni che differiscono soltanto per i comandi di Anna gli appaiono uguali, e nessun calcolo compiuto sulle risposte gli permette di distinguerle, per quanto egli conosca il sistema. Nel documento conteso basta un caso a smentire la condizione: se $w$ è formata dall’apertura e da una scrittura, $v(w)$ contiene `occupato` e $v(p(w))$ contiene `fatto`.

La definizione non nomina documenti, letture o livelli, e si applica a ogni coppia di persone fra le quali l’informazione non debba passare. Vale anche per l’integrità: come nel modello di Biba si scambiano le parti, e si chiede che chi non è fidato non interferisca con chi si affida al sistema.

## Un comando alla volta {#svolgimento}

Le successioni sono infinite, e la definizione non dice come controllarle. Occorre una condizione sui singoli comandi, come quella che il teorema fondamentale fornisce per gli stati sicuri.

**Proposizione 1.** Sia $\sim$ una relazione di equivalenza fra gli stati con le tre proprietà seguenti.

- Se $q \sim q'$, ogni comando di Bruno riceve la stessa risposta in $q$ e in $q'$.
- Se $q \sim q'$ e $b$ è un comando di Bruno, allora $q \cdot b \sim q' \cdot b$.
- Se $a$ è un comando di Anna, allora $q \sim q \cdot a$ per ogni stato $q$.

Allora Anna non interferisce con Bruno.

*Dimostrazione.* Siano $q$ lo stato raggiunto con $w$ e $q'$ quello raggiunto con $p(w)$. Si dimostra per induzione sulla lunghezza di $w$ che $q \sim q'$ e che le risposte ricevute sono le stesse. Se $w$ è vuota i due stati coincidono. Se a $w$ si aggiunge un comando di Bruno, lo si aggiunge anche a $p(w)$: la prima proprietà dà la stessa risposta, la seconda due stati equivalenti. Se si aggiunge un comando $a$ di Anna, $p(w)$ non cambia, e la terza proprietà dà $q \cdot a \sim q \sim q'$. ∎

Il risultato si chiama **teorema di svolgimento**, e risale a un articolo di Goguen e Meseguer del 1984; la forma qui adottata è vicina a quella di Rushby. La relazione dice quali stati Bruno non sa distinguere, e trovarla è compito di chi progetta il sistema. La proposizione seguente mostra che, se la condizione è rispettata, una relazione adatta esiste sempre, e che nel caso finito la si può calcolare. Si scriva $q \approx q'$ quando ogni successione di soli comandi di Bruno riceve le stesse risposte a partire da $q$ e a partire da $q'$.

**Proposizione 2.** Anna non interferisce con Bruno se e solo se $q \approx q \cdot a$ per ogni stato $q$ e per ogni comando $a$ di Anna. Se gli stati sono $n$, lo si accerta esaminando al più $n^2$ coppie.

*Dimostrazione.* La relazione $\approx$ è un’equivalenza e possiede le prime due proprietà: una successione che distinguesse $q \cdot b$ da $q' \cdot b$, preceduta da $b$, distinguerebbe $q$ da $q'$. Se possiede anche la terza, la Proposizione 1 dà la non interferenza. Viceversa, Anna non interferisca con Bruno; lo stato $q$ sia raggiunto con $w$, e $u$ sia una successione di comandi di Bruno. Poiché $p(wau) = p(wu)$, le risposte a $wau$ sono quelle a $wu$, e in particolare coincidono quelle date a $u$, che partono nel primo caso da $q \cdot a$ e nel secondo da $q$.

Per la seconda parte si comincia dalle coppie $(q, q \cdot a)$, e da ogni coppia si ottengono le altre eseguendo su entrambi gli stati lo stesso comando di Bruno. Le coppie sono al più $n^2$, e l’esame termina. La condizione è falsa se e solo se in una di esse un comando di Bruno riceve due risposte diverse. ∎

Per la matrice degli accessi la domanda corrispondente era indecidibile, perché i comandi potevano creare soggetti senza limite. Qui il numero degli stati è fissato, e la risposta si ottiene in un tempo che cresce come un polinomio. Se gli stati possono essere infiniti la questione torna indecidibile: basta una macchina che riveli a Bruno l’azione di Anna soltanto dopo che un programma dato si è fermato.

## Cedere il passo {#passo}

Il documento conteso si corregge stabilendo che sia il lettore ad attendere. Quando Bruno chiede di scrivere mentre Anna legge, la scrittura è accolta, la lettura viene interrotta, e Anna deve ricominciarla. Bruno riceve sempre `fatto`, e la relazione che dichiara equivalenti tutti gli stati ha le tre proprietà. L’informazione passa ora da Bruno ad Anna, che apprende dell’avvenuta scrittura, e questa direzione è permessa.

Regole di questo genere sono state studiate per le basi di dati che contengono livelli diversi. Nei blocchi descritti nel 1992 da McDermott e Jajodia una lettura dall’alto non ritarda mai una scrittura dal basso, e il blocco di chi legge si trasforma in un segnale che la lettura va ripetuta. Il costo ricade su chi lavora al livello più alto, che in alcune varianti può dover ricominciare un numero illimitato di volte.

## Una proprietà di più esecuzioni {#iperproprieta}

La seconda lezione ha dimostrato che nessun insieme di stati caratterizza la riservatezza. Per la non interferenza si può dire di più. Di ogni esecuzione si registrino i comandi e le risposte date a Bruno.

**Proposizione 3.** Nessun insieme $E$ di esecuzioni è tale che un sistema soddisfi la non interferenza se e solo se tutte le sue esecuzioni appartengono a $E$.

*Dimostrazione.* Si supponga che $E$ esista, e sia $r$ un’esecuzione qualunque del documento conteso. Si consideri un secondo sistema, che accetta gli stessi comandi, dà al primo comando di Bruno la prima delle risposte che compaiono in $r$, al secondo la seconda e così via, e risponde sempre `fatto` quando queste sono esaurite. Le sue risposte dipendono soltanto da quanti comandi Bruno ha dato, e la non interferenza è soddisfatta; tutte le sue esecuzioni appartengono quindi a $E$, e fra queste vi è $r$. Poiché $r$ era qualunque, ogni esecuzione del documento conteso appartiene a $E$, e anch’esso dovrebbe soddisfare la non interferenza, il che è falso. ∎

La risposta `occupato` non rivela nulla in un sistema che la dia comunque; rivela qualcosa in uno che, senza Anna, avrebbe risposto altrimenti. Il lettore ritroverà qui la cassaforte della prima lezione dei Fondamenti, con le sue risposte innocenti una per una e rivelatrici tutte insieme. Ne segue che un controllo il quale osservi un’esecuzione mentre si svolge, e la fermi quando esce da un insieme consentito, non può imporre esattamente questa proprietà. Può imporre una condizione più severa, ed è ciò che fa il modello di Bell e LaPadula. Rushby dimostrò che le sue regole sono sufficienti quando le risposte e gli effetti di un comando dipendono soltanto da oggetti che chi lo dà può leggere, e il comando modifica soltanto oggetti in cui può scrivere. Nel documento conteso l’oggetto trascurato è il blocco: Anna lo modifica e Bruno ne apprende il valore, e nessun livello assegnato al blocco permette entrambe le cose.

Le proprietà che riguardano insiemi di esecuzioni sono state chiamate **iperproprietà** da Clarkson e Schneider. La non interferenza è fra le più semplici, perché a smentirla bastano due esecuzioni. Queste si possono svolgere affiancate, in un sistema composto da due copie del primo, e la domanda diventa se si possa raggiungere uno stato in cui le risposte differiscono: è la forma delle domande che il laboratorio sa trattare.

Il trucco merita un commento: per parlare di due esecuzioni le si mette fianco a fianco dentro un’unica esecuzione più grande, e una domanda su insiemi di esecuzioni scende al livello di una domanda su una sola, al prezzo di raddoppiare il sistema. Nel programma il documento compare due volte. In `real` agiscono Anna e Bruno, in `purged` soltanto Bruno, e in ciascuna copia Bruno fa la stessa richiesta. Le copie non hanno nulla in comune, sicché non importa quale proceda per prima.

```esempio
// Lo stesso documento in due copie: nella prima agisce anche Anna, nella seconda soltanto Bruno.

// Anna lavora al livello segreto, Bruno a quello riservato.
subject anna, bruno;
// Il documento nell’esecuzione intera, e in quella senza i comandi di Anna.
object real, purged;
// Avere il permesso di consultare e di modificare, stare leggendo, avere scritto, essere stato respinto.
right views, edits, reads, wrote, refused;

// Anna può agire soltanto nella prima copia.
anna views real;
// Bruno agisce in entrambe.
bruno edits real, purged;

// Chi può consultare il documento lo apre.
command open(p, f)
  if p views f
  then p reads f;
// Chi vuole scrivere mentre qualcuno legge viene respinto.
command refuse(p, q, f)
  if p edits f
  and q reads f
  and not p wrote f
  then p refused f;
// Se Anna non sta leggendo, la richiesta di scrivere è accolta.
command write(p, f)
  if p edits f
  and not anna reads f
  and not p refused f
  then p wrote f;

// Bruno non deve essere respinto dove, senza Anna, sarebbe stato accolto.
never bruno refused real
  and bruno wrote purged;
// Non deve accadere neppure il contrario.
never bruno wrote real
  and bruno refused purged;
```
```uscita
never bruno refused real and bruno wrote purged | violazione 3
never bruno wrote real and bruno refused purged | nessuna
```

## Significato e limiti {#limiti}

La definizione comprende i canali nascosti insieme agli altri, purché le risposte della macchina contengano tutto ciò che si può osservare. Ne derivano i suoi limiti.

- **Il tempo.** Se Bruno misura quanto attende, la durata fa parte della risposta e va scritta nella macchina. Una descrizione che la trascuri può soddisfare la condizione, mentre il sistema reale trasmette; dei canali di questo tipo si occuperà il modulo 3.
- **La severità.** Un sistema che cifra un messaggio di Anna e lo consegna a Bruno viola la condizione, perché il testo cifrato dipende dal messaggio. Lo stesso vale per una declassificazione. Per questi casi Rushby e altri hanno studiato politiche nelle quali l’informazione può scendere soltanto attraverso un intermediario stabilito.
- **La scelta e la composizione.** Se il sistema può reagire a uno stesso comando in più modi, la definizione va estesa, e le estensioni proposte non sono equivalenti. McCullough mostrò inoltre che unendo sistemi che la soddisfano se ne può ottenere uno che la viola, quando i messaggi in attesa occupano uno spazio limitato.

La lezione seguente applica la stessa definizione ai programmi, e mostra come un compilatore la possa garantire esaminandone il testo.

## Esercizio: Il lettore cede il passo {#passo_ceduto}

Il programma contiene le due copie del documento, un diritto `stopped`, che ricorda la lettura interrotta, e tre proprietà in più: Anna non deve leggere un documento che è stato cambiato, la scrittura di Bruno deve poter interrompere la sua lettura, e deve restare possibile anche dove Anna è assente. Il lettore corregga i comandi in modo che tutte le proprietà siano rispettate.

```inizio
// Bruno viene respinto quando Anna legge.
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;

anna views real;
bruno edits real, purged;

command open(p, f)
  if p views f
  and not bruno wrote f
  then p reads f;
command refuse(p, q, f)
  if p edits f
  and q reads f
  and not p wrote f
  then p refused f;
command write(p, f)
  if p edits f
  and not anna reads f
  and not p refused f
  then p wrote f;

never bruno refused real
  and bruno wrote purged;
never bruno wrote real
  and bruno refused purged;
never anna reads f
  and bruno wrote f;
possible anna stopped real
  and bruno wrote real;
possible bruno wrote purged;
```
```soluzione
// Bruno scrive sempre; se Anna sta leggendo, la lettura si interrompe.

// Le persone, le due copie e i diritti di prima.
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
// Anna può agire soltanto nella prima copia.
anna views real;
// Bruno agisce in entrambe.
bruno edits real, purged;

// Chi può consultare il documento lo apre, finché non è cambiato.
command open(p, f)
  if p views f
  and not bruno wrote f
  then p reads f;
// Il documento è libero, e Bruno scrive.
command write(p, f)
  if p edits f
  and not anna reads f
  then p wrote f;
// Il documento è aperto: Bruno scrive, e chi leggeva viene avvertito che deve ricominciare.
command overtake(p, q, f)
  if p edits f
  and q reads f
  then p wrote f
  and not q reads f
  and q stopped f;

// Le cinque proprietà sono rispettate.
never bruno refused real
  and bruno wrote purged;
never bruno wrote real
  and bruno refused purged;
never anna reads f
  and bruno wrote f;
possible anna stopped real
  and bruno wrote real;
possible bruno wrote purged;
```
```sbagliata
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
anna views real;
bruno edits real, purged;
command open(p, f) if p views f and not bruno wrote f then p reads f;
command write(p, f) if p edits f and not anna reads f then p wrote f;
never bruno refused real and bruno wrote purged;
never bruno wrote real and bruno refused purged;
never anna reads f and bruno wrote f;
possible anna stopped real and bruno wrote real;
possible bruno wrote purged;
```
```sbagliata
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
anna views real;
bruno edits real, purged;
command open(p, f) if p views f and not bruno wrote f then p reads f;
command write(p, f) if p edits f then p wrote f and anna stopped f;
never bruno refused real and bruno wrote purged;
never bruno wrote real and bruno refused purged;
never anna reads f and bruno wrote f;
possible anna stopped real and bruno wrote real;
possible bruno wrote purged;
```
```sbagliata
subject anna, bruno;
object real, purged;
right views, edits, reads, stopped, wrote, refused;
anna views real;
bruno edits real;
command open(p, f) if p views f and not bruno wrote f then p reads f;
command refuse(p, q, f) if p edits f and q reads f and not p wrote f then p refused f;
command overtake(p, q, f) if p edits f and q reads f then p wrote f and not q reads f and q stopped f;
never bruno refused real and bruno wrote purged;
never bruno wrote real and bruno refused purged;
never anna reads f and bruno wrote f;
possible anna stopped real and bruno wrote real;
possible bruno wrote purged;
```
```suggerimento
Finché esiste una regola che respinge Bruno quando Anna legge, la prima proprietà è violata. Togliere soltanto quella regola lascerebbe Bruno in attesa, e l’attesa è a sua volta una risposta.
```
```suggerimento
Al posto di `refuse` si scriva un comando con le stesse variabili, per il documento che `q` sta leggendo: deve inserire `p wrote f` e `q stopped f`, e togliere `q reads f`.
```

## Domanda: Un messaggio cifrato {#cifrato}

Anna affida un messaggio al sistema, che lo cifra e lo trasmette su una rete osservata da Bruno. Perché la non interferenza è violata, che cosa apprende Bruno anche se la cifratura è inviolabile, e in quali modi si può precisare la garanzia che si desidera?

```risposta
Se Anna non invia nulla, sulla rete non passa nulla. La presenza di un testo cifrato basta quindi a distinguere le due esecuzioni, e la condizione è violata prima ancora di considerarne il contenuto. Con una cifratura inviolabile Bruno non ricava il messaggio, e apprende comunque che Anna ha trasmesso, quando, e all’incirca quanto.

Una parte della perdita si può eliminare: se il sistema trasmette a intervalli fissi testi di uguale lunghezza, con messaggi vuoti quando Anna tace, il traffico non dipende più da lei. Resta il contenuto, che cambia con il messaggio, e la definizione, che confronta le risposte simbolo per simbolo, lo considera una differenza.

Le precisazioni sono di due specie. Si può permettere il passaggio attraverso un intermediario, il cifrario, e richiedere la non interferenza per ogni altra via, affidando all’intermediario la parte restante. Oppure si può sostituire l’uguaglianza con l’impossibilità di distinguere i due testi in un tempo ragionevole, che è la definizione propria della crittografia moderna.
```

## Problema: Un contatore {#contatore}

Un contatore contiene un numero da $0$ a $N - 1$ e parte da $0$; dopo $N - 1$ ricomincia da $0$. Il comando di Anna lo aumenta di $k$. Bruno ha due comandi: `avanza` lo aumenta di $1$, senza dare notizie, e `legge` risponde con il resto della divisione del contatore per $m$, dove $m$ è un divisore di $N$. Il lettore determini per quali $k$ Anna non interferisce con Bruno. Supponiamo poi che $N$ sia $6$, $k$ sia $2$, e che `legge` dica soltanto se il contatore è almeno $3$: il lettore mostri che dallo stato iniziale la prima lettura successiva a un comando di Anna non rivela nulla, e che tuttavia Anna interferisce.

```svolgimento
**Il resto.** Sia $q \sim q'$ quando $q$ e $q'$ hanno lo stesso resto nella divisione per $m$. La relazione è un’equivalenza, e possiede la prima proprietà della Proposizione 1 per definizione. Possiede la seconda, perché aumentando entrambi di $1$ i resti restano uguali; ciò vale anche quando il contatore ricomincia da $0$, dato che si sottrae $N$, che è un multiplo di $m$. La terza chiede che $q$ e $q + k$ abbiano lo stesso resto, e questo accade se e solo se $m$ divide $k$. In tal caso Anna non interferisce.

Se $m$ non divide $k$, si dia dallo stato iniziale il comando di Anna, e poi `legge`. La risposta è il resto di $k$, che è diverso da $0$; senza il comando di Anna sarebbe $0$. La condizione è quindi necessaria e sufficiente.

**La soglia.** Dallo stato $0$ il comando di Anna porta a $2$, e in entrambi gli stati `legge` risponde che il contatore è minore di $3$. Se però Bruno avanza di $1$ prima di leggere, trova $3$ con il comando di Anna e $1$ senza, e le risposte differiscono.

L’esempio mostra perché la Proposizione 1 richieda la seconda proprietà. La relazione che unisce gli stati con la stessa risposta immediata possiede la prima e non basta: fra gli stati che appaiono uguali ve ne sono alcuni che Bruno distingue proseguendo.
```
