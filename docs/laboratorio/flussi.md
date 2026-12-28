# Il linguaggio dei flussi

Un programma ha variabili segrete e variabili pubbliche. Il laboratorio lo sottopone alle regole di un compilatore e, a parte, ne confronta tutte le esecuzioni. È il linguaggio della lezione Modelli 6, e servirà al modulo 3. Le parole sono le stesse nelle due lingue; due barre `//` introducono un commento.

| Istruzione | Significato |
|---|---|
| `secret pin;` | una variabile il cui valore iniziale non va rivelato |
| `public guess, answer;` | variabili che chiunque legge, prima e dopo l’esecuzione |
| `answer := guess + 1;` | un assegnamento |
| `if pin = guess then answer := 1; else answer := 0;` | una scelta; la parte `else` può mancare |
| `while n > 0 do { n := n - 1; }` | un ciclo; le graffe riuniscono più istruzioni |
| `run pin = 3, guess = 1;` | i valori iniziali dell’esecuzione da seguire, gli altri sono 0; due righe `run` ne confrontano due |
| `certified;` | le regole del compilatore accettano il programma |
| `same results;` | gli stessi valori pubblici iniziali danno gli stessi risultati pubblici |
| `same halting;` | gli stessi valori pubblici iniziali fanno fermare il programma sempre, oppure mai |

Le proprietà si scrivono dopo l’ultima istruzione. I valori si compongono con `+`, `-`, `*` e le parentesi; una condizione confronta due valori con `=`, `!=`, `<`, `>`, `<=`, `>=`, più confronti si uniscono con `and`, e `not` ne nega uno.

## I numeri

I numeri vanno da 0 a 7, e dopo 7 si ricomincia da 0. Le memorie sono perciò in numero finito, con due conseguenze:

- tutte le esecuzioni si possono provare, da ogni scelta dei valori iniziali;
- un ciclo che ritrova la memoria di un momento precedente non terminerà mai, e uno che non la ritrova termina: l’arresto si conosce con certezza.

La lezione dimostra che per i programmi con numeri senza limite nessuna delle due domande ha in generale risposta.

## Le tre risposte

| Proprietà | Come si controlla | Numero scritto nelle lezioni |
|---|---|---|
| `certified` | un assegnamento è accettato se la variabile è segreta, oppure se sono pubbliche tutte quelle lette da esso e dalle condizioni che lo contengono | gli assegnamenti respinti |
| `same results` | per ogni scelta dei valori pubblici iniziali si raccolgono i risultati pubblici delle esecuzioni che si fermano | quanti risultati diversi, al più, con gli stessi valori pubblici iniziali |
| `same halting` | per ogni scelta dei valori pubblici iniziali si guarda se alcune esecuzioni si fermano e altre no | 2 |

La prima guarda soltanto il testo, le altre soltanto le esecuzioni. Il codice delle due parti è separato, e `tests/unit/flows.test.mjs` ne controlla l’accordo con la Proposizione 1 della lezione: su programmi casuali, uno accettato dà sempre gli stessi risultati. Le esecuzioni sono confrontate con un secondo interprete, scritto a parte.

Delle due esecuzioni mostrate, la ricerca sceglie quelle con meno passi fra le scelte dei valori pubblici che distinguono più risultati.

## Il disegno

Ogni linea è una variabile. Il quadrato è su quella che riceve un valore; la freccia vi arriva da quelle che lo determinano, intera se le legge l’assegnamento, tratteggiata se compaiono soltanto nelle condizioni. Un cerchio vuoto indica una condizione. In rosso è un assegnamento respinto. Con due esecuzioni, la seconda sta sotto la prima e le sue variabili hanno un apice.

## Limiti

| Che cosa | Massimo |
|---|---|
| Caratteri di un programma | 20.000 |
| Variabili | 5 |
| Istruzioni | 60 |
| Istruzioni o parentesi una dentro l’altra | 12 |
| Passi di tutte le esecuzioni confrontate | 6 milioni |
| Passi mostrati di un’esecuzione | 80 |
