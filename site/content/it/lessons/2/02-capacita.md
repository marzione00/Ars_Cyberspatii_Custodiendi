---
titolo: Liste di accesso e capacità
obiettivo: Confrontare le due forme della matrice degli accessi nei sistemi reali, riconoscere il vice confuso, e capire perché una capacità, che indica l’oggetto e insieme concede il diritto, lo evita, e dove trova i suoi limiti.
simbolo: catena
fonti: N. Hardy, The Confused Deputy (or why capabilities might have been invented), ACM Operating Systems Review 22 (4), 1988 | J. B. Dennis, E. C. Van Horn, Programming Semantics for Multiprogrammed Computations, Communications of the ACM 9 (3), 1966 | W. E. Boebert, On the Inability of an Unmodified Capability Machine to Enforce the *-Property, 7th DoD/NBS Computer Security Conference, 1984 | D. D. Redell, R. S. Fabry, Selective Revocation of Capabilities, 1974 | R. N. M. Watson, J. Anderson, B. Laurie, K. Kennaway, Capsicum: Practical Capabilities for UNIX, USENIX Security, 2010 | M. Bishop, Computer Security: Art and Science, 2003, §15.2 | R. Anderson, Security Engineering, 3rd ed., 2020, §§6.2.2–6.2.4, 6.4.3
---
Al guardaroba di un teatro chi lascia il cappotto riceve un gettone numerato, e a fine serata il cappotto torna a chi presenta il gettone: il guardarobiere non chiede il nome. All’ingresso di una festa privata accade l’opposto, e il buttafuori cerca il nome dell’ospite in un elenco. I due custodi risolvono lo stesso problema con strutture rovesciate, e ciascuna ha il suo modo di fallire. Il gettone passa di mano senza che nessuno se ne accorga; l’elenco obbedisce a chiunque sappia pronunciare il nome giusto, anche per conto di altri. Questa lezione esamina i due modi di fallire, e il secondo si rivelerà più sottile del primo.

La lezione sulla matrice degli accessi ha mostrato che i sistemi ne conservano le colonne, cioè le **liste di controllo degli accessi**, oppure le righe, cioè le **capacità**. Qui si guarda alla differenza dal lato di un programma in esecuzione. Con le liste il programma indica un oggetto con il suo nome, e il sistema cerca nella lista se l’identità per cui il programma lavora vi compare. Con le capacità il programma presenta un oggetto protetto, consegnato dal sistema, che indica l’oggetto e insieme dice che cosa vi si può fare: Bishop osserva che senza la capacità il programma non sa neppure nominare l’oggetto in un modo che gli dia accesso. Jack Dennis ed Earl Van Horn proposero il termine nel 1966.

Unix usa le liste in una forma ridotta, con tre gruppi di permessi per il proprietario, il gruppo e tutti gli altri. Anderson nota che le liste contengono nomi di utenti e non di programmi, mentre molti problemi hanno tre dimensioni: chi, con quale programma, su quali dati. Unix risponde con il bit *setuid*, che fa eseguire un programma con i diritti del suo proprietario, e i programmatori lo usano spesso con il proprietario più potente, l’amministratore. Unix contiene però anche capacità: un **descrittore di file**, restituito dal sistema dopo il controllo della lista, continua a indicare lo stesso file anche se il file viene cancellato e un altro prende il suo nome, e continua a concedere l’accesso anche se la lista cambia.

## Il vice confuso {#vice}

Norm Hardy raccontò nel 1988 un episodio avvenuto alla Tymshare, una società che vendeva tempo di calcolo, circa undici anni prima. Un compilatore registrava statistiche sull’uso del linguaggio in un file della propria cartella, e per poterlo scrivere aveva la licenza sui file di quella cartella. Chi usava il compilatore poteva indicare il nome di un file per il risultato del debug. Nella stessa cartella stava il file delle fatture. Qualcuno ne indicò il nome, il sistema vide che il compilatore poteva scrivere quel file, e le fatture andarono perdute.

