---
titolo: Shannon e il segreto
obiettivo: Seguire il modello con cui Shannon trasformò l’ipotesi di Kerckhoffs in una teoria matematica, dimostrare quanto testo cifrato occorre perché la chiave sia determinata, e capire perché i cifrari d’uso comune si affidano al costo del calcolo.
simbolo: flusso
fonti: C. E. Shannon, A Mathematical Theory of Cryptography, 1945 | C. E. Shannon, Communication Theory of Secrecy Systems, Bell System Technical Journal 28 (4), 1949, pp. 656–715 | C. E. Shannon, Prediction and Entropy of Printed English, 1951 | W. Diffie, Preface to Claude Shannon’s A Mathematical Theory of Cryptography, 2015 | F. W. Kasiski, Die Geheimschriften und die Dechiffrir-Kunst, 1863 | J. Kelsey, Compression and Information Leakage of Plaintext, 2002 | Y. Gluck, N. Harris, A. Prado, BREACH: Reviving the CRIME Attack, 2013
---
Il lettore provi a leggere questa frase, dalla quale sono state tolte tutte le vocali: «l sgrt d n mssgg dpnd dll chv». Quasi certamente ci riesce, e ne ricava che il segreto di un messaggio dipende dalla chiave. L’esperimento dice una cosa che conviene tenere a mente per tutta la lezione: una lingua dice molte cose due volte, e una buona parte delle sue lettere si può indovinare dalle altre. Questa ridondanza è ciò che rende possibile leggere una pagina sporca o ascoltare una voce in mezzo al rumore. Vedremo che è anche ciò che rende possibile forzare un cifrario: il significato, che il cifrario vorrebbe nascondere, è proprio la traccia che lo tradisce.

Il 1° settembre 1945 Claude Shannon, ricercatore dei Bell Telephone Laboratories, firmò un rapporto riservato intitolato «A Mathematical Theory of Cryptography». Una versione rivista uscì nel 1949 sul *Bell System Technical Journal* con il titolo «Communication Theory of Secrecy Systems»; una nota dell’articolo data il rapporto al 1946, mentre il documento originale porta la data del 1945. Whitfield Diffie, che nel 2015 ha introdotto un’edizione del rapporto, ha osservato che l’ordine delle pubblicazioni inganna. Il rapporto del 1945, lungo circa il doppio dell’articolo, contiene tutto l’articolo del 1949 e buona parte di quello del 1948 sulla teoria dell’informazione; in una nota Shannon annuncia di voler sviluppare quei risultati in un memorandum sulla trasmissione dell’informazione. La teoria dell’informazione nacque dunque in gran parte al servizio della crittografia, e la precede soltanto in apparenza: la figlia è stata pubblicata prima della madre.

Il cifrario perfetto e il teorema per cui la sua chiave deve essere lunga almeno quanto il messaggio sono esposti nel modulo 0 di Ars Computandi Quantica, nella lezione «Informazione e segretezza». Qui esamineremo la parte dell’articolo che riguarda i cifrari con chiave più corta del messaggio, cioè quasi tutti quelli in uso: quanto testo cifrato basta a determinare la chiave, perché la risposta è sempre «poco», e che cosa protegge allora un messaggio.

## Il modello {#modello}

Per Shannon un sistema segreto è un insieme di trasformazioni dai messaggi ai crittogrammi, una per ogni chiave. Messaggi e chiavi hanno probabilità note a priori, e la chiave è scelta indipendentemente dal messaggio. Per rendere il problema trattabile, scrive, si supporrà che il nemico conosca il sistema usato. Il secondo requisito di Kerckhoffs diventa così l’ipotesi di partenza di una teoria: l’avversario conosce l’insieme delle trasformazioni e le probabilità, e ignora soltanto quale chiave e quale messaggio siano stati scelti.

In questo modello la conoscenza dell’avversario si misura con l’entropia. Indichiamo con $K$ la chiave, con $M^n$ i primi $n$ simboli del messaggio e con $C^n$ quelli del crittogramma, scritti nello stesso alfabeto di $L$ simboli. L’**equivocazione** della chiave, $H(K \mid C^n)$, è l’incertezza media che resta sulla chiave dopo l’osservazione di $n$ simboli cifrati. Una lingua ha un’entropia $r$ per simbolo, che misura l’informazione portata in media da ogni lettera, e una **ridondanza** $D = \log_2 L - r$, che misura quanto ogni lettera porta in meno del massimo possibile: è, in bit, la misura delle vocali che il lettore ha saputo rimettere al loro posto. Prima di qualunque osservazione l’equivocazione vale $H(K)$. Nel cifrario perfetto l’osservazione non diminuisce affatto l’incertezza sul messaggio; negli altri cifrari l’equivocazione della chiave diminuisce man mano che il crittogramma si allunga, e la domanda è con quale rapidità.

