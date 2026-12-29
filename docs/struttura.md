# Struttura del progetto

```
README.md               presentazione
LICENSE, LICENSES/      testi delle licenze; REUSE.toml dice quale vale per ogni file
CITATION.cff            dati per la citazione
.github/                controlli automatici, pubblicazione, segnalazioni di sicurezza
site/                   il sito: tutto ciò che viene pubblicato, e soltanto questo
docs/                   documentazione
tests/                  prove automatiche
tools/                  comandi per controllare e aggiornare
package.json, *.toml    strumenti di chi modifica il codice: il sito non ne dipende
```

`site/` è una cartella di file statici: si può copiare su qualunque server senza costruire niente. Il codice che si legge nella repository è quello che arriva al browser, con gli stessi nomi e gli stessi commenti.

Come si modifica il progetto è spiegato in [Sviluppo](sviluppo.md).

## Il sito

```
site/*.html             le pagine: scelta del modulo (index), laboratorio (lab), licenza e crediti (crediti),
                        glossario, indici e bibliografia (indici)
site/en/                le stesse pagine in inglese, scritte da uno strumento
site/content/it/, en/   lessons/, una cartella per ogni parte pronta; la guida
site/assets/            il codice delle pagine
site/sw.js              uso senza rete e impronte dei file conservati
site/SHA256SUMS         impronte di tutti i file pubblicati
```

Il codice è diviso in dieci parti. Ognuna conosce soltanto quelle elencate dopo di lei, e una prova lo controlla (`tests/unit/modules.test.mjs`).

| Cartella di `site/assets/` | Contenuto | Può usare |
|---|---|---|
| `lab/` | il laboratorio | `protocol/`, `permissions/`, `flows/`, `figures/`, `experiments/`, `common/` |
| `home/` | pagina di ingresso, stile delle pagine di solo testo | `protocol/`, `permissions/`, `figures/`, `common/` |
| `figures/` | le figure animate delle lezioni | `models/`, `common/` |
| `experiments/` | gli esperimenti delle lezioni: il banco con i cursori, il grafico, le definizioni | `crypto/`, `common/` |
| `crypto/` | i calcoli degli esperimenti: il generatore con seme, il cifrario in miniatura, SHA-256, i giochi della crittografia, dei canali laterali, delle reti, del web e del rilevamento | `common/` |
| `models/` | la matrice degli accessi, la macchina di Turing che essa imita, i livelli di Bell e LaPadula, le politiche di Biba, le macchine e la non interferenza | `common/` |
| `protocol/` | il linguaggio dei protocolli: lettura, deduzioni, ricerca, esecuzione, disegno | `common/` |
| `permissions/` | il linguaggio dei permessi: lettura, ricerca, esecuzione, disegno | `common/` |
| `flows/` | il linguaggio dei flussi: lettura, regole del compilatore, esecuzione, confronto, disegno | `common/` |
| `common/` | ciò che serve a tutte le pagine | nient’altro |

### `common/`

Lingue (`i18n.mjs`, `texts-en.mjs`), elementi della pagina (`dom.mjs`), numeri (`numbers.mjs`), testi delle lezioni (`markdown.mjs`, `math.mjs`), ciò che i linguaggi hanno in comune (`program.mjs`: errori, divisione in parole, lettura; `timeline.mjs`: la cornice del disegno di un’esecuzione), uso senza rete (`offline.mjs`), regola sui testi pericolosi (`guard.js`), regola sulle pagine che possono mostrare il laboratorio (`portal.mjs`), colori e caratteri (`theme.css`, `fonts.css`).

### `protocol/`

