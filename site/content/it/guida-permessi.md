## Il laboratorio

La pagina è divisa in tre parti: i testi, il programma, i comandi con le viste. Un programma descrive chi ha quali diritti e secondo quali regole i diritti cambiano. Il pulsante **Esegui** esamina gli stati che si possono raggiungere e dice, per ogni proprietà dichiarata, se è rispettata. I pulsanti **Al rallentatore** e **Passo** mostrano un comando alla volta: quelli richiesti dal programma con `run`, oppure quelli che la ricerca ha trovato. Le schede mostrano lo stesso istante da punti di vista differenti.

- **Proprietà**: l’esito della ricerca per ciascuna proprietà, e il numero degli stati esaminati.
- **Matrice**: chi ha quale diritto su che cosa, con ciò che è appena cambiato.
- **Comandi**: le regole che in quello stato si possono applicare. Premendone una la si esegue, e l’esecuzione prosegue da lì.

Nel disegno ogni linea è un soggetto e il tempo scorre da sinistra a destra. Il punto è sulla linea di chi esegue il comando, la freccia raggiunge quella di chi vede cambiare i propri diritti. Un comando le cui condizioni non valgono è respinto e resta barrato. In rosso è il comando che viola una proprietà.

## Le lezioni e gli esercizi

Una lezione si può leggere accanto al programma oppure, con la **Modalità di lettura**, a pagina intera. La verifica di un esercizio accetta ogni programma che conservi soggetti, oggetti e proprietà, non alteri i diritti iniziali di cui le proprietà parlano, e le rispetti tutte. I programmi rimangono nella pagina e non vengono inviati ad alcun server; per conservarli o trasmetterli si può scaricare il testo oppure copiare un collegamento che lo contiene.

## Il linguaggio

Un programma dichiara soggetti, oggetti e diritti, elenca quelli che valgono dall’inizio, definisce i comandi e termina con le proprietà. Ogni istruzione si chiude con un punto e virgola, e i due segni `//` introducono un commento. I diritti hanno il nome che si preferisce, e possono anche ricordare che cosa è accaduto. Un soggetto può comparire al posto di un oggetto.

In un comando le variabili sono lettere minuscole. Il comando si può eseguire per ogni scelta dei nomi che rispetti le condizioni, e due variabili possono indicare lo stesso nome: per escluderlo si scrive `p is not q`. In una proprietà le variabili stanno per nomi qualsiasi. Il linguaggio non crea soggetti né oggetti, e per questo gli stati sono in numero finito e la risposta della ricerca è definitiva per i nomi dichiarati.
