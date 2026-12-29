---
titolo: L’esecuzione speculativa
obiettivo: Capire come un processore che esegue istruzioni in anticipo lasci nella cache la traccia di letture mai autorizzate, seguire Spectre e Meltdown, dimostrare quanti tentativi bastano per leggere un byte e valutare le difese adottate dai sistemi e dai browser.
simbolo: flusso
fonti: P. Kocher, J. Horn, A. Fogh, D. Genkin, D. Gruss, W. Haas, M. Hamburg, M. Lipp, S. Mangard, T. Prescher, M. Schwarz, Y. Yarom, Spectre Attacks: Exploiting Speculative Execution, IEEE Symposium on Security and Privacy, 2019 | M. Lipp, M. Schwarz, D. Gruss, T. Prescher, W. Haas, A. Fogh, J. Horn, S. Mangard, P. Kocher, D. Genkin, Y. Yarom, M. Hamburg, Meltdown: Reading Kernel Memory from User Space, USENIX Security Symposium, 2018 | W. Hoeffding, Probability Inequalities for Sums of Bounded Random Variables, Journal of the American Statistical Association 58, 1963 | Mozilla Foundation Security Advisory 2018-01, Speculative execution side-channel attack (Spectre), 2018 | R. Anderson, Security Engineering, 3rd ed., 2020, §19.4.5
---
Chi legge un librogame, uno di quei libri in cui alla fine di ogni paragrafo si sceglie a quale pagina proseguire, conosce una piccola frode. Davanti a una scelta si tiene un dito sulla pagina, si legge in anticipo dove porta una delle strade e, se la strada finisce male, si torna indietro come se nulla fosse. Secondo le regole del gioco quella lettura non è mai avvenuta. Il libro ne conserva tuttavia la traccia: la pagina letta si ritrova più facilmente, perché il dorso si è piegato in quel punto. I processori moderni praticano la stessa frode per guadagnare tempo, e questa lezione mostra che cosa resta della pagina letta.

Un processore moderno non attende. Quando un’istruzione deve aspettare un dato dalla memoria, prosegue con le successive; quando incontra un salto condizionato di cui non conosce ancora l’esito, indovina la direzione e continua lungo quella. Se l’ipotesi si rivela sbagliata, scarta i risultati e ripristina i registri: lo stato descritto dal manuale, quello che i programmi vedono, resta esattamente quello di un’esecuzione in ordine. Le righe portate nella cache dalle istruzioni scartate, però, restano dove sono. Ritroviamo due livelli di descrizione: quello dell’architettura, che il manuale definisce, e quello della microarchitettura, sul quale il manuale tace. La speculazione è invisibile al primo e lascia segni nel secondo.

Anderson ricostruisce la preistoria dell’idea: nel 2005 Colin Percival osservò le mancanze della cache prodotte da AES in un altro filo d’esecuzione dello stesso nucleo, e due anni dopo Onur Acıiçmez, Çetin Kaya Koç e Jean-Pierre Seifert ricavarono una chiave dallo stato del predittore dei salti. All’inizio del 2018 furono rese pubbliche Meltdown e Spectre, scoperte in modo indipendente da più gruppi, fra cui quello di Jann Horn a Google Project Zero, che le avevano comunicate in anticipo ai produttori.

## Spectre {#spectre}

Paul Kocher e i suoi colleghi illustrano la prima variante di Spectre con una riga di codice scritta da un programmatore attento, `if (x < array1_size) y = array2[array1[x] * 512];`. Il controllo impedisce di leggere oltre la fine di `array1`. L’avversario chiama più volte la funzione con valori validi di `x`, e il predittore impara che il controllo riesce. Poi la chiama con un valore fuori dai limiti, mentre `array1_size` non è nella cache: in attesa del confronto il processore prosegue, legge un byte segreto all’indirizzo `array1 + x` e porta nella cache la riga di `array2` che corrisponde a quel byte. Quando il confronto arriva l’esecuzione viene annullata, e la riga resta. Con Flush+Reload sulle 256 righe possibili l’avversario scopre quale è calda, e quindi il byte. Gli autori mostrarono che lo stesso schema funziona in JavaScript, leggendo dall’interno di una pagina la memoria del processo del browser.

## Meltdown {#meltdown}

Meltdown, descritta da Moritz Lipp e dai suoi colleghi, sfrutta una gara fra la lettura della memoria e il controllo dei privilegi. Nei processori colpiti un processo utente che legge un indirizzo del nucleo riceve un errore, ma solo dopo che le istruzioni successive hanno già usato il dato in modo transitorio e ne hanno lasciato la traccia nella cache. Poiché il nucleo mappava nel proprio spazio di indirizzi l’intera memoria fisica, su Linux e su OS X un processo qualsiasi poteva leggerla tutta, fino a 503 kilobyte al secondo. La contromisura immediata fu KAISER, nata per un’altra debolezza, che separa le tabelle delle pagine del nucleo da quelle dei processi. Anderson ricorda che Intel e Arm annunciarono la riprogettazione dei processori, e che nel frattempo le correzioni software potevano costare il 15% delle prestazioni con alcuni carichi.

## Quanti tentativi {#tentativi}

Il canale di uscita è quello della lezione precedente, con un rumore in più: la speculazione non si apre sempre, e alcune righe risultano calde per l’attività di altri programmi. In un modello semplice ogni tentativo apre la speculazione con probabilità $s$, e ognuna delle 256 righe, compresa quella giusta, risulta calda per rumore con probabilità $f$. L’avversario ripete $R$ tentativi e sceglie il valore la cui riga è stata trovata calda più spesso.

**Proposizione 1.** Dopo $R$ tentativi l’avversario sbaglia il byte con probabilità al più
$$255\, e^{-R\, s^2 (1-f)^2 / 2}.$$

