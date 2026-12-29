---
titolo: Il modello di Clark e Wilson
obiettivo: Proteggere i dati per mezzo di procedure verificate, riconoscere perché un’autorizzazione leghi tre termini e perché dividere i compiti richieda memoria, e separare ciò che un sistema può controllare da ciò che resta alle persone.
simbolo: varco
fonti: D. D. Clark, D. R. Wilson, A Comparison of Commercial and Military Computer Security Policies, 1987 | P. Hall, On Representatives of Subsets, 1935 | M. Bishop, Computer Security: Art and Science, 2003, §6.4 | R. Anderson, Security Engineering, 3rd ed., 2020, §12.2
---
La lezione precedente si è chiusa sulla promozione dei dati: il modello di Biba la affida a soggetti fidati, e non dice quali controlli debbano compiere. Le aziende hanno affrontato il problema molto prima dei calcolatori. Nella partita doppia ogni somma si scrive in due luoghi, e due conti che non coincidono rivelano un errore: è una ridondanza voluta, come quella che la lezione su Shannon ha trovato nelle lingue, messa al servizio di chi controlla invece che di chi decifra; chi ordina una merce, chi ne registra l’arrivo e chi la paga sono persone diverse. Nel 1987 David Clark e David Wilson, un informatico e un contabile, confrontarono queste consuetudini con le politiche militari e ne ricavarono un modello che rinuncia ai livelli.

La lezione ne espone le regole; mostra perché l’autorizzazione debba legare tre termini, e perché la divisione dei compiti richieda di ricordare il passato; individua infine nella teoria della computazione la ragione per cui alcune regole restano affidate alle persone. I casi si possono provare nel laboratorio, con il linguaggio dei permessi.

## Dati vincolati e procedure {#procedure}

I dati la cui correttezza è essenziale si chiamano **vincolati**, e devono soddisfare dei **vincoli di integrità**. Per i conti di una banca può essere

$$D + Y - W = T$$

dove $D$ è la somma dei versamenti della giornata, $Y$ il totale dei conti alla sera precedente, $W$ la somma dei prelievi e $T$ il totale attuale. Uno stato che soddisfa i vincoli si dice **valido**. Una **procedura di verifica** accerta che lo stato sia valido. Una **procedura di trasformazione** modifica i dati, e deve conservare la validità: partendo da uno stato valido, ogni sua esecuzione che termina conduce a uno stato valido. Mentre è in corso i vincoli possono essere violati, perché chi trasferisce una somma la toglie da un conto prima di aggiungerla all’altro. Le procedure si eseguono quindi una alla volta, o in modo che il risultato sia lo stesso.

**Proposizione 1.** Se lo stato iniziale è valido, se ogni procedura di trasformazione conserva la validità e se i dati vincolati cambiano soltanto per opera di queste procedure, eseguite una alla volta, lo stato al termine di ciascuna è valido.

*Dimostrazione.* Si procede per induzione sul numero delle procedure eseguite. Lo stato iniziale è valido. Se è valido quello che precede una procedura, lo è quello che la segue, e fino alla successiva i dati non cambiano. ∎

L’argomento è quello del teorema fondamentale di Bell e LaPadula, e vale per esso l’osservazione di McLean, secondo la quale l’induzione conserva qualunque proprietà. Qui però la proprietà ha un significato indipendente dal modello, perché i vincoli sono scritti da chi conosce l’attività, e ciascuna delle ipotesi è affidata a qualcuno che ne risponde.

## Nove regole {#regole}

Le ipotesi della proposizione diventano regole, divise in due gruppi. Quelle di **certificazione**, segnate con C, sono accertate da persone; quelle di **applicazione**, segnate con E, sono imposte dal sistema a ogni richiesta.

