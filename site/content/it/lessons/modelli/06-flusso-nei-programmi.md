---
titolo: Il flusso dell’informazione nei programmi
obiettivo: Riconoscere le due vie per cui un programma trasmette un segreto, ricavare dalla non interferenza le regole con cui un compilatore le controlla, dimostrare che bastano, e stabilire che cosa un controllo di questo genere deve respingere e che cosa trascura.
simbolo: flusso
fonti: J. S. Fenton, Memoryless Subsystems, 1974 | D. E. Denning, A Lattice Model of Secure Information Flow, 1976 | D. E. Denning, P. J. Denning, Certification of Programs for Secure Information Flow, 1977 | D. Volpano, G. Smith, C. Irvine, A Sound Type System for Secure Flow Analysis, 1996 | A. Sabelfeld, A. C. Myers, Language-Based Information-Flow Security, 2003 | A. Askarov, S. Hunt, A. Sabelfeld, D. Sands, Termination-Insensitive Noninterference Leaks More Than Just a Bit, 2008 | A. Russo, A. Sabelfeld, Dynamic vs. Static Flow-Sensitive Security Analysis, 2010 | M. Bishop, Computer Security: Art and Science, 2003, §§16.1–16.4
---
Propongo al lettore una piccola sfida: scrivere un programma che copi un numero segreto in una variabile pubblica senza che il segreto compaia mai a destra di un assegnamento. Sembra impossibile, perché ogni valore che arriva in una variabile deve venire da qualche parte; il lettore cerchi la soluzione prima di trovarla qualche paragrafo più sotto, dove un ciclo di una riga la fornisce. La sfida contiene la difficoltà di questa lezione: un segreto non viaggia soltanto dentro i valori, viaggia anche dentro le decisioni.

Nella lezione precedente la non interferenza è stata accertata confrontando coppie di stati, e il procedimento richiede che gli stati siano in numero finito. Quelli di un programma sono di solito troppi per esaminarli, e possono essere infiniti. Nel 1977 Dorothy e Peter Denning proposero di affidare il controllo al compilatore, che legge il testo una volta sola e non lo esegue. La prova che le loro regole bastano, rispetto a una definizione di non interferenza, fu data nel 1996 da Dennis Volpano, Geoffrey Smith e Cynthia Irvine.

La lezione segue lo stesso cammino. Distingue le due vie per cui un segreto passa da una variabile a un’altra; adatta la definizione ai programmi; enuncia le regole e ne dimostra la correttezza; mostra infine perché ogni controllo di questo genere respinga anche programmi innocui, e perché lo si faccia prima dell’esecuzione.

## Due vie {#vie}

Un programma è formato da assegnamenti, scelte e cicli. A ogni variabile è associato un livello, preso da un reticolo come quello di Bell e LaPadula; negli esempi i livelli sono due, segreto e pubblico. Chi osserva conosce il testo del programma, e legge le variabili pubbliche prima e dopo l’esecuzione.

Con l’assegnamento `y := x` il valore di $x$ passa in $y$, e il flusso si dice **esplicito**. Il programma seguente verifica un codice di accesso, e nessuno dei suoi assegnamenti nomina il codice.

```esempio
// Un programma confronta il codice segreto con un tentativo, e risponde.

// Il codice da non rivelare.
secret pin;
// Il tentativo e la risposta, che tutti possono leggere.
public guess, answer;

// Quale dei due assegnamenti venga eseguito dipende dal codice.
if pin = guess
  then answer := 1;
  else answer := 0;

// Il compilatore deve accettare il programma.
certified;
// Con lo stesso tentativo, la risposta dev’essere sempre la stessa.
same results;
```
```uscita
certified | violazione 2
same results | violazione 2
```

La risposta dipende dal codice, perché da esso dipende quale assegnamento venga eseguito. Questo flusso si dice **implicito**. Con un ciclo può trasportare un numero intero: se $n$ parte da $0$, `while n < x do n := n + 1;` copia $x$ in $n$ senza che $x$ compaia mai alla destra di un assegnamento.

## La definizione {#definizione}

