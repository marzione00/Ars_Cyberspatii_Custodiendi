# Modello delle minacce

## Confini

Chi legge, il browser, GitHub Pages che serve file statici. Il progetto non ha server propri, autenticazione, archivio remoto o segreti. Va protetto ciò che il sito mostra ed esegue nel browser di chi studia; l’account GitHub dell’autore è il punto da cui dipende tutto il resto.

| Minaccia | Controlli | Che cosa resta |
|---|---|---|
| Accesso all’account o alla repository | nessun segreto nel codice; flussi con permessi minimi e azioni fissate a un commit | protezione dell’account e regole sul ramo `main`: [Configurazione](configurazione.md) |
| File alterati sul server o durante il trasporto | HTTPS, SRI per gli script e gli stili delle pagine, impronte in `sw.js` | chi può cambiare insieme pagina e impronte passa inosservato; i moduli importati da altri moduli sono coperti da `sw.js` e non da SRI |
| Programma o collegamento ostile | il testo resta testo; Trusted Types; nessuna esecuzione automatica; limiti al calcolo | una ricerca al limite degli stati può occupare il processore per qualche secondo |
| Pagina che incornicia il sito | il laboratorio non si avvia; fa eccezione il sito personale di Marzio De Corato, che lo mostra in una propria finestra (`site/assets/common/portal.mjs`) | la pagina di ingresso e i crediti si vedono comunque: contengono soltanto collegamenti |
| Altro sito della stessa origine | le copie si usano soltanto se l’impronta coincide | può cancellarle, cambiare il tema o registrare un proprio service worker su un percorso superiore: soltanto un dominio dedicato separa i siti |
| Strumenti di sviluppo compromessi | `package-lock.json` con impronte, `npm ci --ignore-scripts` nei flussi, versioni esatte | aggiornamenti da valutare prima di accettarli |
| Uso improprio degli attacchi descritti | modelli astratti, nessuna connessione verso altri sistemi: [Uso responsabile](../uso-responsabile.md) | la conoscenza di un attacco pubblicato resta tale |
| Fiducia eccessiva in un esito senza attacchi | limiti scritti accanto a ogni esito e nella pagina dei crediti | chi legge può trascurarli |

Trusted Types agisce nei browser che lo comprendono; negli altri resta la politica di sicurezza, che vieta comunque script nel testo e codice costruito da stringhe.

Le prove corrispondenti sono `tests/browser/attacks.py`, `tests/browser/offline.py`, `tests/unit/pages.test.mjs` e `tests/unit/robustness.test.mjs`. Nessuna prova dimostra l’assenza di difetti.
