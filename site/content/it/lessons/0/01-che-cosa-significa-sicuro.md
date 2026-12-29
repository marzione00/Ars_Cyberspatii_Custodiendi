---
titolo: Che cosa significa che un sistema è sicuro
obiettivo: Trasformare la parola «sicuro» in un’affermazione che si possa dimostrare o confutare, dichiarando il sistema, l’avversario, la proprietà e le ipotesi.
simbolo: recinto
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§1.1–1.8, 4.5 | L. Lamport, Proving the Correctness of Multiprocess Programs, 1977 | B. Alpern, F. B. Schneider, Defining Liveness, 1985 | M. R. Clarkson, F. B. Schneider, Hyperproperties, 2010 | H. M. D. Santos, Cybersecurity: A Practical Engineering Approach, 2022, §1.4
---
## Una cassaforte e quattro risposte {#cassaforte}

Comincio con una piccola storia, che contiene in miniatura quasi tutta questa lezione. Il proprietario di una cassaforte la dichiara sicura. Sicura per chi, contro che cosa, a quali condizioni? Alla prima domanda risponde «per me, contro i ladri»; alla seconda «contro il furto», e soltanto allora si accorge che avrebbe potuto temere anche la sostituzione dei gioielli con imitazioni, o l’impossibilità di aprire la cassaforte proprio quando gli serve; alla terza «purché il ladro non abbia un trapano e non conosca la parola d’ordine». La frase iniziale si è allungata parecchio, e soltanto adesso dice qualcosa.

La parola d’ordine, però, la conosce anche il tecnico che ha installato la cassaforte. Il proprietario gli fa promettere di non pronunciarla mai, in nessuna frase, e si riserva di controllare tutto ciò che dirà, una frase alla volta. Il tecnico mantiene la promessa. Interrogato su come trascorrerà la giornata, risponde con quattro frasi:

- Annaffio le piante del balcone, poi passo dal mercato.
- Leggo un libro sul giardino della villa in cui sono cresciuto.
- Beh, la villa aveva un nome; il giardino lo chiamavamo soltanto il giardino.
- All’imbrunire torno a casa e accendo la radio.

Nessuna frase contiene la parola, e il proprietario, che le ha esaminate una per una, è soddisfatto. Il lettore riesce ad aprire la cassaforte? La parola ha quattro lettere, e la risposta arriverà più avanti, quando ci servirà.

## Un aggettivo che aspetta i suoi complementi {#aggettivo}

Nel maggio del 2017 il programma ostile WannaCry raggiunse le macchine di diversi ospedali britannici, che spensero le proprie reti per limitarne la diffusione e dovettero in seguito chiudere i reparti di pronto soccorso, poiché le radiografie arrivavano in sala operatoria attraverso un server situato in un’altra città. L’episodio è riportato da Ross Anderson, il quale osserva che quegli ospedali possedevano generatori per le interruzioni della corrente e nessun equivalente per le interruzioni della rete. Chi li avesse descritti come protetti dai guasti avrebbe detto il vero per un genere di evento e il falso per un altro.

La storia della cassaforte suggerisce il modo più breve di dirlo: «sicuro» è un aggettivo che aspetta i suoi complementi. Sottintende un sistema, un insieme di eventi temuti e alcune condizioni, e finché questi termini restano impliciti la frase in cui compare non si può valutare, come non si può valutare «è più alto» senza sapere di chi e rispetto a chi. In questa lezione li renderemo espliciti, ne ricaveremo una definizione e ne esamineremo due conseguenze: la differenza fra ciò che occorre per mostrare un attacco e ciò che occorre per escluderne ogni altro, e l’esistenza di proprietà che non si possono accertare guardando le esecuzioni una alla volta, come il proprietario della cassaforte guardava le frasi del tecnico.

## I quattro termini {#termini}

Indichiamo con $S$ un sistema, con $C$ una classe di avversari, con $P$ una proprietà e con $H$ le ipotesi. Scriviamo $S \parallel E$ per il sistema che opera in presenza dell’avversario $E$, e $S \parallel E \models P$ quando la proprietà vale in ogni sua esecuzione. Il sistema è **sicuro** rispetto a $C$ e a $P$, sotto le ipotesi $H$, se

$$H \Rightarrow \forall E \in C : \; S \parallel E \models P$$

Ciascun termine richiede una scelta, e la storia della cassaforte li ha passati in rassegna tutti e quattro.