## Il limite dell’equivocazione {#limite}

**Proposizione.** Se il crittogramma ha la stessa lunghezza del messaggio, allora $H(K \mid C^n) \ge H(K) - nD$.

*Dimostrazione.* Messaggio e chiave determinano il crittogramma, e chiave e crittogramma determinano il messaggio. Calcolando in due modi l’entropia della terna si ha quindi

$$H(K) + H(M^n) = H(K, M^n, C^n) = H(C^n) + H(K \mid C^n)$$

dove la prima uguaglianza usa anche l’indipendenza fra chiave e messaggio. Il crittogramma ha $n$ simboli di un alfabeto di $L$, sicché $H(C^n) \le n \log_2 L$. Per una sorgente stazionaria l’entropia per simbolo di un blocco decresce verso $r$, sicché $H(M^n) \ge n r$. Sostituendo,

$$H(K \mid C^n) \ge H(K) + nr - n \log_2 L = H(K) - nD$$

∎

La disuguaglianza si legge come un bilancio: ogni simbolo cifrato restituisce all’avversario al più $D$ bit di informazione sulla chiave, cioè esattamente la ridondanza che la lingua vi ha lasciato. Finché $n D < H(K)$ la chiave non può essere determinata con certezza dal solo crittogramma. Shannon considerò poi un cifrario privo di struttura, nel quale la trasformazione associata a ogni chiave è scelta a caso fra tutte quelle possibili, e mostrò che per esso il limite è raggiunto in media: dopo $n$ simboli il numero atteso di chiavi diverse da quella vera ma compatibili con il crittogramma è circa $2^{H(K) - nD}$, e scende sotto 1 quando

$$n \approx U = \frac{H(K)}{D}$$

Shannon chiamò $U$ **distanza di unicità**: oltre quella lunghezza, di regola, una sola chiave produce dal crittogramma un testo sensato.

La regola vale in media, e un esempio piccolo mostra che cosa significhi. Nel cifrario di Cesare, che sposta ogni lettera di un numero fisso di posizioni, le chiavi sono 26, e $H(K) = \log_2 26 \approx 4{,}7$ bit: con la ridondanza dell’inglese la distanza di unicità è poco più di una lettera. Eppure il crittogramma di cinque lettere FKHHU si decifra in CHEER spostando indietro di 3 e in JOLLY spostando avanti di 4, due parole inglesi. Le parole che differiscono per uno spostamento costante sono rare, e un testo di qualche parola le esclude; la media nasconde questi casi, mentre la proposizione, che vale per ogni cifrario, dà soltanto un limite inferiore all’incertezza.

Shannon chiamò **ideali** i sistemi nei quali l’equivocazione della chiave non tende a zero per quanto lungo sia il crittogramma. La proposizione indica un modo di ottenerli: con ridondanza nulla, cioè con un messaggio compresso in modo perfetto, l’equivocazione resta $H(K)$ per ogni $n$. In un mondo senza ridondanza ogni chiave decifrerebbe il crittogramma in un testo sensato, come nella biblioteca di Borges, dove ogni libro possibile esiste e nessuno, per questo, dice qualcosa. L’immagine si ferma qui, perché nessun compressore reale raggiunge quel limite.

## La sostituzione e i cifrari moderni {#unicita}

Per la sostituzione monoalfabetica, con chiave scelta a caso, $H(K) = \log_2 26! \approx 88{,}4$ bit, cioè $26{,}6$ cifre decimali. Shannon stimò la ridondanza dell’inglese in circa $0{,}7$ cifre decimali per lettera e scrisse che $\log_{10} 26!$ vale circa 20, ricavandone una distanza di unicità di circa 30 lettere. Il valore corretto, $26{,}6$, segnalato anche da Diffie, dà con la stessa ridondanza 38 lettere. Una ridondanza di $0{,}7$ cifre decimali, pari a $2{,}3$ bit, corrisponde a un’entropia di circa $2{,}4$ bit per lettera, vicina ai $2{,}3$ bit che Shannon stimava considerando soltanto i legami fra lettere distanti al più otto posizioni. Considerando legami fino a cento lettere, Shannon stimò nel 1951 l’entropia dell’inglese in circa un bit per lettera; con $D \approx 3{,}7$ bit si ottiene $U \approx 24$ lettere. Lo stesso articolo del 1949 riporta che per esperimento la distanza si trova fra 20 e 30 lettere, intorno a 27. Il lettore noti la sproporzione: $26!$ chiavi, un numero di ventisette cifre, e una frase di due righe basta a sceglierne una.

