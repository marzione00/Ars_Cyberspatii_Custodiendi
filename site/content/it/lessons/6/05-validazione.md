---
titolo: Dati contaminati e validazione
obiettivo: Riconoscere gli errori di metodo che rendono ottimistica la valutazione di un rilevatore appreso dai dati, dimostrare perché una valutazione che mescola il passato e il futuro sopravvaluta un rilevatore in un mondo che cambia, e descrivere l’avversario che contamina i dati da cui il rilevatore impara.
simbolo: flusso
fonti: D. Arp, E. Quiring, F. Pendlebury, A. Warnecke, F. Pierazzi, C. Wressnegger, L. Cavallaro, K. Rieck, Dos and Don’ts of Machine Learning in Computer Security, USENIX Security, 2022 | F. Pendlebury, F. Pierazzi, R. Jordaney, J. Kinder, L. Cavallaro, TESSERACT: Eliminating Experimental Bias in Malware Classification across Space and Time, USENIX Security, 2019 | B. Nelson, M. Barreno, F. J. Chi, A. D. Joseph, B. I. P. Rubinstein, U. Saini, C. Sutton, J. D. Tygar, K. Xia, Exploiting Machine Learning to Subvert Your Spam Filter, USENIX LEET, 2008
---
Un allenatore valuta un nuovo metodo per prevedere i risultati delle partite. Lo mette alla prova su tutte le partite del campionato passato, mescolate a caso, e lo trova esatto nove volte su dieci. Il lettore cerchi l’errore prima di proseguire. Il metodo ha potuto imparare dalle partite di maggio la forma che le squadre avrebbero avuto ad aprile: la prova mescolata gli ha lasciato conoscere il futuro di ciò che doveva prevedere. Messo al lavoro nel campionato successivo, il metodo trova squadre che nel frattempo sono cambiate. Questa lezione misura di quanto un errore del genere gonfia la valutazione di un rilevatore.

Un rilevatore appreso dai dati eredita i difetti dei dati, e una valutazione che non li considera promette ciò che il rilevatore non manterrà. Nel 2022 Daniel Arp e i suoi colleghi elencarono dieci errori di metodo nell’uso dell’apprendimento automatico per la sicurezza, dal campione che non rappresenta il mondo reale alle informazioni del futuro che filtrano nell’addestramento, dalla fallacia della frequenza di base alla valutazione condotta soltanto in laboratorio. Esaminarono poi trenta articoli pubblicati in dieci anni nelle quattro conferenze maggiori della disciplina: il campione distorto era pienamente presente nel 60% dei casi, l’uso nell’addestramento di informazioni che nella pratica non sarebbero disponibili nel 57%, la valutazione soltanto in laboratorio nel 47%, e ogni articolo conteneva almeno tre di questi errori.

## Il tempo nei dati {#tempo}

Feargus Pendlebury, Fabio Pierazzi, Roberto Jordaney, Johannes Kinder e Lorenzo Cavallaro si chiesero nel 2019 se il riconoscimento dei programmi ostili per Android fosse un problema risolto, come suggerivano punteggi pubblicati fino a $0{,}99$. Trovarono due distorsioni. Quella **spaziale** nasce da una proporzione irrealistica di programmi ostili nei dati di prova, che fuori dal laboratorio stimarono intorno al 10%. Quella **temporale** nasce da divisioni fra addestramento e prova che ignorano il tempo, e lasciano al rilevatore la conoscenza di programmi venuti dopo quelli che deve giudicare. Ne trassero tre vincoli: ogni oggetto di addestramento deve precedere strettamente quelli di prova; in ogni intervallo di prova programmi leciti e ostili devono venire dallo stesso periodo; la proporzione di programmi ostili nella prova deve essere realistica. Su 129 728 applicazioni raccolte dal gennaio 2014 al dicembre 2016, il rilevatore DREBIN aveva un punteggio F1 di circa $0{,}91$ con la consueta validazione incrociata, e di $0{,}58$ come media sui ventiquattro mesi seguenti all’addestramento; MaMaDroid scendeva da circa $0{,}83$ a $0{,}32$.

Il modello della lezione isola la distorsione temporale. Il punteggio di un campione normale è normale con media $0$, quello di un campione ostile raccolto nel mese $s$ è normale con media $\delta - v s$, perché gli autori di programmi ostili imparano a somigliare ai programmi leciti, e la soglia $\tau$ dà un falso allarme ogni cento campioni normali. La valutazione **nel tempo** misura il rilevamento sui campioni del mese $t$, quelli che il rilevatore incontrerà; la valutazione **casuale** mescola i campioni dei mesi da $0$ a $t$.

**Proposizione 1.** Il rilevamento nel mese $s$ è $D(s) = 1 - \Phi(\tau - \delta + v s)$, e la valutazione casuale stima in media $A(t) = \frac{1}{t+1} \sum_{s=0}^{t} D(s)$. Se $v > 0$, per ogni $t \ge 1$ vale $A(t) > D(t)$: la valutazione casuale sopravvaluta il rilevatore che lavorerà nel mese $t$, e lo sopravvaluta tanto più quanto più il rilevamento cala.

