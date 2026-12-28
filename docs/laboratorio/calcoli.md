# Che cosa calcola il laboratorio

Il laboratorio decide se, con un numero fissato di sessioni, un protocollo possa raggiungere uno stato in cui una proprietà è falsa. Questa pagina espone il modello, le semplificazioni e ciò che un esito autorizza a concludere.

## Il modello

L’avversario è la rete, secondo il modello di Dolev e Yao. Ascolta ogni messaggio inviato, e un partecipante riceve soltanto ciò che l’avversario può comporre. Possiede un nome, `E`, una coppia di chiavi, una chiave condivisa con ciascun altro partecipante, un nonce e una chiave propri. La crittografia è perfetta: un termine chiuso si apre con la chiave corrispondente e con nient’altro, e due termini sono uguali soltanto se sono scritti nello stesso modo.

## Le deduzioni

`knowledge.mjs` mantiene l’insieme dei termini noti già scomposto: ogni successione viene divisa, ogni termine chiuso viene aperto appena la chiave diventa disponibile. Un termine si può inviare se appartiene all’insieme oppure se si compone con termini che si possono inviare. Che questo basti è dimostrato nella lezione 1 del modulo 1; `tests/unit/deduction.test.mjs` confronta inoltre le risposte, su seimila casi casuali, con quelle di un secondo procedimento che applica tutte le regole a tutte le parti dei termini.

## Il passato

Con `leaked`, prima di cominciare, l’avversario riceve tutti i messaggi dell’esecuzione prevista, composti con valori segnati `#0`, e i valori indicati. L’aggiunta è la stessa in ogni stato, e perciò non ne aumenta le componenti: ciò che l’avversario conosce resta determinato dai partecipanti.

## Gli elementi di un gruppo

Un elemento `exp(…)` è $g$ elevato a un insieme di esponenti, nel quale l’ordine non conta e un esponente può ripetersi. L’avversario può elevare un elemento noto a un esponente noto, e non ha alcuna regola che ne tolga uno: la lezione 5 del modulo 1 dimostra che può ottenere $g^X$ se e solo se ricava tutti gli esponenti di $X$, oppure conosce un elemento $g^S$ con $S$ contenuto in $X$ e ricava gli esponenti che mancano. `knowledge.mjs` applica questo criterio, e `tests/unit/deduction.test.mjs` lo confronta, su quattromila casi casuali, con un secondo procedimento che applica la regola a tutti gli elementi di un insieme finito.

Al posto di un elemento che un partecipante riceve senza poterlo controllare, l’avversario invia uno di quelli che ha ascoltato oppure $g^{N_e}$. `tests/unit/groups.test.mjs` confronta gli esiti con quelli di una ricerca che offre anche ciascuno di essi elevato a $N_e$.

## Le parti che non si possono aprire

Un partecipante che riceve una parte chiusa di cui non ha la chiave accetta qualunque cosa al suo posto, e i termini fra i quali l’avversario può scegliere sono infiniti. La scelta conta però in due casi soltanto. Nel primo il partecipante chiude a sua volta la parte in un messaggio, che può essere scambiato per un altro; nel secondo la riceve di nuovo, e controlla che sia la stessa. In entrambi importa quale forma qualcuno attribuisce a ciò che si trova in quel punto: `unread.mjs` confronta fra loro tutte le parti chiuse del protocollo, come le vede ciascun partecipante, e raccoglie le forme che possono coincidere; `knowledge.mjs` compone, per ogni forma, tutti i termini che l’avversario è in grado di comporre. Se nessuna forma è possibile basta un termine qualsiasi. Una parte che viene soltanto inoltrata in chiaro non dà nulla all’avversario, che potrebbe inviare la stessa cosa da sé.

Una parte composta in questo modo può contenerne un’altra, che a sua volta non si può aprire; oltre il secondo livello l’avversario vi mette un termine qualsiasi. `tests/unit/unread.test.mjs` confronta gli esiti con quelli di una ricerca che prova in ogni posizione tutte le forme e tutti i termini noti.

Fino alla versione 0.9.0 l’avversario metteva al posto di queste parti soltanto termini già ascoltati, e alcuni attacchi sfuggivano, fra i quali quello di Abadi contro il protocollo di Woo e Lam. Nessuno degli esiti riportati nelle lezioni è cambiato con la correzione.