| File | Contenuto |
|---|---|
| `compile.mjs` | le parole riservate; dalle parole al protocollo: partecipanti, valori, messaggi, proprietà |
| `roles.mjs` | lo stesso protocollo visto da ciascun partecipante: che cosa può leggere, che cosa conserva chiuso |
| `terms.mjs` | i termini di cui sono fatti i messaggi |
| `unread.mjs` | per ogni parte che un partecipante non può aprire, in quali modi può essere letta altrove |
| `knowledge.mjs` | ciò che qualcuno conosce e ciò che ne può dedurre |
| `search.mjs` | la ricerca di uno stato in cui una proprietà è falsa |
| `run.mjs` | un’esecuzione messaggio per messaggio, prevista o di attacco, con la conoscenza di tutti |
| `drawing.mjs` | il disegno di un’esecuzione |

### `permissions/`

| File | Contenuto |
|---|---|
| `compile.mjs` | dalle parole al sistema: soggetti, oggetti, diritti, comandi, proprietà; un comando diventa un caso per ogni scelta dei nomi |
| `search.mjs` | la ricerca, fra gli stati raggiungibili, di quelli vietati e di quelli richiesti |
| `run.mjs` | un’esecuzione comando per comando, scritta nel programma, trovata dalla ricerca o scelta da chi legge |
| `drawing.mjs` | il disegno di un’esecuzione |

### `flows/`

| File | Contenuto |
|---|---|
| `compile.mjs` | dalle parole al programma: variabili con il livello, assegnamenti, scelte, cicli, proprietà |
| `certify.mjs` | le regole del compilatore, che leggono il testo e non lo eseguono |
| `run.mjs` | l’esecuzione passo per passo, una o due affiancate, con l’arresto deciso esattamente |
| `search.mjs` | il confronto di tutte le esecuzioni |
| `drawing.mjs` | il disegno, con una linea per ogni variabile |

### `models/`

`access.mjs` esegue i comandi di Harrison, Ruzzo e Ullman su una matrice e dice quali diritti trapelano; `turing.mjs` traduce una macchina di Turing in comandi e la segue passo per passo. La figura `turing` mostra i momenti così calcolati, e `tests/unit/models.test.mjs` confronta matrice e macchina su trecento macchine casuali. `levels.mjs` contiene i livelli, le tre proprietà di Bell e LaPadula, il sistema Z, e calcola dove può essere arrivata un’informazione al termine di un’esecuzione. `integrity.mjs` contiene le tre politiche di Biba. `interference.mjs` esegue macchine che rispondono a dei comandi, e dice se ciò che fa una persona può essere notato da un’altra, esaminando coppie di stati. Le figure usano questi modelli; il linguaggio dei permessi è scritto a parte, e una prova confronta la sua ricerca con `access.mjs`.

### `experiments/` e `crypto/`

| Cartella o file | Contenuto |
|---|---|
| `experiments/engine/bench.mjs` | il banco: cursori e scelte, misura di ogni punto del grafico, frase che confronta misura e teoria, comando per altre prove |
| `experiments/engine/chart.mjs` | il grafico: curva della teoria, punti misurati con l’intervallo di due errori standard |
| `experiments/index.mjs` | i nomi con cui le lezioni richiamano gli esperimenti, ciascuno caricato quando serve |
| `experiments/crypto/` | gli esperimenti della parte Crittografia, uno per file: valori, misura, teoria, frase |
| `experiments/channels/` | gli esperimenti del modulo 3, sui canali laterali, con la stessa forma |
| `experiments/network/` | gli esperimenti del modulo 4, sulle reti |
| `experiments/web/` | gli esperimenti del modulo 5, sul web |
| `experiments/detection/` | gli esperimenti del modulo 6, sul rilevamento |
| `crypto/random.mjs` | il generatore Mulberry32 e il seme ricavato dai valori, perché gli stessi valori diano la stessa misura |
| `crypto/toy.mjs` | il cifrario in miniatura: blocchi di 32 bit, quattro giri di Feistel, chiavi fino a 20 bit |
| `crypto/sha256.mjs` | SHA-256 secondo FIPS 180-4, con una versione rapida per i messaggi di otto byte degli esperimenti |
| `crypto/games.mjs` | i giochi delle lezioni, ciascuno giocato molte volte |
| `crypto/side.mjs` | i numeri normali, l’entropia binaria, la funzione di ripartizione normale e i giochi dei canali laterali |
| `crypto/network.mjs` | i giochi delle reti |
| `crypto/web.mjs` | i giochi del web |
| `crypto/detection.mjs` | i giochi del rilevamento |

