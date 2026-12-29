---
titolo: Il modello di Biba
obiettivo: Proteggere un dato da chi non merita fiducia, ricavare la garanzia dal modello precedente rovesciando un ordine, e riconoscere che cosa il rovesciamento non può dare.
simbolo: livelli
fonti: K. J. Biba, Integrity Considerations for Secure Computer Systems, 1977 | S. B. Lipner, Non-Discretionary Controls for Commercial Applications, 1982 | A. Sabelfeld, A. C. Myers, Language-Based Information-Flow Security, 2003 | Microsoft, Mandatory Integrity Control | M. Bishop, Computer Security: Art and Science, 2003, §§6.1–6.3 | R. Anderson, Security Engineering, 3rd ed., 2020, §9.3.5
---
Nella xilografia di Escher intitolata «Giorno e notte» due stormi di uccelli, uno bianco e uno nero, volano in direzioni opposte, e ciascuno fa da sfondo all’altro: lo stesso disegno, letto scambiando la figura con il fondo, diventa un altro disegno. Questa lezione mostra che l’integrità sta alla riservatezza come uno stormo all’altro. Le regole sono le stesse, lette con l’ordine rovesciato, e insieme alle regole si rovesciano, già pronte, le dimostrazioni.

Il modello di Bell e LaPadula permette a chi lavora a un livello basso di scrivere più in alto. La riservatezza non ne soffre; può soffrirne chi si affida a ciò che sta in alto. Un elettrocardiografo, nell’esempio di Anderson, conserva i valori della propria taratura, che ogni utente deve poter leggere e che soltanto un tecnico deve poter cambiare: qui importa chi scrive, e la segretezza non ha alcuna parte.

La proprietà richiesta si chiama **integrità**. Kenneth Biba ne propose un modello nel 1975, presso lo stesso istituto in cui lavoravano Bell e LaPadula, e lo pubblicò in forma riveduta nel 1977. La lezione mostra che il modello si ricava dal precedente rovesciando un ordine, insieme alle sue dimostrazioni; confronta le tre politiche che Biba descrisse; esamina infine ciò che il rovesciamento non può dare, perché un dato si può guastare anche quando nulla di estraneo lo raggiunge.

## Livelli di fiducia {#fiducia}

A ogni oggetto e a ogni soggetto si assegna un **livello di integrità**, indicato con $i(o)$ e $i(s)$, tanto più alto quanto maggiore è la fiducia che gli si accorda. Un programma fornito con il sistema sta in alto, un documento scaricato dalla rete in basso. I livelli formano un reticolo, come quelli di riservatezza, e si assegnano indipendentemente da questi: un comunicato pubblico può richiedere la massima integrità, e una notizia segreta può essere inattendibile.

Un oggetto si può danneggiare in due modi. Il danno è **diretto** quando vi scrive un soggetto poco fidato; è **indiretto** quando vi scrive un soggetto fidato, dopo avere letto o eseguito qualcosa che non meritava fiducia. La **politica stretta** di Biba, quella che di solito porta il suo nome, li vieta entrambi.

| Regola | Condizione | Danno impedito |
|---|---|---|
| lettura | $s$ legge $o$ soltanto se $i(s) \leq i(o)$ | indiretto |
| scrittura | $s$ scrive in $o$ soltanto se $i(o) \leq i(s)$ | diretto |

Una terza regola riguarda un soggetto che ne avvia un altro. Avviarlo equivale a trasmettergli dei dati, e la condizione è quella della scrittura.

## Una dimostrazione per due teoremi {#dualita}

Le due condizioni sono quelle della proprietà stella, con i termini scambiati, e l’osservazione si può rendere precisa. Dato un reticolo $L$, sia $L'$ l’insieme degli stessi livelli con l’ordine rovesciato, nel quale $x$ domina $y$ quando in $L$ è $y$ a dominare $x$. Anche $L'$ è un reticolo, perché il più basso fra i livelli che ne dominano due e il più alto fra quelli dominati da entrambi si scambiano le parti.

**Proposizione 1.** Un accesso rispetta la politica stretta con i livelli in $L$ se e solo se rispetta la proprietà stella con gli stessi livelli in $L'$.

