## Il laboratorio

La pagina è divisa in tre parti: i testi, il programma, i messaggi con le viste. Il pulsante **Esegui** cerca un attacco contro ogni proprietà dichiarata nel programma, e per quelle che ne hanno uno permette di seguirlo. I pulsanti **Al rallentatore** e **Passo** mostrano un’esecuzione un messaggio alla volta: quella prevista dal protocollo oppure l’attacco scelto. Le schede ne mostrano lo stesso istante da punti di vista differenti.

- **Proprietà**: l’esito della ricerca per ciascuna proprietà, e il numero degli stati esaminati.
- **Conoscenza**: i valori che ogni partecipante e l’avversario conoscono, e i messaggi che conservano senza poterli aprire.
- **Deduzioni**: come l’avversario ha ottenuto il messaggio che invia, oppure che cosa ha ricavato da quello che ha ascoltato.
- **Convinzioni**: con chi ogni partecipante crede di parlare, e con chi parla.

Nel disegno ogni linea è un partecipante e il tempo scorre da sinistra a destra. Premendo una freccia si raggiunge direttamente il messaggio corrispondente. In rosso è l’avversario, che nel programma non viene dichiarato: si chiama sempre E, controlla la rete e possiede una propria coppia di chiavi.

## Le lezioni e gli esercizi

Una lezione si può leggere accanto al programma oppure, con la **Modalità di lettura**, a pagina intera. Ogni esempio possiede i pulsanti che lo aprono nel laboratorio, e può essere modificato liberamente, poiché il testo della lezione conserva l’originale.

La verifica di un esercizio accetta ogni protocollo che conservi i partecipanti e le proprietà richieste, rispetti i vincoli del testo e resista alla ricerca. I programmi rimangono nella pagina e non vengono inviati ad alcun server; per conservarli o trasmetterli si può scaricare il testo oppure copiare un collegamento che lo contiene.

## Il linguaggio

Un programma dichiara i partecipanti e i valori nuovi, elenca i messaggi nell’ordine previsto e termina con le proprietà. Ogni istruzione si chiude con un punto e virgola, e i due segni `//` introducono un commento. Un partecipante può inviare soltanto ciò che conosce: i nomi, le chiavi pubbliche, le proprie chiavi, i valori che genera e quelli che ha potuto leggere.
