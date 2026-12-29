---
titolo: Il monitor di riferimento nel sistema reale
obiettivo: Vedere come un sistema diffuso realizza il monitor di riferimento, dimostrare perché un controllo separato dall’uso si può sempre aggirare quando fra i due l’oggetto può cambiare, e riconoscere i due rimedi: legare l’uso all’oggetto controllato, oppure rendere indivisibili controllo e uso.
simbolo: traccia
fonti: C. Wright, C. Cowan, S. Smalley, J. Morris, G. Kroah-Hartman, Linux Security Modules: General Security Support for the Linux Kernel, USENIX Security Symposium, 2002 | X. Zhang, A. Edwards, T. Jaeger, Using CQUAL for Static Analysis of Authorization Hook Placement, USENIX Security Symposium, 2002 | D. Dean, A. J. Hu, Fixing Races for Fun and Profit: How to Use access(2), USENIX Security Symposium, 2004 | N. Borisov, R. Johnson, N. Sastry, D. Wagner, Fixing Races for Fun and Profit: How to Abuse atime, USENIX Security Symposium, 2005 | P. Wang, J. Krinke, K. Lu, G. Li, S. Dodier-Lazaro, How Double-Fetch Situations turn into Double-Fetch Vulnerabilities, USENIX Security Symposium, 2017 | Linux man-pages, access(2) | M. Bishop, Computer Security: Art and Science, 2003, §§23.3.1, 29.5.3.3
---
Un custode di museo riceve l’ordine di mandare in restauro il quadro appeso nella sala 3. Al mattino controlla che il quadro della sala 3 sia proprio quello da restaurare; al pomeriggio i facchini staccano e spediscono ciò che trovano appeso nella sala 3. Fra il mattino e il pomeriggio un visitatore malintenzionato scambia due quadri. Il custode ha controllato bene, i facchini hanno eseguito bene, ed è partito il quadro sbagliato. L’errore sta nel modo di designare l’oggetto: «il quadro della sala 3» è una descrizione, e una descrizione può designare oggetti diversi in momenti diversi. La seconda parte di questa lezione ritrova la stessa scena dentro un sistema operativo, dove le descrizioni si chiamano nomi di file.

La lezione su Multics ha presentato il monitor di riferimento con le sue tre condizioni: protetto da manomissioni, invocato sempre, abbastanza piccolo da essere verificato. In Linux la sua forma più vicina è l’insieme dei **moduli di sicurezza**, descritto da Chris Wright e colleghi nel 2002: il nucleo chiama una funzione di controllo, detta gancio, prima di ogni operazione su un oggetto protetto, e un modulo caricato decide secondo la propria politica. SELinux e AppArmor sono moduli di questo tipo. La seconda condizione diventa allora una domanda verificabile: ogni operazione è preceduta dal gancio giusto, applicato allo stesso oggetto che l’operazione userà? Xiaolan Zhang, Antony Edwards e Trent Jaeger la affrontarono lo stesso anno con un’analisi statica del codice: trovarono alcune vulnerabilità potenziali, fra cui casi in cui il controllo riguardava una variabile e l’uso un’altra, e ne mostrarono una sfruttabile.

## Controllare e poi usare {#corsa}

Bishop descrive un difetto di xterm, l’emulatore di terminale del sistema X11, che in alcune versioni di Unix girava come amministratore. Chi lo usava poteva chiedere di registrare tutto ciò che passava sul terminale in un proprio file, e xterm, potendo scrivere ovunque, controllava prima con la chiamata `access` che l’utente potesse scrivere quel file, e poi lo apriva con `open`. Le due chiamate ricevono un nome, e il nucleo lo risolve a ogni chiamata. Se fra le due l’utente cancella il file e dà lo stesso nome al file delle password, xterm aggiunge il registro alle password, e l’utente si crea un conto di amministratore. Il difetto si chiama **corsa fra controllo e uso**, in inglese TOCTTOU.

```esempio
// xterm, che gira come amministratore, controlla che Tom possa scrivere il file indicato e poi lo apre per aggiungervi il registro.

// Tom, e il programma xterm.
subject tom, xterm;
// Il file di Tom e il file delle password.
object mine, passwd;
// Poter scrivere, essere il file a cui il nome scelto da Tom si riferisce, aver superato il controllo, avervi scritto il registro.
right writes, points, checked, logged;

// Tom può scrivere il proprio file.
tom writes mine;
// xterm, come amministratore, può scrivere il file di Tom.
xterm writes mine;
// Può scrivere anche il file delle password.
xterm writes passwd;
// Il nome scelto da Tom si riferisce al suo file.
tom points mine;

// Il controllo: il file a cui il nome si riferisce ora è scrivibile da Tom.
command access(f)
  if tom points f and tom writes f
  then xterm checked tom;
// Tom cancella il file e dà lo stesso nome a un altro file.
command relink(f, g)
  if tom points f
  then not tom points f and tom points g;
// L’apertura risolve di nuovo il nome, e scrive con i diritti di amministratore.
command open(f)
  if xterm checked tom and tom points f and xterm writes f
  then xterm logged f;

// Il registro non deve finire nel file delle password.
never xterm logged passwd;
// Deve poter finire nel file di Tom.
possible xterm logged mine;
// Tom può cambiare l’oggetto a cui il nome si riferisce.
possible tom points passwd;
```
```uscita
never xterm logged passwd | violazione 3
possible xterm logged mine | possibile 2
possible tom points passwd | possibile 1
```