```esempio
// Il compilatore della Tymshare scrive le statistiche nella propria cartella, e chi lo usa sceglie il file per il debug.

// Chi usa il compilatore, e il compilatore.
subject user, fort;
// Il file delle fatture e quello delle statistiche, nella cartella del compilatore, e un file della persona.
object bill, stat, out;
// Poter scrivere un file, averlo indicato al compilatore, avervi scritto il risultato del debug.
right writes, names, filled;

// La licenza sulla propria cartella permette al compilatore di scrivere le fatture.
fort writes bill;
// La stessa licenza gli permette di scrivere le statistiche.
fort writes stat;
// La persona può scrivere il proprio file.
user writes out;

// La persona indica un file qualsiasi per il debug.
command name(f)
  then user names f;
// Il sistema lascia scrivere il file indicato se il diritto spetta a chi ha avviato il compilatore.
command debug(f)
  if user names f and user writes f
  then fort filled f;
// Lo lascia scrivere anche se il diritto spetta al compilatore.
command debugsys(f)
  if user names f and fort writes f
  then fort filled f;
// Chi ha la licenza scrive le statistiche.
command stats(c)
  if c writes stat
  then c filled stat;

// Le fatture non devono essere sovrascritte.
never fort filled bill;
// Il debug deve poter finire nel file della persona.
possible fort filled out;
// Le statistiche devono poter essere scritte.
possible fort filled stat;
```
```uscita
never fort filled bill | violazione 2
possible fort filled out | possibile 2
possible fort filled stat | possibile 1
```

La ricerca trova la violazione in due comandi. Hardy osserva che nessuna riga del compilatore era sbagliata: il compilatore lavora per due padroni, con una parte dei diritti di ciascuno, e non ha modo di dire quale intende usare quando apre un file. Controllare il nome delle fatture non basta, perché nella cartella vi sono altri file delicati e altri se ne aggiungeranno; Hardy ricorda che le regole per aprire un file, a forza di eccezioni, erano arrivate a quattordici operatori logici. Anderson chiama **vice confuso** ogni situazione di questo tipo: un programma agisce per conto di un altro, la sua autorità viene da entrambi, ed eccede quella di chi lo ha chiamato. I logici distinguono l’uso di una parola dalla sua menzione: chi scrive «Milano ha sei lettere» menziona la parola, chi scrive «Milano è in Lombardia» la usa per indicare la città. Il cliente del compilatore menziona un file, e il compilatore, aprendolo con i propri diritti, trasforma quella menzione in un uso che il cliente non avrebbe potuto fare.

Con le capacità chi usa il compilatore non gli passa un nome: gli passa la capacità di scrivere il proprio file, e il compilatore scrive il debug con quella sola. L’esercizio chiede di riscrivere il programma in questo modo.

**Proposizione.** Si supponga che il vice apra oggetti per conto di un cliente soltanto con capacità ricevute da quel cliente, e che una capacità per un oggetto possa essere creata o ceduta soltanto da chi ha il diritto corrispondente su quell’oggetto. Allora ogni oggetto che il vice apre per conto del cliente è un oggetto sul quale il cliente aveva quel diritto.

*Dimostrazione.* Ragioniamo per induzione sui passi dell’esecuzione, con l’invariante: ogni capacità che il vice tiene per conto del cliente riguarda un oggetto sul quale il cliente aveva il diritto. All’inizio il vice non ne tiene alcuna. Un passo che gliene aggiunge una è una cessione del cliente, che per ipotesi ha il diritto; gli altri passi non ne aggiungono. Ogni apertura per conto del cliente usa una di queste capacità, e quindi un oggetto sul quale il cliente aveva il diritto.

∎

La proposizione non dice nulla sui diritti propri del vice, che restano intatti: il compilatore scrive ancora le statistiche con la sua licenza. Dice che le due autorità non si mescolano, perché ciascuna viaggia con l’oggetto al quale si riferisce. La stessa confusione si ritrova nel web, quando il browser allega a una richiesta preparata da un sito ostile le credenziali che possiede per un altro sito; il modulo Web la riprende.

## I limiti delle capacità {#limiti}

Una capacità si può copiare, e una copia è una cessione. William Boebert mostrò nel 1984 che una macchina a capacità senza controlli sulla copia non può rispettare la proprietà stella di Bell e LaPadula.

