---
titolo: Il tempo di calcolo
obiettivo: Capire come la durata di un calcolo riveli il segreto su cui opera, dimostrare quanto costa ricostruire un segreto da un confronto che si ferma al primo errore, e valutare il ruolo del rumore della rete negli attacchi a distanza.
simbolo: emissione
fonti: P. C. Kocher, Timing Attacks on Implementations of Diffie-Hellman, RSA, DSS, and Other Systems, CRYPTO, 1996 | D. Brumley, D. Boneh, Remote Timing Attacks are Practical, USENIX Security Symposium, 2003 | N. Lawson, Security advisory: timing attack in HMAC verification, Keyczar Discuss, 2009 | S. A. Crosby, D. S. Wallach, R. H. Riedi, Opportunities and Limits of Remote Timing Attacks, ACM Transactions on Information and System Security 12 (3), 2009 | T. Van Goethem, C. Pöpper, W. Joosen, M. Vanhoef, Timeless Timing Attacks: Exploiting Concurrency to Leak Secrets over Remote Connections, USENIX Security Symposium, 2020 | M. Bishop, Computer Security: Art and Science, 2003, §17.1 | R. Anderson, Security Engineering, 3rd ed., 2020, §§19.4.1, 19.4.2
---
Un lucchetto a combinazione con quattro rotelle di dieci cifre ammette diecimila combinazioni. Supponiamo che il lucchetto sia difettoso, e che ogni rotella dia un piccolo scatto quando si ferma sulla cifra giusta. Il lettore calcoli quante prove bastano ora. Al più dieci per rotella, quaranta in tutto: il difetto trasforma un prodotto in una somma, e il numero delle prove cresce in proporzione alle rotelle, invece che esponenzialmente. Il lucchetto risponde a una domanda più fine di quella per cui era stato costruito, e dice fino a che punto la combinazione è giusta. Questa lezione mostra che un programma corretto può comportarsi come quel lucchetto, con uno scatto di pochi nanosecondi.

La lezione precedente trattava un mittente che sceglie di comunicare. Nel 1996 Paul Kocher mostrò che il mittente può essere un programma onesto che esegue un calcolo su un segreto: il tempo impiegato dipende dai dati, e chi lo misura impara qualcosa sul segreto. Il programma non ha alcuna istruzione che trasmetta, e la sua descrizione come funzione dagli ingressi alle uscite è corretta; ciò che quella descrizione trascura è la durata. Si tratta di due livelli di descrizione dello stesso oggetto: al livello delle funzioni il programma è irreprensibile, al livello delle esecuzioni ogni suo ramo ha una durata propria, e l’avversario guarda il secondo.

## L’esponente {#esponente}

L’elevamento a potenza modulare, che RSA e Diffie e Hellman usano con un esponente segreto, si calcola di solito scorrendo l’esponente un bit alla volta: a ogni passo si eleva al quadrato, e se il bit vale uno si esegue anche una moltiplicazione. Bishop riporta la procedura come esempio di canale di tempo: ogni bit a uno costa una moltiplicazione in più. Kocher osservò inoltre che la durata di ogni moltiplicazione dipende dagli operandi, e propose di indovinare l’esponente un bit alla volta. Chi conosce i primi bit può simulare la parte del calcolo che li riguarda; se l’ipotesi sul bit successivo è giusta, sottraendo la durata simulata da quella misurata la varianza dei tempi residui diminuisce, e se è sbagliata aumenta. Anderson descrive l’idea come una tecnica di elaborazione del segnale, raffinata negli anni successivi.

Si pensava che gli attacchi di questo genere riguardassero dispositivi lenti e isolati, come le carte a microprocessore. Nel 2003 David Brumley e Dan Boneh ricavarono la chiave privata RSA di 1024 bit da un server che usava OpenSSL 0.9.7, con circa un milione di richieste in circa due ore, fra due edifici del loro campus separati da tre router. OpenSSL offriva una contromisura, l’accecamento, che maschera il valore da decifrare con un numero casuale, e il modulo del server web Apache non la attivava.

## Un confronto che si ferma presto {#confronto}

Il caso più semplice è il confronto fra una stringa ricevuta e una segreta, eseguito carattere per carattere e interrotto alla prima differenza. Nel 2009 Nate Lawson segnalò che la libreria Keyczar verificava i codici di autenticazione HMAC proprio così, con l’uguaglianza fra stringhe di Python e con il metodo `Arrays.equals` di Java: un avversario poteva costruire l’etichetta corretta di un messaggio scelto senza conoscere la chiave, e Lawson verificò che sulla stessa macchina la differenza di tempo era misurabile. Anderson riporta lo stesso schema con il consumo elettrico al posto del tempo: la password di un microcontrollore si ricava un byte alla volta, osservando quando la traccia del consumo cambia.

L’attacco prova tutti i valori del primo carattere e misura le risposte: il valore giusto supera il primo controllo e la risposta arriva un poco più tardi. Fissato il primo carattere, si passa al secondo. Ogni misura contiene però un rumore, e la differenza $\delta$ può essere piccola rispetto alla sua deviazione standard $\sigma$; per questo ogni candidato viene misurato $k$ volte e si confrontano le medie.

**Proposizione 1.** Sia $A$ il numero dei valori possibili di un carattere, e siano le misure indipendenti, con rumore normale di deviazione standard $\sigma$. Se l’avversario misura $k$ volte ciascun candidato e sceglie quello con la media più alta, indovina un carattere con probabilità
$$p_k = \int_{-\infty}^{+\infty} \varphi(x)\, \Phi\!\left(x + \frac{\delta \sqrt{k}}{\sigma}\right)^{A-1} dx,$$
dove $\varphi$ e $\Phi$ sono la densità e la funzione di ripartizione normali, e ricostruisce un segreto di $n$ caratteri con probabilità $p_k^{\,n}$, usando $n A k$ misure.