*Dimostrazione.* Per la lettura la proprietà stella chiede che in $L'$ il livello del soggetto domini quello dell’oggetto, e questo in $L$ si scrive $i(s) \leq i(o)$. Per la scrittura chiede che in $L'$ il livello dell’oggetto domini quello del soggetto, e questo in $L$ si scrive $i(o) \leq i(s)$. Sono le due regole della tabella. ∎

Ogni enunciato della lezione precedente che dipenda soltanto dall’ordine si traduce quindi in un enunciato sull’integrità, e la dimostrazione vale per entrambi. Il procedimento ha un precedente illustre in geometria proiettiva, dove scambiando ovunque le parole «punto» e «retta» da ogni teorema se ne ottiene un altro, con la dimostrazione già scritta. Qui la parola da scambiare è «domina». Quello sui passaggi di informazione diventa il seguente: se ogni accesso rispetta la politica stretta, i livelli degli oggetti sono fissi e quello di ogni soggetto non sale mai, un’informazione che può passare da $o$ a $o'$ verifica

$$i(o') \leq i(o)$$

e ciò che è poco fidato non raggiunge mai ciò che lo è di più. La tabella raccoglie le altre corrispondenze.

| Riservatezza | Integrità |
|---|---|
| è vietato leggere più in alto | è vietato leggere più in basso |
| è vietato scrivere più in basso | è vietato scrivere più in alto |
| l’informazione può soltanto salire | l’informazione può soltanto scendere |
| un soggetto fidato declassifica | un soggetto fidato promuove |
| sistema Z: tutti al livello più basso | tutti al livello più alto |

L’ultima riga traduce la critica di McLean: un sistema che a ogni richiesta porti tutti al livello più alto soddisfa la politica stretta in ogni stato, e non protegge nulla.

## Tre politiche {#politiche}

La politica stretta è scomoda, perché un programma di livello alto non può neppure aprire un documento scaricato. Biba ne descrisse altre due.

Nella politica del **livello di magra** (*low-water mark*) ogni lettura è permessa, e il soggetto scende al più alto fra i livelli dominati sia dal proprio sia da quello dell’oggetto letto. È il rovescio del livello di piena, e per la Proposizione 1 la garanzia sui passaggi si conserva: il ragionamento è quello del problema che chiude la lezione precedente. L’inconveniente, che Biba stesso segnalava, è che leggendo un soggetto perde la possibilità di scrivere, a volte senza avvedersene, e per riacquistarla deve ricominciare da capo.

Nella politica **ad anelli** ogni lettura è permessa e il livello del soggetto resta fisso. Rimane in vigore la sola regola sulla scrittura.

```figura nome=politiche
Le stesse due richieste, leggere un documento scaricato e poi scrivere su una taratura, con le tre politiche. L’altezza indica la fiducia. In ghiaccio ciò che viene dalla rete e chi lo ha letto, in rosso l’oggetto fidato che può esserne stato raggiunto.
```

**Proposizione 2.** Nella politica ad anelli chi scrive in un oggetto ha un livello che lo domina. Un’informazione può tuttavia passare da $o$ a $o'$ anche se $i(o')$ è più alto di $i(o)$.

*Dimostrazione.* La prima parte è la regola sulla scrittura. Per la seconda bastano due livelli: $s$ e $o'$ siano al livello alto, $o$ al livello basso. Il soggetto $s$ legge $o$, come è sempre permesso, e poi scrive in $o'$, che è al suo stesso livello. ∎

Contro il danno indiretto questa politica non offre dunque difesa, e Biba lo dichiarava, lasciando ai programmi il compito di controllare ciò che leggono. Il manuale di Bishop estende invece anche ad essa il teorema sui passaggi di informazione; il controesempio mostra che l’estensione non è possibile.