Il calcolo si estende ai cifrari moderni. Un testo inglese scritto con un byte per carattere porta circa un bit di informazione per carattere, e ha quindi una ridondanza di circa 7 bit per carattere.

| Cifrario | $H(K)$ in bit | $D$ in bit per simbolo | $U$ |
|---|---|---|---|
| sostituzione monoalfabetica | $88{,}4$ | $3{,}7$ | circa 24 lettere |
| DES su testo in byte | $56$ | $7$ | circa 8 caratteri |
| AES con chiave di 128 bit | $128$ | $7$ | circa 18 caratteri |
| AES con chiave di 256 bit | $256$ | $7$ | circa 37 caratteri |

Per il cifrario di Vigenère, che somma al messaggio una parola chiave di $d$ lettere ripetuta, Shannon calcolò una distanza di unicità di circa $2d$ lettere; con la ridondanza dei legami lunghi si scende a circa $1{,}3\,d$. Una parola chiave di dieci lettere è quindi determinata da una ventina di lettere cifrate, o anche meno. Il cifrario fu tuttavia considerato sicuro per secoli, e il metodo generale per forzarlo, pubblicato da Friedrich Kasiski nel 1863, richiede testi molto più lunghi, nei quali si ripetano gli stessi frammenti. La distanza di unicità dice quando la chiave è determinata, e nulla su quanto lavoro serva a trovarla: dice che la risposta esiste, e tace su come arrivarci.

Ogni cifrario d’uso comune è dunque determinato, in linea di principio, da poche decine di caratteri cifrati. Ciò che protegge un messaggio cifrato con l’AES è il costo di trovare quell’unica chiave. Shannon lo previde, e distinse dal segreto teorico un segreto pratico, misurato dalla **caratteristica di lavoro**: il lavoro medio richiesto per forzare un crittogramma con il metodo migliore noto. È la distinzione che Kerckhoffs aveva posto nel primo requisito, quando chiedeva un sistema indecifrabile in pratica, se non matematicamente; Shannon la rese precisa, e mostrò che per chiavi corte soltanto la sicurezza pratica è disponibile.

## Diffusione e confusione {#confusione}

Il rimedio più radicale all’analisi statistica è ridurre la ridondanza prima di cifrare: le statistiche del messaggio, scrive Shannon, non si possono eliminare se non comprimendo, e altrimenti si possono soltanto disperdere. Accanto a questo Shannon indicò due metodi. La **diffusione** disperde la struttura statistica del messaggio in combinazioni di molti simboli lontani, sicché ogni simbolo cifrato dipende da gran parte del messaggio. La **confusione** rende complicato il legame fra le statistiche semplici del crittogramma e la chiave. La sostituzione monoalfabetica della lezione precedente era un isomorfismo che conservava la forma del messaggio; diffusione e confusione servono a distruggere proprio quell’isomorfismo, finché nessuna forma del testo chiaro sopravviva in una forma riconoscibile del crittogramma.

Per ottenerle Shannon propose di comporre trasformazioni semplici: buone trasformazioni di rimescolamento, scrive, si ottengono spesso ripetendo il prodotto di due operazioni semplici che non commutano. L’immagine più adatta è quella dell’impasto, che si stende e si ripiega finché ogni granello ha viaggiato lontano dal punto di partenza. Il DES e l’AES hanno questa forma. Ciascuno ripete molte volte un giro che alterna una sostituzione su piccoli blocchi, che produce confusione, e una permutazione o una combinazione lineare su tutto il blocco o su una sua metà, che produce diffusione, inframmezzate dall’aggiunta di parti della chiave.

## Significato e limiti {#limiti}

La distanza di unicità è una media calcolata per un cifrario scelto a caso, e un cifrario reale può discostarsene in entrambi i sensi; dice inoltre che la chiave è determinata, e nulla sul costo di trovarla. Se poi l’avversario conosce una parte del messaggio, la ridondanza non serve più: per un cifrario a blocchi casuale con chiave di 128 bit e blocchi di 128 bit, una sola coppia nota di blocco in chiaro e cifrato lascia in media circa una chiave falsa compatibile, e due coppie praticamente nessuna. Il valore della distanza di unicità sta nella conclusione negativa: con una chiave più corta del messaggio, la segretezza assoluta è impossibile dopo poche decine di simboli, e ogni sicurezza pratica poggia su un’ipotesi sul calcolo. Shannon non disponeva di una teoria per misurare quel calcolo. La teoria della complessità degli anni Settanta e la crittografia a chiave pubblica di Diffie e Hellman, del 1976, la fornirono, insieme a ipotesi che a tutt’oggi mancano di una dimostrazione.

Da Kerckhoffs a Shannon il principio non cambia, e diventa misurabile. La chiave è l’unica incognita, e la sua lunghezza, confrontata con la ridondanza del messaggio, dice quanto a lungo l’incognita resta tale.