Una **memoria** assegna un valore a ogni variabile. Chi è autorizzato al livello $\ell$ vede le variabili il cui livello è dominato da $\ell$; due memorie $\mu$ e $\nu$ che danno lo stesso valore a tutte queste si dicono equivalenti per $\ell$, e si scrive $\mu \sim_\ell \nu$.

**Definizione.** Un programma **non interferisce** se, per ogni livello $\ell$, da due memorie equivalenti per $\ell$, a partire dalle quali esso si ferma, giunge a memorie ancora equivalenti per $\ell$.

È la definizione della lezione precedente, applicata a un solo comando. I valori iniziali che l’osservatore non vede hanno la parte dei comandi di Anna, le variabili finali che egli vede quella delle risposte a Bruno. La clausola sull’arresto è una concessione, della quale si dirà più avanti.

## Le regole del compilatore {#regole}

Si indichi con $\ell(x)$ il livello di una variabile. Il livello $\ell(e)$ di un’espressione, o di una condizione, è il più basso fra quelli che dominano i livelli di tutte le sue variabili. Il **contesto** di un’istruzione è il più basso fra i livelli che dominano quelli di tutte le condizioni, di scelta o di ciclo, entro le quali essa si trova; al di fuori di ogni condizione è il livello più basso del reticolo.

**Regola.** Un assegnamento `x := e` nel contesto $c$ è accettato se $\ell(e) \leq \ell(x)$ e $c \leq \ell(x)$. Un programma è accettato se lo sono tutti i suoi assegnamenti.

La prima condizione riguarda i flussi espliciti, la seconda quelli impliciti. Il compilatore conosce il contesto a mano a mano che entra nelle scelte e nei cicli, e gli basta una lettura del testo. Nel programma del codice di accesso il contesto dei due assegnamenti è segreto e `answer` è pubblica: sono entrambi respinti.

**Proposizione 1.** Un programma accettato non interferisce.

*Dimostrazione.* Si fissi un livello $\ell$, e si dica visibile ciò che ne è dominato. Serve anzitutto un’osservazione: se il contesto $c$ di un’istruzione non è visibile, eseguirla non cambia alcuna variabile visibile. Ogni assegnamento `x := e` che essa contiene ha infatti un contesto che domina $c$, e per la regola $c \leq \ell(x)$; se $x$ fosse visibile lo sarebbe anche $c$.

Si dimostra ora che ogni istruzione accettata conduce da memorie equivalenti a memorie equivalenti, per induzione sul numero dei passi della prima esecuzione.

Un assegnamento a una variabile non visibile non cambia ciò che si vede. Se `x := e` assegna a una variabile visibile, la regola dà $\ell(e) \leq \ell(x) \leq \ell$: le variabili di $e$ sono tutte visibili, hanno gli stessi valori nelle due memorie, e in entrambe $x$ riceve lo stesso valore. Per due istruzioni successive si applica l’ipotesi prima all’una e poi all’altra.

Per una scelta o un ciclo si distinguono due casi. Se la condizione è visibile, ha lo stesso esito nelle due memorie, le esecuzioni prendono la stessa strada, e l’ipotesi si applica a ciò che resta da eseguire. Se non è visibile, le esecuzioni possono prendere strade diverse; le istruzioni interne hanno però un contesto non visibile, e per l’osservazione iniziale nessuna delle due esecuzioni cambia una variabile visibile. ∎

I due passaggi della dimostrazione hanno la forma delle proprietà di Bell e LaPadula, come notarono gli stessi Volpano e Smith: un’espressione non legge più in alto del proprio livello, un’istruzione non scrive più in basso del proprio contesto. I soggetti sono diventati istruzioni, e il controllo avviene prima che esse agiscano.

## Ciò che un controllo deve respingere {#precisione}

Il programma `y := x; y := 0;` è respinto, benché il valore finale di $y$ sia sempre $0$. Si potrebbero raffinare le regole, e il difetto si ridurrebbe senza scomparire.

**Proposizione 2.** Per i programmi che calcolano con numeri interi senza limite, nessun procedimento accetta tutti e soli quelli che non interferiscono.