```esempio
// Lou, abilitato al livello basso, deposita nel file lough la propria capacità di scriverlo; Heidi, al livello alto, legge il file.

// Heidi, al livello alto, e Lou, al livello basso.
subject heidi, lou;
// Un file del livello basso.
object lough;
// Leggere, scrivere, aver depositato nel file una capacità di scriverlo.
right reads, writes, stored;

// Lou può leggere il file.
lou reads lough;
// Lou può scriverlo.
lou writes lough;
// Heidi può leggerlo, perché il suo livello domina quello del file.
heidi reads lough;

// Chi può scrivere un file vi copia la propria capacità.
command store(p, f)
  if p writes f
  then p stored f;
// Chi legge il file prende le capacità che vi trova.
command take(q, p, f)
  if q reads f and p stored f
  then q writes f;

// Heidi non deve scrivere in un file del livello basso.
never heidi writes lough;
```
```uscita
never heidi writes lough | violazione 2
```

Leggere il file basta a Heidi per prendere la capacità di scriverlo. Bishop riporta i rimedi: legare un livello alla capacità, lasciar decidere al nucleo ogni cessione, oppure distinguere il diritto di leggere una capacità da quello di prenderla, come fa il modello *take-grant*. Nel programma basta un diritto in più nella condizione di `take`, che Heidi non ha.

Il secondo limite è la revoca. Per togliere un accesso occorre trovare tutte le copie della capacità. David Redell e Robert Fabry proposero nel 1974 di far passare le capacità attraverso una tabella: la capacità indica una voce della tabella, la voce indica l’oggetto, e cancellare la voce rende inutili tutte le copie che la attraversano. Il problema misura il vantaggio.

Le capacità sono rientrate nei sistemi diffusi accanto alle liste. Anderson cita Windows, FreeBSD e iOS; in FreeBSD, il sistema Capsicum, presentato da Robert Watson e colleghi nel 2010, permette a un processo di rinunciare ai nomi globali e di lavorare soltanto con i descrittori che ha già ricevuto. Anderson aggiunge l’esempio di un ospedale, ripreso dalla domanda.

## Esercizio: Il nome e il diritto {#capacita}

Il lettore riscriva il programma con le capacità: la persona non indica più un nome al compilatore, gli cede la capacità del file in cui vuole il debug. Le fatture non devono essere sovrascritte, il debug deve poter finire nel file della persona, le statistiche devono poter essere scritte, e la licenza del compilatore sulla propria cartella resta com’è.

```inizio
// Il compilatore riceve il nome del file per il debug e lo apre con l’unione dei diritti propri e di chi lo usa.
subject user, fort;
object bill, stat, out;
right writes, names, filled;
fort writes bill;
fort writes stat;
user writes out;
command name(f)
  then user names f;
command debug(f)
  if user names f and user writes f
  then fort filled f;
command debugsys(f)
  if user names f and fort writes f
  then fort filled f;
command stats(c)
  if c writes stat
  then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```soluzione
// La persona consegna al compilatore la capacità del file in cui vuole il debug.

// Chi usa il compilatore, e il compilatore.
subject user, fort;
// Il file delle fatture e quello delle statistiche, nella cartella del compilatore, e un file della persona.
object bill, stat, out;
// Poter scrivere un file, tenere la capacità ricevuta per un file, avervi scritto il risultato del debug.
right writes, holds, filled;

// La licenza sulla propria cartella permette al compilatore di scrivere le fatture.
fort writes bill;
// La stessa licenza gli permette di scrivere le statistiche.
fort writes stat;
// La persona può scrivere il proprio file.
user writes out;

// La persona cede una capacità soltanto per un file che lei stessa può scrivere.
command give(f)
  if user writes f
  then fort holds f;
// Il compilatore scrive il debug con la capacità ricevuta, e con nessun altro diritto.
command debug(f)
  if fort holds f
  then fort filled f;
// Chi ha la licenza scrive le statistiche.
command stats(c)
  if c writes stat
  then c filled stat;