La differenza ha un interesse pratico. Dalla versione Vista in poi Windows assegna a processi e oggetti un livello di integrità, basso, medio, alto o di sistema, e se non riceve altre istruzioni vieta soltanto di scrivere più in alto, come nella politica ad anelli. L’avvio di un programma segue una regola più severa, perché il nuovo processo riceve il minore fra il livello di chi lo avvia e quello del file, come nel livello di magra. Un programma di livello basso resta così confinato, mentre un documento di livello basso può agire attraverso il programma che lo apre.

## Riservatezza e integrità insieme {#insieme}

Un sistema può applicare nello stesso tempo il modello di Bell e LaPadula e quello di Biba, con due livelli per ogni soggetto e per ogni oggetto. Che i livelli debbano essere due, e indipendenti, risulta da ciò che accade quando coincidono.

**Proposizione 3.** Se il livello di riservatezza e quello di integrità coincidono per ogni soggetto e per ogni oggetto, un accesso rispetta entrambi i modelli soltanto quando soggetto e oggetto hanno lo stesso livello.

*Dimostrazione.* Per leggere, il primo modello chiede che il livello del soggetto domini quello dell’oggetto, e il secondo che ne sia dominato; per scrivere, le richieste si scambiano. In entrambi i casi ciascuno dei due livelli domina l’altro, e in un ordine ciò accade soltanto se sono uguali. ∎

Il sistema si dividerebbe in compartimenti privi di comunicazione. Con livelli indipendenti si ottengono combinazioni utili, e nel 1982 Steven Lipner mostrò come esprimere in questo modo le esigenze di un’azienda, nella quale chi sviluppa i programmi non deve toccare i dati in uso e chi li usa non deve poterli modificare. Il problema alla fine della lezione ne propone un caso ridotto.

## Che cosa il rovesciamento non dà {#correttezza}

La corrispondenza fra i due modelli riguarda i passaggi di informazione, e la riservatezza si esaurisce in questi: un segreto resta tale finché il suo contenuto non arriva a chi non deve conoscerlo. Un dato può invece diventare falso senza che nulla lo abbia raggiunto dall’esterno, come osservano Andrei Sabelfeld e Andrew Myers, perché un programma del livello più alto contiene un errore di calcolo. Biba chiamava interne le minacce di questo genere e le affidava alla verifica dei programmi. La politica stretta garantisce quindi che un danno abbia origine al livello dell’oggetto o più in alto, e nulla dice della competenza di chi vi si trova.

Un secondo limite riguarda entrambe le proprietà. I livelli tengono conto dei passaggi possibili, e una politica fondata su di essi respinge anche accessi innocui. Sarebbe preferibile un controllo esatto, che intervenisse soltanto quando il contenuto di $o$ influisce davvero su quello di $o'$.

**Proposizione 4.** Nessun procedimento stabilisce, per ogni programma autorizzato a leggere $o$ e a scrivere in $o'$, se in qualche esecuzione il contenuto di $o$ possa influire su quello di $o'$.

*Dimostrazione.* Dato un programma $P$ privo di ingressi, che non tocchi i due oggetti, si costruisca il programma che esegue $P$ e poi copia $o$ in $o'$. Il contenuto di $o$ influisce su quello di $o'$ se e solo se $P$ si ferma. Il procedimento deciderebbe allora la fermata di $P$, il che è impossibile. ∎

Un controllo che termini sempre deve perciò approssimare. La politica stretta e quella del livello di magra lo fanno dalla parte della prudenza: possono respingere un accesso innocuo, e non ammettono alcun passaggio dal basso verso l’alto fra quelli che il modello registra.

## Significato e limiti {#limiti}

Il modello stabilisce che cosa possa accadere fra livelli assegnati, e lascia aperta la questione di come si assegnino. Ciò che entra da fuori, una cifra digitata o un modulo compilato, nasce al livello più basso, e per servire a qualcosa va promosso. Un sistema in uso promuove dati in continuazione, e il modello affida il compito a soggetti fidati, senza indicare quali controlli debbano eseguire prima di farlo.

Nel 1987 David Clark e David Wilson partirono da questo punto, osservando come lavorano le aziende: i dati importanti vi si modificano soltanto attraverso certe procedure, che qualcuno ha verificato, e nessuno compie da solo un’operazione intera. Il loro modello è l’argomento della lezione seguente.

