# Scrivere le lezioni

Questa pagina descrive il formato dei file. Registro, impianto e notazione sono nella [Guida di stile](stile.md).

Ogni lezione è un file Markdown nella cartella della sua parte, `site/content/it/lessons/<id>/`, dove l’identificativo è quello di `site/assets/lab/modules.mjs`. Il numero all’inizio del nome dà l’ordine. Per aggiungerne una si crea il file, si traduce la copia inglese, si esegue `npm run refresh`, che riscrive `indice.json`, e si controlla con `npm test`: la verifica sottopone ogni programma alla ricerca, confronta l’esito con quello scritto nel testo, prova la soluzione di ogni esercizio e controlla che le risposte sbagliate vengano respinte.

La prima lezione di una parte annunciata richiede anche `ready: true` nella voce di `modules.mjs`, e nella pagina di ingresso il collegamento e il disegno al posto della scritta «in preparazione».

## In due lingue

Ogni lezione ha una copia in `site/content/en/`, con lo stesso nome di file. Le due copie hanno gli stessi blocchi nello stesso ordine; i nomi dei blocchi e degli attributi restano in italiano, e così gli esiti. Nella copia inglese si traducono testo e commenti. I nomi dei paragrafi e degli esercizi, come `{#destinatario}`, non cambiano.

`tests/unit/i18n.test.mjs` confronta la struttura delle due copie, i programmi e gli esiti, e cerca testo italiano rimasto in quella inglese.

## Intestazione

```
---
titolo: Il protocollo di Needham e Schroeder
obiettivo: Stabilire che cosa un protocollo garantisce davanti a un avversario.
simbolo: scambio
fonti: G. Lowe, An Attack on the Needham–Schroeder Public-Key Authentication Protocol, 1995 | Santos, §2.5.4
---
```

`simbolo` è un disegno di `site/assets/images/symbols.svg`. Le fonti sono separate da una barra verticale.

## Testo

Sono ammessi titoli, grassetto, corsivo, elenchi, tabelle, citazioni, codice e formule fra `$`, o fra `$$` su una riga propria. Collegamenti, immagini e HTML restano testo. Ogni colonna di una tabella ha un nome.

Il grassetto segna la parola che la lezione introduce, e la frase che lo contiene diventa la sua voce nel glossario, con il disegno della lezione e il collegamento al paragrafo; per questo la frase deve bastare a dire che cosa la parola significa. Le etichette in grassetto che terminano con un punto, come quelle delle proposizioni e delle risposte, e il grassetto delle tabelle restano fuori. Quando il grassetto copre soltanto una parte del nome, o un plurale, `tools/glossario.json` indica la voce sotto cui la parola compare, oppure la esclude con `null`; una chiave della forma `modulo/file.md:parola` vale per una sola lezione. Le fonti dell’intestazione formano la bibliografia: la parte citata, come `§2.2.5`, `ch. 5` o `pp. 4–37`, chiude la voce dopo una virgola, così due lezioni che citano lo stesso libro vi compaiono sotto la stessa voce, mentre due edizioni restano distinte.

I blocchi delimitati da tre accenti gravi hanno un nome che ne indica il ruolo:

| Blocco | Effetto |
|---|---|
| `esempio` | programma completo, nel [linguaggio](struttura.md#lab) della parte, con il disegno dell’esecuzione e i pulsanti che lo aprono nel laboratorio |
| `esempio vista=nome` | al rallentatore si apre nella vista indicata: `knowledge`, `deduction`, `beliefs` per un protocollo, `matrix`, `commands` per un sistema di permessi, `memory`, `rules` per un programma con variabili segrete |
| `uscita` | l’esito dell’esempio che precede, una riga per proprietà |
| `figura nome=intermediario` | figura animata; il contenuto è la didascalia. I nomi sono in `site/assets/figures/index.mjs` |
| `esperimento nome=chiave` | esperimento con cursori, che misura e confronta con la teoria; il contenuto è la didascalia. I nomi sono in `site/assets/experiments/index.mjs` |

L’esito si scrive sempre, con le proprietà nell’ordine del programma e il numero dei messaggi dell’attacco:

````
```uscita
secret Nb between A, B | attacco 5
A authenticates B on Na | nessuno
```
````

Per un sistema di permessi gli esiti sono `violazione N` e `nessuna` per una proprietà `never`, `possibile N` e `impossibile` per una proprietà `possible`, dove N è il numero dei comandi. Per un programma con variabili segrete sono `violazione N` e `nessuna`, con il numero spiegato in [Il linguaggio dei flussi](laboratorio/flussi.md). Il disegno mostra i comandi richiesti con `run`; se il programma non ne ha, quelli trovati dalla ricerca per la prima proprietà che ne richiede.

## Commenti ai programmi

Ogni programma comincia con un commento che dice che cosa fa, seguito da una riga vuota; poi ogni istruzione ha sopra di sé un commento che la spiega a chi non conosce il linguaggio. Un commento ha al massimo 320 caratteri. `tests/unit/notes.test.mjs` lo controlla nelle due lingue. Nella pagina i commenti diventano testo accanto al codice; nell’editor si adattano alla larghezza dello schermo.

## Esercizi

Un esercizio comincia con `## Esercizio: Titolo {#nome}`. Il nome contiene lettere minuscole, cifre e trattini bassi. Dopo il testo seguono i blocchi:

| Blocco | Effetto |
|---|---|
| `inizio` | programma da cui parte lo studente; la verifica deve respingerlo |
| `soluzione` | programma corretto, mostrato su richiesta |
| `sbagliata` | programma che la verifica deve respingere; serve soltanto al controllo |
| `suggerimento` | aiuto mostrato su richiesta, uno alla volta |
| `regola messaggi=1` | respinge il programma se i messaggi sono più numerosi |
| `regola vieta="espressione"` | respinge il programma se il codice, tolti i commenti, contiene l’espressione regolare |
| `regola richiede="espressione"` | respinge il programma se l’espressione manca |

Il contenuto di un blocco `regola` è il messaggio mostrato quando il vincolo non è rispettato.

La verifica accetta ogni protocollo che abbia gli stessi partecipanti della soluzione, almeno le stesse sessioni e le stesse proprietà, e contro il quale la ricerca non trovi attacchi. Un sistema di permessi deve avere gli stessi soggetti, gli stessi oggetti e le stesse proprietà, lasciare intatti i diritti iniziali di cui le proprietà parlano, e rispettarle tutte. Un programma con variabili segrete deve avere le stesse variabili con gli stessi livelli, rispettare le proprietà e dare, da ogni valore iniziale, gli stessi valori finali della soluzione.

## Domande ed esercizi teorici

Una domanda chiede una risposta in parole: il titolo comincia con `Domanda:`, in inglese `Question:`, e un blocco `risposta` contiene la risposta commentata, di almeno sessanta parole. Un esercizio teorico comincia con `Problema:`, in inglese `Problem:`, e un blocco `svolgimento` ne contiene la soluzione completa. La pagina mostra entrambe a richiesta.

## Aggiungere un simbolo

I simboli sono disegnati da `tools/symbols.py` in proiezione isometrica. Un simbolo nuovo è una funzione che restituisce la propria scena, con il nome aggiunto all’elenco in fondo al file.
