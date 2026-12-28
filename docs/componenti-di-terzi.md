# Provenienza e licenze dei componenti

Il sito non carica librerie: linguaggio, deduzioni, ricerca e viste sono codice originale. Sono ripresi da altri progetti, o distribuiti con la licenza di altri, i materiali seguenti.

## Da Ars Computandi Quantica

Marzio De Corato e Danilo Bruschi, 2026, <https://github.com/marzione00/Ars_Computandi_Quantica>, versione 1.9.5, licenza [CC BY-NC-SA 4.0](../LICENSE). Diversi file provengono a loro volta da [Ars Programmandi](https://github.com/marzione00/Ars_Programmandi), di Marzio De Corato, con la stessa licenza.

| File | Che cosa cambia |
|---|---|
| `site/assets/common/`, tranne `background.js`, `texts-en.mjs` | colori, segno di deduzione nelle formule; ridotti a ciò che serve qui |
| `site/assets/figures/engine/`, `figures.css` | nomi e valori dei colori |
| `site/assets/lab/page/editor.mjs`, `layout.mjs`, `sharing.mjs`, `lab.css` | adattati alle viste di questo laboratorio |
| `site/assets/lab/lessons/notes.mjs`, `read.mjs`, `study.mjs`, `lessons.css` | esiti e vincoli dei protocolli al posto di quelli dei circuiti |
| `site/assets/home/home.css`, `site/sw.js` | disposizione delle parti annunciate; nome delle copie |
| `tools/`, tranne `symbols.py` | adattati alle pagine di questo sito |
| `tests/unit/modules.test.mjs`, `pages.test.mjs`, `i18n.test.mjs`, `notes.test.mjs`, `portal.test.mjs`, `tests/browser/` | adattati |
| configurazione di Prettier, ESLint, Ruff; flussi in `.github/workflows/`; impianto dei documenti | adattati |

## Da SistemiLab

Marzio De Corato e Danilo Bruschi, 2026, <https://github.com/marzione00/Archittetura_PUB_>, licenza [CC BY-NC-SA 4.0](../LICENSE): lo sfondo a esagoni, `site/assets/common/background.js`, con i colori di questo sito.

I simboli in `site/assets/images/symbols.svg` sono originali e vengono disegnati da `tools/symbols.py`, che riprende da Ars Computandi Quantica le funzioni di proiezione. Il marchio `mark.svg` e le icone che ne derivano sono originali.

## Caratteri

I caratteri in `site/assets/fonts/` (Chakra Petch, IBM Plex Sans, IBM Plex Mono) sono distribuiti con licenza SIL Open Font License 1.1; i testi si trovano nella stessa cartella e in [LICENSES/](../LICENSES).

## Strumenti di sviluppo

I pacchetti elencati in `package.json` e `tests/requirements.txt` servono soltanto a chi modifica il codice e non fanno parte della repository né del sito. axe-core, usato dalle prove di accessibilità, ha licenza MPL 2.0.
