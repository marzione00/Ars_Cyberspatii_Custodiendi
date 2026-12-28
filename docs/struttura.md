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
site/*.html             le pagine: scelta del modulo (index), laboratorio (lab), licenza e crediti (crediti)
site/en/                le stesse pagine in inglese, scritte da uno strumento
site/content/it/, en/   lessons/, una cartella per ogni parte pronta; la guida
site/assets/            il codice delle pagine
site/sw.js              uso senza rete e impronte dei file conservati
site/SHA256SUMS         impronte di tutti i file pubblicati
```

Il codice è diviso in cinque parti. Ognuna conosce soltanto quelle elencate dopo di lei, e una prova lo controlla (`tests/unit/modules.test.mjs`).

| Cartella di `site/assets/` | Contenuto | Può usare |
|---|---|---|
| `lab/` | il laboratorio | `protocol/`, `figures/`, `common/` |
| `home/` | pagina di ingresso, stile delle pagine di solo testo | `protocol/`, `figures/`, `common/` |
| `figures/` | le figure animate delle lezioni | `models/`, `common/` |
| `models/` | la matrice degli accessi, la macchina di Turing che essa imita, i livelli di Bell e LaPadula, le politiche di Biba | `common/` |
| `protocol/` | linguaggio, deduzioni, ricerca, disegno di un’esecuzione | `common/` |
| `common/` | ciò che serve a tutte le pagine | nient’altro |

### `common/`

Lingue (`i18n.mjs`, `texts-en.mjs`), elementi della pagina (`dom.mjs`), numeri (`numbers.mjs`), testi delle lezioni (`markdown.mjs`, `math.mjs`), uso senza rete (`offline.mjs`), regola sui testi pericolosi (`guard.js`), regola sulle pagine che possono mostrare il laboratorio (`portal.mjs`), colori e caratteri (`theme.css`, `fonts.css`).

### `protocol/`

| File | Contenuto |
|---|---|
| `lexer.mjs` | dal testo alle parole; le stesse parole danno i colori all’editor |
| `compile.mjs` | dalle parole al protocollo: partecipanti, valori, messaggi, proprietà |
| `roles.mjs` | lo stesso protocollo visto da ciascun partecipante: che cosa può leggere, che cosa conserva chiuso |
| `terms.mjs` | i termini di cui sono fatti i messaggi |
| `knowledge.mjs` | ciò che qualcuno conosce e ciò che ne può dedurre |
| `search.mjs` | la ricerca di uno stato in cui una proprietà è falsa |
| `run.mjs` | un’esecuzione messaggio per messaggio, prevista o di attacco, con la conoscenza di tutti |
| `drawing.mjs` | il disegno di un’esecuzione |

### `models/`

`access.mjs` esegue i comandi di Harrison, Ruzzo e Ullman su una matrice e dice quali diritti trapelano; `turing.mjs` traduce una macchina di Turing in comandi e la segue passo per passo. La figura `turing` mostra i momenti così calcolati, e `tests/unit/models.test.mjs` confronta matrice e macchina su trecento macchine casuali. `levels.mjs` contiene i livelli, le tre proprietà di Bell e LaPadula, il sistema Z, e calcola dove può essere arrivata un’informazione al termine di un’esecuzione. `integrity.mjs` contiene le tre politiche di Biba. Da qui partirà il linguaggio dei permessi.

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
lessons/       lettura delle lezioni, percorso, commenti riga per riga, verifica degli esercizi
views/         una vista per file: proprietà, conoscenza, deduzioni, convinzioni
modules.mjs    le undici parti del sito e le sezioni del menu; «ready» indica quelle che hanno lezioni
```

## Che cosa succede quando si esegue un programma

1. `lab/page/run.mjs` passa il testo a `compile()`, che restituisce il protocollo oppure un errore con la riga e un suggerimento.
2. `intended()` prepara l’esecuzione prevista e `drawRun()` la disegna; premendo un messaggio si salta a quel punto.
3. `search()` cerca, per ogni proprietà, uno stato raggiungibile in cui sia falsa.
4. `attack()` trasforma gli eventi trovati in una esecuzione da seguire: riunisce ciò che l’avversario lascia passare e annota per ogni momento la conoscenza di tutti.
5. Le viste leggono gli stessi dati; `lab/page/story.mjs` scrive la frase del messaggio.

## Le due lingue

La struttura di una pagina e il codice esistono una volta sola; in inglese cambiano i testi.

| Che cosa | Italiano | Inglese |
|---|---|---|
| Pagine | `site/*.html` | `site/en/*.html`, scritte da `tools/english_pages.mjs` con le traduzioni di `tools/english_pages.json` |
| Testi del codice | nel codice, segnati con `` it`…` `` | `site/assets/common/texts-en.mjs` |
| Lezioni e guida | `site/content/it/` | `site/content/en/`, con gli stessi nomi di file |

La scelta della lingua porta alla pagina corrispondente, con la stessa lezione. I parametri degli indirizzi si leggono in entrambe le lingue: `modulo` o `module`, `lezione` o `lesson`, `sezione` o `section`, `paragrafo` o `part`.