**Proposizione.** Un programma controlla un oggetto attraverso un nome, una o più volte, e poi lo usa attraverso lo stesso nome; un avversario può cambiare l’oggetto a cui il nome si riferisce e sceglie quando farlo. Allora esiste un’esecuzione in cui l’oggetto usato non è quello controllato. Se invece l’uso avviene attraverso un riferimento fissato al momento del controllo, oppure controllo e uso formano un’operazione indivisibile, l’oggetto usato è sempre quello controllato.

*Dimostrazione.* Nella prima situazione consideriamo l’ultimo controllo prima dell’uso. L’avversario lascia il nome com’è fino a quel controllo, che vede l’oggetto lecito come tutti i precedenti, e lo cambia fra quel controllo e l’uso: l’uso risolve il nome e trova l’altro oggetto. Nella seconda situazione il riferimento fissato non dipende dal nome, e nessun cambiamento del nome lo raggiunge; nella terza non vi è alcun momento fra controllo e uso in cui l’avversario possa agire.

∎

I due rimedi sono quelli della proposizione. Bishop corregge xterm aprendo prima il file e controllando poi, con il descrittore ottenuto, il proprietario e i permessi del file aperto: è il riferimento fissato, e il descrittore è una capacità nel senso della lezione precedente. Il manuale di Linux sconsiglia `access` per questo uso, e propone di aprire il file dopo aver ridotto i diritti effettivi del processo a quelli dell’utente reale: il controllo lo fa allora `open`, nello stesso passo dell’uso. La lezione sui principi di Saltzer e Schroeder ha mostrato l’altra faccia del descrittore: fissando l’oggetto fissa anche la decisione presa al momento dell’apertura, e una revoca successiva non lo raggiunge.

## Ripetere il controllo {#ripetere}

Drew Dean e Alan Hu proposero nel 2004 di rendere sicura `access` ripetendo $k$ volte la coppia di controllo e apertura e verificando che tutte le aperture diano lo stesso file: l’avversario deve vincere $2k + 1$ corse, e se ne vince ciascuna con probabilità piccola le vince tutte con probabilità trascurabile. Raccomandavano $k = 7$. La proposizione dice che l’argomento regge soltanto se l’avversario non sceglie quando agire. Nikita Borisov e colleghi mostrarono nel 2005 che può sceglierlo quasi sempre: un nome che attraversa una catena molto lunga di cartelle e collegamenti, un labirinto, costringe il nucleo a leggerle dal disco, e il programma attaccato resta in attesa mentre l’avversario agisce. Con il parametro raccomandato l’attacco riuscì 92 volte su cento su FreeBSD, 98 su Linux e tutte le volte su Solaris, e gli autori conclusero che `access` non va mai usata nei programmi privilegiati.

La stessa corsa si presenta nella memoria. Un nucleo che legge due volte dalla memoria di un processo lo stesso dato, la prima per controllarlo e la seconda per usarlo, lascia al processo il tempo di cambiarlo. Pengfei Wang e colleghi contarono nel 2017 novanta letture doppie di questo tipo nel nucleo di Linux, e nei nuclei di Linux, FreeBSD e Android trovarono sei difetti nuovi, tre dei quali sfruttabili. Il rimedio è ancora il riferimento fissato: copiare il dato una volta nella memoria del nucleo e controllare e usare la copia.

## Esercizio: Il file aperto {#descrittore}

Il lettore modifichi xterm in modo che il registro non possa finire nel file delle password e possa finire nel file di Tom, lasciando a Tom la possibilità di cambiare l’oggetto a cui il nome si riferisce.

```inizio
// xterm controlla il file attraverso il nome, e poi lo apre attraverso lo stesso nome.
subject tom, xterm;
object mine, passwd;
right writes, points, checked, logged;

tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;

command access(f)
  if tom points f and tom writes f
  then xterm checked tom;
command relink(f, g)
  if tom points f
  then not tom points f and tom points g;
command open(f)
  if xterm checked tom and tom points f and xterm writes f
  then xterm logged f;

never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```soluzione
// xterm apre il file e controlla i permessi del file aperto, attraverso il descrittore.

// Tom, e il programma xterm.
subject tom, xterm;
// Il file di Tom e il file delle password.
object mine, passwd;
// Poter scrivere, essere il file a cui il nome scelto da Tom si riferisce, avere un descrittore del file, avervi scritto il registro.
right writes, points, holds, logged;

// Tom può scrivere il proprio file.
tom writes mine;
// xterm, come amministratore, può scrivere il file di Tom.
xterm writes mine;
// Può scrivere anche il file delle password.
xterm writes passwd;
// Il nome scelto da Tom si riferisce al suo file.
tom points mine;