| Regola | Contenuto |
|---|---|
| C1 | le procedure di verifica accertano che tutti i dati vincolati siano validi |
| C2 | ogni procedura di trasformazione conserva la validità dei dati per i quali è certificata |
| C3 | le autorizzazioni rispettano la divisione dei compiti |
| C4 | ogni procedura aggiunge a un registro quanto serve a ricostruire l’operazione |
| C5 | una procedura che riceve un dato non vincolato lo trasforma in un dato valido oppure lo respinge |
| E1 | una procedura modifica soltanto i dati per i quali è certificata |
| E2 | una persona avvia una procedura su certi dati soltanto se è autorizzata a farlo |
| E3 | chi avvia una procedura viene prima autenticato |
| E4 | soltanto chi certifica una procedura può cambiarne le autorizzazioni, e non può eseguirla |

La regola C5 risponde alla domanda che Biba aveva lasciato aperta. Si certifica una volta il procedimento che promuove i dati, e il sistema lo applica a ciascun dato in arrivo.

## Tre termini insieme {#terne}

Per applicare la regola E2 il sistema conserva un elenco di **terne**, formate da una persona, una procedura e dei dati. Una matrice degli accessi sembrerebbe più semplice: anche una procedura è un soggetto, e basterebbe scrivere quali procedure ciascuno può avviare e quali dati ciascuna procedura può modificare. Nell’esempio una sola procedura scrive in due registri. Anna la deve usare per gli ordini, Bruno per le paghe.

```esempio
// Due impiegati usano la stessa procedura, ciascuno per il proprio registro.

// Le persone, e la procedura: anche questa agisce, ed è quindi un soggetto.
subject anna, bruno, post;
// I due registri.
object orders, payroll;
// Avviare una procedura, poter modificare un registro, averlo modificato.
right runs, changes, altered;

// Entrambi possono avviare la procedura.
anna, bruno runs post;
// La procedura è certificata per entrambi i registri.
post changes orders, payroll;

// Il sistema controlla le due coppie, una indipendentemente dall’altra.
command use(p, t, d)
  if p runs t and t changes d
  then p altered d;

// Anna si occupa degli ordini.
never anna altered payroll;
// Bruno si occupa delle paghe.
never bruno altered orders;
```
```uscita
never anna altered payroll | violazione 1
never bruno altered orders | violazione 1
```

Ciascuna delle due coppie è lecita, e la loro combinazione non lo è. Una terza relazione, fra le persone e i dati, risolve questo caso, come chiede di mostrare il primo esercizio. In generale non è sufficiente.

**Proposizione 2.** Vi sono insiemi di terne che non si possono rappresentare con tre relazioni a coppie, fra persone e procedure, fra procedure e dati, fra persone e dati, autorizzando una terna quando le sue tre coppie sono presenti.

*Dimostrazione.* Siano autorizzate le terne $(a, t, d)$, $(a, u, e)$ e $(b, t, e)$, dove $a$ e $b$ sono persone, $t$ e $u$ procedure, $d$ ed $e$ dati. Le relazioni devono contenerne tutte le coppie, e fra queste $(a, t)$, che viene dalla prima terna, $(a, e)$, che viene dalla seconda, e $(t, e)$, che viene dalla terza. Risulta allora permessa anche la terna $(a, t, e)$, che non è fra quelle autorizzate. ∎

Tre amici possono conoscersi a due a due senza essere mai stati insieme nella stessa stanza: le tre relazioni a coppie sono vere, e il fatto a tre non è mai accaduto. La proposizione dice la stessa cosa delle autorizzazioni, e il tutto, qui, non si ricava dalle parti prese a due a due. I rimedi sono due. Si può conservare l’elenco delle terne, come il modello prescrive, oppure introdurre un soggetto per ogni coppia di persona e procedura. Le terne diventano così coppie, fra questi nuovi soggetti e i dati, e la matrice degli accessi torna sufficiente. È ciò che si ottiene in Unix preparando copie distinte di una stessa procedura, ciascuna con i propri utenti.

## Dividere i compiti {#compiti}

