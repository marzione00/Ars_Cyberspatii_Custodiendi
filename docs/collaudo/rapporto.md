# 0.9.0 · Stato delle verifiche

Verifica locale del 28 dicembre 2026, in Chromium su Linux. Il controllo completo del sito pubblicato e quello sui dispositivi veri restano da eseguire.

| Verifica | Esito e perimetro |
|---|---|
| Forma del codice | Prettier, ESLint e Ruff senza segnalazioni. |
| Prove unitarie | 93 superate: deduzioni, i tre linguaggi, ricerca, lezioni, figure, traduzioni, pagine, moduli, robustezza. |
| Deduzioni | 6.000 casi generati a caso, confrontati con un secondo procedimento scritto a parte. |
| Protocolli noti | Attacco di Lowe trovato in sei messaggi e assente nella versione corretta, anche con due sessioni; replica e firma senza destinatario riconosciute; nessun attacco, entro i limiti dichiarati, per Needham–Schroeder simmetrico e Otway–Rees; con una vecchia chiave compromessa, l’attacco di Denning e Sacco in tre messaggi, assente quando il biglietto contiene l’ora. |
| Matrice degli accessi | Matrice e macchina di Turing confrontate su 300 macchine casuali, con un solo comando eseguibile a ogni passo. |
| Linguaggio dei permessi | Su 300 programmi casuali la ricerca raggiunge gli stessi stati di `models/access.mjs`, scritto a parte; nei 57 che violano la proprietà di prova, l’esecuzione mostrata porta a uno stato vietato con il minor numero di comandi. |
| Linguaggio dei flussi | Su 700 programmi casuali nessuno di quelli accettati dà risultati pubblici diversi, e con la regola sui cicli nessuno rivela il segreto con l’arresto; su cento di essi, a campione, le esecuzioni coincidono con quelle di un secondo interprete, e ignorando gli assegnamenti vietati il segreto non raggiunge i risultati pubblici. |
| Livelli | Le tre proposizioni della lezione provate su 4.000 esecuzioni casuali del modello e 1.000 del sistema Z. |
| Integrità | Le tre politiche di Biba su 1.000 esecuzioni casuali ciascuna, la corrispondenza con la proprietà stella su tutti i livelli di un reticolo di dodici, le etichette del problema per esaurimento. |
| Non interferenza | L’esame delle coppie di stati confrontato con la definizione su 400 macchine casuali, provando tutte le successioni di comandi abbastanza lunghe da distinguere due stati; il sistema della Proposizione 3 costruito per 300 esecuzioni; il problema del contatore per ogni N fino a 12. |
| Lezioni | 10 lezioni, 15 programmi, 8 esercizi, 10 domande e 9 problemi per ciascuna lingua. Gli esiti scritti nel testo coincidono con quelli calcolati; il problema della finestra è controllato per esaurimento su un contatore ridotto. |
| Laboratorio | `tests/browser/laboratory.py`: ingresso, lezioni, attacco seguito in tre viste, violazione seguita nella matrice, comandi scelti a mano, due esecuzioni a confronto con i valori iniziali cambiati, editor, file, collegamento, esercizi, lettura, larghezza di telefono, guida compresa. |
| Figure | `tests/browser/figures.py`: 8 figure e 47 momenti per ciascuna lingua; avvio, pausa e ripresa. |
| Inglese | `tests/browser/english.py`: nessuna parola italiana in pagine, lezioni, viste, esercizi e guida. |
| Accessibilità | `tests/browser/accessibility.py`: axe-core in 23 situazioni, due temi e due larghezze, senza violazioni; comandi con la tastiera. |
| Sicurezza | `tests/browser/attacks.py`: testo ostile, 11 valori in cinque parti dell’indirizzo, programmi oltre i limiti nei tre linguaggi, script modificati, pagina incorniciata. |
| Uso senza rete | `tests/browser/offline.py`: apertura dopo la prima visita, copie alterate sostituite, passaggio a una versione nuova. |
| Integrità | SHA-256 di 141 file pubblicati e SRI di 54 risorse locali. |
| Sito pubblicato | Pubblicato il 28 dicembre 2026; letta la pagina di ingresso. Il resto del [protocollo](protocollo.md) è da eseguire. |
| Dispositivi veri | Da eseguire: le misure del telefono sono state emulate. |

## Limiti noti

- La ricerca lavora con un numero limitato di sessioni e di stati. L’assenza di attacchi vale entro quei limiti e la pagina lo scrive accanto all’esito.
- Il modello considera la crittografia perfetta: le debolezze degli algoritmi, i tempi di risposta e gli errori di realizzazione restano fuori.

## Difetti corretti durante il collaudo

- Una variante di Woo e Lam, inserita nelle prove come versione corretta, si è rivelata esposta a un attacco per riflessione, ora documentato dalla prova stessa.
- Nei protocolli lunghi i nomi dei partecipanti uscivano dal disegno durante lo scorrimento: ora restano al margine.