- Il **sistema** ha un’estensione che va dichiarata. Anderson ne distingue sei, dalla singola componente, come una carta o un protocollo, fino all’insieme che comprende applicazioni, personale, utenti e clienti. Una garanzia ottenuta per l’estensione più piccola viene spesso attribuita alla più grande, e molti dei fallimenti che il suo libro raccoglie nascono da questo scambio.
- L’**avversario** è descritto da ciò che può fare e da ciò che conosce, indipendentemente dalle sue intenzioni. Nei protocolli di questo sito coincide con la rete; per un archivio può essere un impiegato con accesso legittimo, e per la cassaforte era chi sa leggere le iniziali.
- La **proprietà** stabilisce quali esecuzioni sono ammesse.
- Le **ipotesi** raccolgono tutto ciò che viene creduto senza essere verificato: che una chiave sia segreta, che un orologio sia esatto, che un operatore segua la procedura.

Nel linguaggio di chi progetta, la proprietà richiesta prende il nome di **politica di sicurezza**, e il sistema fornisce i **meccanismi** che la realizzano. Una politica è breve e controllabile. L’esempio di Anderson riguarda la contabilità di una banca: in ogni operazione la somma degli addebiti è uguale alla somma degli accrediti, e le operazioni oltre un certo importo richiedono l’autorizzazione di due dirigenti.

## Le proprietà {#proprieta}

Le proprietà più comuni hanno nomi che la lingua corrente confonde, e conviene fissarli una volta per tutte.

| Proprietà | Che cosa richiede |
|---|---|
| Segretezza | soltanto i soggetti previsti possono venire a conoscenza di un’informazione |
| Integrità | un’informazione è rimasta come il suo autore l’ha composta |
| Autenticità | l’informazione è integra, proviene da chi dichiara di averla inviata ed è recente |
| Disponibilità | un servizio risponde entro il tempo stabilito a chi ha il diritto di usarlo |

La terza aggiunge alla seconda la **freschezza**, cioè l’assicurazione che un messaggio non sia la copia di uno precedente. Un assegno incassato dopo la scadenza prevista dalla legge è integro, poiché nessuno lo ha alterato, e tuttavia non vale più.

Alla segretezza sono vicini due termini di natura diversa. La **riservatezza**, nell’uso di Anderson, è l’obbligo di custodire i segreti altrui, come quello che lega un medico al paziente; la **vita privata** è il diritto di una persona a proteggere le informazioni che la riguardano. Qui si vede bene una differenza di livello: la segretezza è l’effetto di un meccanismo, mentre gli altri due sono rapporti fra persone, che un meccanismo può sostenere senza esaurirli.

## Un sistema e tre risposte {#tre}

Che la proprietà vada dichiarata si vede in un caso minimo. $A$ e $B$ condividono una chiave, e $A$ invia a $B$ un ordine cifrato, il cui contenuto è rappresentato dal valore $N_a$. L’avversario controlla la rete. Il programma sottopone lo stesso messaggio a tre richieste, e ammette che $B$ svolga il protocollo due volte. Prima di guardare l’esito, il lettore provi a indovinare quale delle tre cadrà.

```esempio vista=beliefs
// Un ordine cifrato con una chiave condivisa, sottoposto a tre richieste diverse.

// I due partecipanti onesti, che condividono una chiave.
agent A, B;
// Il contenuto dell’ordine, scelto da A.
nonce Na by A;

// A invia a B il proprio nome e l’ordine, cifrati con la chiave comune.
A -> B : {A, Na}shared(A, B);

// Il contenuto dell’ordine rimane fra i due partecipanti.
secret Na between A, B;
// Un ordine accettato da B è stato composto da A.
B authenticates A on Na;
// Ogni ordine accettato da B corrisponde a un invio distinto di A.
B authenticates A on Na once;
// Ciascun partecipante può svolgere il protocollo due volte.
sessions 2;
```
```uscita
secret Na between A, B | nessuno
B authenticates A on Na | nessuno
B authenticates A on Na once | attacco 2
```

Le prime due richieste sono soddisfatte e la terza è falsa: l’avversario, senza conoscere la chiave, conserva il messaggio e lo consegna di nuovo, e $B$ esegue due volte un ordine impartito una sola. Se l’ordine è una lettura la ripetizione è innocua, se è un pagamento il danno è evidente. La domanda se il protocollo sia sicuro ammette perciò tre risposte, e la scelta fra esse dipende dall’uso, che il protocollo non può conoscere.

## L’attacco e la garanzia {#asimmetria}

La negazione della (1) è l’esistenza di un avversario della classe e di un’esecuzione in cui la proprietà viene violata, mentre le ipotesi sono vere. Le due metà della frase hanno pesi molto diversi. Per mostrare che un sistema è insicuro basta un esempio, che chiunque può controllare; per mostrare che è sicuro occorre un ragionamento su tutti gli avversari della classe, compresi quelli che nessuno ha ancora immaginato. È la stessa asimmetria che separa, in matematica, un controesempio da un teorema.