La **divisione dei compiti** richiede che un’operazione delicata passi per almeno due persone, così che una frode esiga un accordo. È **statica** quando i compiti appartengono a gruppi separati una volta per tutte; è **dinamica** quando ciascuno può svolgere ogni compito, purché non ne svolga due per la stessa pratica. La seconda si adatta meglio al lavoro, e richiede memoria: ciò che è permesso dipende da ciò che è stato fatto. Il linguaggio la rappresenta con diritti che ricordano le azioni compiute.

```esempio
// Una fattura va registrata e poi approvata, e i due compiti spettano a persone diverse.

// Due impiegati.
subject anna, bruno;
// La fattura.
object invoice;
// Potersene occupare, averla registrata, averla approvata.
right clerk, entered, approved;

// Entrambi possono svolgere i due compiti.
anna, bruno clerk invoice;

// Chi è autorizzato registra la fattura.
command enter(p, f)
  if p clerk f
  then p entered f;
// Chi è autorizzato approva una fattura che qualcuno ha registrato.
command approve(p, q, f)
  if p clerk f and q entered f
  then p approved f;

// Nessuno deve svolgere entrambi i compiti.
never p entered f and p approved f;
// La fattura si deve poter approvare.
possible p approved f;
```
```uscita
never p entered f and p approved f | violazione 2
possible p approved f | possibile 2
```

La prima proprietà è violata, perché nulla dice che le due persone siano distinte. Una regola che si limiti ad aggiungere diritti non può rimediare.

**Proposizione 3.** In un sistema i cui comandi controllano soltanto la presenza di diritti, e non ne tolgono, si consideri uno stato nel quale una persona può registrare una pratica. Se da quello stato si può arrivare a farla approvare da lei, si può arrivare anche a uno stato in cui essa ha svolto entrambi i compiti.

*Dimostrazione.* La persona registri la pratica per prima cosa. Lo stato che ne risulta contiene tutti i diritti del precedente e quello che ricorda la registrazione. Come si è visto nella prima lezione, aggiungere diritti non impedisce mai un comando che prima era possibile: la successione che portava all’approvazione si può quindi eseguire ancora, e il suo termine contiene anche la registrazione, che nessuno ha tolto. ∎

Occorre dunque una condizione sull’assenza di un diritto, come `not p entered f`, che il modello di Harrison, Ruzzo e Ullman non ammette, oppure un comando che tolga qualcosa a chi ha svolto il primo compito. Il secondo esercizio chiede di correggere il programma, e la ricerca mostra che conta anche l’ordine delle operazioni.

## Certificare e applicare {#certificare}

Perché alcune regole siano affidate alle persone si comprende esaminando la più impegnativa, la C2.

**Proposizione 4.** Nessun procedimento stabilisce, per ogni programma e per ogni vincolo, se il programma conserva la validità.

*Dimostrazione.* Si prenda il vincolo $x = 0$. Dato un programma $P$ privo di ingressi, che non tocchi $x$, si costruisca il programma che esegue $P$ e poi assegna a $x$ il valore 1. Se $P$ si ferma, il nuovo programma conduce da uno stato valido a uno non valido; se $P$ non si ferma, non termina mai, e la condizione è rispettata. Il procedimento deciderebbe allora la fermata di $P$, il che è impossibile. ∎

Le regole di applicazione chiedono invece di consultare un elenco a ogni richiesta, e questo è sempre possibile. La distinzione fra i due gruppi, che Clark e Wilson ricavavano dall’esperienza, corrisponde quindi a un confine fra ciò che un sistema può accertare da solo e ciò che in generale non può. Gli autori raccomandavano di ridurre le certificazioni al minimo, perché sono complesse e soggette a errore. Per procedure di forma ristretta, o accompagnate da una dimostrazione che un programma sappia controllare, una parte del lavoro passa dal primo gruppo al secondo.

## Significato e limiti {#limiti}

Il modello protegge la coerenza dei dati, e tre questioni ne restano fuori.