// Le fatture non devono essere sovrascritte.
never fort filled bill;
// Il debug deve poter finire nel file della persona.
possible fort filled out;
// Le statistiche devono poter essere scritte.
possible fort filled stat;
// La licenza sulla cartella resta com’è.
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, holds, filled;
fort writes bill;
fort writes stat;
user writes out;
command give(f) then fort holds f;
command debug(f) if fort holds f then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, holds, filled;
fort writes bill;
fort writes stat;
user writes out;
command give(f) if fort writes f then fort holds f;
command mine(f) if user writes f then fort holds f;
command debug(f) if fort holds f then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, holds, filled;
fort writes stat;
user writes out;
command give(f) if user writes f then fort holds f;
command debug(f) if fort holds f then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```sbagliata
subject user, fort;
object bill, stat, out;
right writes, names, filled;
fort writes bill;
fort writes stat;
user writes out;
command name(f) then user names f;
command debug(f) if user names f and user writes f then fort filled f;
command debugsys(f) if user names f and fort writes f and f is not bill then fort filled f;
command stats(c) if c writes stat then c filled stat;
never fort filled bill;
possible fort filled out;
possible fort filled stat;
possible fort writes bill;
```
```suggerimento
Il lettore dichiari un diritto che dica quale capacità il compilatore ha ricevuto, e un comando con cui la persona gliela cede.
```
```suggerimento
La persona può cedere soltanto ciò che possiede: il comando di cessione richiede che lei stessa possa scrivere il file. Il debug, poi, si scrive con la sola capacità ricevuta.
```
```regola vieta="\bnames\b"
Il compilatore non riceve più un nome: riceve la capacità.
```
```regola vieta="\bis\b"
La soluzione non deve confrontare i nomi dei file.
```

## Domanda: Le corsie di un ospedale {#ospedale}

Anderson descrive una regola ospedaliera: un infermiere accede alle cartelle dei pazienti ricoverati nel suo reparto, o che vi sono stati negli ultimi novanta giorni. Il lettore dica che cosa comporta realizzarla con le liste di controllo degli accessi e che cosa con le capacità, e quale costo resta nella seconda soluzione.

```risposta
**Con le liste.** Ogni decisione richiede di sapere in quale reparto si trovano l’infermiere e il paziente, e da quanto tempo. Le liste delle cartelle cambiano a ogni ricovero e a ogni turno, oppure il controllo deve interrogare a ogni accesso il sistema del personale e quello dei ricoveri. Anderson riferisce che i primi sistemi facevano così, e che i due archivi amministrativi diventarono critici per la sicurezza dei pazienti, a danno dell’affidabilità dell’insieme.

**Con le capacità.** Si danno agli infermieri tessere con certificati che autorizzano l’accesso alle cartelle di alcuni reparti. La decisione si prende con ciò che l’infermiere presenta, e la struttura dei diritti segue quella dell’ospedale, divisa per reparti.

**Il costo.** Resta la revoca: un infermiere che cambia reparto o lascia l’ospedale conserva il certificato finché non scade o non viene annullato. Servono quindi certificati di breve durata, o un elenco di quelli revocati, e un registro degli accessi da esaminare dopo.
```

## Problema: Una capacità ceduta di mano in mano {#revoca}

Il titolare di un file cede una capacità a tre persone; ciascuna la cede ad altre tre, e così fino alla quarta generazione. Il lettore conti le copie oltre l’originale, e poi le voci da cancellare per togliere l’accesso a una delle tre persone della prima generazione e a chi ha ricevuto la capacità da lei, prima senza tabella, poi con una tabella sul modello di Redell e Fabry, in cui ogni cessione crea una voce che punta alla voce di chi cede.

```svolgimento
**Le copie.** Le generazioni contano $3$, $9$, $27$ e $81$ persone, e le copie sono $3 + 9 + 27 + 81 = 120$.

**Senza tabella.** Il ramo di una persona della prima generazione comprende lei e i suoi discendenti, $1 + 3 + 9 + 27 = 40$ copie, che vanno trovate tutte, anche se nel frattempo sono state copiate altrove.

**Con la tabella.** Le voci sono $121$, una per la capacità originale e una per ogni cessione. Ogni copia del ramo raggiunge l’oggetto passando dalla voce della prima persona, e cancellare quella voce basta: un’operazione invece di quaranta, e nessuna copia da cercare. Il prezzo è un passaggio in più per ogni accesso, uno per ogni generazione.
```