## Domanda: Un documento e un programma {#scaricato}

In un sistema che applica la politica ad anelli, con la regola di avvio descritta nel testo, si ricevono dalla rete un programma e un documento, entrambi al livello basso. Un utente, che lavora al livello medio, avvia il primo e apre il secondo con il proprio programma di scrittura. Che cosa è garantito nei due casi, e come si potrebbe estendere al secondo la protezione del primo?

```risposta
Il programma ricevuto viene avviato al minore dei due livelli, quello basso. Può leggere i documenti dell’utente, perché la politica ad anelli non limita la lettura, e non può modificarli. L’integrità dei documenti è salva; la loro riservatezza dipende da altri controlli, per esempio sull’accesso alla rete.

Il documento viene aperto da un processo di livello medio, che dopo averlo letto resta tale. Se il documento è costruito in modo da sfruttare un errore del programma di scrittura, le istruzioni che ne risultano agiscono al livello medio, e possono modificare tutto ciò che l’utente può modificare. È il danno indiretto della Proposizione 2.

La protezione si estende applicando anche alla lettura il livello di magra, oppure aprendo i documenti di provenienza esterna con un processo separato, avviato al livello basso. Il secondo rimedio conserva al programma principale la possibilità di scrivere, e richiede che il passaggio di un documento al livello medio sia una decisione esplicita.
```

## Problema: Sviluppo, uso, revisione {#azienda}

Un’azienda ha tre gruppi di persone e quattro oggetti: il codice in sviluppo, il codice in uso, i dati e il registro delle operazioni. Gli utenti devono leggere il codice in uso, leggere e modificare i dati, aggiungere righe al registro senza leggerlo. Gli sviluppatori devono leggere e modificare il codice in sviluppo e aggiungere righe al registro, e non avere altri accessi. I revisori devono leggere ogni cosa e non scrivere nulla. Il lettore assegni i livelli, con due gradi e due categorie per la riservatezza e tre gradi per l’integrità, in modo che i modelli di Bell e LaPadula e di Biba permettano questi accessi e nessun altro. Dica poi quale operazione necessaria all’azienda resti esclusa.

```svolgimento
Le categorie di riservatezza sono «uso» e «sviluppo», e separano i primi due gruppi. I revisori leggono tutto, e hanno quindi il grado alto e tutte le categorie; il registro, che gli altri non devono leggere, sta al loro stesso livello. Quanto all’integrità, chi legge ogni cosa deve avere un’integrità dominata da quella di ogni oggetto: ai revisori spetta il grado più basso, inferiore a quello del registro, che altrimenti potrebbero modificare. Il codice in uso sta più in alto degli utenti, che lo leggono e non devono alterarlo.

| Soggetto o oggetto | Riservatezza | Integrità |
|---|---|---|
| utenti | bassa, {uso} | 1 |
| sviluppatori | bassa, {sviluppo} | 1 |
| revisori | alta, {uso, sviluppo} | 0 |
| codice in uso | bassa, {uso} | 2 |
| dati | bassa, {uso} | 1 |
| codice in sviluppo | bassa, {sviluppo} | 1 |
| registro | alta, {uso, sviluppo} | 1 |

Gli utenti hanno lo stesso livello dei dati per entrambe le proprietà, e possono leggerli e modificarli; leggono il codice in uso e non vi scrivono, perché la sua integrità è maggiore; scrivono nel registro, più alto per riservatezza, e non lo leggono. Per gli sviluppatori il ragionamento è lo stesso, e la categoria li separa dal resto. I revisori potrebbero scrivere, per la riservatezza, soltanto nel registro, e l’integrità lo impedisce.

Resta esclusa l’installazione, cioè il passaggio di un programma dallo sviluppo all’uso: chi la esegue deve leggere un oggetto della categoria «sviluppo» e scrivere in uno che ha la sola categoria «uso» e integrità 2, e nessun livello lo consente. Occorre un soggetto fidato, che cambi la categoria e promuova il programma dopo averlo controllato. L’eccezione riguarda una sola operazione, sulla quale si può quindi concentrare la verifica.
```