*Dimostrazione.* Un campione ostile del mese $s$ supera la soglia quando il suo punteggio, normale con media $\delta - vs$, supera $\tau$, con probabilità $1 - \Phi(\tau - \delta + vs) = D(s)$. Nella valutazione casuale il mese del campione è uniforme fra $0$ e $t$, e la probabilità di rilevamento è la media dei $D(s)$. Se $v > 0$, $D$ decresce strettamente, perché $\Phi$ è crescente: ogni termine della media con $s < t$ supera $D(t)$, e la media lo supera. La differenza $A(t) - D(t)$ è la media delle differenze $D(s) - D(t)$, che crescono quanto più $D$ scende fra $s$ e $t$.

∎

```esperimento nome=validazione
La frazione dei campioni ostili riconosciuti, mese dopo mese, misurata sui campioni del mese oppure mescolando tutti quelli raccolti fino a quel mese.
```

Pendlebury e i colleghi usarono la valutazione nel tempo anche per confrontare i rimedi al decadimento, come l’apprendimento attivo, che sceglie quali campioni nuovi far etichettare a un analista per riaddestrare il rilevatore. Nel modello della lezione nessun riaddestramento restituisce la separazione perduta, perché il punteggio è uno solo; un rilevatore vero può imparare caratteristiche nuove, e la valutazione nel tempo è il solo modo di sapere se lo fa abbastanza in fretta.

## Dati contaminati {#contaminati}

Il campione d’addestramento può anche avere un autore ostile. Blaine Nelson e i suoi colleghi mostrarono nel 2008 che il filtro della posta indesiderata SpamBayes, che impara dai messaggi che il destinatario riceve, diventava inservibile se un attaccante controllava soltanto l’1% dei messaggi d’addestramento, inviandone di costruiti con le parole dei messaggi leciti; con un attacco mirato, un messaggio scelto spariva dalla casella del destinatario nel 90% dei casi. La contaminazione colpisce allo stesso modo il profilo della prima lezione del modulo: se l’intrusione avviene mentre il profilo si forma, le sue finestre entrano nel comportamento normale, e il rilevatore impara a considerarle proprie. Contro la contaminazione servono la provenienza dei dati, l’esame di ciò che ciascun campione cambia nel modello, e una valutazione che riproduca le condizioni in cui il rilevatore lavorerà: il tempo, la proporzione reale dei casi, l’avversario che sa di essere osservato.

## Domanda: La proporzione nella prova {#proporzione}

Un rilevatore riconosce il 90% dei programmi ostili e scambia per ostile l’1% di quelli leciti. Gli autori lo valutano su un insieme di prova con metà programmi ostili e riportano il punteggio F1, la media armonica di precisione e rilevamento. Il lettore spieghi che cosa cambia con il 10% e con l’1% di programmi ostili.

```risposta
**La precisione.** Per la lezione sulla frequenza di base, la frazione degli allarmi veri è $0{,}9\pi/(0{,}9\pi + 0{,}01(1 - \pi))$: circa $0{,}989$ con metà programmi ostili, $0{,}909$ con il 10%, $0{,}476$ con l’1%.

**Il punteggio F1.** Con un rilevamento di $0{,}9$ il punteggio vale circa $0{,}942$, $0{,}905$ e $0{,}623$: lo stesso rilevatore, con gli stessi tassi di errore, sembra quasi perfetto o mediocre secondo la proporzione scelta per la prova.

**La conseguenza.** È la distorsione spaziale di Pendlebury e dei colleghi: il tasso di rilevamento e quello di falsi allarmi non dipendono dalla proporzione, la precisione e il punteggio F1 sì, e vanno misurati con la proporzione del luogo in cui il rilevatore lavorerà.
```

## Problema: Diciassette mesi {#mesi}

Nel modello della lezione $\delta = 4$, $v = 0{,}1$ e la soglia dà un falso allarme ogni cento campioni normali, cioè $\tau \approx 2{,}326$. Il lettore calcoli il rilevamento nei mesi $0$, $12$ e $24$, la stima della valutazione casuale sui mesi da $0$ a $24$, e il primo mese in cui il rilevamento scende sotto la metà.

```svolgimento
**I tre mesi.** $D(0) = 1 - \Phi(-1{,}674) \approx 0{,}953$, $D(12) = 1 - \Phi(-0{,}474) \approx 0{,}682$, $D(24) = 1 - \Phi(0{,}726) \approx 0{,}234$.

**La valutazione casuale.** La media dei venticinque valori $D(0), \dots, D(24)$ è circa $0{,}646$: quasi il triplo del rilevamento che il rilevatore avrà nel mese $24$.

**La metà.** $D(s) < 0{,}5$ quando $\tau - \delta + vs > 0$, cioè $s > (4 - 2{,}326)/0{,}1 \approx 16{,}7$: dal mese $17$, dove il rilevamento è circa $0{,}489$, contro $0{,}529$ nel mese $16$.
```
