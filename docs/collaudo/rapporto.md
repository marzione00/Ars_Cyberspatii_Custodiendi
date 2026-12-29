# 0.30.0 · Stato delle verifiche

Verifica locale del 29 dicembre 2026, in Chromium su Linux. Il controllo completo del sito pubblicato e quello sui dispositivi veri restano da eseguire.

| Verifica | Esito e perimetro |
|---|---|
| Forma del codice | Prettier, ESLint e Ruff senza segnalazioni. |
| Prove unitarie | 189 superate: deduzioni, i tre linguaggi, ricerca, lezioni, figure, traduzioni, pagine, moduli, robustezza. |
| Deduzioni | 6.000 casi generati a caso, confrontati con un secondo procedimento scritto a parte. |
| Elementi di un gruppo | Le deduzioni con l’elevamento a potenza confrontate, su 4.000 casi casuali, con un secondo procedimento che applica la regola a un insieme finito di elementi; su 120 protocolli costruiti attorno a uno scambio di Diffie e Hellman gli esiti non cambiano offrendo all’avversario anche gli elementi ascoltati elevati al suo esponente, e così su altri 494 in un confronto più lungo. |
| Parti che non si possono aprire | Su 150 protocolli casuali, per ogni proprietà contro la quale la ricerca non trova attacchi, non ne trova neppure una seconda che prova in ogni posizione tutti i termini; la seconda non sempre giunge al termine. In un confronto più ampio, su circa 1.900 protocolli, anche con due sessioni, nessuna differenza. |
| Protocolli noti | Attacco di Lowe trovato in sei messaggi e assente nella versione corretta, anche con due sessioni; replica e firma senza destinatario riconosciute; nessun attacco, entro i limiti dichiarati, per Needham–Schroeder simmetrico e Otway–Rees; con una vecchia chiave compromessa, l’attacco di Denning e Sacco in tre messaggi, assente quando il biglietto contiene l’ora; contro le versioni di Woo e Lam, gli attacchi di Abadi, di Clark e Jacob, di Anderson e Needham; nello scambio di Diffie e Hellman l’avversario nel mezzo e l’attacco alle firme senza nomi, assente nella variante ISO anche con due sessioni; in TLS 1.3 il messaggio del server rispedito al server quando i due versi hanno la stessa chiave, e la ripetizione dei dati anticipati. |
| Matrice degli accessi | Matrice e macchina di Turing confrontate su 300 macchine casuali, con un solo comando eseguibile a ogni passo. |
| Linguaggio dei permessi | Su 300 programmi casuali la ricerca raggiunge gli stessi stati di `models/access.mjs`, scritto a parte; nei 57 che violano la proprietà di prova, l’esecuzione mostrata porta a uno stato vietato con il minor numero di comandi. |
| Linguaggio dei flussi | Su 700 programmi casuali nessuno di quelli accettati dà risultati pubblici diversi, e con la regola sui cicli nessuno rivela il segreto con l’arresto; su cento di essi, a campione, le esecuzioni coincidono con quelle di un secondo interprete, e ignorando gli assegnamenti vietati il segreto non raggiunge i risultati pubblici. |
| Livelli | Le tre proposizioni della lezione provate su 4.000 esecuzioni casuali del modello e 1.000 del sistema Z. |
| Integrità | Le tre politiche di Biba su 1.000 esecuzioni casuali ciascuna, la corrispondenza con la proprietà stella su tutti i livelli di un reticolo di dodici, le etichette del problema per esaurimento. |
| Non interferenza | L’esame delle coppie di stati confrontato con la definizione su 400 macchine casuali, provando tutte le successioni di comandi abbastanza lunghe da distinguere due stati; il sistema della Proposizione 3 costruito per 300 esecuzioni; il problema del contatore per ogni N fino a 12. |
| Lezioni | 31 lezioni, 29 programmi, 5 esperimenti, 19 esercizi, 31 domande e 30 problemi per ciascuna lingua. Gli esiti scritti nel testo coincidono con quelli calcolati; il problema della finestra è controllato per esaurimento su un contatore ridotto, quello delle due chiavi su tre su mille valori casuali, contando i casi uno per uno; il limite di Gordon e Loeb su 800 funzioni casuali con logaritmo convesso, e lo scarto delle perdite correlate anche con una simulazione; la doppia compilazione su un modello di compilatori, e gli alberi della RFC 6962 fino a 200 elementi; gli apparati catturati del problema su Kerckhoffs, anche con una simulazione; la proposizione su Shannon, per enumerazione su una sostituzione di tre simboli; il limite di Bishop e Bloomfield, su intensità scelte e casuali e con una simulazione delle prove; il lavoro atteso negli enigmi di Merkle, esattamente su piccoli casi e con una simulazione; RSA e il sistema di Cocks su ogni messaggio dell’esempio; la fiducia fra macchine come raggiungibilità, su grafi casuali e con una simulazione; la costruzione del teorema di Kleene, eseguita in un piccolo linguaggio interpretato dalla prova; l’ordine ottimo dei tentativi, per esaurimento su distribuzioni casuali, e la necessità di ciascuna condizione della firma legata al sito; il vice che usa soltanto capacità ricevute, su esecuzioni casuali, e l’albero delle cessioni del problema sulla revoca; la condizione di Popek e Goldberg, su una piccola macchina con un monitor che emula le trappole; la proposizione sulle corse fra controllo e uso, per ogni momento scelto dall’avversario; il gioco dell’indistinguibilità sul cifrario in miniatura le collisioni delle prime cifre di SHA-256 la falsificazione del codice di una volta e la firma di Lamport usata più volte, confrontate con la teoria; la chiave di DSA ricavata da due firme con lo stesso valore; i costi del logaritmo discreto e il problema decisionale nel gruppo intero; SHA-256 confrontata con quella di Node. |
| Laboratorio | `tests/browser/laboratory.py`: ingresso, lezioni, attacco seguito in tre viste, violazione seguita nella matrice, comandi scelti a mano, due esecuzioni a confronto con i valori iniziali cambiati, editor, file, collegamento, esercizi, lettura, larghezza di telefono, guida compresa. |
| Figure | `tests/browser/figures.py`: 11 figure e 63 momenti per ciascuna lingua; avvio, pausa e ripresa. |
| Esperimenti | `tests/browser/experiments.py`: in ogni lingua ogni esperimento misura tutti i punti del grafico, senza valori mancanti, e misura di nuovo dopo un cursore mosso con la tastiera, una scelta e una richiesta di altre prove. |
| Inglese | `tests/browser/english.py`: nessuna parola italiana in pagine, lezioni, viste, esercizi e guida. |
| Accessibilità | `tests/browser/accessibility.py`: axe-core in 24 situazioni, due temi e due larghezze, senza violazioni; comandi con la tastiera. |
| Sicurezza | `tests/browser/attacks.py`: testo ostile, 11 valori in cinque parti dell’indirizzo, programmi oltre i limiti nei tre linguaggi, script modificati, pagina incorniciata. |
| Uso senza rete | `tests/browser/offline.py`: apertura dopo la prima visita, copie alterate sostituite, passaggio a una versione nuova. |
| Integrità | SHA-256 di 205 file pubblicati e SRI di 54 risorse locali. |
| Sito pubblicato | Pubblicato il 29 dicembre 2026; letta la pagina di ingresso. Il resto del [protocollo](protocollo.md) è da eseguire. |
| Dispositivi veri | Da eseguire: le misure del telefono sono state emulate. |

## Limiti noti

- La ricerca lavora con un numero limitato di sessioni e di stati. L’assenza di attacchi vale entro quei limiti e la pagina lo scrive accanto all’esito.
- Il modello considera la crittografia perfetta: le debolezze degli algoritmi, i tempi di risposta e gli errori di realizzazione restano fuori.

## Difetti corretti durante il collaudo

- Al posto di una parte che il destinatario non può aprire l’avversario provava soltanto termini già ascoltati, e la ricerca poteva dichiarare assente un attacco esistente. Il difetto era presente dalla prima versione; gli esiti riportati nelle lezioni sono rimasti gli stessi dopo la correzione. Un primo rimedio trascurava le parti ricevute due volte, e il confronto con la seconda ricerca lo ha rivelato.
- Se la ricerca raggiungeva il massimo degli stati proprio sull’ultimo stato in attesa, si dichiarava conclusa.
- Una variante di Woo e Lam, inserita nelle prove come versione corretta, si è rivelata esposta a un attacco per riflessione, ora documentato dalla prova stessa.
- Nei protocolli lunghi i nomi dei partecipanti uscivano dal disegno durante lo scorrimento: ora restano al margine.