*Dimostrazione.* Sia $P$ un programma che assegna un valore iniziale a ogni variabile prima di usarla, e che non contiene né la variabile segreta $x$ né la variabile pubblica $y$. Si consideri il programma che esegue $P$ e poi `y := x`. Se $P$ si ferma, due memorie iniziali che differiscono soltanto per $x$ conducono a valori diversi di $y$, e il programma interferisce. Se $P$ non si ferma, non vi sono esecuzioni da confrontare, e la definizione è rispettata. Il procedimento deciderebbe quindi se $P$ si ferma, il che è impossibile. ∎

Un compilatore corretto che dia sempre risposta respinge perciò qualche programma innocuo, e chi lo ha scritto deve trovarne un altro equivalente; il primo esercizio ne propone un caso. Nel laboratorio i numeri vanno da $0$ a $7$, e tutte le esecuzioni si possono confrontare: l’esito delle regole e quello del confronto compaiono uno accanto all’altro, e si vede quando differiscono.

## Controllare durante l’esecuzione {#etichette}

Si potrebbe sperare di essere più precisi osservando il programma mentre viene eseguito. Il livello si associa allora ai valori invece che alle variabili: chi riceve un valore ne prende il livello, innalzato a quello delle condizioni in corso, e alla fine si rende pubblico soltanto ciò che risulta tale. Il programma seguente trasmette egualmente il segreto.

```esempio
// Il segreto arriva in y, e un controllo sulle sole istruzioni eseguite non se ne accorge.

// Un numero segreto.
secret x;
// Due variabili pubbliche.
public y, z;

// All’inizio y vale 0.
y := 0;
// Anche z vale 0.
z := 0;
// Se il segreto è 0, z diventa 1.
if x = 0
  then z := 1;
// Se z è rimasta a 0, y diventa 1.
if z = 0
  then y := 1;

// Il compilatore deve accettare il programma.
certified;
// I risultati pubblici non devono dipendere dal segreto.
same results;
```
```uscita
certified | violazione 1
same results | violazione 2
```

| Istruzione | se $x$ è $0$ | se $x$ non è $0$ |
|---|---|---|
| `z := 1` | eseguita: $z$ vale $1$ e diventa segreta | non eseguita: $z$ vale $0$ e resta pubblica |
| `y := 1` | non eseguita: $y$ vale $0$ | eseguita, con una condizione pubblica: $y$ vale $1$ |
| alla fine | $y$ risulta pubblica e vale $0$ | $y$ risulta pubblica e vale $1$ |

Quando $x$ non è $0$, a rivelarlo è l’assegnamento che manca. È il cane di Sherlock Holmes che non abbaiò nella notte: il fatto rivelatore è ciò che non è accaduto, e chi guarda soltanto ciò che accade non può accorgersene. Chi segue una sola esecuzione non sa che cosa sarebbe accaduto nell’altra, ed è quanto la Proposizione 3 della lezione precedente faceva attendere; il compilatore, che legge entrambi i rami, lo sa. Un controllo durante l’esecuzione è possibile se i livelli delle variabili sono fissi e un assegnamento vietato viene ignorato, come nella macchina descritta da Fenton nel 1974; accetta più programmi del compilatore, perché giudica soltanto ciò che viene eseguito. Se invece i livelli seguono i valori, Russo e Sabelfeld dimostrarono nel 2010 che nessun controllo limitato all’esecuzione è insieme corretto e permissivo quanto un’analisi del testo che segua i valori allo stesso modo.

## Il segreto e l’arresto {#arresto}

La definizione confronta soltanto esecuzioni che si fermano. Nel programma seguente il ciclo ripete un’istruzione che non cambia nulla, e il compilatore lo accetta.

```esempio
// Il programma si ferma soltanto se il tentativo è giusto.

// Il codice segreto.
secret pin;
// Il tentativo.
public guess;

// Un codice diverso dal tentativo ripete il ciclo per sempre.
while pin != guess
  do pin := pin;

// Il compilatore deve accettare il programma.
certified;
// Le esecuzioni che si fermano devono dare gli stessi risultati pubblici.
same results;
// Il codice non deve decidere se il programma si ferma.
same halting;
```
```uscita
certified | nessuna
same results | nessuna
same halting | violazione 2
```

