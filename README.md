# Ars Cyberspatii Custodiendi 1.5.0

*Quis custodiet ipsos custodes?*

**Sito: <https://marzione00.github.io/Ars_Cyberspatii_Custodiendi/>** · **In English: <https://marzione00.github.io/Ars_Cyberspatii_Custodiendi/en/>**

Libro online sulla sicurezza informatica, con un laboratorio nel browser. Chi lo usa scrive un protocollo in un piccolo linguaggio, lo segue un messaggio alla volta e ne cerca un attacco: l’avversario controlla la rete e possiede soltanto ciò che può dedurre. Un secondo linguaggio descrive chi ha quali diritti e come cambiano, e la ricerca dice se uno stato vietato si può raggiungere; un terzo descrive programmi con variabili segrete e pubbliche, e ne confronta le esecuzioni. I calcoli avvengono sul dispositivo, senza account e senza installazioni. Il sito è in italiano e in inglese.

*Ars Cyberspatii Custodiendi is an online book on computer security, with a laboratory in the browser: one writes a protocol, follows it one message at a time and looks for an attack against it. The site is available in Italian and in English. The documents of the project are in Italian.*

**Stato.** Versione 1.0: undici parti, tre linguaggi, venticinque esperimenti, glossario, indici e bibliografia. Lezioni pubblicate: 55. Esercizi: 19. Il percorso previsto è nel [piano](docs/piano.md).

| Sezione | Parti |
|---|---|
| Premesse | Fondamenti · Origini |
| Teoria | Crittografia · Modelli |
| Sistemi | **1 Protocolli** · 2 Accessi · 3 Canali laterali · 4 Reti · 5 Web · 6 Rilevamento · 7 Conflitto |

- **Lezioni.** Prosa di livello universitario, con definizioni, dimostrazioni, storia delle idee e confronto con la teoria della computazione. Ogni lezione comincia da un enigma, un gioco o una piccola scena, e ogni programma ha un commento per ogni istruzione.
- **Ricerca degli attacchi.** Per ogni proprietà dichiarata il laboratorio visita tutti gli stati raggiungibili con le sessioni previste, e restituisce un attacco fra i più brevi oppure l’assenza di attacchi entro quei limiti.
- **Quattro viste.** Le proprietà, la conoscenza di ciascuno, le deduzioni dell’avversario, la distanza fra ciò che un partecipante crede e ciò che accade.
- **Figure animate.** Scene isometriche che seguono un meccanismo un momento alla volta.
- **Glossario, indici e bibliografia.** Una pagina ricavata dalle lezioni: le parole che esse introducono, ciascuna con la frase che la introduce e il collegamento al paragrafo, l’indice delle lezioni e le opere citate, dai manuali alle fonti primarie.

Gli attacchi agiscono su modelli astratti: nessun programma del sito comunica con altri sistemi. [Uso responsabile](docs/uso-responsabile.md)

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | il sito, cioè tutto ciò che viene pubblicato |
| [`docs/`](docs) | documentazione |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | comandi per controllare e aggiornare |

[Piano](docs/piano.md) · [Il linguaggio dei protocolli](docs/laboratorio/linguaggio.md) · [Il linguaggio dei permessi](docs/laboratorio/permessi.md) · [Il linguaggio dei flussi](docs/laboratorio/flussi.md) · [Che cosa calcola il laboratorio](docs/laboratorio/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Guida allo sviluppo](docs/sviluppo.md) · [Guida di stile](docs/stile.md) · [Scrivere le lezioni](docs/scrivere-le-lezioni.md) · [Fonti](docs/fonti/riferimenti.md) · [Pubblicazione e controlli](docs/pubblicazione.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

Per provarlo sul proprio computer:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Dati e sicurezza

I programmi restano nella pagina e il sito non raccoglie dati. [Privacy](docs/privacy.md) · [Come è protetto](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autore e licenza

Marzio De Corato, 2026. Testi, lezioni, disegni e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE): si possono riprodurre e modificare citando l’autore, senza scopi commerciali e con la stessa licenza. [Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
