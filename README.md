# Ars Cyberspatii Custodiendi 0.1.0

*Quis custodiet ipsos custodes?*

**Sito: <https://marzione00.github.io/Ars_Cyberspatii_Custodiendi/>** · **In English: <https://marzione00.github.io/Ars_Cyberspatii_Custodiendi/en/>**

Libro online sulla sicurezza informatica, con un laboratorio nel browser. Chi lo usa scrive un protocollo in un piccolo linguaggio, lo segue un messaggio alla volta e ne cerca un attacco: l’avversario controlla la rete e possiede soltanto ciò che può dedurre. I calcoli avvengono sul dispositivo, senza account e senza installazioni. Il sito è in italiano e in inglese.

*Ars Cyberspatii Custodiendi is an online book on computer security, with a laboratory in the browser: one writes a protocol, follows it one message at a time and looks for an attack against it. The site is available in Italian and in English. The documents of the project are in Italian.*

**Stato.** Versione 0.1.0: impianto completo e una lezione campione, che fissa registro e struttura delle successive. Lezioni pubblicate: 1. Esercizi: 1. Il percorso previsto è nel [piano](docs/piano.md).

| Sezione | Parti |
|---|---|
| Premesse | Fondamenti · Origini |
| Teoria | Crittografia · Modelli |
| Sistemi | **1 Protocolli** · 2 Accessi · 3 Canali laterali · 4 Reti · 5 Web · 6 Rilevamento · 7 Conflitto |

- **Lezioni.** Prosa di livello universitario, con definizioni, dimostrazioni, storia delle idee e confronto con la teoria della computazione. Ogni programma ha un commento per ogni istruzione.
- **Ricerca degli attacchi.** Per ogni proprietà dichiarata il laboratorio visita tutti gli stati raggiungibili con le sessioni previste, e restituisce un attacco fra i più brevi oppure l’assenza di attacchi entro quei limiti.
- **Quattro viste.** Le proprietà, la conoscenza di ciascuno, le deduzioni dell’avversario, la distanza fra ciò che un partecipante crede e ciò che accade.
- **Figure animate.** Scene isometriche che seguono un meccanismo un momento alla volta.

Gli attacchi agiscono su modelli astratti: nessun programma del sito comunica con altri sistemi. [Uso responsabile](docs/uso-responsabile.md)

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | il sito, cioè tutto ciò che viene pubblicato |
| [`docs/`](docs) | documentazione |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | comandi per controllare e aggiornare |

[Piano](docs/piano.md) · [Il linguaggio](docs/laboratorio/linguaggio.md) · [Che cosa calcola il laboratorio](docs/laboratorio/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Guida allo sviluppo](docs/sviluppo.md) · [Guida di stile](docs/stile.md) · [Scrivere le lezioni](docs/scrivere-le-lezioni.md) · [Fonti](docs/fonti/riferimenti.md) · [Pubblicazione e controlli](docs/pubblicazione.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

Per provarlo sul proprio computer:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Dati e sicurezza

I programmi restano nella pagina e il sito non raccoglie dati. [Privacy](docs/privacy.md) · [Come è protetto](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autore e licenza

Marzio De Corato, 2026. Testi, lezioni, disegni e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE): si possono riprodurre e modificare citando l’autore, senza scopi commerciali e con la stessa licenza. L’impianto delle pagine proviene da [Ars Computandi Quantica](https://github.com/marzione00/Ars_Computandi_Quantica), di Marzio De Corato e Danilo Bruschi. [Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