- **La verità dei dati.** Un versamento registrato sul conto sbagliato conserva il totale, come osserva Anderson, e nessun vincolo lo rileva. I vincoli esprimono relazioni fra i dati, e la corrispondenza con i fatti richiede controlli esterni, per esempio il conteggio del denaro.
- **L’accordo fra persone.** La divisione dei compiti presuppone che chi li svolge non si accordi, e che a due nomi corrispondano due persone. Chi amministra il sistema e può creare un’utenza fittizia la aggira da solo.
- **Il lavoro che si ferma.** Se Anna e Bruno registrano entrambi la fattura, nel programma corretto nessuno dei due può più approvarla. La proprietà `possible` dice che l’approvazione si raggiunge dallo stato iniziale, e tace su ciò che accade dopo una scelta sfavorevole.

La lezione seguente torna alla riservatezza, e la definisce attraverso ciò che un osservatore può notare.

## Esercizio: Due registri {#registri}

Il programma è quello delle terne, con due proprietà in più: Anna deve poter modificare gli ordini e Bruno le paghe. Il lettore corregga le autorizzazioni e il comando in modo che tutte le proprietà siano rispettate, senza cambiare le persone, la procedura e i registri.

```inizio
// Due impiegati usano la stessa procedura, ciascuno per il proprio registro.
subject anna, bruno, post;
object orders, payroll;
right runs, changes, altered;

anna, bruno runs post;
post changes orders, payroll;

command use(p, t, d)
  if p runs t and t changes d
  then p altered d;

never anna altered payroll;
never bruno altered orders;
possible anna altered orders;
possible bruno altered payroll;
```
```soluzione
// Una terza relazione dice di quale registro si occupa ciascuno.

// Le persone, la procedura e i registri di prima.
subject anna, bruno, post;
object orders, payroll;
// Il diritto nuovo è assigned.
right runs, changes, altered, assigned;

// Le due relazioni di prima.
anna, bruno runs post;
post changes orders, payroll;
// La relazione fra le persone e i dati.
anna assigned orders;
bruno assigned payroll;

// Il comando controlla le tre coppie.
command use(p, t, d)
  if p runs t and t changes d and p assigned d
  then p altered d;

// Ciascuno modifica il proprio registro, e soltanto quello.
never anna altered payroll;
never bruno altered orders;
possible anna altered orders;
possible bruno altered payroll;
```
```sbagliata
subject anna, bruno, post;
object orders, payroll;
right runs, changes, altered;
anna runs post;
post changes orders;
command use(p, t, d) if p runs t and t changes d then p altered d;
never anna altered payroll;
never bruno altered orders;
possible anna altered orders;
possible bruno altered payroll;
```
```suggerimento
Le due relazioni presenti dicono chi può avviare la procedura e che cosa essa può modificare. Manca quella fra le persone e i registri.
```
```suggerimento
Si dichiari un quarto diritto, per esempio `assigned`, si scriva quale registro spetta a ciascuno, e si aggiunga la condizione al comando.
```

## Esercizio: Due persone {#persone}

Il lettore corregga i comandi della fattura in modo che nessuno possa svolgere entrambi i compiti, qualunque sia l’ordine delle operazioni, e che l’approvazione resti possibile.

```inizio
// Una fattura va registrata e poi approvata, e i due compiti spettano a persone diverse.
subject anna, bruno;
object invoice;
right clerk, entered, approved;

anna, bruno clerk invoice;

command enter(p, f)
  if p clerk f
  then p entered f;
command approve(p, q, f)
  if p clerk f and q entered f
  then p approved f;

never p entered f and p approved f;
possible p approved f;
```
```soluzione
// Ciascun comando controlla che la stessa persona non abbia già svolto l’altro compito.

// Le persone, la fattura e i diritti di prima.
subject anna, bruno;
object invoice;
right clerk, entered, approved;

// Entrambi possono svolgere i due compiti.
anna, bruno clerk invoice;

// Chi ha approvato la fattura non la può più registrare.
command enter(p, f)
  if p clerk f and not p approved f
  then p entered f;
// Chi l’ha registrata non la può approvare.
command approve(p, q, f)
  if p clerk f and q entered f and not p entered f
  then p approved f;

// Le due proprietà sono rispettate.
never p entered f and p approved f;
possible p approved f;
```
```sbagliata
subject anna, bruno;
object invoice;
right clerk, entered, approved;
anna, bruno clerk invoice;
command enter(p, f) if p clerk f then p entered f;
command approve(p, q, f) if p clerk f and q entered f and not p entered f then p approved f;
never p entered f and p approved f;
possible p approved f;
```
```sbagliata
subject anna, bruno;
object invoice;
right clerk, entered, approved;
anna, bruno clerk invoice;
command enter(p, f) if p clerk f then p entered f;
command approve(p, q, f) if p clerk f and q entered f and p is not q then p approved f;
never p entered f and p approved f;
possible p approved f;
```
```suggerimento
La condizione `p is not q` chiede che un’altra persona abbia registrato la fattura, e non esclude che l’abbia registrata anche chi approva.
```
```suggerimento
Dopo avere corretto `approve`, si segua la violazione che resta: chi approva può registrare in seguito. La condizione serve in entrambi i comandi.
```

