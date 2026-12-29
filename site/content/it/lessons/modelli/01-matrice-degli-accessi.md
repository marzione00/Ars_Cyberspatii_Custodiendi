---
titolo: La matrice degli accessi
obiettivo: Descrivere chi può fare che cosa e come i permessi cambiano, e stabilire quando si può prevedere se un diritto finirà nelle mani sbagliate.
simbolo: tabella
fonti: B. W. Lampson, Protection, 1971 | G. S. Graham, P. J. Denning, Protection: Principles and Practice, 1972 | M. A. Harrison, W. L. Ruzzo, J. D. Ullman, Protection in Operating Systems, 1976 | A. K. Jones, R. J. Lipton, L. Snyder, A Linear Time Algorithm for Deciding Security, 1976 | M. A. Harrison, W. L. Ruzzo, Monotonic Protection Systems, 1978 | M. V. Tripunitara, N. Li, The Foundational Work of Harrison-Ruzzo-Ullman Revisited, 2006 | M. Bishop, Computer Security: Art and Science, 2003, §§2.1–2.4, 3.1–3.3 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §4.3
---
Un regolamento d’ufficio può essere un calcolatore? La domanda sembra uno scherzo, e la risposta di questa lezione è che un regolamento abbastanza ricco è addirittura un calcolatore universale, e porta con sé tutti i limiti che Turing scoprì per i calcolatori. Prima di arrivarci conviene guardare da vicino un ufficio qualunque.

Chi possiede un documento può di solito concederne la lettura a un collega, il quale, secondo le regole del sistema, potrà o non potrà concederla a sua volta. Ciascuna concessione è lecita ed è decisa da qualcuno che ne aveva il diritto; la loro successione può però condurre a uno stato che nessuno aveva previsto né voluto. Ci si chiede allora se, date le regole e la distribuzione iniziale dei permessi, sia possibile stabilire in anticipo se una certa persona potrà mai ottenere un certo diritto.

La questione fu posta in forma matematica nel 1976 da Michael Harrison, Walter Ruzzo e Jeffrey Ullman, che vi diedero una risposta negativa: per le regole di forma generale nessun procedimento la decide. La lezione espone il loro modello, un caso in cui la previsione è possibile, la dimostrazione del caso generale e ciò che se ne può concludere.

## La matrice {#matrice}

Butler Lampson propose nel 1971 di rappresentare i permessi con una tabella, che Graham e Denning precisarono l’anno seguente. Vi sono un insieme $S$ di **soggetti**, che agiscono, un insieme $O$ di **oggetti**, sui quali si agisce, e un insieme finito $R$ di **diritti**. Un soggetto può essere a sua volta oggetto di un’azione, e perciò $S \subseteq O$. La **matrice degli accessi** $a$ associa a ogni soggetto $s$ e a ogni oggetto $o$ l’insieme dei diritti che il primo ha sul secondo,

$$a[s, o] \subseteq R$$

| | Anna | Bruno | relazione |
|---|---|---|---|
| Anna | | invia | possiede, legge, scrive |
| Bruno | | | legge |

I sistemi non conservano la tabella, che è in gran parte vuota, e ne memorizzano le parti. Una colonna, cioè l’elenco di chi può accedere a un oggetto, si chiama **lista di controllo degli accessi**; una riga, cioè l’elenco di ciò che un soggetto può fare, raccoglie le sue **capacità**. La prima forma risponde subito alla domanda su chi legga un documento, la seconda a quella su che cosa possa fare un programma, e ciascuna rende faticosa la domanda dell’altra.

## I comandi {#comandi}

Lo stato del sistema è la terna $(S, O, a)$, e cambia soltanto attraverso **comandi**. Un comando ha dei parametri, una condizione e un corpo. La condizione richiede la presenza di alcuni diritti in alcune caselle; il corpo è una successione di operazioni primitive, che sono sei: inserire un diritto in una casella, toglierlo, creare un soggetto o un oggetto, distruggerli. La regola descritta all’inizio si scrive così:

| Comando | Condizione | Corpo |
|---|---|---|
| concede(p, q, f) | possiede in $a[p, f]$ | inserire legge in $a[q, f]$ |
| crea(p, f) | nessuna | creare l’oggetto $f$; inserire possiede, legge e scrive in $a[p, f]$ |

