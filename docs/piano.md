# Piano

Il sito espone la sicurezza informatica come disciplina che possiede definizioni, dimostrazioni e una storia. Un’idea ne percorre tutte le parti: un sistema è sicuro rispetto a un avversario, a una proprietà e a un insieme di ipotesi, e ciascuno dei tre termini va dichiarato prima di poter dire qualcosa.

## L’oggetto del laboratorio

In [Ars Computandi Quantica](https://github.com/marzione00/Ars_Computandi_Quantica) il lettore scrive un circuito e lo segue una porta alla volta. Qui l’oggetto corrispondente è il protocollo, che si segue un messaggio alla volta; allo stato quantistico corrisponde la conoscenza dei partecipanti e dell’avversario. La domanda posta a ogni protocollo è se uno stato vietato sia raggiungibile, e la stessa domanda ritorna per la matrice degli accessi, dove a cambiare sono i permessi: per i Modelli il laboratorio ha un secondo linguaggio, nel quale si seguono i comandi, e un terzo, nel quale si confrontano le esecuzioni di un programma.

Il rilevamento e la misura della riservatezza hanno natura statistica, come il vantaggio di un avversario nei giochi della crittografia: per quelle parti il laboratorio ha gli esperimenti, banchi con cursori che giocano molte volte una partita e confrontano la misura con la teoria.

## Il percorso

| Parte | Lezioni previste | Legame con la teoria della computazione | Strumento |
|---|---|---|---|
| **Fondamenti** | **che cosa significa «sicuro»**; **i principi di Saltzer e Schroeder**; **il rischio e i suoi limiti**; **di chi ci si fida, da Thompson alle autorità di certificazione** | che cosa significa decidere se un sistema è sicuro | lettura, linguaggio dei permessi |
| **Origini** | **Kerckhoffs e la separazione fra metodo e chiave**; **Shannon e il segreto**; **Multics e il rapporto Anderson**; **La chiave pubblica**; **Il verme di Morris**; **Da Wiener a Gibson, la parola ciberspazio** | informazione, calcolo, automi che si riproducono | lettura |
| **Crittografia** | **cifrari e indistinguibilità**; **funzioni di impronta**; **autenticazione dei messaggi**; **firme**; **scambio di chiavi**; **dimostrazioni per riduzione**; **il divario fra modello simbolico e modello computazionale** | funzioni unidirezionali, riduzioni dal caso medio | esperimenti |
| **Modelli** | **matrice degli accessi e teorema di Harrison, Ruzzo e Ullman**; **Bell e LaPadula**; **Biba**; **Clark e Wilson**; **non interferenza**; **il flusso dell’informazione nei programmi** | indecidibilità della sicurezza, raggiungibilità | linguaggi dei permessi e dei flussi |
| **1 Protocolli** | **Needham e Schroeder**; **domanda e risposta**; **server fidati e Kerberos**; **Woo e Lam, i messaggi che non si possono aprire**; **Diffie e Hellman**; **TLS 1.3** | NP-completezza e indecidibilità della ricerca; il logaritmo discreto | linguaggio dei protocolli |
| **2 Accessi** | **identità e autenticazione delle persone**; **liste di accesso e capacità**; **processi, contenitori e macchine virtuali**; **il monitor di riferimento nel sistema reale** | dal modello alla realizzazione | linguaggio dei permessi |
| **3 Canali laterali** | **il confinamento di Lampson**; **attacchi al tempo di calcolo**; **cache**; **esecuzione speculativa**; **contromisure a tempo costante** | che cosa l’astrazione trascura | esperimenti |
| **4 Reti** | **nomi e instradamento**; **filtri e reti private**; **certificati**; **negazione del servizio** | fiducia fra sistemi autonomi | esperimenti |
| **5 Web** | **la stessa origine**; **sessioni e richieste falsificate**; **tracciamento e consenso**; **riservatezza differenziale** | grafi del tracciamento, bilancio della riservatezza | esperimenti |
| **6 Rilevamento** | **tracce di esecuzione e chiamate di sistema**; **frequenza di base**; **scelta della soglia**; **spiegazione delle decisioni**; **dati contaminati e validazione** | il teorema di Rice e i limiti del riconoscimento | esperimenti |
| **7 Conflitto** | **catene di fornitura**; **attribuzione**; **norme**; **la natura del conflitto nel ciberspazio** | sistemi di cui nessuno conosce tutte le parti | lettura |

## Argomenti trattati altrove

Il sito rinvia, senza ripeterli, agli argomenti già esposti nei siti gemelli.

| Argomento | Dove si trova |
|---|---|
| Copie oltre il confine di un array, numeri che traboccano, iniezioni, password | [Ars Programmandi](https://github.com/marzione00/Ars_Programmandi), lezioni «Codice sicuro» |
| Pila, indirizzo di ritorno, difese della memoria | [SistemiLab](https://github.com/marzione00/Archittetura_PUB_), capitolo 2.7 |
| Virus informatici, contagio, immunità artificiale | [Ars Cybernetica](https://github.com/marzione00/Ars_Cybernetica), capitoli da 5 a 9 |
| Cifrario perfetto, RSA e Shor, BB84, reticoli e standard post-quantum | [Ars Computandi Quantica](https://github.com/marzione00/Ars_Computandi_Quantica), moduli 0, 5, 7 e 8 |

## Ordine dei lavori

- [x] Impianto della repository, documentazione, controlli automatici
- [x] Linguaggio dei protocolli, ricerca degli attacchi, quattro viste
- [x] Lezione campione, in italiano e in inglese
- [x] Prima lezione dei Fondamenti e seconda dei Protocolli, da Anderson
- [x] Modelli: sei lezioni, il linguaggio dei permessi e quello dei flussi
- [x] Rilettura delle prime ventidue lezioni: registro, lunghezza, equilibrio fra teoria e storia
- [x] Modulo 1 completo
- [x] Fondamenti completi
- [x] Origini complete
- [x] Modulo 2
- [x] Crittografia
- [x] Modulo 3
- [x] Modulo 4
- [x] Modulo 5
- [x] Modulo 6
- [x] Modulo 7
- [x] Glossario illustrato, indici e bibliografia ragionata, ricavati dalle lezioni
- [x] Collaudo del sito pubblicato nel browser, per i passi che non richiedono un dispositivo vero
- [ ] Ingresso del sito fra i moduli del sito personale dell’autore: pronto nel ramo `release/4.14.0` del sito personale, da unire
- [ ] Collaudo sui dispositivi veri e, sul sito pubblicato, collegamento su un altro dispositivo, file scaricato e uso senza rete