Ne segue che l’assenza di attacchi noti ha un valore modesto. Anderson riferisce che dal 1995 le automobili vendute in Europa dovevano montare un dispositivo di blocco dell’accensione fondato sulla crittografia, e che fra il 2005 e il 2015 tutti i principali sistemi di questo genere, insieme con quelli di apertura a distanza, furono violati. Per anni, dunque, il silenzio della letteratura su questi dispositivi aveva detto poco della loro resistenza.

La dimostrazione, d’altra parte, vale quanto i termini che la precedono. Restringere $C$ o ampliare $H$ rende la (1) più facile da dimostrare e meno utile, e un attacco che riesce contro un sistema dimostrato sicuro si trova di regola fuori dalla classe considerata, oppure in un’ipotesi divenuta falsa. Chi leggeva le iniziali delle risposte del tecnico stava appunto fuori dalla classe che il proprietario aveva in mente.

## Proprietà che una sola esecuzione non rivela {#insiemi}

Rappresentiamo un sistema con l’insieme delle sue esecuzioni possibili. Una proprietà si dice **di traccia** quando è a sua volta un insieme di esecuzioni, quelle ammesse, e il sistema la soddisfa se

$$S \subseteq P$$

L’uguaglianza fra addebiti e accrediti è di questo tipo, perché si controlla su ogni esecuzione considerata per sé. Leslie Lamport distinse nel 1977 le proprietà che escludono un evento indesiderato da quelle che ne garantiscono uno desiderato, e nel 1985 Bowen Alpern e Fred Schneider dimostrarono che ogni proprietà di traccia è l’intersezione di una del primo genere e di una del secondo.

La segretezza intesa in senso pieno sfugge a questa forma, e qui ritroviamo la cassaforte. Consideriamo un sistema che riceve un bit segreto $h$ e produce un bit pubblico $l$, sicché ogni esecuzione è una coppia $(h, l)$. Il sistema non rivela il segreto se, dopo avere osservato $l$, restano possibili entrambi i valori di $h$, cioè se per ogni coppia

$$(h, l) \in S \; \Rightarrow \; (1 - h, l) \in S$$

**Proposizione.** Nessuna proprietà di traccia $P$ è soddisfatta da tutti e soli i sistemi che verificano la (3).

*Dimostrazione.* Sia $S_1$ il sistema con tutte e quattro le coppie, nel quale $l$ è estratto a sorte, e sia $S_2 = \{(0, 0), (1, 1)\}$ quello che copia il segreto nell’uscita. Il primo verifica la (3); il secondo la viola, perché $(0, 0)$ gli appartiene e $(1, 0)$ no. Se $P$ esistesse, si avrebbe $S_1 \subseteq P$, e poiché $S_2 \subseteq S_1$ anche $S_2 \subseteq P$, sicché $S_2$ non rivelerebbe il segreto, contro quanto si è appena visto. ∎

La dimostrazione usa soltanto il fatto che una proprietà di traccia, quando vale per un insieme, vale per ogni sua parte. Ogni esecuzione di $S_2$ è infatti possibile anche in $S_1$, e chi ne osserva una non ha modo di sapere in quale dei due sistemi si trovi: a rivelare il segreto è l’assenza delle altre. La cassaforte ne offriva un’immagine, che va maneggiata con cura. La parola d’ordine era scritta nelle iniziali delle quattro risposte: A, L, B, A. Nessuna frase la conteneva, e la conteneva la loro disposizione, una sotto l’altra. In quell’acrostico il segreto stava nell’insieme delle frasi di un’unica conversazione, mentre qui sta nell’insieme delle esecuzioni possibili; in entrambi i casi un controllo che esamina un elemento alla volta, per quanto scrupoloso, non può vederlo. Ne discende una conseguenza per chi progetta: precisare un sistema, eliminando alcuni dei comportamenti che la specifica lasciava aperti, conserva tutte le proprietà di traccia e può distruggere la segretezza. Michael Clarkson e Fred Schneider hanno chiamato **iperproprietà** gli insiemi di insiemi di esecuzioni, con i quali anche la (3) si può esprimere: per parlare del segreto bisogna salire di un livello, dalle esecuzioni agli insiemi di esecuzioni.

Il laboratorio adotta una nozione più debole, che è di traccia: `secret` richiede che in nessuna esecuzione l’avversario giunga a possedere il valore. Questa forma ignora ciò che si potrebbe indovinare confrontando esecuzioni diverse, e le parti Crittografia e Canali laterali riprenderanno la distinzione.

## Di chi ci si fida {#fiducia}