*Dimostrazione.* Fissiamo un valore sbagliato $v$, e sia $D = \sum_{i=1}^{R} (X_i - Y_i)$, dove $X_i$ vale uno se nel tentativo $i$ la riga giusta è calda e $Y_i$ se lo è quella di $v$. I termini sono indipendenti e compresi fra $-1$ e $1$, con media $\left(s + (1-s)f\right) - f = s(1-f) = \mu$. L’avversario può sbagliare a favore di $v$ soltanto se $D \le 0$, cioè se la somma scende di $R\mu$ sotto la propria media. Per la disuguaglianza di Hoeffding, con termini in un intervallo di ampiezza 2, questo accade con probabilità al più $\exp\left(-2(R\mu)^2 / (4R)\right) = e^{-R\mu^2/2}$. La somma sui 255 valori sbagliati dà il limite.

∎

Il numero di tentativi necessario cresce come $1/\mu^2$: dimezzare la probabilità che la speculazione riesca quadruplica il costo, e lo lascia finito. Con una **barriera** dopo il controllo, un’istruzione che impedisce al processore di proseguire prima dell’esito, si ha $s = 0$ e la riga giusta si comporta come tutte le altre: l’avversario sceglie a caso.

```esperimento nome=speculazione
La probabilità di leggere un byte segreto al crescere dei tentativi. Con la barriera dopo il controllo la speculazione non si apre, e la curva resta a una scelta su 256.
```

Il limite è prudente: il calcolo esatto dell’esperimento mostra che, con il 40% di speculazioni riuscite e il 10% di righe calde per rumore, 38 tentativi bastano per una probabilità di 0,99, contro i 157 che la proposizione garantisce.

## Le difese {#difese}

Le barriere chiudono la variante dei limiti dove sono inserite, e costano perché fermano il processore anche quando l’ipotesi sarebbe stata giusta; vanno inserite nei punti in cui un indice controllato dall’esterno precede una lettura. Per i browser il problema era più urgente, perché eseguono codice di chiunque. Il 4 gennaio 2018 Mozilla ridusse la risoluzione di `performance.now()` da 5 a 20 microsecondi e disattivò `SharedArrayBuffer`, che permette di costruire un cronometro preciso; Edge e Chrome disattivarono la stessa funzione. La stessa Mozilla presentò queste misure come una protezione parziale e temporanea: un cronometro meno preciso aumenta il rumore, e la lezione sul tempo di calcolo ha mostrato che il rumore si paga con più misure.

Anderson osserva che gli strumenti con cui i produttori verificano i progetti dei processori controllano che la logica dia il risultato giusto, e non quanto tempo impiega. È lo stesso punto cieco della lezione sul tempo di calcolo, portato dentro l’hardware: un’esecuzione formalmente corretta può dipendere, nella durata, da dati che non avrebbe mai dovuto toccare.

## Domanda: Il cronometro meno preciso {#cronometro}

Dopo la pubblicazione di Spectre i browser ridussero la precisione dei cronometri disponibili alle pagine. Il lettore spieghi perché questa misura non chiude il canale, perché fu necessario disattivare anche `SharedArrayBuffer`, e quali difese agiscono sulla causa.

```risposta
**Perché non basta.** Un cronometro meno preciso rende più difficile distinguere una riga calda da una fredda in una singola misura: aumenta la probabilità di errore di ogni lettura, cioè il rumore. Per la Proposizione 1 il rumore riduce lo scarto medio fra la riga giusta e le altre senza annullarlo, e l’avversario compensa ripetendo i tentativi, in numero proporzionale a $1/\mu^2$.

**Gli altri cronometri.** Un cronometro si può costruire anche senza la funzione apposita: un secondo filo d’esecuzione che incrementa un contatore in una memoria condivisa, come quella offerta da `SharedArrayBuffer`, misura il tempo con una risoluzione molto fine. Ridurre la precisione di `performance.now()` lasciando questa possibilità non avrebbe tolto nulla.

**Le difese sulla causa.** Agiscono sulla causa le barriere dopo i controlli, che impediscono la speculazione dove servirebbe all’avversario, e la separazione dei siti in processi distinti, che toglie dallo spazio di indirizzi di una pagina i dati degli altri siti; nei processori nuovi, le modifiche dell’hardware.
```

## Problema: Metà delle speculazioni {#meta}

Con il 40% di speculazioni riuscite e il 10% di righe calde per rumore, il lettore usi la Proposizione 1 per stabilire quanti tentativi garantiscono di leggere un byte con probabilità almeno $0{,}99$. Ripeta poi il calcolo se una modifica del processore dimezza le speculazioni riuscite, e confronti i due limiti con i valori esatti, 38 e 125 tentativi.

```svolgimento
**Il primo caso.** Lo scarto medio è $\mu = 0{,}4 \cdot 0{,}9 = 0{,}36$. Occorre $255\,e^{-R\mu^2/2} \le 0{,}01$, cioè $R \ge 2 \ln 25\,500 / \mu^2 \approx 2 \cdot 10{,}15 / 0{,}1296 \approx 156{,}6$: bastano 157 tentativi.

**Con metà delle speculazioni.** Ora $\mu = 0{,}18$ e il limite diventa $R \ge 2 \ln 25\,500 / 0{,}0324 \approx 626{,}3$, cioè 627 tentativi: quattro volte tanto, come prevede la dipendenza da $1/\mu^2$.

**Il confronto.** I valori esatti, 38 e 125, stanno ben sotto i limiti e crescono di un fattore 3,3 invece che 4: la disuguaglianza di Hoeffding non conosce la forma delle distribuzioni ed è prudente. In entrambi i casi all’avversario bastano al più alcune centinaia di tentativi.
```