Chi attende la fine del programma, e non la vede arrivare, conclude che il tentativo era sbagliato. In questo modo un’esecuzione rivela al più se il segreto appartiene a un certo insieme. Un programma che renda pubblici dei risultati durante il calcolo può rivelare di più; Askarov, Hunt, Sabelfeld e Sands dimostrarono nel 2008 che, se è accettato, non può fare meglio di chi prova i segreti uno per uno. Una regola più severa, oggetto del problema che chiude la lezione, elimina anche questa via, al prezzo di altri programmi respinti.

## Significato e limiti {#limiti}

Le regole trasformano una proprietà di coppie di esecuzioni in una condizione sul testo, che si controlla in una lettura. Tre questioni ne restano fuori.

- **La quantità.** La verifica di un codice deve pur rispondere, e nessuno vi rinuncerebbe perché il compilatore la respinge. Un tentativo distingue due insiemi di codici, mentre `y := x` li distingue tutti; le regole trattano i due casi allo stesso modo. I linguaggi che le adottano, come Jif, che estende Java, ammettono eccezioni dichiarate nel testo, della cui opportunità risponde chi le scrive.
- **Ciò che sta sotto il programma.** Il tempo di calcolo e le tracce lasciate nella memoria della macchina non compaiono nel testo, e due esecuzioni con gli stessi risultati possono differire in questo. Ne tratterà il modulo 3.
- **La fiducia nel compilatore.** La garanzia presuppone che il controllo sia eseguito come è descritto, e che il programma in funzione sia quello esaminato.

La parte sui modelli termina qui. Il modulo 2 ne riprenderà i controlli nella forma che assumono in un sistema operativo.

## Esercizio: Un passaggio superfluo {#passaggio}

Il programma aggiunge un premio a uno stipendio segreto e rende pubblico il premio. Usa `total` anche come appoggio, e il compilatore lo respinge, benché il suo valore finale non riveli nulla. Il lettore scriva un programma che dia a tutte le variabili gli stessi valori finali, e che sia accettato.

```inizio
// La variabile pubblica total contiene per un momento lo stipendio.
secret salary;
public bonus, total;

total := salary + bonus;
salary := total;
total := bonus;

certified;
same results;
```
```soluzione
// Lo stipendio non passa più per una variabile pubblica.

// Lo stipendio, il premio e la variabile da pubblicare.
secret salary;
public bonus, total;

// La somma resta nella variabile segreta.
salary := salary + bonus;
// Il premio diventa pubblico.
total := bonus;

// Le due proprietà sono rispettate.
certified;
same results;
```
```sbagliata
secret salary;
public bonus, total;
total := bonus;
certified;
same results;
```
```sbagliata
secret salary;
public bonus, total;
salary := salary + bonus;
total := salary;
total := bonus;
certified;
same results;
```
```suggerimento
La scheda Regole mostra quale assegnamento viene respinto. Riceve un valore segreto, e la variabile a sinistra è pubblica.
```
```suggerimento
Una variabile può comparire a destra e a sinistra dello stesso assegnamento: `salary` può ricevere direttamente la somma.
```

## Esercizio: La distanza dal codice {#distanza}

Il programma misura di quanto il codice supera il tentativo, e lo scrive nella variabile segreta `gap`, che vale $0$ se non lo supera. Nel farlo cambia `guess`, che alla fine rivela il codice. Il lettore lo riscriva in modo che `gap` riceva lo stesso valore e che `guess` conservi quello iniziale.

```inizio
// Il ciclo porta guess fino al codice.
secret pin, gap;
public guess;

gap := 0;
while guess < pin do {
  guess := guess + 1;
  gap := gap + 1;
}

certified;
same results;
```
```soluzione
// Il ciclo cambia soltanto la variabile segreta.

// Il codice, la distanza e il tentativo.
secret pin, gap;
public guess;

// La distanza parte da 0.
gap := 0;
// Cresce finché, aggiunta al tentativo, non raggiunge il codice.
while guess + gap < pin
  do gap := gap + 1;

// Le due proprietà sono rispettate.
certified;
same results;
```
```sbagliata
secret pin, gap;
public guess;
gap := pin - guess;
certified;
same results;
```
```sbagliata
secret pin, gap;
public guess;
gap := 0;
while guess < pin do { guess := guess + 1; gap := gap + 1; }
guess := guess - gap;
certified;
same results;
```
```suggerimento
Il contesto delle istruzioni nel ciclo è segreto, perché la condizione legge `pin`. Vi si possono cambiare soltanto variabili segrete.
```
```suggerimento
La somma `guess + gap` prende il posto di `guess` nella condizione. In alternativa si può evitare il ciclo, distinguendo il caso in cui il codice supera il tentativo.
```