Una condizione non può richiedere l’assenza di un diritto. La restrizione, che sembra marginale, ha una conseguenza usata più avanti: aggiungere diritti a uno stato non impedisce mai un comando che prima era possibile.

Si dice che un comando fa **trapelare** il diritto $r$ se lo inserisce in una casella che non lo conteneva. Uno stato iniziale è **sicuro rispetto a** $r$ se nessuna successione di comandi fa trapelare $r$. La definizione chiama perdita anche la concessione voluta dal proprietario, e per questo, prima di applicarla, si tolgono dalla matrice i soggetti di cui ci si fida: la domanda diventa se il diritto possa raggiungere qualcuno senza la loro partecipazione.

## Un caso in cui si può decidere {#decidibile}

Un sistema è **mono-operazionale** se il corpo di ogni comando contiene una sola operazione. Per questi sistemi la perdita si può prevedere, perché le successioni da esaminare sono in numero finito.

**Proposizione.** In un sistema mono-operazionale con $n$ diritti, se $r$ può trapelare, vi riesce una successione di lunghezza

$$k \leq n \, (|S| + 1)(|O| + 2) + 3$$

*Dimostrazione.* Si consideri una successione minima, il cui ultimo comando inserisce $r$ in una casella $x$ che non lo contiene. Nessun comando precedente fa trapelare $r$, altrimenti ci si potrebbe fermare prima; e nessuno inserisce $r$ dove già si trova, perché si potrebbe omettere. Prima dell’ultimo comando, dunque, $r$ non viene mai inserito.

Si eliminino le operazioni di togliere e di distruggere, con una sola eccezione: se $x$ conteneva $r$ nello stato iniziale, si conserva il primo comando che lo toglie da $x$. Un oggetto distrutto e poi ricreato si tratta come un oggetto nuovo, con un altro nome. Ogni stato della successione ridotta contiene, casella per casella, i diritti dello stato corrispondente, e poiché le condizioni controllano soltanto presenze ogni comando resta eseguibile. L’ultimo fa ancora trapelare $r$, dato che $r$ non è stato inserito da nessuno.

Tutti i soggetti creati si possono sostituire con il primo, e tutti gli oggetti con il primo: la casella che ne risulta contiene l’unione dei diritti delle caselle che sostituisce, e le condizioni continuano a valere. Restano al più due creazioni, un comando che toglie e gli inserimenti, ciascuno dei quali aggiunge un diritto a una casella che non lo ha. Le caselle sono al più $(|S| + 1)(|O| + 2)$, e ciascuna può ricevere $n$ diritti. ∎

Basta quindi provare tutte le successioni entro quella lunghezza. L’eccezione introdotta nella dimostrazione è indispensabile. Si prendano un soggetto $s$, un oggetto $o$ con $a[s, o] = \{q, r\}$, e due comandi: il primo toglie $r$ da una casella, il secondo lo inserisce dove è presente $q$. Il diritto trapela in due passi, togliendolo e rimettendolo; se si escludono i comandi che tolgono, non trapela mai. La dimostrazione del 1976, ripresa in molti manuali fra cui quello di Bishop, eliminava tutte le operazioni di togliere, e l’errore fu segnalato da Mahesh Tripunitara e Ninghui Li soltanto trent’anni dopo. L’enunciato rimane vero.

## Il caso generale {#teorema}

Se un comando può contenere più operazioni, la previsione diventa impossibile.

**Teorema (Harrison, Ruzzo, Ullman).** Non esiste un procedimento che, dati un sistema qualsiasi, uno stato iniziale e un diritto $r$, stabilisca se lo stato è sicuro rispetto a $r$.

*Dimostrazione.* Si mostra che un procedimento del genere deciderebbe la fermata delle macchine di Turing. Sia data una macchina con stato finale $f$, che si può supporre non tenti mai di uscire dal nastro a sinistra. I diritti del sistema sono i simboli del nastro, gli stati della macchina e due contrassegni, *own* ed *end*. A ogni cella visitata corrisponde un soggetto $s_i$: il simbolo che contiene è un diritto di $s_i$ su sé stesso, e lo stato è un diritto su sé stesso del soggetto sotto la testina. Il contrassegno *own* in $a[s_i, s_{i+1}]$ indica quale cella segua, *end* in $a[s_k, s_k]$ quale sia l’ultima.

