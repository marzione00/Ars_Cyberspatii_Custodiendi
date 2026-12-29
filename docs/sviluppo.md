# Sviluppo

Guida per chi modifica il codice. Dove si trova ogni cosa è in [Struttura del progetto](struttura.md).

## Preparazione

Servono Node.js 22.22.2 o successivo e Python 3.12 o successivo.

```sh
npm ci
python3 -m pip install -r tests/requirements.txt
python3 -m playwright install chromium
```

Le ultime due righe servono per le prove nel browser e per controllare il codice Python. Il sito si apre senza installare niente:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Comandi

| Comando | Effetto |
|---|---|
| `npm run format` | mette in ordine JavaScript, CSS e Python |
| `npm run refresh` | riscrive ciò che si ricava da altro: traduzioni in ordine, indici delle lezioni, pagine inglesi, impronte |
| `npm run check` | controlla forma, regole, prove unitarie e impronte: è ciò che fa GitHub a ogni proposta |
| `npm test` | soltanto prove unitarie e impronte |
| `python3 tools/check.py --browser` | anche le prove in Chromium |
| `python3 tools/check.py --browser laboratory offline` | soltanto le prove indicate |

`npm run refresh` chiama cinque strumenti, che si possono usare anche da soli.

| Strumento | Effetto |
|---|---|
| `node tools/translations.mjs` | mette in ordine `texts-en.mjs`, toglie le traduzioni inutili, elenca quelle che mancano |
| `node tools/lesson_index.mjs` | ricava dalle intestazioni gli indici delle lezioni, nelle due lingue |
| `node tools/english_pages.mjs` | riscrive le pagine in inglese; si ferma se una frase non ha traduzione |
| `node tools/indices.mjs` | ricava dalle lezioni il glossario, l’indice delle lezioni e la bibliografia, nelle due lingue, dentro la cornice della pagina dei crediti |
| `python3 tools/verify_release.py --refresh` | riscrive `site/SHA256SUMS`, gli attributi `integrity` e la tabella in fondo a `site/sw.js` |

L’ultimo passaggio serve dopo **ogni** modifica a `site/`: senza, il browser rifiuta i file cambiati. `python3 tools/symbols.py` ridisegna i simboli.

## Modifiche frequenti

**Una frase del codice.** Si scrive in italiano, segnata con `` it`…` ``; `${…}` indica un valore. In `texts-en.mjs` la chiave è il testo italiano, con `{0}`, `{1}` al posto dei valori. `npm run refresh` dice quali traduzioni mancano.

**Una pagina.** Si corregge quella italiana, poi la traduzione in `tools/english_pages.json`, poi `npm run refresh`. Le pagine non contengono né script né stili nel testo: la politica di sicurezza li rifiuta.

**Una lezione.** Si corregge in `site/content/it/` e nella copia inglese: [Scrivere le lezioni](scrivere-le-lezioni.md).

**Un’istruzione del linguaggio.** Per i protocolli la parola va in `RESERVED` di `protocol/compile.mjs`, la lettura nello stesso file, il significato in `protocol/roles.mjs` o `protocol/search.mjs`; per i permessi, in `permissions/compile.mjs` e `permissions/search.mjs`; per i flussi, in `flows/compile.mjs`, `flows/certify.mjs` e `flows/run.mjs`. Seguono la tabella della guida in `lab/languages/`, la pagina del linguaggio ([protocolli](laboratorio/linguaggio.md), [permessi](laboratorio/permessi.md), [flussi](laboratorio/flussi.md)) e una prova con un programma di esito noto.

**Un linguaggio.** Una cartella accanto a `protocol/`, e in `lab/languages/` un file che offra quanto è elencato in testa a `index.mjs`; lì si indica anche quali parti o quali lezioni del sito lo usano.

**Una vista.** Un file in `lab/views/` con una funzione che riceve l’esecuzione, il momento e il programma, e restituisce un nodo. Va aggiunta all’elenco `views` del suo linguaggio, in `lab/languages/`: la scheda viene creata da sé.

**Una figura.** Un file nella cartella del suo modulo, in `figures/`, con una funzione che restituisce `{ scene, steps, show }`: la scena disegnata, una frase per ogni momento, e `show(k, t)`, che dispone la scena nel momento `k` mentre `t` va da 0 a 1. `show()` dipende soltanto dai suoi argomenti, così ogni momento si raggiunge da qualunque altro. Ciò che la figura mostra viene esportato, e `tests/unit/figures.test.mjs` lo confronta con i risultati della ricerca. Una riga in `figures/index.mjs` le dà il nome.

