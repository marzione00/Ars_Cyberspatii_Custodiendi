# Come è protetto il laboratorio

Un programma scritto nell’editor è letto da un compilatore del sito, che ne ricava un elenco di messaggi e di proprietà. Nessuna parte del testo diventa codice JavaScript, marcatura o richiesta alla rete. Un programma ricevuto con un collegamento viene mostrato, disegnato e non eseguito finché non si preme un pulsante.

- **Politica delle pagine.** Tutte le pagine hanno la stessa Content Security Policy: script, stili, immagini e connessioni soltanto dal sito; nessuno script e nessuno stile nel testo; nessuna cornice, nessun modulo, nessun oggetto incorporato.
- **Testi.** `require-trusted-types-for 'script'` fa rifiutare dal browser ogni testo che diventerebbe marcatura o codice. La sola regola, in `site/assets/common/guard.js`, ammette `sw.js` e un analizzatore che non esegue nulla. Delle lezioni si copiano nella pagina soltanto gli elementi di un elenco chiuso, senza attributi.
- **Integrità.** Ogni script e ogni foglio di stile delle pagine ha la propria impronta (SRI). `site/SHA256SUMS` contiene quella di tutti i file pubblicati.
- **Copie nel browser.** `site/sw.js` conserva i file del sito e ne controlla l’impronta ogni volta che li usa: una copia alterata viene scaricata di nuovo.
- **Limiti.** Partecipanti, messaggi, sessioni, annidamento, stati visitati e lunghezza dei collegamenti hanno un massimo; un programma che lo supera termina con un messaggio.
- **Cornici.** Dentro la pagina di un altro sito il laboratorio non si avvia. Fa eccezione il sito personale di Marzio De Corato, riconosciuto dai suoi due indirizzi (`site/assets/common/portal.mjs`).

[Privacy](../privacy.md) · [Modello delle minacce](minacce.md) · [Configurazione](configurazione.md)