## Domanda: Fermarsi con un messaggio {#errore}

Un controllo durante l’esecuzione, nel quale i livelli delle variabili sono fissi, incontra un assegnamento vietato. Il lettore confronti tre comportamenti: fermare il programma con un messaggio che tutti possono leggere; ignorare l’assegnamento e proseguire; ignorarlo e annotare l’accaduto in un registro.

```risposta
Il messaggio rivela che quell’istruzione è stata raggiunta, e quindi l’esito delle condizioni che la contengono. Se il programma è `if x = 0 then y := 1;`, con $x$ segreta e $y$ pubblica, il messaggio compare quando $x$ è $0$ e soltanto allora: il controllo stesso è diventato un canale. Fermare il programma senza dire nulla non basta, perché mancherebbero i risultati pubblici successivi, e la loro assenza direbbe la stessa cosa: è il passaggio attraverso l’arresto, che la definizione trascura.

Se l’assegnamento viene ignorato, $y$ conserva il proprio valore in entrambi i casi e le esecuzioni restano indistinguibili. È la scelta della macchina di Fenton. Il programma però non calcola più ciò che il suo autore intendeva, e nessuno ne viene avvertito.

Il registro permette di accorgersene, purché il suo livello domini quello delle condizioni in corso: lo leggerà soltanto chi era già autorizzato a conoscere $x$. Un registro consultabile da tutti equivale al messaggio.
```

## Problema: Cicli senza segreti {#cicli}

Alle regole se ne aggiunga una terza: la condizione di un ciclo ha il livello più basso del reticolo, e così il contesto in cui il ciclo si trova. Il lettore dimostri che un programma accettato, da due memorie equivalenti per un livello $\ell$, si ferma in entrambi i casi o in nessuno. Dia poi un programma innocuo, che si ferma sempre, accettato dalle prime due regole e respinto dalla terza.

```svolgimento
**La dimostrazione.** Si mostra che, se un’istruzione si ferma a partire da $\mu$, si ferma anche a partire da ogni $\nu$ equivalente per $\ell$; scambiando le due memorie si ottiene la tesi. Si procede per induzione sul numero dei passi della prima esecuzione.

Un assegnamento si ferma sempre. Per due istruzioni successive, la prima si ferma anche da $\nu$ per ipotesi, e per la Proposizione 1 lascia memorie equivalenti; l’ipotesi si applica allora alla seconda.

Sia data una scelta. Se la sua condizione è visibile, ha lo stesso esito nelle due memorie, e l’ipotesi si applica al ramo eseguito. Se non è visibile, i rami hanno un contesto che non è visibile, e quindi non è il più basso, che è dominato da ogni livello. Per la terza regola non contengono cicli, e senza cicli ogni esecuzione termina.

Sia dato un ciclo. La sua condizione ha il livello più basso, ed è visibile per ogni $\ell$: ha lo stesso esito nelle due memorie. Se è falsa, entrambe le esecuzioni terminano. Se è vera, l’ipotesi si applica prima al corpo, poi al resto del ciclo, che nella prima esecuzione richiede meno passi.

**Il programma respinto.** Sia $x$ segreta. Il programma `while x > 0 do x := x - 1;` si ferma sempre, dopo un numero di passi pari al valore iniziale di $x$, e lascia $x$ a $0$. Le prime due regole lo accettano, perché assegna soltanto a una variabile segreta; la terza lo respinge, perché la condizione del ciclo legge $x$. Il risultato si ottiene con `x := 0`, che tutte le regole accettano, e che ha anche il vantaggio di richiedere sempre lo stesso tempo.
```
