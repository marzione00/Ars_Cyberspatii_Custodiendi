## Il laboratorio

La pagina è divisa in tre parti: i testi, il programma, i passi con le viste. Un programma ha variabili segrete e variabili pubbliche, e chi osserva legge le seconde, prima e dopo l’esecuzione. Il pulsante **Esegui** esegue il programma da tutti i valori iniziali possibili e dice, per ogni proprietà dichiarata, se è rispettata. I pulsanti **Al rallentatore** e **Passo** mostrano un passo alla volta: l’esecuzione richiesta dal programma con `run`, oppure le due che il confronto ha trovato.

- **Proprietà**: l’esito del confronto per ciascuna proprietà, e il numero delle esecuzioni esaminate.
- **Memoria**: il valore di ogni variabile. Prima del primo passo i valori iniziali si possono cambiare.
- **Regole**: per ogni assegnamento, da quali variabili riceve un valore, da quali condizioni dipende, e se il compilatore lo accetta.

Nel disegno ogni linea è una variabile, e il tempo scorre da sinistra a destra; le linee delle variabili segrete hanno il colore del ghiaccio. Il quadrato è sulla variabile che riceve un valore, e la freccia arriva da quelle che lo determinano: è intera se sono lette dall’assegnamento, tratteggiata se compaiono soltanto nelle condizioni. Il cerchio vuoto indica una condizione. In rosso è un assegnamento che porta un segreto in una variabile pubblica. Quando le esecuzioni sono due, la seconda sta sotto la prima, e le sue variabili hanno un apice.

## Le lezioni e gli esercizi

Una lezione si può leggere accanto al programma oppure, con la **Modalità di lettura**, a pagina intera. La verifica di un esercizio accetta ogni programma che abbia le stesse variabili con gli stessi livelli, rispetti le proprietà e, da qualunque valore iniziale, termini con gli stessi valori della soluzione. I programmi rimangono nella pagina e non vengono inviati ad alcun server; per conservarli o trasmetterli si può scaricare il testo oppure copiare un collegamento che lo contiene.

## Il linguaggio

Un programma dichiara le variabili, contiene le istruzioni e termina con le proprietà. Ogni assegnamento si chiude con un punto e virgola, e i due segni `//` introducono un commento. Le graffe riuniscono più istruzioni in una scelta o in un ciclo. Le variabili sono al massimo cinque, e quelle che `run` non nomina partono da 0.

I numeri vanno da 0 a 7. Dopo 7 si ricomincia da 0, sicché `7 + 1` dà 0 e `0 - 1` dà 7. Poiché i valori sono in numero finito, tutte le esecuzioni si possono provare, e di un ciclo si può dire con certezza se terminerà: non termina quando ritrova la memoria di un momento precedente. Per i programmi che calcolano con numeri senza limite nessuna delle due cose è possibile in generale.