// L’apertura risolve il nome una volta sola e lega il descrittore al file.
command open(f)
  if tom points f and xterm writes f
  then xterm holds f;
// Tom cancella il file e dà lo stesso nome a un altro file.
command relink(f, g)
  if tom points f
  then not tom points f and tom points g;
// Il controllo riguarda il file del descrittore, e il registro va in quel file.
command log(f)
  if xterm holds f and tom writes f
  then xterm logged f;

// Il registro non deve finire nel file delle password.
never xterm logged passwd;
// Deve poter finire nel file di Tom.
possible xterm logged mine;
// Tom può cambiare l’oggetto a cui il nome si riferisce.
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, checked, twice, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command access(f) if tom points f and tom writes f then xterm checked tom;
command again(f) if xterm checked tom and tom points f and tom writes f then xterm twice tom;
command relink(f, g) if tom points f then not tom points f and tom points g;
command open(f) if xterm twice tom and tom points f and xterm writes f then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, holds, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command open(f) if tom points f and xterm writes f then xterm holds f;
command relink(f, g) if tom points f then not tom points f and tom points g;
command log(f) if xterm holds f and tom points f then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, checked, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command access(f) if tom points f and tom writes f then xterm checked tom;
command open(f) if xterm checked tom and tom points f and xterm writes f then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```sbagliata
subject tom, xterm;
object mine, passwd;
right writes, points, checked, logged;
tom writes mine;
xterm writes mine;
xterm writes passwd;
tom points mine;
command access(f) if tom points f and tom writes f then xterm checked tom;
command relink(f, g) if tom points f then not tom points f and tom points g;
command open(f) if xterm checked tom and tom points f and xterm writes f and f is not passwd then xterm logged f;
never xterm logged passwd;
possible xterm logged mine;
possible tom points passwd;
```
```suggerimento
Il controllo e l’uso risolvono il nome in due momenti diversi. Che cosa resta legato allo stesso file, dopo l’apertura, anche se il nome cambia?
```
```suggerimento
Il lettore apra prima il file, con un diritto che dica quale file xterm tiene aperto, e controlli poi che Tom possa scrivere proprio quel file. Anche un’apertura che controlla i diritti di Tom nello stesso comando risolve il problema.
```
```regola vieta="\bis\b"
La soluzione non deve confrontare i nomi dei file.
```

## Domanda: Il descrittore, causa e rimedio {#descrittori}

Nella lezione sui principi di Saltzer e Schroeder il descrittore lasciava leggere un file dopo la revoca del permesso; qui è il rimedio a una corsa. Il lettore spieghi la contraddizione apparente, e dica come un sistema può conservare il vantaggio senza il difetto.

```risposta
**Che cosa fissa il descrittore.** All’apertura il descrittore fissa due cose: l’oggetto, cioè il legame fra il nome e il file, e la decisione, cioè l’esito del controllo dei permessi. La corsa nasce perché il legame fra il nome e il file cambia fra controllo e uso, e fissare l’oggetto la elimina. Il difetto della revoca nasce perché la decisione cambia dopo l’apertura, e fissare la decisione lo produce.

**Separare le due cose.** Un sistema può tenere fisso l’oggetto e ricontrollare la decisione a ogni uso, come chiedeva l’esercizio sulla mediazione completa: il controllo riguarda allora il file del descrittore, e non il nome, sicché la corsa resta esclusa. Oppure può tenere fissa anche la decisione, per evitare il costo dei controlli, e offrire un modo di invalidare i descrittori aperti quando i permessi cambiano.

**Il prezzo.** Ricontrollare a ogni uso costa tempo; invalidare i descrittori richiede di sapere quali sono aperti su ogni file, ed è il problema della revoca delle capacità visto nella lezione precedente.
```

## Problema: Quindici corse {#corse}

Dean e Hu misurarono su un multiprocessore una probabilità di vincere una singola corsa non superiore a $0{,}12$. Il lettore calcoli la probabilità di vincerne $15$, come richiede $k = 7$, supponendo le corse indipendenti, e poi quale probabilità per corsa corrisponderebbe, sotto la stessa ipotesi, al successo di Borisov e colleghi su Linux, 98 volte su cento, e quale $k$ servirebbe allora per portare il successo dell’avversario sotto $10^{-6}$.

```svolgimento
**Corse indipendenti.** La probabilità è $0{,}12^{15} \approx 1{,}5 \cdot 10^{-14}$.

**La probabilità per corsa.** Da $p^{15} = 0{,}98$ si ricava $p = 0{,}98^{1/15} \approx 0{,}99865$: l’avversario perde una corsa circa una volta su settecentoquaranta.

**Il parametro necessario.** Si chiede $p^{2k+1} \le 10^{-6}$, cioè $2k + 1 \ge \ln 10^{-6} / \ln p \approx 10\,258$, e quindi $k \ge 5129$. Il calcolo mostra che cosa cambia quando l’avversario sceglie i tempi: la difesa diventa più costosa dell’uso stesso, e l’ipotesi di indipendenza, su cui il calcolo si fonda, non vale comunque. Il rimedio è quello della proposizione.
```