*Dimostrazione.* La media di $k$ misure ha rumore normale di deviazione standard $\sigma/\sqrt{k}$. Misuriamo tutto in questa unità: la media del candidato giusto vale $s + X$, con $s = \delta\sqrt{k}/\sigma$, quelle degli $A - 1$ sbagliati valgono $Y_1, \dots, Y_{A-1}$, e $X, Y_1, \dots$ sono normali standard indipendenti. L’avversario indovina se tutte le $Y_j$ sono minori di $s + X$. Fissato $X = x$, ciascuna lo è con probabilità $\Phi(x + s)$, tutte insieme con probabilità $\Phi(x+s)^{A-1}$, e integrando sulla densità di $X$ si ottiene $p_k$. Un carattere sbagliato rende uguali le durate di tutti i candidati successivi, e l’attacco riesce soltanto se ogni carattere è giusto: le posizioni usano misure indipendenti, e la probabilità è $p_k^{\,n}$. Le misure sono $k$ per ciascuno degli $A$ candidati di ciascuna delle $n$ posizioni.

∎

Il costo cresce come $nAk$, in modo lineare nella lunghezza, mentre la ricerca esaustiva richiede $A^n$ tentativi. La probabilità dipende da $\delta$, $\sigma$ e $k$ soltanto attraverso $\delta\sqrt{k}/\sigma$: dimezzare la differenza, o raddoppiare il rumore, obbliga a quadruplicare le misure.

```esperimento nome=confronto
La probabilità di ricostruire l’intero segreto al crescere delle misure per candidato. La differenza di tempo è espressa in deviazioni standard del rumore di una misura.
```

## Il rumore della rete {#rete}

A distanza, il rumore principale è la variazione dei tempi di trasmissione. Nel 2009 Scott Crosby, Dan Wallach e Rudolf Riedi progettarono filtri statistici che permettono di distinguere differenze di 15–100 microsecondi attraverso Internet e di circa 100 nanosecondi in una rete locale. Nel 2020 Tom Van Goethem e i suoi colleghi eliminarono quasi del tutto il rumore della rete inviando due richieste nello stesso pacchetto e osservando soltanto l’ordine delle risposte: con questo metodo una differenza di 100 nanosecondi si rileva attraverso Internet, con un miglioramento di circa cento volte rispetto alle misure ordinarie.

La Proposizione 1 spiega perché il rumore non basta come difesa: aumenta il numero di misure, nella proporzione $(\sigma/\delta)^2$, e lascia intatta la differenza. Lo stesso vale per un ritardo casuale aggiunto dal server. La contromisura efficace rende la durata indipendente dal segreto, ed è il tema dell’ultima lezione del modulo; prima occorre vedere i canali che passano per lo stato condiviso del processore.

## Domanda: Il ritardo casuale {#ritardo}

Per proteggere la verifica di un’etichetta, il gestore di un servizio aggiunge a ogni risposta un ritardo casuale uniforme fra zero e dieci millisecondi, molto più grande della differenza fra un carattere giusto e uno sbagliato. Il lettore spieghi perché la protezione non chiude il canale e che cosa cambia per l’avversario.

```risposta
**Il segnale resta.** Il ritardo casuale è indipendente dal confronto: si somma alla durata del controllo e ne lascia invariata la differenza media $\delta$ fra il candidato giusto e gli altri. Mediando molte misure, il contributo del ritardo si riduce come qualunque altro rumore.

**Che cosa cambia.** Il rumore aggiunto aumenta la deviazione standard $\sigma$ delle misure: un ritardo uniforme su dieci millisecondi ha deviazione standard di circa 2,9 millisecondi. Per la Proposizione 1 la probabilità dipende da $\delta\sqrt{k}/\sigma$, e il numero di misure necessario cresce come $\sigma^2$: l’attacco diventa più costoso, di un fattore che si calcola, e resta possibile.

**La difesa adatta.** Occorre togliere il segnale, con un confronto che esamina sempre tutti i caratteri e impiega lo stesso tempo qualunque sia il punto della prima differenza.
```

## Problema: L’etichetta di venti byte {#etichetta}

Un servizio verifica etichette HMAC-SHA-1 di 20 byte con un confronto che si ferma al primo errore, e in ogni misura la differenza dovuta a un byte giusto vale un decimo della deviazione standard del rumore. Il lettore calcoli quante misure per candidato servono perché ogni byte sia giusto con probabilità $0{,}99$, quante misure servono in tutto e con quale probabilità si ottiene l’intera etichetta; dica poi che cosa cambia se il rumore raddoppia, e confronti con la ricerca esaustiva.

```svolgimento
**Le misure per candidato.** Con $A = 256$ la probabilità della Proposizione 1 raggiunge $0{,}99$ quando $\delta\sqrt{k}/\sigma \approx 5{,}36$; con $\delta/\sigma = 0{,}1$ servono quindi $k \approx 2900$ misure per candidato.

**In tutto.** Le misure sono $n A k = 20 \cdot 256 \cdot 2900 \approx 1{,}5 \cdot 10^7$, quindici milioni di richieste, e l’intera etichetta è giusta con probabilità $0{,}99^{20} \approx 0{,}82$.

**Con il rumore doppio.** Il numero di misure cresce come $\sigma^2$: servono circa $11\,500$ misure per candidato e $5{,}9 \cdot 10^7$ richieste.

**Il confronto.** La ricerca esaustiva richiede in media $2^{159} \approx 7 \cdot 10^{47}$ tentativi: il confronto che si ferma presto trasforma un costo esponenziale nella lunghezza in uno lineare.
```