Ogni istruzione della macchina diventa un comando. Se nello stato $q$ con il simbolo $X$ essa scrive $Y$, si sposta a sinistra e passa nello stato $p$, il comando di parametri $s$ e $t$ è

| Condizione | Corpo |
|---|---|
| own in $a[t, s]$; $q$ e $X$ in $a[s, s]$ | togliere $q$ e $X$ da $a[s, s]$; inserire $Y$ in $a[s, s]$ e $p$ in $a[t, t]$ |

Lo spostamento a destra è analogo, con own in $a[s, t]$. Se però la testina si trova sull’ultima cella, quella successiva non esiste ancora, e serve un secondo comando:

| Condizione | Corpo |
|---|---|
| end, $q$ e $X$ in $a[s, s]$ | togliere end da $a[s, s]$; creare il soggetto $t$; inserire own in $a[s, t]$, end e il simbolo vuoto in $a[t, t]$; proseguire come nello spostamento a destra |

In ogni stato raggiungibile un solo soggetto ha come diritto uno stato della macchina, e il suo simbolo è uno solo: al più un comando è eseguibile, ed è quello che imita il passo successivo. La matrice riproduce così il calcolo passo per passo, e il diritto $f$ trapela se e solo se la macchina raggiunge lo stato finale. Un procedimento che decidesse la sicurezza rispetto a $f$ deciderebbe la fermata, il che è impossibile. ∎

```figura nome=turing
Una macchina di Turing e la matrice che la imita. In alto il nastro, con la testina in ghiaccio; in basso la matrice, con le righe dei soggetti e le colonne degli oggetti. In ghiaccio le caselle appena cambiate, in rosso quella in cui il diritto f è trapelato.
```

La dimostrazione è un isomorfismo nel senso più letterale. A ogni configurazione della macchina corrisponde uno stato della matrice, a ogni passo un comando, e chi guardasse soltanto la matrice vedrebbe, senza saperlo, una macchina di Turing al lavoro, con i diritti nel ruolo dei simboli e i soggetti in quello delle celle del nastro. Il regolamento non era stato scritto per calcolare; calcola perché la sua forma lo permette, e la domanda sulla sicurezza eredita così l’indecidibilità della fermata. La dimostrazione usa in modo essenziale la creazione di soggetti, che fornisce un nastro senza limite, e comandi con più operazioni, che cambiano insieme simbolo e stato.

## Dove passa il confine {#confine}

L’insieme degli stati insicuri si può comunque elencare, provando le successioni di comandi in ordine di lunghezza: una perdita, se esiste, prima o poi si trova. È la situazione incontrata con i protocolli, dove la ricerca di un attacco con un numero illimitato di sessioni è semidecidibile e la sicurezza no. Restringendo le regole, la previsione torna possibile in alcuni casi.

| Restrizione | La sicurezza è decidibile? |
|---|---|
| un’operazione per comando | sì |
| nessuna creazione | sì, ma il problema è completo per **PSPACE** |
| nessun comando toglie o distrugge | no, neppure con al più due condizioni per comando |
| come sopra, con al più una condizione per comando | sì |
| regole fisse per prendere e concedere diritti (*take-grant*) | sì, in tempo lineare nella dimensione del grafo |

L’ultima riga riguarda un sistema particolare, studiato nello stesso anno da Anita Jones, Richard Lipton e Lawrence Snyder, nel quale i comandi sono quattro e non dipendono dal caso. La differenza è quella fra una domanda su tutti i sistemi e una domanda su un sistema dato: il teorema esclude la prima, e lascia aperta la seconda.

Il laboratorio applica la seconda riga della tabella. Il suo linguaggio dei permessi scrive i comandi di Harrison, Ruzzo e Ullman tranne quelli che creano, e la ricerca esamina tutti gli stati raggiungibili: per i nomi dichiarati la risposta è definitiva. L’esempio riprende la situazione descritta all’inizio. Ogni passaggio è lecito, e il documento arriva a una persona alla quale Anna non lo avrebbe affidato.