## Domanda: Chi certifica {#certificatore}

La regola E4 vieta a chi certifica una procedura di eseguirla. Quale abuso impedisce, a quale principio corrisponde, e perché la regola C4 resta necessaria anche quando la E4 è rispettata?

```risposta
Chi può certificare una procedura e poi avviarla dispone da solo dell’intero sistema: scrive un programma che trasferisce denaro sul proprio conto, lo dichiara corretto, si autorizza a usarlo e lo esegue. Ogni controllo di applicazione viene superato, perché l’elenco delle terne dice che l’operazione è permessa.

La regola è una divisione dei compiti applicata al meccanismo stesso. Distingue chi stabilisce che cosa è lecito da chi compie le operazioni, e rende le autorizzazioni obbligatorie nel senso di Bell e LaPadula, perché chi le usa non può cambiarle.

Resta possibile che chi certifica sbagli, o che si accordi con chi esegue. Contro questi casi non vi è prevenzione, e serve poter ricostruire l’accaduto: il registro richiesto dalla C4, al quale si può soltanto aggiungere, permette a una terza persona di riconoscere il danno e di attribuirlo.
```

## Problema: Persone sufficienti {#sufficienti}

Una pratica richiede $k$ operazioni, che devono essere svolte da $k$ persone diverse, e ciascuna persona è autorizzata ad alcune operazioni. Il lettore dica sotto quale condizione la pratica si può completare, e costruisca un’assegnazione con tre persone e tre operazioni nella quale per ogni operazione vi sia qualcuno autorizzato, e la pratica non si possa completare. Mostri infine che, anche quando la condizione è soddisfatta, una scelta sbagliata all’inizio può bloccare la pratica, e dica quando questo non accade mai.

```svolgimento
**La condizione.** Completare la pratica significa scegliere per ogni operazione una persona autorizzata, senza ripetizioni. Se la scelta è possibile, comunque si prendano $j$ operazioni vi sono almeno $j$ persone autorizzate a svolgerne almeno una, e cioè quelle scelte. Il teorema di Philip Hall, del 1935, afferma che la condizione è anche sufficiente: se vale per ogni gruppo di operazioni, la scelta esiste.

**Un’assegnazione insufficiente.** Anna sia la sola autorizzata alle prime due operazioni, e tutti e tre alla terza. Per ogni operazione vi è qualcuno, ma alle prime due corrisponde una sola persona, e il gruppo formato da esse viola la condizione.

**Una scelta sbagliata.** Anna sia autorizzata a entrambe le operazioni di una pratica che ne ha due, e Bruno soltanto alla prima. La condizione vale, perché Bruno può svolgere la prima e Anna la seconda. Se però Anna svolge la prima, la seconda resta senza nessuno.

**Quando non accade mai.** Se ogni persona è autorizzata a tutte le operazioni e le persone sono almeno $k$, a ogni passo ne sono state impegnate meno di $k$, e ne resta almeno una libera. Più in generale basta che per ogni operazione vi siano almeno $k$ persone autorizzate: le altre operazioni ne impegnano al più $k - 1$.
```
