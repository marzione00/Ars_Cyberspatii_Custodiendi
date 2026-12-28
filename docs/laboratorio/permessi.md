# Il linguaggio dei permessi

Un programma descrive chi ha quali diritti, e secondo quali regole i diritti cambiano. È il linguaggio della parte Modelli e della lezione dei Fondamenti sui principi di Saltzer e Schroeder, e servirà al modulo 2. Le parole sono le stesse nelle due lingue; ogni istruzione è chiusa da un punto e virgola, e due barre `//` introducono un commento.

| Istruzione | Significato |
|---|---|
| `subject anna, bruno;` | chi può avere diritti: persone, programmi, procedure |
| `object report;` | ciò su cui si hanno diritti; un soggetto può comparire al posto di un oggetto |
| `right owns, reads;` | i nomi dei diritti, che possono anche ricordare un fatto accaduto |
| `anna, bruno reads report;` | i diritti che valgono dall’inizio |
| `command grant(p, q, f) if p owns f then q reads f;` | una regola |
| `run grant(anna, bruno, report);` | un comando da seguire quando il programma si apre |
| `never bruno reads report;` | nessuno stato raggiungibile soddisfa la condizione |
| `possible anna reads report;` | qualche stato raggiungibile la soddisfa |

Un nome si dichiara prima di usarlo e una volta sola.

## Condizioni ed effetti

Una condizione è una successione di richieste unite da `and`.

| Scrittura | Significato |
|---|---|
| `p owns f` | il diritto è presente |
| `not p owns f` | il diritto manca |
| `p is q`, `p is not q` | i due nomi sono uguali, sono diversi |

Dopo `then`, `q reads f` inserisce il diritto e `not p owns f` lo toglie. Gli effetti si applicano nell’ordine in cui sono scritti. La parte `if` può mancare.

Una lettera minuscola è una variabile. In un comando le variabili sono quelle elencate fra parentesi; in una proprietà stanno per nomi qualsiasi, e la proprietà riguarda ogni scelta possibile. Una variabile alla sinistra di un diritto prende i nomi dei soggetti, altrimenti quelli di soggetti e oggetti. **Due variabili possono indicare lo stesso nome**, come nel modello di Harrison, Ruzzo e Ullman: è ciò che rende possibili alcune violazioni, e per escluderlo si scrive `p is not q`.

Nel disegno un comando sta sulla linea del primo soggetto fra i nomi scelti. Se non ne contiene, sta su quella del soggetto che compare per primo dopo `then`.

## Rapporto con il modello di Harrison, Ruzzo e Ullman

I comandi sono quelli del modello, con due differenze. Mancano le operazioni che creano e distruggono soggetti e oggetti: gli stati raggiungibili sono perciò in numero finito, e la domanda se un diritto possa trapelare ha sempre risposta. Vi sono in più le condizioni sull’assenza di un diritto, che il modello esclude e senza le quali la divisione dinamica dei compiti non si può esprimere, a meno di togliere diritti (lezione Modelli 4, Proposizione 3).

`tests/unit/permissions.test.mjs` confronta la ricerca con `models/access.mjs`, scritto a parte, su programmi casuali.

## La ricerca

Un diritto che nessun comando inserisce o toglie resta quello iniziale, e le condizioni che ne parlano vengono decise una volta, prima della ricerca. Gli altri fatti sono i bit di un numero, che rappresenta lo stato. Gli stati si esaminano in ordine di distanza da quello iniziale, sicché la violazione mostrata è una delle più brevi.

Quando tutti gli stati raggiungibili sono stati esaminati, l’esito è definitivo per i nomi dichiarati. Non lo è per un numero maggiore di persone o di documenti: una violazione che richieda tre persone non si trova con due.

`possible` riguarda lo stato iniziale. Non dice che la condizione si possa raggiungere da ogni stato, e quindi non esclude che una scelta sfavorevole la renda irraggiungibile.

## Limiti

| Che cosa | Massimo |
|---|---|
| Caratteri di un programma | 20.000 |
| Soggetti, oggetti | 8, 8 |
| Diritti, comandi, proprietà | 12, 12, 8 |
| Variabili di un comando o di una proprietà | 4 |
| Comandi in fila con `run` | 12 |
| Scelte dei nomi da esaminare, in tutto | 20.000 |
| Stati visitati da una ricerca, meno se i comandi sono molti | 20.000 |