```esempio
// Un documento passa di mano in mano, sempre fra persone che si fidano l’una dell’altra.

// Le persone.
subject anna, bruno, carla;
// Il documento.
object report;
// Leggere il documento, e fidarsi di qualcuno.
right reads, trusts;

// All’inizio soltanto Anna legge il documento.
anna reads report;
// Anna si fida di Bruno.
anna trusts bruno;
// Bruno si fida di Carla.
bruno trusts carla;

// Chi legge un documento lo può mostrare a chi gode della sua fiducia.
command share(p, q, f)
  if p reads f and p trusts q
  then q reads f;

// Anna non si fida di Carla, che non dovrebbe leggere il documento.
never carla reads report;
```
```uscita
never carla reads report | violazione 2
```

## Significato e limiti del risultato {#limiti}

Dal teorema non segue che la sicurezza dei permessi sia irraggiungibile. Ne segue che chi progetta deve scegliere: o regole abbastanza semplici da poterne prevedere le conseguenze, o regole più libere, le cui conseguenze andranno sorvegliate. I sistemi operativi seguono di fatto la prima via, con pochi comandi fissi, e i modelli che impongono livelli e flussi, dei quali tratterà la lezione successiva, vi aggiungono vincoli che nessun soggetto può rimuovere.

La nozione di sicurezza qui impiegata riguarda inoltre la matrice, e non il programma che la applica. Bishop osserva che un sistema può essere sicuro in questo senso e permettere ugualmente, per un errore nella chiamata che cancella un documento, di leggere qualunque altro documento: il diritto non è mai trapelato, e il controllo è stato aggirato. Resta fuori infine ciò che un soggetto fa con un’informazione dopo averla letta lecitamente. Chi può leggere un documento e scriverne un altro può copiarne il contenuto, senza che nella matrice cambi nulla.

## Domanda: Liste e capacità {#liste}

Un dipendente lascia un’organizzazione, e nello stesso giorno si scopre che un documento riservato è stato letto da troppe persone. Quale delle due rappresentazioni della matrice, per colonne o per righe, rende più agevole ciascuno dei due interventi necessari, e perché?

```risposta
Per togliere al dipendente ogni permesso serve la riga della matrice che gli corrisponde. Con le capacità è raccolta in un solo luogo; con le liste occorre esaminare quelle di tutti gli oggetti, e una dimenticanza lascia aperto un accesso.

Per sapere chi legga il documento e restringerne l’accesso serve la colonna. Con le liste è già pronta, accanto al documento; con le capacità bisogna cercare fra quelle di tutti i soggetti, e se queste possono essere copiate da un soggetto all’altro anche soltanto trovarle è difficile. Le due rappresentazioni contengono la stessa informazione e differiscono per il costo delle domande, sicché molti sistemi tengono le liste come riferimento e ne ricavano capacità di breve durata.
```

## Problema: Un diritto che torna indietro {#take_grant}

Nel sistema *take-grant* uno stato è un grafo, i cui archi sono etichettati con insiemi di diritti. Un soggetto $x$ con il diritto $t$ su $z$ può **prendere** ogni diritto che $z$ possiede; un soggetto $z$ con il diritto $g$ su $x$ può **concedergli** ogni diritto che possiede; ogni soggetto può **creare** un vertice nuovo e avere su di esso i diritti che vuole. Siano $x$ e $z$ due soggetti, e supponiamo che $z$ abbia $t$ su $x$ e un diritto $\alpha$ su $y$. L’arco permette a $z$ di prendere da $x$, nel verso opposto a quello desiderato. Il lettore mostri che, se i due collaborano, $x$ può ottenere $\alpha$ su $y$.

```svolgimento
Serve un vertice intermedio, sul quale entrambi abbiano un diritto. Bastano quattro passi.

1. $x$ crea un vertice $v$, con i diritti $t$ e $g$ su di esso.
2. $z$ ha $t$ su $x$, e prende da $x$ il diritto $g$ su $v$.
3. $z$ ha ora $g$ su $v$ e possiede $\alpha$ su $y$: concede a $v$ il diritto $\alpha$ su $y$.
4. $x$ ha $t$ su $v$, e prende da $v$ il diritto $\alpha$ su $y$.

Il verso dell’arco fra due soggetti è quindi irrilevante quando collaborano. Se $x$ fosse un oggetto, il primo e il quarto passo non sarebbero possibili, perché un oggetto non agisce: da questa asimmetria dipende la condizione generale che decide, in tempo lineare, chi possa ottenere che cosa.
```