### `figures/`

| Cartella o file | Contenuto |
|---|---|
| `engine/space.mjs` | la proiezione isometrica, i cammini, i movimenti; nessun legame con la pagina |
| `engine/scene.mjs` | la scena: solidi, linee, testi, targhette, cubi che trasportano un messaggio |
| `engine/player.mjs` | la cornice: frase del momento, comandi, movimento |
| `index.mjs` | i nomi con cui le lezioni richiamano le figure, ciascuna caricata quando serve |
| `protocols/` | le figure del modulo 1, una per file |

### `lab/`

```
page/          la pagina: main.mjs collega editor, ricerca, passi, schede, condivisione, guida
languages/     ciò che la pagina chiede a un linguaggio, e i tre che lo offrono: protocolli, permessi, flussi
lessons/       lettura delle lezioni, percorso, commenti riga per riga, verifica degli esercizi
views/         una vista per file: proprietà, conoscenza, deduzioni, convinzioni; matrice, comandi; memoria, regole
modules.mjs    le undici parti del sito e le sezioni del menu; «ready» indica quelle che hanno lezioni
```

La pagina non sa quale linguaggio sta usando. `languages/index.mjs` lo sceglie in base alla parte del sito, i permessi per i Modelli e i protocolli per le altre, oppure in base alla lezione, quando questa ne ha uno proprio, come Modelli 6. Il linguaggio resta lo stesso finché la pagina è aperta: passando a una lezione che ne usa un altro la pagina si ricarica. In testa al file sono elencati le funzioni e i testi che ogni linguaggio deve fornire.

## Che cosa succede quando si esegue un programma

Per un protocollo:

1. `lab/page/run.mjs` passa il testo a `compile()`, che restituisce il protocollo oppure un errore con la riga e un suggerimento.
2. `intended()` prepara l’esecuzione prevista e `drawRun()` la disegna; premendo un messaggio si salta a quel punto.
3. `search()` cerca, per ogni proprietà, uno stato raggiungibile in cui sia falsa.
4. `attack()` trasforma gli eventi trovati in una esecuzione da seguire: riunisce ciò che l’avversario lascia passare e annota per ogni momento la conoscenza di tutti.
5. Le viste leggono gli stessi dati; `lab/languages/story.mjs` scrive la frase del messaggio.

Per un sistema di permessi i passaggi sono gli stessi, con `scripted()` al posto di `intended()` e `followed()` al posto di `attack()`; per un programma con variabili segrete, con `requested()` e `compared()`. Una vista può inoltre proporre un’altra esecuzione: è ciò che fa la scheda dei comandi quando se ne sceglie uno.

## Le due lingue

La struttura di una pagina e il codice esistono una volta sola; in inglese cambiano i testi.

| Che cosa | Italiano | Inglese |
|---|---|---|
| Pagine | `site/*.html` | `site/en/*.html`, scritte da `tools/english_pages.mjs` con le traduzioni di `tools/english_pages.json` |
| Testi del codice | nel codice, segnati con `` it`…` `` | `site/assets/common/texts-en.mjs` |
| Lezioni e guida | `site/content/it/` | `site/content/en/`, con gli stessi nomi di file |
| Glossario, indici e bibliografia | `site/indici.html`, scritta da `tools/indices.mjs` con le lezioni italiane | `site/en/indexes.html`, scritta dallo stesso strumento con le lezioni inglesi |

La scelta della lingua porta alla pagina corrispondente, con la stessa lezione. I parametri degli indirizzi si leggono in entrambe le lingue: `modulo` o `module`, `lezione` o `lesson`, `sezione` o `section`, `paragrafo` o `part`, `linguaggio` o `language`, `lettura` o `reading`.
