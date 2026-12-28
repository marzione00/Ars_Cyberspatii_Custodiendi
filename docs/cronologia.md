# Cronologia

Il collaudo di ogni versione è in [collaudo/rapporto.md](collaudo/rapporto.md).

## 0.4.0

Si apre la parte **Modelli** con la lezione «La matrice degli accessi»: la matrice e i comandi, un caso decidibile con una dimostrazione corretta, il teorema di Harrison, Ruzzo e Ullman, il confine fra i casi decidibili e gli altri, una domanda e un problema. La figura mostra una macchina di Turing e la matrice che la imita, con i momenti calcolati da un nuovo strato del codice, `models/`.

Una lezione senza programmi si apre in modalità di lettura.

Le fonti comprendono le mappe di Bishop e di Stallings e Brown, con i passi da correggere. La lezione su Kerberos tratta anche gli orologi in anticipo.

## 0.3.0

Nel modulo 1 la lezione «Server fidati e Kerberos»: il protocollo a chiave segreta del 1978, l’attacco di Denning e Sacco, l’ora nel biglietto, la dimostrazione che due parti non raggiungono un accordo comune su una rete che perde messaggi, con una figura animata, due programmi, una domanda, un problema e un esercizio.

Il linguaggio acquista due istruzioni. `leaked` dà all’avversario un’esecuzione passata e i valori che ne sono sfuggiti; `time` dichiara l’ora corrente. I programmi già scritti conservano il proprio significato, salvo quelli che usano `time` o `leaked` come nomi.

La punteggiatura che segue una formula resta sulla stessa riga.

## 0.2.1

La licenza, i crediti e i commenti del codice indicano Marzio De Corato come unico autore; restano le licenze dei caratteri.

## 0.2.0

Si apre la parte **Fondamenti** con la lezione «Che cosa significa che un sistema è sicuro»: i quattro termini della definizione, l’asimmetria fra attacco e garanzia, la dimostrazione che la segretezza in senso pieno sfugge alle proprietà di traccia, una domanda e un problema.

Nel modulo 1 la lezione «Domanda e risposta»: codici fissi e registrati, freschezza, attacco per riflessione, ripetitori e limiti sulla distanza, con una figura animata, tre programmi, una domanda, un problema e un esercizio.

Le fonti comprendono la mappa di *Security Engineering* di Ross Anderson, con i passi ricalcolati. Nei disegni lunghi i nomi dei partecipanti restano al margine.

## 0.1.0

Impianto della repository: pagine nelle due lingue, politica di sicurezza, uso senza rete, controlli automatici, documentazione.

Un linguaggio per descrivere i protocolli, con partecipanti, server, nonce, chiavi, messaggi, proprietà di segretezza e di autenticazione. La ricerca visita gli stati raggiungibili davanti a un avversario di Dolev e Yao, e un attacco trovato si segue un messaggio alla volta in quattro viste: proprietà, conoscenza, deduzioni, convinzioni.

Una lezione campione, «Il protocollo di Needham e Schroeder», con una figura animata, due programmi, una domanda commentata e un esercizio. Le altre dieci parti del percorso sono annunciate nella pagina di ingresso e descritte nel [piano](piano.md).