## Domanda: Comprimere prima di cifrare {#comprimere}

Shannon raccomandava di ridurre la ridondanza del messaggio prima di cifrarlo. Nel 2012 Juliano Rizzo e Thai Duong presentarono CRIME, un attacco ai collegamenti HTTPS che comprimevano le richieste prima di cifrarle: inducendo il browser della vittima a inviare richieste che contenevano tentativi scelti dall’attaccante accanto a un cookie segreto, ricavavano il cookie osservando la lunghezza delle richieste cifrate. Che cosa cambia la compressione nella distanza di unicità, quale ipotesi del modello di Shannon CRIME viola, e quale conclusione se ne trae?

```risposta
La compressione riduce la ridondanza $D$ e aumenta quindi $U = H(K)/D$: in linea di principio occorre più testo cifrato perché la chiave sia determinata. Contro l’analisi statistica del crittogramma è un vantaggio, come Shannon aveva previsto.

CRIME non cerca la chiave e non sfrutta le statistiche del crittogramma. Sfrutta la sua lunghezza, che nel modello di Shannon è fissa: il crittogramma ha tanti simboli quanti il messaggio. Dopo la compressione la lunghezza dipende dal contenuto. Se il tentativo dell’attaccante coincide con una parte del cookie, il compressore sostituisce la ripetizione con un riferimento e la richiesta si accorcia di qualche byte; ripetendo i tentativi un carattere alla volta, l’attaccante ricostruisce il cookie. L’ipotesi violata è che la sola cosa osservabile sia il crittogramma come sequenza di simboli di lunghezza nota, e che l’avversario non possa inserire testo scelto accanto al segreto. La compressione, che toglieva al messaggio le sue ripetizioni, ha trasformato ogni ripetizione in un segnale visibile dall’esterno.

La conclusione è che un risultato vale entro il suo modello. John Kelsey aveva descritto attacchi di questo tipo già nel 2002; dopo CRIME la compressione nel livello TLS fu disattivata dove ancora si usava, e TLS 1.3 non la prevede più. Un anno dopo, l’attacco BREACH mostrò che la compressione delle risposte HTTP, che avviene fuori da TLS, apre la stessa via.
```

## Problema: La distanza di unicità della sostituzione {#distanza}

Consideriamo la sostituzione monoalfabetica sull’alfabeto di 26 lettere, con chiave scelta a caso, applicata a testi inglesi con entropia di un bit per lettera. Il lettore calcoli la ridondanza $D$ e la distanza di unicità; stimi, con il modello del cifrario casuale, il numero atteso di chiavi diverse da quella vera e compatibili con 15 lettere cifrate, e dica che cosa garantisce la proposizione per quelle 15 lettere; ripeta infine il calcolo della distanza con la ridondanza usata da Shannon, $0{,}7$ cifre decimali per lettera, e con il valore di $\log_{10} 26!$ da lui riportato e con quello corretto.

```svolgimento
**La ridondanza e la distanza.** Si ha $\log_2 26 \approx 4{,}70$ bit, e quindi $D \approx 4{,}70 - 1 = 3{,}70$ bit per lettera. Con $H(K) = \log_2 26! \approx 88{,}38$ bit,

$$U = \frac{88{,}38}{3{,}70} \approx 23{,}9$$

e la chiave è di regola determinata da circa 24 lettere.

**Quindici lettere.** Il numero atteso di chiavi diverse da quella vera è

$$2^{88{,}38 - 15 \cdot 3{,}70} \approx 2^{32{,}9} \approx 7{,}9 \cdot 10^9$$

Per la proposizione, l’equivocazione della chiave è almeno $88{,}38 - 55{,}51 \approx 32{,}9$ bit, quale che sia il cifrario: chiunque osservi soltanto quelle 15 lettere resta incerto fra un numero di chiavi dell’ordine di $2^{32{,}9}$. Il modello casuale e il limite inferiore danno qui lo stesso esponente.

**I numeri di Shannon.** Con $D = 0{,}7$ cifre decimali e $\log_{10} 26! \approx 20$, come scrive Shannon, si ottiene $20 / 0{,}7 \approx 28{,}6$, cioè le «circa 30 lettere» dell’articolo. Il valore corretto è $\log_{10} 26! \approx 26{,}61$, che dà $26{,}61 / 0{,}7 \approx 38$ lettere. La ridondanza di $0{,}7$ cifre decimali, cioè $2{,}33$ bit, viene da statistiche che non vanno oltre otto lettere, e sottostima quella dell’inglese; l’esperimento riportato da Shannon, intorno a 27 lettere, è più vicino alla stima con legami lunghi.
```
