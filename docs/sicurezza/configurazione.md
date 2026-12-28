# Configurazione della repository

Queste impostazioni si attivano nell’account GitHub: nessun file della repository può farlo. La pubblicazione da GitHub Actions è attiva dal 28 dicembre 2026; le altre voci non sono state verificate.

## Necessaria

- [x] **Settings → Pages → Source: GitHub Actions**. Finché manca, il flusso `pubblica.yml` esegue i controlli e salta la pubblicazione.

## Raccomandate

- [x] **Settings → Pages → Enforce HTTPS**.
- [ ] Account protetto da una passkey o da un secondo fattore, con i codici di recupero conservati altrove.
- [ ] **Settings → Rules → Rulesets**: una regola per `main` che impedisca la riscrittura della storia e la cancellazione del ramo e richieda il controllo `verifica`. Lasciare al titolare un modo per rimediare.
- [ ] **Settings → Security**: segnalazione privata delle vulnerabilità, avvisi sulle dipendenze, ricerca dei segreti.
- [ ] **Settings → Actions**: permessi predefiniti in sola lettura.
- [ ] Permessi minimi per le applicazioni collegate e per i token; revoca di quelli inutilizzati.

## Regole per chi modifica

- Una pagina nuova ha la stessa politica delle altre, carica `site/assets/common/guard.js` prima di ogni altro script, riporta autore e licenza ed entra nell’elenco `PAGES` di `tests/unit/pages.test.mjs`.
- Se la politica blocca una risorsa, si corregge la risorsa. Non si aggiungono `'unsafe-inline'`, `'unsafe-eval'` o altri siti.
- Dopo ogni modifica a `site/` si esegue `npm run refresh`.

In caso di compromissione: sospendere Pages, revocare le credenziali, ripristinare un commit fidato, informare chi usa il sito. Le segnalazioni sono descritte in [SECURITY.md](../../.github/SECURITY.md).