**Un esperimento.** Un file in `experiments/`, nella cartella della sua parte, con una funzione che restituisce `{ params, sweep, axis, measure, theory, sentence }`: i cursori e le scelte, il cursore che il grafico percorre, i nomi degli assi, la misura con il suo errore standard (altri campi della misura arrivano alla frase), la previsione della teoria e la frase che le confronta (il formato è descritto in `experiments/engine/bench.mjs`). I calcoli stanno in una cartella che non conosce la pagina, come `crypto/`. La misura dipende soltanto dai valori e dal numero delle prove, così una prova unitaria può confrontarla con la teoria. Una riga in `experiments/index.mjs` le dà il nome; `tests/browser/experiments.py` muove i cursori di ogni esperimento delle lezioni.

**Una parte del sito.** Una voce in `lab/modules.mjs`, con l’identificativo che compare negli indirizzi e un numero (`null` per una parte che ne è priva), un simbolo, un blocco nella pagina di ingresso; quando ha lezioni, una cartella e `ready: true`.

## Convenzioni

- Nomi e commenti sono in inglese; le frasi per chi usa il sito, i documenti e i messaggi degli strumenti in italiano.
- Ogni file comincia con un commento che dice a che cosa serve. Gli altri commenti spiegano un motivo e non ripetono il codice.
- Nessun modulo aspetta con `await` al primo livello, tranne `i18n.mjs`, che carica le traduzioni, e `main.mjs`: importare un modulo non avvia niente.
- Un modulo della pagina che ha dei comandi esporta `connect()`, che li collega; `main.mjs` chiama tutte le `connect()` una volta, nell’ordine scritto lì.
- Lo stato condiviso sta in un solo oggetto, `state` in `lab/page/state.mjs`, accanto a `lab`, che contiene le parti della pagina. Un valore che un solo modulo modifica resta in quel modulo.
- Un testo entra nella pagina come testo, con `el()` di `common/dom.mjs`. `innerHTML` ed `eval` non si usano, e il browser li rifiuta.
- Un’esportazione che nessuno usa viene tolta: una prova la segnala.
- La forma del codice la decidono Prettier, ESLint e Ruff: la configurazione è nella radice. Le pagine HTML si scrivono a mano, con un elemento per riga.
- I commit portano il nome GitHub dell’autore, `marzione00`, e un oggetto che comincia con il numero della versione quando la modifica ne pubblica una.

### Parole italiane nel codice

Alcuni valori interni sono in italiano perché stanno nei file delle lezioni o negli indirizzi.

| Dove | Valori |
|---|---|
| Intestazioni e `indice.json` | `titolo`, `obiettivo`, `simbolo`, `fonti` |
| Blocchi delle lezioni | `esempio`, `uscita`, `figura`, `esperimento`, `inizio`, `soluzione`, `sbagliata`, `suggerimento`, `regola`, `risposta`, `svolgimento`: vedi [Scrivere le lezioni](scrivere-le-lezioni.md) |
| Esiti | `attacco`, `nessuno` |
| Figure, esperimenti e simboli | i nomi di `figures/index.mjs`, di `experiments/index.mjs` e di `tools/symbols.py` |

## Prove

```
tests/unit/       funzioni, contenuti e pagine, in Node: pochi secondi
tests/browser/    le pagine pubblicate, in Chromium
tests/support/    parti comuni
```

| Prova | Che cosa controlla |
|---|---|
| `deduction` | le regole dell’avversario, confrontate con un secondo procedimento su casi casuali |
| `protocol` | errori con la riga, protocolli il cui esito è noto in letteratura, coerenza degli attacchi trovati |
| `figures` | ciò che le figure mostrano, confrontato con la ricerca |
| `lessons`, `notes` | tutti i programmi verificati, tutti gli esercizi provati, un commento per ogni istruzione |
| `i18n`, `pages`, `modules`, `portal` | traduzioni, politica delle pagine, quantità dichiarate, dipendenze fra le parti, cornici ammesse |
| `robustness` | testi casuali e testi costruiti per bloccare il compilatore |
| `browser/laboratory` | il laboratorio usato come fa chi studia, anche sul telefono |
| `browser/figures` | ogni figura percorsa per intero nelle due lingue, dentro la propria cornice |
| `browser/english` | nessuna parola italiana nelle pagine inglesi |
| `browser/accessibility` | regole di axe-core nei due temi e a due larghezze, uso con la tastiera |
| `browser/attacks` | testi ostili, cornici, file modificati |
| `browser/offline` | uso senza rete, copie alterate, passaggio a una versione nuova |

Prima di proporre una versione si eseguono tutte e si aggiorna il [rapporto di collaudo](collaudo/rapporto.md): i passi sono in [Pubblicazione e controlli](pubblicazione.md).
