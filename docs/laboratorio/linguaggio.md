# Il linguaggio dei protocolli

Un programma descrive un protocollo con poche istruzioni, ciascuna chiusa da un punto e virgola. Le parole sono le stesse nelle due lingue. Due barre `//` introducono un commento, `/* … */` ne racchiude uno più lungo.

| Istruzione | Significato |
|---|---|
| `agent A, B;` | i partecipanti onesti |
| `server S;` | un partecipante fidato, conosciuto da tutti; l’avversario non può averne il ruolo |
| `nonce Na by A;` | un numero imprevedibile, generato da A in ogni sessione |
| `key K by S;` | una chiave nuova, generata da S in ogni sessione |
| `A -> B : {Na, A}pk(B);` | un messaggio |
| `secret Na between A, B;` | una proprietà di segretezza |
| `B authenticates A on Na;` | una proprietà di autenticazione |
| `B authenticates A on Na once;` | la stessa, con una sessione distinta per ogni conclusione |
| `sessions 2;` | quante volte ciascuno ripete la propria parte; una se manca |

Un nome si dichiara prima di usarlo e una volta sola. `E` è riservato all’avversario, che non si dichiara.

## I termini

| Scrittura | Significato |
|---|---|
| `Na, A` | una successione di termini |
| `{m}k` | il messaggio `m` chiuso con la chiave `k` |
| `pk(A)`, `sk(A)` | la chiave pubblica e la chiave privata di A |
| `shared(A, S)` | la chiave che A e S condividono da sempre |
| `h(m)` | l’impronta di `m`, che può essere usata come chiave |

`{m}pk(A)` si apre con `sk(A)`. `{m}sk(A)` si apre con `pk(A)`, che tutti possiedono, ed è quindi una firma dalla quale si legge il messaggio. Ogni altra chiave apre ciò che ha chiuso.

## Che cosa può fare un partecipante

Un partecipante conosce i nomi di coloro ai quali si rivolge, le chiavi pubbliche, le proprie chiavi, i valori che genera e quelli che ha potuto leggere. Chi inizia il protocollo sceglie i propri interlocutori; chi risponde impara chi sono da ciò che riceve.

Quando un messaggio contiene una parte che il destinatario non può aprire, questi la conserva e può soltanto inoltrarla. In quel punto accetta qualunque cosa, perché non ha modo di controllarla: è la condizione che rende possibili alcuni attacchi, come quello al protocollo di Woo e Lam.

Il compilatore respinge un protocollo che un partecipante onesto non potrebbe eseguire, e indica la riga e il valore che manca. Respinge anche il caso in cui un messaggio ricevuto chiuso diventi leggibile soltanto in seguito.

## Le proprietà

- **`secret V between A, B`** è falsa se l’avversario può ricavare il valore `V` di una sessione i cui interlocutori, secondo il partecipante, sono tutti onesti. Chi ha generato il valore se lo aspetta segreto dall’inizio, gli altri dopo avere concluso.
- **`B authenticates A on V`** è falsa se B conclude credendo di avere parlato con A, e nessuna sessione di A si è rivolta a B con lo stesso `V`.
- Con **`once`** è falsa anche se le conclusioni di B sono più numerose delle sessioni corrispondenti di A, come accade quando un messaggio viene ripetuto.

## Limiti

| Che cosa | Massimo |
|---|---|
| Caratteri di un programma | 20.000 |
| Partecipanti onesti, server | 4, 2 |
| Valori, messaggi | 12, 12 |
| Parentesi una dentro l’altra | 8 |
| Sessioni | 3 |
| Stati visitati da una ricerca | 12.000 |

Oltre l’ultimo limite la ricerca si ferma, e le proprietà senza un attacco restano senza risposta.