## La ricerca

Uno stato è formato dal punto raggiunto da ogni partecipante e dai valori che ha trovato; ciò che l’avversario conosce ne è determinato. Da ogni stato si prosegue in tutti i modi possibili, in ampiezza: il primo stato in cui una proprietà è falsa fornisce un attacco con il minor numero di passi dei partecipanti.

Alcune semplificazioni riducono gli stati senza perdere attacchi:

- quando un partecipante riceve un messaggio invia subito quelli che seguono, perché l’avversario può sempre consegnarli più tardi;
- le sessioni dello stesso partecipante cominciano in ordine, perché sono identiche salvo i nomi dei valori;
- le sessioni di chi comincia si aprono come passi separati, sicché il caso in cui non siano mai avvenute rimane compreso.

## Le ipotesi

| Ipotesi | Conseguenza |
|---|---|
| Un partecipante anonimo non ha un nome che gli altri possano verificare | le proprietà che lo nominano si verificano soltanto dal suo punto di vista |
| Ogni partecipante onesto svolge soltanto la propria parte | un attacco in cui A sia insieme iniziatore e destinatario non viene cercato |
| Il numero delle sessioni è fissato | l’assenza di attacchi vale per quel numero |
| Nonce, chiavi e nomi non si confondono, e successioni di lunghezza diversa sono diverse | alcuni errori di tipo restano esclusi; fa eccezione una parte che il destinatario non può aprire, che tiene il posto di un termine qualsiasi e mai di una successione |
| L’avversario dispone di un solo nonce e di una sola chiave propri | un attacco che ne richieda due distinti non viene cercato |
| Le chiavi private e quelle condivise restano segrete, e così le chiavi di sessioni passate salvo quelle indicate con `leaked` | un attacco che presupponga una vecchia chiave compromessa si trova soltanto se il programma la dichiara |
| Il passato è una sola esecuzione, fra partecipanti onesti e senza interferenze; l’ora ha due soli valori, prima e adesso | gli scarti fra gli orologi e la durata della finestra di validità restano fuori |
| L’unico legame algebrico è l’elevamento a potenza, che non ammette inversi né prodotti fra elementi | un attacco che si serva della struttura del gruppo, come un elemento di ordine piccolo, non viene cercato |

## Come leggere un esito

- **Attacco**: esiste nel modello, e i suoi messaggi si possono seguire uno a uno. Fa uso soltanto di operazioni ammesse.
- **Nessun attacco**: tutti gli stati raggiungibili sono stati visitati. L’esito vale per le sessioni e le ipotesi dichiarate, e non costituisce una dimostrazione di sicurezza in generale: il problema con sessioni illimitate è indecidibile.
- **Ricerca interrotta**: gli stati, oppure le scelte che l’avversario ha in ciascuno, superano il massimo ammesso, e la domanda resta aperta.

Per la verifica di un protocollo reale si usano strumenti sviluppati a questo scopo, come ProVerif, Tamarin o Verifpal.

## Protocolli di controllo

`tests/unit/protocol.test.mjs` sottopone alla ricerca protocolli il cui esito è noto in letteratura: Needham e Schroeder a chiave pubblica, con l’attacco di Lowe, e la versione corretta; Needham e Schroeder a chiave segreta, anche con una vecchia chiave compromessa, dove si ritrova l’attacco di Denning e Sacco; la loro correzione con l’ora e lo scambio di Kerberos; Otway e Rees; Woo e Lam, dei quali vengono ritrovati l’attacco di Abadi, con due sessioni, quello di Clark e Jacob e quello di Anderson e Needham. `tests/unit/groups.test.mjs` fa lo stesso per lo scambio di Diffie e Hellman: l’avversario nel mezzo, l’attacco descritto da Diffie, van Oorschot e Wiener contro le firme senza nomi, la variante ISO e l’impronta di SIGMA, che resistono. `tests/unit/tls.test.mjs` controlla la stretta di mano di TLS 1.3 con il client anonimo, il messaggio del server rispedito al server quando i due versi hanno la stessa chiave, e la ripetizione dei dati inviati in anticipo.