Le ipotesi $H$ elencano in particolare le componenti il cui guasto può violare la politica. Una componente di questo genere si dice **fidata**, mentre si dice **affidabile** quella che di fatto non si guasta. I due aggettivi sono indipendenti: dichiarare fidato un elemento descrive la posizione che occupa nel progetto e ne segnala il pericolo, senza attribuirgli alcun merito. Un impiegato che vende le chiavi in suo possesso è fidato, dal momento che il sistema dipende da lui, e non è affidabile. Il tecnico che conosceva la parola era fidato in questo senso preciso; quanto fosse affidabile, l’acrostico lo ha mostrato.

Ridurre $H$ significa perciò ridurre il numero degli elementi di cui ci si deve fidare, e buona parte dei protocolli e dei modelli di questo sito si può leggere come un modo di farlo. Il termine rimasto fuori dalla (1), sul quale Anderson insiste, è l’**incentivo**: se chi custodisce una chiave non subisce le conseguenze della sua perdita, l’ipotesi che la custodisca bene è debole, qualunque sia la qualità del meccanismo.

## Significato e limiti della definizione {#limiti}

La (1) è uno strumento per porre la domanda, e lascia aperti tre problemi. Il primo è che le ipotesi invecchiano. Le norme sulle carte a banda magnetica, scritte all’inizio degli anni Ottanta, supponevano che i dati della banda non fossero segreti e che le carte venissero inserite soltanto in apparecchi controllati dalle banche; quando si aggiunse alla banda un codice di verifica e le carte cominciarono a essere accettate nei negozi, entrambe le supposizioni diventarono false, in modo così graduale che, secondo Anderson, il settore non se ne accorse. Il secondo è che la definizione tratta tutti gli attacchi allo stesso modo, mentre chi deve decidere come spendere una somma limitata ha bisogno di sapere quanto siano probabili e quanto costino: è l’argomento della lezione sul rischio. Il terzo è che la sicurezza di due sistemi non implica quella della loro unione, come mostra il problema in fondo alla pagina.

## Domanda: I dati senza nome {#anonimi}

Un ospedale consegna ai ricercatori un archivio di ricoveri dal quale ha tolto i nomi, conservando sesso, anno di nascita, diagnosi e data dell’intervento, e afferma che la vita privata dei pazienti è protetta. Quale dei quattro termini della definizione è stato trascurato?

```risposta
È stato trascurato l’avversario, e in particolare ciò che egli conosce. Togliere il nome basta contro chi possiede soltanto l’archivio. Chi sa da un giornale che una certa persona è stata operata in un certo giorno, e ne conosce l’anno di nascita, può cercare la riga corrispondente e leggervi la diagnosi, poiché la combinazione dei campi rimasti individua spesso una sola persona. Come nell’acrostico della cassaforte, nessun campo da solo tradisce il paziente, e li tradisce la loro combinazione.

L’affermazione dell’ospedale va quindi completata dichiarando quali informazioni ulteriori si suppone che l’avversario possieda. Poiché queste sono fuori dal controllo di chi pubblica i dati, e crescono nel tempo, l’ipotesi che siano poche è fragile. La riservatezza differenziale, che il modulo 5 esaminerà, nasce dal proposito di ottenere una garanzia valida per qualunque conoscenza ulteriore.
```

## Problema: Due sistemi sicuri e la loro unione {#unione}

Sia $m$ un bit segreto e sia $k$ un bit estratto a sorte, con probabilità uguali e indipendentemente da $m$. Un primo sistema pubblica $k$; un secondo pubblica $c = m \oplus k$, dove $\oplus$ è la somma modulo 2. Il lettore dimostri che ciascuno dei due, considerato da solo, non rivela $m$, che la loro unione lo rivela, e dica quale termine della (1) è cambiato.

```svolgimento
Il primo sistema pubblica un valore che non dipende da $m$: per ogni $k$ osservato, $m$ può essere 0 oppure 1, e la (3) è verificata.

Per il secondo, fissiamo il valore osservato $c$. Se $m = 0$ deve essere $k = c$, se $m = 1$ deve essere $k = 1 \oplus c$; entrambi i casi sono possibili e hanno la stessa probabilità, $1/2$, sicché $c$ non modifica ciò che si sapeva di $m$. È il cifrario di Vernam, con un messaggio di un solo bit.

Chi osserva entrambi i valori calcola

$$c \oplus k = m \oplus k \oplus k = m$$

e conosce il segreto con certezza. A cambiare è stato $C$: nei primi due casi gli avversari osservano una sola uscita, nel terzo ne osservano due. Le due garanzie erano corrette e si riferivano a una classe più piccola di quella che il sistema composto incontra.
```
